import { Request, Response } from 'express';
import DeliveryLocation from '../modules/deliveryLocation.model';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiError } from '../utils/apiError';
import { ApiResponse } from '../utils/apiResponse';
import {
  createDeliveryLocationSchema,
  deliveryLocationQuerySchema,
} from '../validations/deliveryLocation.validation';
import { SortOrder } from 'mongoose';
import { generateSlugId } from '../utils/generateSlugId';

//# ================= CREATE DELIVERY LOCATION =================
export const createDeliveryLocation = asyncHandler(
  async (req: Request, res: Response) => {
    if (req.user?.role !== 'admin') {
      throw new ApiError(403, 'Only admin can create delivery location');
    }
    const parsed = createDeliveryLocationSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues.map((e) => e.message).join(', '),
      );
    }
    const { title, isActive } = parsed.data;
    // safer username generation
    const deliveryLocationId = generateSlugId('nbdl',title);
    const deliverylocation = await DeliveryLocation.create({
      deliveryLocationId,
      title,
      isActive,
    });
    return res
      .status(201)
      .json(new ApiResponse(201, 'Delivery Location created', deliverylocation));
  },
);

//# ================= GET ALL delivery locations =================
export const getDeliveryLocations = asyncHandler(
  async (req: Request, res: Response) => {
    const parsed = deliveryLocationQuerySchema.safeParse(req.query);

    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues.map((e) => e.message).join(', '),
      );
    }

    const { search, title, page, limit, sort } = parsed.data;

    const filter: Record<string, unknown> = {};

    // filter delete
    filter.isDeleted = false;

    // ================= SEARCH =================

    if (search?.trim()) {
      filter.title = {
        $regex: search.trim(),
        $options: 'i',
      };
    }

    // ================= TITLE =================

    if (title?.trim()) {
      filter.title = {
        $regex: `^${title.trim()}$`,
        $options: 'i',
      };
    }

    // ================= PAGINATION =================

    const safeLimit = Math.min(limit, 100000);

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
    const deliveryLocations = await DeliveryLocation.find(filter)
      .sort(sortOption)
      .skip(skip)
      .limit(safeLimit);
    const total = await DeliveryLocation.countDocuments(filter);
    // ================= RESPONSE =================

    return res.status(200).json(
      new ApiResponse(200, 'Delivery Locations fetched', {
        deliveryLocations,
        pagination: {
          total,
          page,
          limit: safeLimit,
          pages: Math.ceil(total / safeLimit) || 1,
        },
      }),
    );
  },
);

//# ================= UPDATE Delivery Location (admin ONLY) =================
export const updateDeliveryLocation = asyncHandler(
  async (req: Request, res: Response) => {
    if (req.user?.role !== 'admin') {
      throw new ApiError(403, 'Only admin can update Delivery Location');
    }
    const deliveryLocation = await DeliveryLocation.findById(req.params._id);
    if (!deliveryLocation) throw new ApiError(404, 'Delivery Location not found');

    const parsed = createDeliveryLocationSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues.map((e) => e.message).join(', '),
      );
    }
    Object.assign(deliveryLocation, parsed.data);
    await deliveryLocation.save();

    return res
      .status(200)
      .json(new ApiResponse(200, 'Delivery Location updated', deliveryLocation));
  },
);

//# ================= DELETE Delivery Location (admin ONLY) =================
export const deleteDeliveryLocation = asyncHandler(
  async (req: Request, res: Response) => {
    if (req.user?.role !== 'admin') {
      throw new ApiError(403, 'Only admin can delete Delivery Location');
    }

    const deliveryLocation = await DeliveryLocation.findById(req.params._id);
    if (!deliveryLocation) throw new ApiError(404, 'DeliveryLocation not found');

    // soft delete
    deliveryLocation.isDeleted = true;
    await deliveryLocation.save();

    return res.status(200).json(new ApiResponse(200, 'Delivery Location deleted', null));
  },
);

export default {
  getDeliveryLocations,
  createDeliveryLocation,
  updateDeliveryLocation,
  deleteDeliveryLocation,
};
