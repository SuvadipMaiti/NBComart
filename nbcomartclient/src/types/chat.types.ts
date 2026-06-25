export type ChatUserType = {
  _id: string;

  name: string;

  username?: string;

  avatar?: string;

  isOnline?: boolean;

  lastSeen?: Date;

  updatedAt?: Date;

  lastMessage: string;

  lastMessageAt: Date;

  unreadCount: number;
};

export type MessageType = {
  _id: string;

  chat: string;

  isRead?: boolean;

  sender: SenderType;

  text: string;

  createdAt: string;
};

export type ChatType = {
  _id: string;

  chatId?: string;

  receiver: ChatUserType;

  lastMessage?: string;

  lastMessageAt?: Date;

  unreadCount?: number;

  messages: MessageType[];

  createdAt: string;

  updatedAt: string;
};


export type ChatLiveType = {
  hasUpdate?: boolean;
  receiver?: string;
  chat?: string;
};

export type GetChatsParamsType = {
  receiver?: string;
  page?: number;
  limit?: number;
  search?: string;
  sort?: string;
};

export type PaginationType = {
  total: number;

  page: number;

  limit: number;

  pages: number;
};

export type ErrorResponseType = {
  success?: boolean;

  message?: string;
};

export type ChatStateType = {
  chat: ChatType | null;

  chats: ChatType[];

  chatLive: ChatLiveType[];

  userChats: ChatType[];

  pagination: PaginationType;

  loading: boolean;

  error: string | null;
};


export type SenderType = {
  _id: string;
  avatar?: string;
  name?: string;
  username?: string;
};