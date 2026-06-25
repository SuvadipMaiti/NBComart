import { Request, Response } from 'express';
import Slider from '../modules/slider.model';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiError } from '../utils/apiError';
import { ApiResponse } from '../utils/apiResponse';
import {
  createSliderSchema,
  sliderQuerySchema,
} from '../validations/slider.validation';
import { deleteFile } from '../middleware/upload.middleware';
import { SortOrder } from 'mongoose';
import { generateSlugId } from '../utils/generateSlugId';

//# ================= CREATE SLIDER =================
export const createSlider = asyncHandler(
  async (req: Request, res: Response) => {
    if (req.user?.role !== 'admin') {
      throw new ApiError(403, 'Only admin can create slider');
    }
    const files = req.files as Express.Multer.File[] | undefined;
    const images = files?.map((file) => file.filename) || [];
    const parsed = createSliderSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues.map((e) => e.message).join(', '),
      );
    }
    const { title, description, isActive } = parsed.data;
    // safer username generation
    const sliderId = generateSlugId('nbsl',title);
    const slider = await Slider.create({
      sliderId,
      title,
      description,
      isActive,
      images,
    });
    return res
      .status(201)
      .json(new ApiResponse(201, 'Slider created', slider));
  },
);

//# ================= GET ALL sliders =================
export const getSliders = asyncHandler(
  async (req: Request, res: Response) => {
    const parsed = sliderQuerySchema.safeParse(req.query);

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
    const sliders = await Slider.find(filter)
      .sort(sortOption)
      .skip(skip)
      .limit(safeLimit);
    const total = await Slider.countDocuments(filter);
    // ================= RESPONSE =================

    return res.status(200).json(
      new ApiResponse(200, 'Sliders fetched', {
        sliders,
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

//# ================= UPDATE SLIDER (admin ONLY) =================
export const updateSlider = asyncHandler(
  async (req: Request, res: Response) => {
    if (req.user?.role !== 'admin') {
      throw new ApiError(403, 'Only admin can update slider');
    }
    const slider = await Slider.findById(req.params._id);
    if (!slider) throw new ApiError(404, 'Slider not found');
    const files = req.files as Express.Multer.File[] | undefined;

    // replace images if new uploaded
    if (files?.length) {
      slider.images?.forEach((img) => deleteFile('sliders', img));
      slider.images = files.map((file) => file.filename);
    }

    const parsed = createSliderSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues.map((e) => e.message).join(', '),
      );
    }
    Object.assign(slider, parsed.data);
    await slider.save();

    return res
      .status(200)
      .json(new ApiResponse(200, 'Slider updated', slider));
  },
);

//# ================= DELETE Slider (admin ONLY) =================
export const deleteSlider = asyncHandler(
  async (req: Request, res: Response) => {
    if (req.user?.role !== 'admin') {
      throw new ApiError(403, 'Only admin can delete slider');
    }

    const slider = await Slider.findById(req.params._id);
    if (!slider) throw new ApiError(404, 'Slider not found');

    // soft delete
    slider.isDeleted = true;
    await slider.save();

    return res.status(200).json(new ApiResponse(200, 'Slider deleted', null));
  },
);

export default {
  getSliders,
  createSlider,
  updateSlider,
  deleteSlider,
};
