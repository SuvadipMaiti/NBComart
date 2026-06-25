import { Request, Response } from 'express';
import User from '../modules/user.model';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiError } from '../utils/apiError';
import { ApiResponse } from '../utils/apiResponse';
import {
  emailOnlySchema,
  confirmPasswordSchema,
  updateUserSchema,
  normalizeEmail,
  updateUserDeliveryAddressSchema,
  userQuerySchema,
} from '../validations/user.validation';
import { hashPassword } from '../utils/password.util';
import { deleteFile } from '../middleware/upload.middleware';
import { generateToken } from '../utils/jwt';
import { SortOrder } from 'mongoose';

// @desc update user
// @route PUT /api/user/:_id
// @access Private
export const updateUserProfile = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = req.params._id;
    // ================= FIND USER =================
    const user = await User.findById(userId);
    if (!user) throw new ApiError(404, 'User not found');

    // ================= VALIDATION (ZOD) =================
    const parsed = updateUserSchema.safeParse(req.body);

    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues.map((e) => e.message).join(', '),
      );
    }

    const { name, role } = parsed.data;

    // ================= MULTER FILE =================
    const file = req.file as Express.Multer.File | undefined;

    if (file) {
      // delete old avatar
      deleteFile('avatar', user.avatar);

      user.avatar = file.filename;
    }

    // ================= UPDATE DATA =================
    user.name = name;
    user.role = role;

    await user.save();

    // ================= RESPONSE =================
    return res.status(200).json(
      new ApiResponse(200, 'Profile updated successfully', {
        _id: user._id,
        name: user.name,
        username: user.username,
        email: user.email,
        avatar: user.avatar,
        role: user.role,
        active: user.active,
      }),
    );
  },
);

// @desc update user delivery address
// @route PUT /api/user/address/:_id
// @access Private
export const updateUserDeliveryAddress = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = req.params._id;
    // ================= FIND USER =================
    const user = await User.findById(userId);
    if (!user) throw new ApiError(404, 'User not found');

    // ================= VALIDATION (ZOD) =================
    const parsed = updateUserDeliveryAddressSchema.safeParse(req.body);

    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues.map((e) => e.message).join(', '),
      );
    }

    const { deliveryAddress, deliveryLocation, phone } = parsed.data;
    // ================= UPDATE DATA =================
    user.deliveryAddress = deliveryAddress;
    user.deliveryLocation = deliveryLocation;
    user.phone = phone;

    await user.save();

    // ================= RESPONSE =================
    return res.status(200).json(
      new ApiResponse(200, 'Delivery address updated successfully', {
        _id: user._id,
        name: user.name,
        username: user.username,
        email: user.email,
        avatar: user.avatar,
        role: user.role,
        deliveryAddress: user.deliveryAddress,
        deliveryLocation: user.deliveryLocation,
        phone: user.phone,
        active: user.active,
      }),
    );
  },
);

// @desc update user password
// @route PUT /api/auth/password/:_id
// @access Private
export const updateUserPassword = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = req.params._id;
    // ================= VALIDATION =================
    const parsed = confirmPasswordSchema.safeParse(req.body);

    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues.map((e) => e.message).join(', '),
      );
    }

    let { password } = parsed.data;

    // ================= FIND USER =================
    const user = await User.findById(userId);

    if (!user) {
      throw new ApiError(404, 'User not found');
    }

    // ================= HASH PASSWORD =================
    const hashedPassword = await hashPassword(password);

    // ================= UPDATE USER =================
    user.password = hashedPassword;
    await user.save();

    // ================= RESPONSE =================
    return res.status(200).json(
      new ApiResponse(200, 'Password updated successfully', {
        _id: user._id,
        name: user.name,
        username: user.username,
        email: user.email,
        avatar: user.avatar,
        active: user.active,
      }),
    );
  },
);

// @desc User Find By _id
// @route GET /api/auth/find/:_id
// @access Private
export const findUserById = asyncHandler(
  async (req: Request, res: Response) => {
    // ================= VALIDATION =================
    const userId = req.params._id;
    if (!userId) {
      throw new ApiError(404, 'User not found');
    }
    // ================= FIND USER =================
    const user = await User.findById(userId).select('-password');

    if (!user) {
      throw new ApiError(404, 'User not found');
    }

    // ================= RESPONSE =================
    return res.status(200).json(
      new ApiResponse(200, 'User fetched successfully', {
        _id: user._id,
        name: user.name,
        username: user.username,
        email: user.email,
        avatar: user.avatar,
        active: user.active,
        role: user.role,
        deliveryAddress: user.deliveryAddress,
        deliveryLocation: user.deliveryLocation,
        phone: user.phone,
        token: generateToken(user._id.toString()),
      }),
    );
  },
);


