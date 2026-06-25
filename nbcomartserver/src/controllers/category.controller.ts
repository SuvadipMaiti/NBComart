import { Request, Response } from 'express';
import Category from '../modules/category.model';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiError } from '../utils/apiError';
import { ApiResponse } from '../utils/apiResponse';
import {
  createCategorySchema,
  categoryQuerySchema,
} from '../validations/category.validation';
import { deleteFile } from '../middleware/upload.middleware';
import { SortOrder } from 'mongoose';
import { generateSlugId } from '../utils/generateSlugId';

//# ================= CREATE CATEGORY =================
export const createCategory = asyncHandler(
  async (req: Request, res: Response) => {
    if (req.user?.role !== 'admin') {
      throw new ApiError(403, 'Only admin can create category');
    }
    const files = req.files as Express.Multer.File[] | undefined;
    const images = files?.map((file) => file.filename) || [];
    const parsed = createCategorySchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues.map((e) => e.message).join(', '),
      );
    }
    const { name, isActive } = parsed.data;
    // safer username generation
    const categoryId = generateSlugId('nbc',name);
    const category = await Category.create({
      categoryId,
      name,
      isActive,
      images,
    });
    return res
      .status(201)
      .json(new ApiResponse(201, 'Category created', category));
  },
);

//# ================= GET ALL categories =================
export const getCategories = asyncHandler(
  async (req: Request, res: Response) => {
    const parsed = categoryQuerySchema.safeParse(req.query);

    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues.map((e) => e.message).join(', '),
      );
    }

    const { search, name, page, limit, sort } = parsed.data;

    const filter: Record<string, unknown> = {};

    // filter delete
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
    const categories = await Category.find(filter)
      .sort(sortOption)
      .skip(skip)
      .limit(safeLimit);
    const total = await Category.countDocuments(filter);
    // ================= RESPONSE =================

    return res.status(200).json(
      new ApiResponse(200, 'Categories fetched', {
        categories,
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

//# ================= UPDATE CATEGORY (admin ONLY) =================
export const updateCategory = asyncHandler(
  async (req: Request, res: Response) => {
    if (req.user?.role !== 'admin') {
      throw new ApiError(403, 'Only admin can update category');
    }
    const category = await Category.findById(req.params._id);
    if (!category) throw new ApiError(404, 'Category not found');
    const files = req.files as Express.Multer.File[] | undefined;

    // replace images if new uploaded
    if (files?.length) {
      category.images?.forEach((img) => deleteFile('categories', img));
      category.images = files.map((file) => file.filename);
    }

    const parsed = createCategorySchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues.map((e) => e.message).join(', '),
      );
    }
    Object.assign(category, parsed.data);
    await category.save();

    return res
      .status(200)
      .json(new ApiResponse(200, 'Category updated', category));
  },
);

//# ================= DELETE Category (admin ONLY) =================
export const deleteCategory = asyncHandler(
  async (req: Request, res: Response) => {
    if (req.user?.role !== 'admin') {
      throw new ApiError(403, 'Only admin can delete category');
    }

    const category = await Category.findById(req.params._id);
    if (!category) throw new ApiError(404, 'Category not found');

    // soft delete
    category.isDeleted = true;
    await category.save();

    return res.status(200).json(new ApiResponse(200, 'Category deleted', null));
  },
);

export default {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
};
