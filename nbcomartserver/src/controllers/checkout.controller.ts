import { Request, Response } from 'express';
import Cart from '../modules/cart.model';
import Order from '../modules/order.model';
import User from '../modules/user.model';
import ProductVariant from '../modules/productVariant.model';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/apiResponse';
import { ApiError } from '../utils/apiError';
import mongoose from 'mongoose';
import { generateSlugId } from '../utils/generateSlugId';

// ================= GET CHECKOUT =================
export const getCheckout = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?._id;
  const { shopId } = req.params;
  const userdata = await User.findById(userId);
  const cart = await Cart.findOne({
    user: userId,
  }).populate([
    {
      path: 'groups.shop',
    },
    {
      path: 'groups.items.product',
    },
    {
      path: 'groups.items.variant',
    },
  ]);

  if (!cart || !cart.groups.length) {
    throw new ApiError(400, 'Cart is empty');
  }
  const group = cart.groups.find(
    (item: any) => item?.shop?.shopId?.toString() === shopId?.toString(),
  );

  if (!group) {
    throw new ApiError(404, 'Shop checkout not found');
  }
  return res.json(
    new ApiResponse(200, 'Checkout fetched', {
      groups: [group],
      deliveryAddress: userdata?.deliveryAddress || '',
      deliveryLocation: userdata?.deliveryLocation || '',
      phone: userdata?.phone || '',
    }),
  );
});

// ================= PLACE ORDER =================
export const placeOrder = asyncHandler(async (req, res) => {
  const userId = req.user?._id;
  const { groups, deliveryAddress, deliveryLocation, phone, paymentMethod } = req.body;

  if (!groups?.length) {
    throw new ApiError(400, 'No order items found');
  }
  const finalPaymentMethod = paymentMethod || 'cod';

  let totalAmount = 0;

  const formattedGroups = groups.map((group: any) => {
    const items = group.items.map((item: any) => {
      const price = item.variant?.discountedPrice || item.variant?.price || 0;

      totalAmount += price * item.quantity;

      return {
        product: item.product?._id,
        variant: item.variant?._id,
        quantity: item.quantity,
        price,
      };
    });

    totalAmount += group.shop?.baseDeliveryCharge || 0;

    return {
      shop: new mongoose.Types.ObjectId(group.shop?._id),
      items,
      baseDeliveryCharge: group.shop?.baseDeliveryCharge || 0,
    };
  });
  const orderId = generateSlugId('nbo', deliveryAddress);
  const order = await Order.create({
    orderId,
    user: userId,
    shop: groups[0]?.shop,
    groups: formattedGroups,
    paymentMethod: finalPaymentMethod,
    deliveryAddress,
    deliveryLocation,
    phone,
    totalAmount,
    paymentStatus: 'pending',
    status: finalPaymentMethod === 'cod' ? 'confirmed' : 'pending',
  });

  if (finalPaymentMethod === 'cod') {
    for (const group of groups) {
      for (const item of group.items) {
        const variantId = item.variant?._id || item.variant;
        const updatedVariant = await ProductVariant.findOneAndUpdate(
          {
            _id: variantId,
            stock: { $gte: item.quantity },
          },
          {
            $inc: {
              stock: -item.quantity,
            },
          },
          {
            new: true,
          },
        );

        if (!updatedVariant) {
          throw new ApiError(
            400,
            `${item.variant?.name || 'Product'} is out of stock`,
          );
        }
      }
    }
    const orderedShopIds = groups.map((g: any) => g.shop._id);
    await Cart.findOneAndUpdate(
      { user: userId },
      {
        $pull: {
          groups: {
            shop: { $in: orderedShopIds },
          },
        },
      },
    );
  }

  return res.json(new ApiResponse(200, 'Order placed successfully', order));
});

// ================= EXPORT =================
export default {
  getCheckout,
  placeOrder,
};
