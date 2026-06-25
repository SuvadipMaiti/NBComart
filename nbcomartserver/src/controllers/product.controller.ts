import { Request, Response } from 'express';
import Product from '../modules/product.model';
import User from '../modules/user.model';
import Shop from '../modules/shop.model';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiError } from '../utils/apiError';
import { ApiResponse } from '../utils/apiResponse';
import {
  createProductSchema,
  productQuerySchema,
} from '../validations/product.validation';
import { deleteFile } from '../middleware/upload.middleware';
import { generateSlugId } from '../utils/generateSlugId';

//# ================= CREATE PRODUCT (seller ONLY) =================
export const createProduct = asyncHandler(
  async (req: Request, res: Response) => {
    if (req.user?.role !== 'seller') {
      throw new ApiError(403, 'Only seller can create product');
    }

    const parsed = createProductSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues.map((e) => e.message).join(', '),
      );
    }
    const { name, description, category, shop, isAvailable } = parsed.data;
    const ShopData = await Shop.findOne({ shopId: shop });
    if (!(req.user && req.user?._id) || !(ShopData && ShopData?._id)) {
      throw new ApiError(403, 'Open shop page to create product');
    }
    const owner = req.user?._id as string;
    const files = req.files as Express.Multer.File[] | undefined;
    const images = files?.map((file) => file.filename) || [];
    // safer username generation
    const productId = generateSlugId('nbp', name);
    const product = await Product.create({
      productId,
      name,
      description,
      category,
      images,
      owner,
      shop: ShopData?._id,
      isAvailable,
    });

    return res
      .status(201)
      .json(new ApiResponse(201, 'Product created', product));
  },
);

