import { Request, Response } from 'express';
import { SortOrder, Types } from 'mongoose';

import Chat from '../modules/chat.model';
import ChatLive from '../modules/chatLive.model';
import Message from '../modules/message.model';
import User from '../modules/user.model';

import { asyncHandler } from '../utils/asyncHandler';
import { ApiError } from '../utils/apiError';
import { ApiResponse } from '../utils/apiResponse';

import {
  createChatSchema,
  sendMessageSchema,
} from '../validations/chat.validation';

import { userQuerySchema } from '../validations/user.validation';
import { createNotificationFun } from '../utils/createNotificationFun';

//# ================= CREATE CHAT =================

export const createChat = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user?._id) {
    throw new ApiError(401, 'Unauthorized');
  }

  const parsed = createChatSchema.safeParse(req.body);

  if (!parsed.success) {
    throw new ApiError(
      400,
      parsed.error.issues.map((e) => e.message).join(', '),
    );
  }

  const { userId } = parsed.data;

  // ================= SELF CHAT =================

  // if (userId === String(req.user._id)) {
  //   throw new ApiError(400, 'You cannot chat with yourself');
  // }

  // ================= EXISTING CHAT =================

  const existingChat = await Chat.findOne({
    users: {
      $all: [req.user._id, userId],
    },
  });

  if (existingChat) {
    return res
      .status(200)
      .json(new ApiResponse(200, 'Chat already exists', existingChat));
  }

  // ================= CREATE =================

  const chat = await Chat.create({
    users: [req.user._id, userId],
  });

  if (!chat) {
    throw new ApiError(400, 'Chat not created');
  }
  return res.status(201).json(new ApiResponse(201, 'Chat created', chat));
});

//# ================= GET USER CHAT LIST =================

export const getUserChats = asyncHandler(
  async (req: Request, res: Response) => {
    if (!req.user?._id) {
      throw new ApiError(401, 'Unauthorized');
    }

    const parsed = userQuerySchema.safeParse(req.query);

    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues.map((e) => e.message).join(', '),
      );
    }

    const { search, page, limit, sort } = parsed.data;

    // ================= PAGINATION =================

    const safeLimit = Math.min(limit, 100);

    const skip = (page - 1) * safeLimit;

    // ================= SORT =================

    const sortKey = sort || '-updatedAt';

    const sortOption: Record<string, SortOrder> = sortKey.startsWith('-')
      ? {
          [sortKey.slice(1)]: -1,
        }
      : {
          [sortKey]: 1,
        };

    // ================= FILTER =================

    const userFilter: Record<string, unknown> = {
      active: true,
    };
    // const userFilter: Record<string, unknown> = {
    //   active: true,
    //   _id: {
    //     $ne: req.user._id,
    //   },
    // };

    // ================= SEARCH =================

    if (search?.trim()) {
      userFilter.$or = [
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

    // ================= USERS =================

    const users = await User.find(userFilter)
      .select('-password')
      .sort(sortOption)
      .skip(skip)
      .limit(safeLimit);

    // ================= CHATS =================

    const chats = await Chat.find({
      users: req.user._id,
    });

    // ================= CHAT MAP =================

    const chatMap = new Map();

    chats.forEach((chat: any) => {
      const otherUserId = chat.users.find(
        (id: Types.ObjectId) => id.toString() !== req.user?._id.toString(),
      );

      if (otherUserId) {
        chatMap.set(otherUserId.toString(), chat);
      }
    });

    // ================= MERGE =================

    const mergedUsers = await Promise.all(
      users.map(async (user: any) => {
        const existingChat = chatMap.get(user._id.toString());

        let unreadCount = 0;

        if (existingChat) {
          unreadCount = await Message.countDocuments({
            chat: existingChat._id,
            sender: { $ne: req.user?._id },
            isRead: false,
          });
        }

        return {
          ...user.toObject(),

          hasChat: !!existingChat,

          chatId: existingChat?._id || null,

          lastMessage: existingChat?.lastMessage || '',

          lastMessageAt: existingChat?.lastMessageAt || null,

          updatedAt: existingChat?.updatedAt || null,

          unreadCount,
        };
      }),
    );

    // ================= CHAT TOP =================

    mergedUsers.sort((a, b) => {
      if (a.hasChat && !b.hasChat) return -1;

      if (!a.hasChat && b.hasChat) return 1;

      return 0;
    });

    // ================= TOTAL =================

    const total = await User.countDocuments(userFilter);

    // ================= RESPONSE =================

    return res.status(200).json(
      new ApiResponse(200, 'Users fetched', {
        users: mergedUsers,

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

//# ================= GET SINGLE CHAT =================
export const getChat = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user?._id) {
    throw new ApiError(401, 'Unauthorized');
  }

  // ================= PAGINATION =================

  const page = Number(req.query.page) || 1;

  const limit = Math.min(Number(req.query.limit) || 20, 100);

  const skip = (page - 1) * limit;

  const receiverId = String(req.params._id);

  // ================= RECEIVER =================

  const receiver = await User.findById(receiverId).select(
    'name username avatar isOnline lastSeen',
  );

  if (!receiver) {
    throw new ApiError(404, 'User not found');
  }

  // ================= CHAT ID =================

  const chatId = [String(req.user._id), receiverId].sort().join('_');
  // ================= FIND OR CREATE CHAT =================

  let chat = await Chat.findOne({
    chatId,
  }).populate('users', 'name username avatar isOnline lastSeen');

  if (!chat) {
    await Chat.create({
      chatId,
      users: [req.user._id, receiverId],
    });

    chat = await Chat.findOne({
      chatId,
    }).populate('users', 'name username avatar isOnline lastSeen');
  }

  if (!chat) {
    throw new ApiError(500, 'Failed to load chat');
  }

  // ================= UPDATE MESSAGE READ =================

  await Message.updateMany(
    {
      chat: chat._id,
      sender: { $ne: req.user._id },
      isRead: false,
    },
    {
      $set: {
        isRead: true,
      },
    },
  );

  // ================= TOTAL =================

  const totalMessages = await Message.countDocuments({
    chat: chat._id,
  });

  // ================= MESSAGES =================

  const messages = await Message.find({
    chat: chat._id,
  })
    .populate('sender', 'name username avatar')
    .sort({
      createdAt: -1,
    })
    .skip(skip)
    .limit(limit);

  // ================= RESPONSE =================

  return res.status(200).json(
    new ApiResponse(200, 'Chat fetched', {
      chat,
      receiver,
      messages,
      pagination: {
        total: totalMessages,
        page,
        limit,
        pages: Math.ceil(totalMessages / limit) || 1,
      },
    }),
  );
});

//# ================= SEND MESSAGE =================

export const sendMessage = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user?._id) {
    throw new ApiError(401, 'Unauthorized');
  }
  const parsed = sendMessageSchema.safeParse(req.body);
  if (!parsed.success) {
    throw new ApiError(
      400,
      parsed.error.issues.map((e) => e.message).join(', '),
    );
  }
  const { chatId, text } = parsed.data;

  // ================= CHAT =================

  const chat = await Chat.findById(chatId);

  if (!chat) {
    throw new ApiError(404, 'Chat not found');
  }
  // ================= ACCESS =================

  const isMember = chat.users.some(
    (user: any) => String(user) === String(req.user?._id),
  );

  if (!isMember) {
    throw new ApiError(403, 'Access denied');
  }

  const receiverId =
    chat.users.find((user: any) => String(user) !== String(req.user?._id)) ||
    req.user._id;

  if (!receiverId) {
    throw new ApiError(400, 'Receiver not found');
  }

  // ================= CHAT LIVE =================

  await ChatLive.updateOne(
    {
      receiver: receiverId,
      chat: chat?._id,
    },
    {
      $setOnInsert: {
        receiver: receiverId,
        chat: chat?._id,
      },
    },
    {
      upsert: true,
    },
  );

  // ================= CREATE MESSAGE =================

  const message = await Message.create({
    chat: chat._id,

    sender: req.user._id,

    text,
  });

  // ================= UPDATE CHAT =================

  chat.lastMessage = text;

  chat.lastMessageAt = new Date();

  await chat.save();

  // notification create start
  if (receiverId) {
    const sender = await User.findById(req.user._id).select('name username');
    await createNotificationFun({
      userId: receiverId,
      title: 'New Chat',
      message: `${
        sender?.name || 'Someone'
      } : ${text}`,
      type: 'message',
      link: `/user-dashboard/chat?username=${sender?.username}`,
    });
  }
  // notification create end

  // ================= RESPONSE =================

  return res.status(201).json(new ApiResponse(201, 'Message sent', message));
});