// @desc User Find By username
// @route GET /api/auth/find/username/:username
// @access Private
export const findUserByUsername = asyncHandler(
  async (req: Request, res: Response) => {
    // ================= VALIDATION =================
    const username = req.params.username;
    if (!username) {
      throw new ApiError(404, 'User not found');
    }
    // ================= FIND USER =================
    const user = await User.findOne({ username }).select('-password');

    if (!user) {
      throw new ApiError(404, 'User not found');
    }
    // ================= RESPONSE =================
    return res.status(200).json(
      new ApiResponse(200, 'User fetched successfully', {
        _id: user._id,
        name: user.name,
        username: user.username,
        email: user.email,
        avatar: user.avatar,
        active: user.active,
        role: user.role,
        deliveryAddress: user.deliveryAddress,
        deliveryLocation: user.deliveryLocation,
        phone: user.phone,
        token: generateToken(user._id.toString()),
      }),
    );
  },
);

// @desc User Find By email
// @route GET /api/auth/find/email/:email
// @access Private
export const findUserByEmail = asyncHandler(
  async (req: Request, res: Response) => {
    // ================= VALIDATION =================

    const parsed = emailOnlySchema.safeParse(req.params);

    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues.map((e) => e.message).join(', '),
      );
    }
    let { email } = parsed.data;
    // normalize email (IMPORTANT)
    email = normalizeEmail(email);
    // ================= FIND USER =================
    const user = await User.findOne({ email }).select('-password');

    if (!user) {
      throw new ApiError(404, 'User not found');
    }

    // ================= RESPONSE =================
    return res
      .status(200)
      .json(new ApiResponse(200, 'User fetched successfully', user));
  },
);

// @desc all users
// @route GET /api/auth/user/list
// @access Private
export const allUsers = asyncHandler(async (req: Request, res: Response) => {
  // ================= VALIDATION =================

  const parsed = userQuerySchema.safeParse(req.query);

  if (!parsed.success) {
    throw new ApiError(
      400,
      parsed.error.issues.map((e) => e.message).join(', '),
    );
  }

  const { search, page, limit, sort } = parsed.data;

  // ================= FILTER =================

  const filter: Record<string, unknown> = {
    active: true,
  };

  // ================= SEARCH =================

  if (search?.trim()) {
    filter.$or = [
      {
        name: {
          $regex: search.trim(),
          $options: 'i',
        },
      },
      {
        username: {
          $regex: search.trim(),
          $options: 'i',
        },
      },
      {
        email: {
          $regex: search.trim(),
          $options: 'i',
        },
      },
    ];
  }

  // ================= NAME =================

  if (search?.trim()) {
    filter.name = {
      $regex: `^${search.trim()}$`,
      $options: 'i',
    };
  }

  // ================= USERNAME =================

  if (search?.trim()) {
    filter.username = {
      $regex: `^${search.trim()}$`,
      $options: 'i',
    };
  }

  // ================= EMAIL =================

  if (search?.trim()) {
    filter.email = {
      $regex: `^${search.trim()}$`,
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

  const users = await User.find(filter)
    .select('-password')
    .sort(sortOption)
    .skip(skip)
    .limit(safeLimit);

  const total = await User.countDocuments(filter);

  // ================= RESPONSE =================

  return res.status(200).json(
    new ApiResponse(200, 'Users fetched', {
      users,
      pagination: {
        total,
        page,
        limit: safeLimit,
        pages: Math.ceil(total / safeLimit) || 1,
      },
    }),
  );
});

// @desc logout
// @route GET /api/user/logout
// @access Public
export const logout = asyncHandler(
  async (req: Request, res: Response) => {
    if (req.user?._id) {
      await User.findByIdAndUpdate(req.user._id, {
        isOnline: false,
        lastSeen: new Date(),
      });
    }

    return res.status(200).json(
      new ApiResponse(200, 'Logout successful', null),
    );
  },
);

export default {
  updateUserProfile,
  updateUserDeliveryAddress,
  updateUserPassword,
  findUserById,
  findUserByUsername,
  findUserByEmail,
  allUsers,
  logout,
};