//# ================= GET ALL PRODUCTS =================
export const getProducts = asyncHandler(async (req: Request, res: Response) => {
  let userDeliveryLocation = null;
  if (req.user?._id) {
    const user = await User.findById(req.user._id).select('deliveryLocation');
    userDeliveryLocation = user?.deliveryLocation;
  }
  const parsed = productQuerySchema.safeParse(req.query);

  if (!parsed.success) {
    throw new ApiError(
      400,
      parsed.error.issues.map((e) => e.message).join(', '),
    );
  }

  const {
    search,
    category,
    page,
    limit,
    sort,
    minPrice,
    maxPrice,
    color,
    size,
    weight,
    unit,
  } = parsed.data;
  const safeLimit = Math.min(limit, 100);
  const skip = (page - 1) * safeLimit;

  // sorting
  let sortOption: any = {
    averageRating: -1,
    reviewCount: -1,
    createdAt: -1,
  };

  if (sort === 'name') {
    sortOption = { name: 1 };
  } else if (sort === '-name') {
    sortOption = { name: -1 };
  } else if (sort === 'createdAt') {
    sortOption = { createdAt: 1 };
  } else if (sort === '-createdAt') {
    sortOption = { createdAt: -1 };
  } else if (sort === 'priceLowToHigh') {
    sortOption = {
      'variants.0.price': 1,
    };
  } else if (sort === 'priceHighToLow') {
    sortOption = {
      'variants.0.price': -1,
    };
  } else if (sort === 'bestRated') {
    sortOption = {
      averageRating: -1,
      reviewCount: -1,
    };
  } else if (sort === 'mostReviewed') {
    sortOption = {
      reviewCount: -1,
      averageRating: -1,
    };
  }

  // split search words
  const searchWords = search?.trim().split(/\s+/).filter(Boolean);

  const pipeline: any[] = [
    {
      $match: {
        isDeleted: false,
      },
    },
  ];

  // ================= SHOP LOOKUP =================

  pipeline.push(
    {
      $lookup: {
        from: 'shops',
        localField: 'shop',
        foreignField: '_id',
        as: 'shop',
      },
    },

    {
      $unwind: '$shop',
    },

    {
      $match: {
        'shop.isActive': true,
      },
    },
  );

  // ================= DELIVERY FILTER (OPTIONAL USER) =================
  if (userDeliveryLocation) {
    pipeline.push({
      $match: {
        'shop.deliveryLocation': {
          $eq: userDeliveryLocation,
        },
      },
    });
  }

  // ================= CATEGORY LOOKUP =================

  pipeline.push(
    {
      $lookup: {
        from: 'categories',
        localField: 'category',
        foreignField: '_id',
        as: 'category',
      },
    },

    {
      $unwind: {
        path: '$category',
        preserveNullAndEmptyArrays: true,
      },
    },
  );
  // ================= CATEGORY FILTER =================
  if (category && category !== 'all') {
    pipeline.push({
      $match: {
        'category.categoryId': category,
      },
    });
  }
  // ================= VARIANT LOOKUP =================

  pipeline.push({
    $lookup: {
      from: 'productvariants',

      let: {
        productId: '$_id',
      },

      pipeline: [
        // ================= PRODUCT MATCH =================

        {
          $match: {
            $expr: {
              $eq: ['$product', '$$productId'],
            },

            isAvailable: true,
          },
        },

        // ================= PRICE FILTER =================

        ...(minPrice || maxPrice
          ? [
              {
                $match: {
                  price: {
                    ...(minPrice
                      ? {
                          $gte: Number(minPrice),
                        }
                      : {}),

                    ...(maxPrice
                      ? {
                          $lte: Number(maxPrice),
                        }
                      : {}),
                  },
                },
              },
            ]
          : []),

        // ================= COLOR FILTER =================

        ...(color
          ? [
              {
                $match: {
                  color: {
                    $regex: color.trim(),
                    $options: 'i',
                  },
                },
              },
            ]
          : []),

        // ================= SIZE FILTER =================

        ...(size
          ? [
              {
                $match: {
                  size: {
                    $regex: `^${size.trim()}$`,
                    $options: 'i',
                  },
                },
              },
            ]
          : []),

        // ================= WEIGHT FILTER =================

        ...(weight
          ? [
              {
                $match: {
                  weight: Number(weight),
                },
              },
            ]
          : []),

        // ================= UNIT FILTER =================

        ...(unit
          ? [
              {
                $match: {
                  unit: {
                    $regex: `^${unit.trim()}$`,
                    $options: 'i',
                  },
                },
              },
            ]
          : []),

        // ================= SORT =================

        {
          $sort: {
            price: 1,
          },
        },
      ],

      as: 'variants',
    },
  });

  // REMOVE PRODUCTS WITHOUT MATCHED VARIANTS
  pipeline.push({
    $match: {
      variants: {
        $ne: [],
      },
    },
  });

  // ================= GLOBAL SEARCH =================

  if (searchWords?.length) {
    pipeline.push({
      $match: {
        $and: searchWords.map((word) => {
          const numericWord = Number(word);

          const regexCondition = {
            $regex: word,
            $options: 'i',
          };

          return {
            $or: [
              // product
              {
                name: regexCondition,
              },

              {
                description: regexCondition,
              },

              {
                productId: regexCondition,
              },

              // shop
              {
                'shop.name': regexCondition,
              },

              {
                'shop.deliveryLocation': regexCondition,
              },

              // category
              {
                'category.name': regexCondition,
              },

              // variants
              {
                'variants.color': regexCondition,
              },

              {
                'variants.size': regexCondition,
              },

              {
                'variants.sku': regexCondition,
              },

              // variant price
              ...(!isNaN(numericWord)
                ? [
                    {
                      'variants.price': numericWord,
                    },

                    {
                      'variants.discountedPrice': numericWord,
                    },
                  ]
                : []),
            ],
          };
        }),
      },
    });
  }

  // ================= SORT =================

  pipeline.push({
    $sort: sortOption,
  });

  // ================= TOTAL COUNT =================

  const totalPipeline = pipeline.map((stage) => ({
    ...stage,
  }));

  const totalAgg = await Product.aggregate([
    ...totalPipeline,

    {
      $count: 'total',
    },
  ]);

  const total = totalAgg[0]?.total || 0;

  // ================= PAGINATION =================

  pipeline.push(
    {
      $skip: skip,
    },

    {
      $limit: safeLimit,
    },
  );

  // ================= FETCH PRODUCTS =================

  const products = await Product.aggregate(pipeline);

  // ================= FORMAT RESPONSE =================
  const formattedProducts = products.map((product: any) => {
    const defaultVariant = product.variants?.[0] || null;

    return {
      _id: product._id,

      productId: product.productId,

      name: product.name,

      description: product.description,

      averageRating: product?.averageRating || 0,

      reviewCount: product.reviewCount || 0,

      images: product.images || [],

      category: product.category
        ? {
            _id: product.category._id,
            name: product.category.name,
          }
        : null,

      shop: product.shop
        ? {
            _id: product.shop._id,

            name: product.shop.name,

            images: product.shop.images,

            deliveryLocation: product.shop.deliveryLocation,

            isDeliveryAvailable: product.shop.isDeliveryAvailable,
          }
        : null,

      variant: defaultVariant
        ? {
            _id: defaultVariant._id,
            productVariantId: defaultVariant.productVariantId,

            sku: defaultVariant.sku,

            name: `${defaultVariant.color || ''} ${
              defaultVariant.size || ''
            }`.trim(),

            color: defaultVariant.color,

            size: defaultVariant.size,

            price: defaultVariant.price,

            discountedPrice: defaultVariant.discountedPrice,

            stock: defaultVariant.stock,

            images: defaultVariant.images || [],
          }
        : null,

      createdAt: product.createdAt,

      updatedAt: product.updatedAt,
    };
  });

  return res.status(200).json(
    new ApiResponse(200, 'Products fetched', {
      products: formattedProducts,

      pagination: {
        total,
        page,
        limit: safeLimit,
        pages: Math.ceil(total / safeLimit),
      },
    }),
  );
});

