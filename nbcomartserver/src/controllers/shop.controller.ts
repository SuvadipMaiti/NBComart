import { Request, Response } from 'express';
import Shop from '../modules/shop.model';
import Product from '../modules/product.model';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiError } from '../utils/apiError';
import { ApiResponse } from '../utils/apiResponse';
import {
  createShopSchema,
  shopQuerySchema,
} from '../validations/shop.validation';
import User from '../modules/user.model';
import { SortOrder } from 'mongoose';
import { deleteFile } from '../middleware/upload.middleware';
import { generateSlugId } from '../utils/generateSlugId';

//# ================= CREATE SHOP =================
export const createShop = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user || !['seller'].includes(req.user.role)) {
    throw new ApiError(403, 'Not allowed to create shop');
  }
  const user = await User.findById(req.user._id);
  if (!user) {
    throw new ApiError(404, 'User not found');
  }
  // Check if user already has a shop
  const existingShop = await Shop.findOne({
    owner: user._id,
    isDeleted: false,
  });

  if (existingShop) {
    throw new ApiError(400, 'You can create only one shop');
  }

  const parsed = createShopSchema.safeParse(req.body);
  if (!parsed.success) {
    throw new ApiError(
      400,
      parsed.error.issues.map((e) => e.message).join(', '),
    );
  }

  const {
    name,
    description,
    phone,
    baseDeliveryCharge,
    deliveryLocation,
    isDeliveryAvailable,
    isActive,
  } = parsed.data;

  const files = req.files as Express.Multer.File[] | undefined;
  const images = files?.map((file) => file.filename) || [];

  // safer username generation
  const shopId = generateSlugId('nbs', name);

  const shop = await Shop.create({
    shopId,
    name,
    description,
    phone,
    owner: user?._id,
    email: user?.email,
    baseDeliveryCharge,
    deliveryLocation,
    isDeliveryAvailable,
    isActive,
    images,
  });
  return res.status(201).json(new ApiResponse(201, 'Shop created', shop));
});

//# ================= UPDATE SHOP (FIXED) =================
export const updateShop = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user || !['seller'].includes(req.user.role)) {
    throw new ApiError(403, 'Not allowed');
  }
  const shop = await Shop.findById(req.params._id);
  if (!shop) throw new ApiError(404, 'Shop not found');
  const user = await User.findById(req.user?._id);
  if (!user) {
    throw new ApiError(404, 'User not found');
  }
  const parsed = createShopSchema.safeParse(req.body);
  if (!parsed.success) {
    throw new ApiError(
      400,
      parsed.error.issues.map((e) => e.message).join(', '),
    );
  }
  const {
    name,
    description,
    phone,
    baseDeliveryCharge,
    deliveryLocation,
    isDeliveryAvailable,
    isActive,
  } = parsed.data;

  const files = req.files as Express.Multer.File[] | undefined;

  // replace images if new uploaded
  if (files?.length) {
    shop.images?.forEach((img) => deleteFile('shops', img));
    shop.images = files.map((file) => file.filename);
  }

  // ================= BASIC INFO =================
  if (name !== undefined) shop.name = name;
  if (description !== undefined) shop.description = description;
  if (phone !== undefined) shop.phone = phone;

  if (isActive !== undefined) {
    shop.isActive = isActive;
  }

  // ================= DELIVERY CONFIG =================
  if (baseDeliveryCharge !== undefined)
    shop.baseDeliveryCharge = baseDeliveryCharge;
  if (deliveryLocation !== undefined) shop.deliveryLocation = deliveryLocation;
  if (isDeliveryAvailable !== undefined)
    shop.isDeliveryAvailable = isDeliveryAvailable;

  await shop.save();
  return res.status(200).json(new ApiResponse(200, 'Shop updated', shop));
});

//# ================= DELETE SHOP =================
export const deleteShop = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user || !['seller'].includes(req.user.role)) {
    throw new ApiError(403, 'Not allowed');
  }

  const shop = await Shop.findById(req.params._id);
  if (!shop) throw new ApiError(404, 'Shop not found');

  // soft delete
  shop.isDeleted = true;
  await shop.save();

  return res.status(200).json(new ApiResponse(200, 'Shop deleted', null));
});

