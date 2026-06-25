import { Request, Response } from 'express';

import Product from '../modules/product.model';
import Shop from '../modules/shop.model';
import Joke from '../modules/joke.model';
import Job from '../modules/job.model';

import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/apiResponse';

//# ================= PRODUCT SITEMAP =================
export const getProducts = asyncHandler(
  async (req: Request, res: Response) => {
    const products = await Product.aggregate([
      {
        $match: {
          isDeleted: false,
        },
      },

      {
        $lookup: {
          from: 'productvariants',
          let: {
            productId: '$_id',
          },
          pipeline: [
            {
              $match: {
                $expr: {
                  $eq: ['$product', '$$productId'],
                },
                isAvailable: true,
              },
            },

            {
              $project: {
                _id: 0,
                productVariantId: 1,
                updatedAt: 1,
                createdAt: 1,
              },
            },
          ],
          as: 'variants',
        },
      },

      {
        $project: {
          _id: 0,
          productId: 1,
          createdAt: 1,
          updatedAt: 1,
          variants: 1,
        },
      },
    ]);

    return res.status(200).json(
      new ApiResponse(200, 'Product sitemap fetched', {
        products,
      }),
    );
  },
);

//# ================= SHOP SITEMAP =================
export const getShops = asyncHandler(
  async (req: Request, res: Response) => {
    const shops = await Shop.find(
      {
        isDeleted: false,
        isActive: true,
      },
      {
        _id: 0,
        shopId: 1,
        updatedAt: 1,
      },
    ).lean();

    return res.status(200).json(
      new ApiResponse(200, 'Shop sitemap fetched', {
        shops,
      }),
    );
  },
);

//# ================= JOKE SITEMAP =================
export const getJokes = asyncHandler(
  async (req: Request, res: Response) => {
    const jokes = await Joke.find(
      { isActive: true },
      {
        topicId: 1,
        createdAt: 1,
        updatedAt: 1,
      }
    ).lean();
    return res.status(200).json(
      new ApiResponse(200, 'Jokes sitemap fetched', {
        jokes,
      })
    );
  }
);

//# ================= JOB SITEMAP =================
export const getJobs = asyncHandler(
  async (req: Request, res: Response) => {
    const jobs = await Job.find(
      { isActive: true },
      {
        listingId: 1,
        createdAt: 1,
        updatedAt: 1,
      }
    ).lean();
    return res.status(200).json(
      new ApiResponse(200, 'Jobs sitemap fetched', {
        jobs,
      })
    );
  }
);

export default {
  getProducts,
  getShops,
  getJokes,
  getJobs,
};