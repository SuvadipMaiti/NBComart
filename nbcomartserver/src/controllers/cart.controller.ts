import { Request, Response } from 'express';
import mongoose from 'mongoose';
import Cart, { ICartGroup } from '../modules/cart.model';
import Shop from '../modules/shop.model';
import Product from '../modules/product.model';
import Notification from '../modules/notification.model';
import ProductVariant from '../modules/productVariant.model';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/apiResponse';
import { ApiError } from '../utils/apiError';

// ================= ADD TO CART =================
export const addToCart = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?._id;
  const { productId, variantId, shopId, quantity = 1 } = req.body;
  if (!productId || !variantId || !shopId) {
    throw new ApiError(400, 'Missing required fields');
  }
  let cart = await Cart.findOne({ user: userId });
  if (!cart) {
    cart = await Cart.create({ user: userId, groups: [] });
  }
  const shopObjectId = new mongoose.Types.ObjectId(shopId);
  const productObjectId = new mongoose.Types.ObjectId(productId);
  const variantObjectId = new mongoose.Types.ObjectId(variantId);
  let group = cart.groups.find((g: any) => g.shop.toString() === shopId);

  if (!group) {
    cart.groups.push({
      shop: shopObjectId,
      items: [],
    });

    group = cart.groups[cart.groups.length - 1];
  }

  const item = group.items.find(
    (i: any) =>
      i.product.toString() === productId && i.variant.toString() === variantId,
  );

  if (item) {
    item.quantity += Number(quantity);
  } else {
    group.items.push({
      product: productObjectId,
      variant: variantObjectId,
      quantity: Number(quantity),
    });
  }
  cart.markModified('groups');
  await cart.save();
  return res.json(new ApiResponse(200, 'Added to cart', cart));
});

// ================= GET CART =================
export const getCart = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?._id;
  const cart = await Cart.findOne({ user: userId })
    .populate([
      {
        path: 'groups.shop',
        select: 'name shopId images deliveryLocation baseDeliveryCharge',
      },
      { path: 'groups.items.product', select: 'name productId images' },
      { path: 'groups.items.variant' },
    ])
    .lean();

  const updatedCart = {
    ...cart,
    groups: cart?.groups?.map((group: any) => ({
      ...group,
      items: group.items.map((item: any) => ({
        ...item,
        variant: item.variant
          ? {
              ...item.variant,
              _id: item.variant._id,
            }
          : null,
      })),
    })),
  };

  return res.json(new ApiResponse(200, 'Cart fetched', updatedCart));
});

// ================= GUEST CART =================
export const guestCart = asyncHandler(async (req: Request, res: Response) => {
  const items = req.body;
  if (!Array.isArray(items)) {
    throw new ApiError(400, 'Items must be an array');
  }
  const groupsMap = new Map();
  for (const cartItem of items) {
    const { shopId, productId, variantId, quantity } = cartItem;
    if (!shopId || !productId || !variantId) {
      continue;
    }
    // ================= FETCH DATA =================
    const [shop, product, variant] = await Promise.all([
      Shop.findById(shopId)
        .select('name shopId images deliveryLocation baseDeliveryCharge')
        .lean(),

      Product.findById(productId).select('name productId images').lean(),

      ProductVariant.findById(variantId).lean(),
    ]);

    if (!shop || !product || !variant) {
      continue;
    }
    // ================= ADD variant =================

    const formattedVariant = {
      ...variant,
      _id: variant._id,
    };
    // ================= GROUP BY SHOP =================
    if (!groupsMap.has(shopId)) {
      groupsMap.set(shopId, {
        shop,
        items: [],
      });
    }
    groupsMap.get(shopId).items.push({
      product,
      variant: formattedVariant,
      quantity,
    });
  }
  // ================= SAME STRUCTURE AS DB CART =================
  const cart = {
    groups: Array.from(groupsMap.values()),
  };

  return res.json(
    new ApiResponse(200, 'Guest cart fetched', cart?.groups || []),
  );
});

// ================= UPDATE ITEM =================
export const updateCartItem = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = req.user?._id;
    const { variantId, action } = req.body;
    if (!variantId) {
      throw new ApiError(400, 'variantId required');
    }
    const cart = await Cart.findOne({ user: userId });
    if (!cart) {
      throw new ApiError(404, 'Cart not found');
    }

    cart.groups.forEach((group) => {
      group.items.forEach((item) => {
        if (item.variant.toString() === variantId) {
          // ACTION BASED LOGIC
          if (action === 'increase') {
            item.quantity += 1;
          }
          if (action === 'decrease') {
            item.quantity -= 1;
            // remove if 0
            if (item.quantity <= 0) {
              group.items = group.items.filter(
                (i) => i.variant.toString() !== variantId,
              );
            }
          }
        }
      });
    });
    // remove empty groups
    cart.groups = cart.groups.filter((g) => g.items.length > 0);
    await cart.save();
    return res.json(new ApiResponse(200, 'Cart updated', cart));
  },
);

// ================= REMOVE ITEM =================
export const removeCartItem = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = req.user?._id;
    const { variantId } = req.body;

    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      throw new ApiError(404, 'Cart not found');
    }

    cart.groups = cart.groups
      .map((group) => ({
        ...group,
        items: group.items.filter((i) => i.variant.toString() !== variantId),
      }))
      .filter((g) => g.items.length > 0);

    await cart.save();

    return res.json(new ApiResponse(200, 'Item removed', cart));
  },
);

// ================= CLEAR CART =================
export const clearCart = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?._id;
  await Cart.findOneAndUpdate(
    { user: userId },
    { $set: { groups: [] } },
    { new: true },
  );
  return res.json(new ApiResponse(200, 'Cart cleared', null));
});

// ================= MERGE GUEST CART =================
export const mergeCart = async (req: Request, res: Response) => {
  const userId = req.user?._id as string;
  const items = req.body;
  if (!Array.isArray(items)) {
    throw new ApiError(400, 'Items must be array');
  }
  await mergeCartItemSave(userId, items);
  return res.json(new ApiResponse(200, 'Cart merged', null));
};

export const mergeCartItemSave = async (
  userId: string,
  items: {
    shopId: string;
    productId: string;
    variantId: string;
    quantity: number;
  }[],
) => {
  let cart = await Cart.findOne({ user: userId });

  if (!cart) {
    cart = await Cart.create({
      user: userId,
      groups: [],
    });
  }

  for (const item of items) {
    const { shopId, productId, variantId, quantity } = item;

    let group = cart.groups.find((g) => g.shop.toString() === shopId);

    if (!group) {
      const newGroup = {
        shop: new mongoose.Types.ObjectId(shopId),
        items: [],
      } as ICartGroup;
      cart.groups.push(newGroup);
      group = newGroup;
    }
    // ================= FIND EXISTING ITEM =================
    const existing = group.items.find(
      (i) =>
        i.product.toString() === productId &&
        i.variant.toString() === variantId,
    );

    if (existing) {
      existing.quantity = quantity;
    } else {
      group.items.push({
        product: new mongoose.Types.ObjectId(productId),
        variant: new mongoose.Types.ObjectId(variantId),
        quantity,
      } as any);
    }
  }

  await cart.save();

  return cart;
};

export default {
  addToCart,
  getCart,
  guestCart,
  updateCartItem,
  removeCartItem,
  clearCart,
  mergeCart,
};