//# ================= GET ALL SHOPS =================
export const getShops = asyncHandler(async (req: Request, res: Response) => {
  const parsed = shopQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    throw new ApiError(
      400,
      parsed.error.issues.map((e) => e.message).join(', '),
    );
  }
  const { search, name, page, limit, sort } = parsed.data;

  const filter: Record<string, unknown> = {};

  // FILTER DELETED
  filter.isDeleted = false;

  // ================= SEARCH =================

  if (search?.trim()) {
    filter.name = {
      $regex: search.trim(),
      $options: 'i',
    };
  }

  // ================= NAME =================

  if (name?.trim()) {
    filter.name = {
      $regex: `^${name.trim()}$`,
      $options: 'i',
    };
  }

  // ================= PAGINATION =================

  const safeLimit = Math.min(limit, 100);

  const skip = (page - 1) * safeLimit;

  // ================= SORT =================
  const sortKey = sort || '-createdAt';
  const sortOption: Record<string, SortOrder> = sortKey.startsWith('-')
    ? {
        [sortKey.slice(1)]: -1,
      }
    : {
        [sortKey]: 1,
      };
  // ================= QUERY =================
  const shops = await Shop.find(filter)
    .populate('owner', 'name avatar')
    .sort(sortOption)
    .skip(skip)
    .limit(safeLimit);
  const total = await Shop.countDocuments(filter);
  // ================= RESPONSE =================

  return res.status(200).json(
    new ApiResponse(200, 'Shops fetched', {
      shops,
      pagination: {
        total,
        page,
        limit: safeLimit,
        pages: Math.ceil(total / safeLimit) || 1,
      },
    }),
  );
});

//# ================= GET MY SHOPS =================
export const getMyShops = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user?._id) {
    throw new ApiError(403, 'Not allowed');
  }

  const parsed = shopQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    throw new ApiError(
      400,
      parsed.error.issues.map((e) => e.message).join(', '),
    );
  }
  const { search, name, page, limit, sort } = parsed.data;

  const filter: Record<string, unknown> = {};

  // FILTER DELETED
  filter.isDeleted = false;

  // FILTER BY USER ID
  filter.owner = req.user?._id;

  // ================= SEARCH =================

  if (search?.trim()) {
    filter.name = {
      $regex: search.trim(),
      $options: 'i',
    };
  }

  // ================= NAME =================

  if (name?.trim()) {
    filter.name = {
      $regex: `^${name.trim()}$`,
      $options: 'i',
    };
  }

  // ================= PAGINATION =================

  const safeLimit = Math.min(limit, 100);

  const skip = (page - 1) * safeLimit;

  // ================= SORT =================
  const sortKey = sort || '-createdAt';
  const sortOption: Record<string, SortOrder> = sortKey.startsWith('-')
    ? {
        [sortKey.slice(1)]: -1,
      }
    : {
        [sortKey]: 1,
      };
  // ================= QUERY =================
  const shops = await Shop.find(filter)
    .populate('owner', 'name avatar')
    .sort(sortOption)
    .skip(skip)
    .limit(safeLimit);
  const total = await Shop.countDocuments(filter);
  // ================= RESPONSE =================
  return res.status(200).json(
    new ApiResponse(200, 'Shops fetched', {
      shops,
      pagination: {
        total,
        page,
        limit: safeLimit,
        pages: Math.ceil(total / safeLimit) || 1,
      },
    }),
  );
});

//# ================= GET SHOP BY ID =================
export const getShopByShopId = asyncHandler(async (req, res: Response) => {
  const shop = await Shop.findOne({
    isDeleted: false,
    shopId: req.params.shopId,
  }).populate('owner', '_id name username avatar email phone');

  if (!shop) throw new ApiError(404, 'Shop not found');

  return res.status(200).json(new ApiResponse(200, 'Shop fetched', shop));
});

export default {
  createShop,
  updateShop,
  deleteShop,
  getShops,
  getMyShops,
  getShopByShopId,
};
