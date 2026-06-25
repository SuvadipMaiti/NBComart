import { GetChatsParamsType } from '@/types/chat.types';
import api from './api';

// ================= GET CHATS =================

export const getChatsApi = async ({
  page = 1,
  limit = 10,
  search = '',
  sort = '-updatedAt',
}: GetChatsParamsType = {}) => {
  const response = await api.get('/chat', {
    params: {
      page,
      limit,
      search,
      sort,
    },
  });

  return response.data;
};

// ================= GET SINGLE CHAT =================

export const getChatApi = async ({
  receiver,
  page = 1,
  limit = 10,
  search = '',
  sort = '-updatedAt',
}: GetChatsParamsType = {}) => {
  const response = await api.get(`/chat/${receiver}`, {
    params: {
      page,
      limit,
      search,
      sort,
    },
  });

  return response.data;
};

// ================= GET USER CHAT LIST =================

export const getUserChatsApi = async ({
  page = 1,
  limit = 10,
  search = '',
  sort = '-updatedAt',
}: GetChatsParamsType = {}) => {
  const response = await api.get('/chat/user/list', {
    params: {
      page,
      limit,
      search,
      sort,
    },
  });

  return response.data;
};

// ================= CREATE CHAT =================

export const createChatApi = async (data: { userId: string }) => {
  const response = await api.post('/chat', data);

  return response.data;
};

// ================= SEND MESSAGE =================

export const sendMessageApi = async (data: {
  chatId: string;
  text: string;
}) => {
  const response = await api.post('/chat/message', data);

  return response.data;
};

// ================= DELETE MESSAGE =================

export const deleteMessageApi = async (messageId: string) => {
  const response = await api.delete(`/chat/message/${messageId}`);

  return response.data;
};

// ================= DELETE CHAT =================

export const deleteChatApi = async (_id: string) => {
  const response = await api.delete(`/chat/${_id}`);

  return response.data;
};

// ================= CHECK CHAT LIVE =================

export const checkChatLiveApi = async (data: {
  receiver: string;
  chat: string;
}) => {
  const response = await api.post(`/chat/live/`, data);

  return response.data;
};
