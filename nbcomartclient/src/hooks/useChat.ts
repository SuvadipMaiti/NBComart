import { useAppDispatch, useAppSelector } from '@/redux/hooks';

import {
  getChatsAction,
  getChatAction,
  getUserChatsAction,
  createChatAction,
  sendMessageAction,
  deleteMessageAction,
  deleteChatAction,
  checkChatLiveAction,
} from '@/redux/slices/chatSlice';

import { GetChatsParamsType } from '@/types/chat.types';

export const useChat = () => {
  const dispatch = useAppDispatch();

  // ================= REDUX STATE =================

  const { chats, chat, loading, error, pagination } = useAppSelector(
    (state) => state.chatReducer,
  );

  // ================= GET CHATS =================

  const getChats = async ({
    page = 1,
    limit = 10,
    search = '',
    sort = '-updatedAt',
  }: GetChatsParamsType = {}) => {
    const res = await dispatch(
      getChatsAction({
        page,
        limit,
        search,
        sort,
      }),
    ).unwrap();

    return res;
  };

  // ================= GET SINGLE CHAT =================

  const getChat = async ({
    receiver,
    page = 1,
    limit = 10,
    search = '',
    sort = '-updatedAt',
  }: GetChatsParamsType = {}) => {
    const res = await dispatch(
      getChatAction({
        receiver,
        page,
        limit,
        search,
        sort,
      }),
    ).unwrap();

    return res;
  };

  // ================= GET USER CHATS =================

  const getUserChats = async ({
    page = 1,
    limit = 10,
    search = '',
    sort = '-updatedAt',
  }: GetChatsParamsType = {}) => {
    const res = await dispatch(
      getUserChatsAction({
        page,
        limit,
        search,
        sort,
      }),
    ).unwrap();

    return res;
  };

  // ================= CREATE CHAT =================

  const createChat = async (data: { userId: string }) => {
    const res = await dispatch(createChatAction(data)).unwrap();

    return res;
  };

  // ================= SEND MESSAGE =================

  const sendMessage = async (data: { chatId: string; text: string }) => {
    const res = await dispatch(sendMessageAction(data)).unwrap();

    return res;
  };

  // ================= DELETE MESSAGE =================

  const deleteMessage = async (messageId: string) => {
    const res = await dispatch(deleteMessageAction(messageId)).unwrap();

    return res;
  };

  // ================= DELETE CHAT =================

  const deleteChat = async (_id: string) => {
    const res = await dispatch(deleteChatAction(_id)).unwrap();

    return res;
  };

  // ================= CHECK CHAT LIVE =================

  const checkChatLive = async (data: { receiver: string; chat: string }) => {
    const res = await dispatch(checkChatLiveAction(data)).unwrap();

    return res;
  };

  return {
    chat,
    chats,
    loading,
    error,
    pagination,

    getChats,
    getChat,
    getUserChats,

    createChat,
    sendMessage,

    deleteMessage,
    deleteChat,
    checkChatLive,
  };
};
