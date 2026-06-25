import { Request, Response } from 'express';
import Order from '../modules/order.model';
import Shop from '../modules/shop.model';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/apiResponse';
import { ApiError } from '../utils/apiError';
import {
  orderQuerySchema,
  updateOrderStatusSchema,
} from '../validations/order.validation';

// ================= GET ORDERS MINE =================
export const getOrdersMine = asyncHandler(
  async (req: Request, res: Response) => {
    if (!req.user?._id) {
      throw new ApiError(401, 'Please login first');
    }

    const userId = req.user._id;

    // ================= VALIDATION =================
    const parsed = orderQuerySchema.safeParse(req.query);

    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues.map((e) => e.message).join(', '),
      );
    }

    const { search, page, limit, sort } = parsed.data;

    const safeLimit = Math.min(limit, 100);
    const skip = (page - 1) * safeLimit;

    // ================= BASE FILTER =================
    const filter: Record<string, any> = {
      user: userId,
    };

    // ================= SEARCH =================
    if (search?.trim()) {
      const s = search.trim();
      const numeric = Number(s);

      filter.$or = [
        {
          orderId: { $regex: s, $options: 'i' },
        },
        {
          deliveryAddress: { $regex: s, $options: 'i' },
        },
        {
          deliveryLocation: { $regex: s, $options: 'i' },
        },
        {
          phone: { $regex: s, $options: 'i' },
        },
        ...(isNaN(numeric)
          ? []
          : [
              {
                totalAmount: numeric,
              },
            ]),
      ];
    }

    // ================= STATUS FILTER =================
    if (sort) {
      filter.status = sort;
    }

    // ================= SORT =================
    const sortOption: any = {
      createdAt: -1,
    };

    // ================= QUERY =================
    const orders = await Order.find(filter)
      .populate('user')
      .populate('shop')
      .populate('groups.shop')
      .populate('groups.items.product')
      .populate('groups.items.variant')
      .sort(sortOption)
      .skip(skip)
      .limit(safeLimit);

    // ================= TOTAL =================
    const total = await Order.countDocuments(filter);

    // ================= RESPONSE =================
    return res.status(200).json(
      new ApiResponse(200, 'Orders fetched', {
        orders,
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

// ================= GET ORDERS MY SHOP =================
export const getMyShopOrders = asyncHandler(
  async (req: Request, res: Response) => {
    if (!req.user?._id) {
      throw new ApiError(401, 'Please login first');
    }

    const userId = req.user._id;

    // ================= GET USER SHOPS =================
    const shops = await Shop.find({ owner: userId }).select('_id');

    if (!shops || shops.length === 0) {
      throw new ApiError(404, 'Shop not found');
    }

    const shopIds = shops.map((shop) => shop._id);

    // ================= VALIDATION =================
    const parsed = orderQuerySchema.safeParse(req.query);

    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues.map((e) => e.message).join(', '),
      );
    }

    const { search, page, limit, sort } = parsed.data;

    const safeLimit = Math.min(limit, 100);
    const skip = (page - 1) * safeLimit;

    // ================= BASE FILTER =================
    const filter: Record<string, any> = {
      shop: { $in: shopIds },
    };

    // ================= SEARCH =================
    if (search?.trim()) {
      const s = search.trim();
      const numeric = Number(s);

      filter.$or = [
        {
          orderId: { $regex: s, $options: 'i' },
        },
        {
          deliveryAddress: { $regex: s, $options: 'i' },
        },
        {
          deliveryLocation: { $regex: s, $options: 'i' },
        },
        {
          phone: { $regex: s, $options: 'i' },
        },
        ...(isNaN(numeric)
          ? []
          : [
              {
                totalAmount: numeric,
              },
            ]),
      ];
    }

    // ================= STATUS FILTER =================
    if (sort) {
      filter.status = sort;
    }

    // ================= SORT =================
    const sortOption: any = {
      createdAt: -1,
    };

    // ================= QUERY =================
    const orders = await Order.find(filter)
      .populate('user')
      .populate('shop')
      .populate('groups.shop')
      .populate('groups.items.product')
      .populate('groups.items.variant')
      .sort(sortOption)
      .skip(skip)
      .limit(safeLimit);

    // ================= TOTAL =================
    const total = await Order.countDocuments(filter);

    // ================= RESPONSE =================
    return res.status(200).json(
      new ApiResponse(200, 'Orders fetched', {
        orders,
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

// ================= GET ORDER BY orderId =================
export const getOrderByOrderId = asyncHandler(
  async (req: Request, res: Response) => {
    if (!req.user?._id) {
      throw new ApiError(401, 'Please login first');
    }
    const { orderId } = req.params;

    const order = await Order.findOne({
      orderId: orderId,
    })
      .populate('user')
      .populate('shop')
      .populate('groups.shop')
      .populate('groups.items.product')
      .populate('groups.items.variant');

    if (!order) {
      throw new ApiError(404, 'Order not found');
    }

    return res.json(new ApiResponse(200, 'Order fetched', order));
  },
);

//# ================= update order status =================
export const updateOrderStatus = asyncHandler(
  async (req: Request, res: Response) => {
    if (!req.user?._id) {
      throw new ApiError(403, 'Please login first');
    }

    const parsed = updateOrderStatusSchema.safeParse(req.body);

    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues.map((e) => e.message).join(', '),
      );
    }
    const { orderId, status } = parsed.data;
    let paymentStatus = 'pending';
    if(status === 'delivered'){
      paymentStatus = 'paid';
    }else if(status === 'refunded'){
      paymentStatus = 'refunded';
    }else if(status === 'replaced'){
      paymentStatus = 'paid';
    }else if(status === 'cancelled'){
      paymentStatus = 'failed';
    }
    console.log(status,paymentStatus);
    // ================= update ORDER status =================
    const order = await Order.updateOne(
      {
        _id: orderId,
      },
      {
        $set: { status, paymentStatus },
      },
    );
    return res
      .status(200)
      .json(new ApiResponse(200, 'Order status updated', order));
  },
);

// ================= EXPORT =================
export default {
  getOrdersMine,
  getMyShopOrders,
  getOrderByOrderId,
  updateOrderStatus,
};