//# ================= DELETE MESSAGE =================

export const deleteMessage = asyncHandler(
  async (req: Request, res: Response) => {
    if (!req.user?._id) {
      throw new ApiError(401, 'Unauthorized');
    }

    // ================= MESSAGE =================

    const message: any = await Message.findById(req.params.messageId);

    if (!message) {
      throw new ApiError(404, 'Message not found');
    }

    // ================= OWNER =================

    if (String(message.sender) !== String(req.user._id)) {
      throw new ApiError(403, 'You can only delete your message');
    }

    // ================= DELETE =================

    await message.deleteOne();

    // ================= RESPONSE =================

    return res.status(200).json(new ApiResponse(200, 'Message deleted', null));
  },
);

//# ================= DELETE CHAT =================

export const deleteChat = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user?._id) {
    throw new ApiError(401, 'Unauthorized');
  }

  // ================= CHAT =================

  const chat = await Chat.findById(req.params._id);

  if (!chat) {
    throw new ApiError(404, 'Chat not found');
  }

  // ================= ACCESS =================

  const isMember = chat.users.some(
    (user: any) => String(user) === String(req.user?._id),
  );

  if (!isMember) {
    throw new ApiError(403, 'Access denied');
  }

  // ================= DELETE ALL MESSAGES =================

  await Message.deleteMany({
    chat: chat._id,
  });

  // ================= DELETE CHAT =================

  await chat.deleteOne();

  // ================= RESPONSE =================

  return res.status(200).json(new ApiResponse(200, 'Chat deleted', null));
});

//# ================= CHECK CHAT LIVE =================

export const chatLiveCheck = asyncHandler(
  async (req: Request, res: Response) => {
    if (!req.user?._id) {
      throw new ApiError(401, 'Unauthorized');
    }

    const { receiver, chat } = req.body;

    if (String(receiver) !== String(req.user._id)) {
      throw new ApiError(403, 'Access denied');
    }

    const chatLiveExist = await ChatLive.findOne({
      receiver,
      chat,
    });

    if (!chatLiveExist) {
      return res.status(200).json(
        new ApiResponse(200, 'No live chat update', {
          hasUpdate: false,
        }),
      );
    }

    await chatLiveExist.deleteOne();

    return res.status(200).json(
      new ApiResponse(200, 'Live chat update found', {
        hasUpdate: true,
        receiver,
        chat,
      }),
    );
  },
);

export default {
  createChat,
  getUserChats,
  getChat,
  sendMessage,
  deleteMessage,
  deleteChat,
  chatLiveCheck,
};