//# ================= GET SINGLE PRODUCT BY PRODUCTID =================
export const getProductByProductId = asyncHandler(
  async (req: Request, res: Response) => {
    const product = await Product.findOne({
      productId: req.params.productId,
      isDeleted: false,
    })
      .populate('category', 'categoryId name')
      .populate('shop', 'shopId name images deliveryLocation')
      .populate({
        path: 'variants',
        match: { isDeleted: false },
      })
      .lean({ virtuals: true });
    if (!product) throw new ApiError(404, 'Product not found');

    return res
      .status(200)
      .json(new ApiResponse(200, 'Product fetched', product));
  },
);

//# ================= GET SINGLE PRODUCT BY SHOPID =================
export const getProductsByShopId = asyncHandler(
  async (req: Request, res: Response) => {
    const { shopId } = req.params;

    const shopData = await Shop.findOne({ shopId });

    if (!shopData) {
      throw new ApiError(404, 'Shop not found');
    }

    const parsed = productQuerySchema.safeParse(req.query);

    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues.map((e) => e.message).join(', '),
      );
    }

    const { search, category, page, limit, sort } = parsed.data;

    const safeLimit = Math.min(limit, 100);
    const skip = (page - 1) * safeLimit;

    // ================= SORT =================

    let sortOption: any = {
      averageRating: -1,
      reviewCount: -1,
      createdAt: -1,
    };

    if (sort === 'name') {
      sortOption = { name: 1 };
    } else if (sort === '-name') {
      sortOption = { name: -1 };
    } else if (sort === 'createdAt') {
      sortOption = { createdAt: 1 };
    } else if (sort === '-createdAt') {
      sortOption = { createdAt: -1 };
    } else if (sort === 'priceLowToHigh') {
      sortOption = {
        minPrice: 1,
      };
    } else if (sort === 'priceHighToLow') {
      sortOption = {
        minPrice: -1,
      };
    } else if (sort === 'bestRated') {
      sortOption = {
        averageRating: -1,
        reviewCount: -1,
      };
    } else if (sort === 'mostReviewed') {
      sortOption = {
        reviewCount: -1,
        averageRating: -1,
      };
    }

    // ================= PIPELINE =================

    const pipeline: any[] = [
      // PRODUCT FILTER
      {
        $match: {
          shop: shopData._id,
          isDeleted: false,
          ...(category
            ? {
                category,
              }
            : {}),
        },
      },

      // CATEGORY
      {
        $lookup: {
          from: 'categories',
          localField: 'category',
          foreignField: '_id',
          as: 'category',
        },
      },

      {
        $unwind: {
          path: '$category',
          preserveNullAndEmptyArrays: true,
        },
      },

      // SHOP
      {
        $lookup: {
          from: 'shops',
          localField: 'shop',
          foreignField: '_id',
          as: 'shop',
        },
      },

      {
        $unwind: {
          path: '$shop',
          preserveNullAndEmptyArrays: true,
        },
      },

      // VARIANTS
      {
        $lookup: {
          from: 'productvariants',
          localField: '_id',
          foreignField: 'product',
          as: 'variants',
        },
      },

      // ONLY PRODUCTS WITH VALID PRICE VARIANTS
      // {
      //   $match: {
      //     variants: {
      //       $elemMatch: {
      //         price: {
      //           $gt: 0,
      //         },
      //       },
      //     },
      //   },
      // },

      // MIN PRICE
      {
        $addFields: {
          minPrice: {
            $min: '$variants.price',
          },
        },
      },
    ];

    // ================= SEARCH =================

    if (search?.trim()) {
      const regex = {
        $regex: search.trim(),
        $options: 'i',
      };

      const numberSearch = Number(search);

      pipeline.push({
        $match: {
          $or: [
            // PRODUCT
            { name: regex },
            { description: regex },
            { productId: regex },

            // SHOP
            { 'shop.name': regex },
            { 'shop.deliveryLocation': regex },

            // CATEGORY
            { 'category.name': regex },

            // VARIANTS
            { 'variants.sku': regex },
            { 'variants.color': regex },
            { 'variants.size': regex },

            // PRICE SEARCH
            ...(!isNaN(numberSearch)
              ? [
                  {
                    variants: {
                      $elemMatch: {
                        price: numberSearch,
                      },
                    },
                  },

                  {
                    variants: {
                      $elemMatch: {
                        discountedPrice: numberSearch,
                      },
                    },
                  },
                ]
              : []),
          ],
        },
      });
    }

    // ================= SORT =================

    pipeline.push({
      $sort: sortOption,
    });

    // ================= TOTAL =================

    const totalResult = await Product.aggregate([
      ...pipeline,

      {
        $count: 'total',
      },
    ]);

    const total = totalResult[0]?.total || 0;

    // ================= PAGINATION =================

    pipeline.push(
      {
        $skip: skip,
      },

      {
        $limit: safeLimit,
      },
    );

    // ================= FETCH =================

    const products = await Product.aggregate(pipeline);
    return res.status(200).json(
      new ApiResponse(200, 'Products fetched', {
        products,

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

//# ================= UPDATE PRODUCT (seller ONLY) =================
export const updateProduct = asyncHandler(
  async (req: Request, res: Response) => {
    if (req.user?.role !== 'seller') {
      throw new ApiError(403, 'Only seller can update product');
    }
    const product = await Product.findById(req.params._id);
    if (!product) throw new ApiError(404, 'Product not found');

    const files = req.files as Express.Multer.File[] | undefined;

    // replace images if new uploaded
    if (files?.length) {
      product.images?.forEach((img) => deleteFile('products', img));
      product.images = files.map((file) => file.filename);
    }

    const parsed = createProductSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues.map((e) => e.message).join(', '),
      );
    }
    const { shop } = parsed.data;
    const shopData = await Shop.findOne({ shopId: shop });
    if (!shopData) {
      throw new ApiError(404, 'Shop not found');
    }
    parsed.data.shop = shopData?._id.toString();
    Object.assign(product, parsed.data);
    await product.save();

    return res
      .status(200)
      .json(new ApiResponse(200, 'Product updated', product));
  },
);

//# ================= DELETE PRODUCT (seller ONLY) =================
export const deleteProduct = asyncHandler(
  async (req: Request, res: Response) => {
    if (req.user?.role !== 'seller') {
      throw new ApiError(403, 'Only seller can delete product');
    }
    const product = await Product.findById(req.params._id);
    if (!product) throw new ApiError(404, 'Product not found');

    product.images?.forEach((img) => deleteFile('products', img));

    // soft delete
    product.isDeleted = true;
    await product.save();

    return res.status(200).json(new ApiResponse(200, 'Product deleted', null));
  },
);

export default {
  getProducts,
  getProductByProductId,
  getProductsByShopId,
  createProduct,
  updateProduct,
  deleteProduct,
};
