import { Request, Response } from 'express';
import ProductVariant from '../modules/productVariant.model';
import Product from '../modules/product.model';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiError } from '../utils/apiError';
import { ApiResponse } from '../utils/apiResponse';
import {
  createProductVariantSchema,
  productVariantQuerySchema,
} from '../validations/productVariant.validation';
import { deleteFile } from '../middleware/upload.middleware';
import { generateSlugId } from '../utils/generateSlugId';

//# ================= CREATE PRODUCT Variant (seller ONLY) =================
export const createProductVariant = asyncHandler(
  async (req: Request, res: Response) => {
    if (req.user?.role !== 'seller') {
      throw new ApiError(403, 'Only seller can create product variant');
    }
    const files = req.files as Express.Multer.File[] | undefined;
    const images = files?.map((file) => file.filename) || [];
    const parsed = createProductVariantSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues.map((e) => e.message).join(', '),
      );
    }
    const {
      sku,
      size,
      color,
      weight,
      unit,
      price,
      discountedPrice,
      variantDeliveryPrice,
      stock,
      maxOrderQuantity,
      isAvailable,
      productId,
    } = parsed.data;
    const ProductData = await Product.findOne({ productId: productId });
    if (!(req.user && req.user?._id) || !(ProductData && ProductData?._id)) {
      throw new ApiError(403, 'Open product page to create product variant');
    }
    // safer username generation
    const productVariantId = generateSlugId('nbpv',sku);
    const productVariant = await ProductVariant.create({
      productVariantId,
      product: ProductData?._id,
      sku,
      size,
      color,
      weight,
      unit,
      price,
      discountedPrice,
      variantDeliveryPrice,
      stock,
      maxOrderQuantity,
      isAvailable,
      images,
    });
    return res
      .status(201)
      .json(new ApiResponse(201, 'Product variant created', productVariant));
  },
);

//# ================= GET ALL PRODUCTVariantS =================
export const getProductVariants = asyncHandler(
  async (req: Request, res: Response) => {
    const parsed = productVariantQuerySchema.safeParse(req.query);

    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues.map((e) => e.message).join(', '),
      );
    }

    const { search, color, size, page, limit, sort } = parsed.data;

    const filter: any = {};
    // const filter: any = {
    //   isAvailable: true,
    // };
    // filter delete
    filter.isDeleted = false;

    if (search) filter.$text = { $search: search };
    if (color) filter.color = color;
    if (size) filter.size = size;

    const safeLimit = Math.min(limit, 100);
    const skip = (page - 1) * safeLimit;

    const sortKey = sort || '-createdAt';

    const sortOption: any = search
      ? { score: { $meta: 'textScore' } }
      : sortKey.startsWith('-')
      ? { [sortKey.slice(1)]: -1 }
      : { [sortKey]: 1 };

    const productVariants = await ProductVariant.find(
      filter,
      search ? { score: { $meta: 'textScore' } } : {},
    )
      .sort(sortOption)
      .skip(skip)
      .limit(safeLimit);

    const total = await ProductVariant.countDocuments(filter);

    return res.status(200).json(
      new ApiResponse(200, 'ProductVariants fetched', {
        productVariants,
        pagination: {
          total,
          page,
          limit: safeLimit,
          pages: Math.ceil(total / safeLimit),
        },
      }),
    );
  },
);

//# ================= GET SINGLE PRODUCT Variants BY productID =================
export const getProductVariantsByProductId = asyncHandler(
  async (req: Request, res: Response) => {
    const { productId } = req.params;
    const productData = await Product.findOne({ productId: productId });

    if (!productData) {
      throw new ApiError(404, 'Product not found');
    }
    const parsed = productVariantQuerySchema.safeParse(req.query);

    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues.map((e) => e.message).join(', '),
      );
    }

    const { search, color, size, page, limit, sort } = parsed.data;

    const filter: any = {};
    // const filter: any = {
    //   isAvailable: true,
    // };
    // filter delete
    filter.isDeleted = false;

    if (search) filter.$text = { $search: search };
    if (color) filter.color = color;
    if (size) filter.size = size;

    const safeLimit = Math.min(limit, 100);
    const skip = (page - 1) * safeLimit;

    const sortKey = sort || '-createdAt';

    const sortOption: any = search
      ? { score: { $meta: 'textScore' } }
      : sortKey.startsWith('-')
      ? { [sortKey.slice(1)]: -1 }
      : { [sortKey]: 1 };

    const productVariants = await ProductVariant.find(
      { product: productData._id, ...filter },
      search ? { score: { $meta: 'textScore' } } : {},
    )
      .sort(sortOption)
      .skip(skip)
      .limit(safeLimit);

    const total = await ProductVariant.countDocuments({
      product: productData._id,
      ...filter,
    });

    return res.status(200).json(
      new ApiResponse(200, 'ProductVariants fetched', {
        productVariants,
        pagination: {
          total,
          page,
          limit: safeLimit,
          pages: Math.ceil(total / safeLimit),
        },
      }),
    );
  },
);

//# ================= UPDATE PRODUCT Variant (seller ONLY) =================
export const updateProductVariant = asyncHandler(
  async (req: Request, res: Response) => {
    if (req.user?.role !== 'seller') {
      throw new ApiError(403, 'Only seller can update product Variant');
    }
    const productVariant = await ProductVariant.findById(req.params._id);
    if (!productVariant) throw new ApiError(404, 'Product Variant not found');
    const files = req.files as Express.Multer.File[] | undefined;

    // replace images if new uploaded
    if (files?.length) {
      productVariant.images?.forEach((img: any) =>
        deleteFile('productVariants', img),
      );
      productVariant.images = files.map((file) => file.filename);
    }
    const parsed = createProductVariantSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues.map((e) => e.message).join(', '),
      );
    }
    const { productId } = parsed.data;
    const productData = await Product.findOne({ productId: productId });
    if (!productData) {
      throw new ApiError(404, 'Product not found');
    }
    parsed.data.productId = productData?._id.toString();
    Object.assign(productVariant, parsed.data);
    await productVariant.save();

    return res
      .status(200)
      .json(new ApiResponse(200, 'Product Variant updated', productVariant));
  },
);

//# ================= DELETE PRODUCT Variant (seller ONLY) =================
export const deleteProductVariant = asyncHandler(
  async (req: Request, res: Response) => {
    if (req.user?.role !== 'seller') {
      throw new ApiError(403, 'Only seller can delete product Variant');
    }

    const productVariant = await ProductVariant.findById(req.params._id);
    if (!productVariant) throw new ApiError(404, 'Product Variant not found');
    productVariant.images?.forEach((img: any) => deleteFile('productVariants', img));

    // soft delete
    productVariant.isDeleted = true;
    await productVariant.save();
 

    return res
      .status(200)
      .json(new ApiResponse(200, 'Product Variant deleted', null));
  },
);

export default {
  getProductVariants,
  getProductVariantsByProductId,
  createProductVariant,
  updateProductVariant,
  deleteProductVariant,
};
