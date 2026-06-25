'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, KeyboardEvent } from 'react';

import toast from 'react-hot-toast';

import {
  Send,
  CheckCheck,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

import { useChat } from '@/hooks/useChat';
import { useAuthRole } from '@/hooks/useAuthRole';

import { ChatType, ChatUserType, MessageType } from '@/types/chat.types';

import { getAvatarUrl } from '@/utils/getAvatarUrl';
import { UserType } from '@/types/user.types';
import { useSearchParams } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';

export default function ChatPage() {
  const searchParams = useSearchParams();
  const { getUserChats, getChat, sendMessage } = useChat();
  const { user } = useAuthRole();
  const { getUserByUsername } = useAuth();
  const { checkChatLive } = useChat();

  // ================= STATES =================

  const [message, setMessage] = useState('');

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const messagesStartRef = useRef<HTMLDivElement | null>(null);

  const listRef = useRef<HTMLDivElement>(null);

  // ================= STATES =================

  const [chatLists, setChatLists] = useState<ChatUserType[]>([]);

  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    pages: 1,
  });

  const [searchInput, setSearchInput] = useState('');

  const [activeSearch, setActiveSearch] = useState('');

  const [page, setPage] = useState(1);

  const [receiver, setReceiver] = useState('');
  const [receiverData, setReceiverData] = useState<UserType | null>(null);
  const [messages, setMessages] = useState<MessageType[]>([]);
  const [chatData, setChatData] = useState<ChatType | null>(null);

  const [paginationChat, setPaginationChat] = useState({
    total: 0,
    page: 1,
    limit: 10,
    pages: 1,
  });

  const [pageChat, setPageChat] = useState(1);
  const [pageInputChat, setPageInputChat] = useState('');

  const [scrollDirectionChat, setScrollDirectionChat] = useState<
    'top' | 'bottom' | null
  >(null);

  // ================= LOAD =================

  const loadChats = async ({
    currentPage = 1,
    currentSearch = '',
  }: {
    currentPage?: number;
    currentSearch?: string;
  }) => {
    try {
      const response = await getUserChats({
        page: currentPage,
        limit: pagination.limit,
        search: currentSearch,
      });
      const chatList = response?.data?.users || [];
      const newPagination = response?.data?.pagination;
      setPagination(newPagination);
      setPage(currentPage);
      setChatLists(chatList);
    } catch (error) {
      console.log(error);

      toast.error('Failed to load users');
    }
  };

  // ================= INITIAL LOAD =================
  useEffect(() => {
    if(user){
      loadChats({
        currentPage: 1,
        currentSearch: '',
      });
    }
  }, [user]);

  // ================= PAGINATION =================

  const nextPage = async () => {
    if (page >= pagination.pages) return;

    const newPage = page + 1;

    await loadChats({
      currentPage: newPage,
      currentSearch: activeSearch,
    });
  };

  const prevPage = async () => {
    if (page <= 1) return;

    const newPage = page - 1;

    await loadChats({
      currentPage: newPage,
      currentSearch: activeSearch,
    });
  };

  // ================= SEARCH =================

  const handleSearch = async () => {
    setPage(1);
    setActiveSearch(searchInput);
    await loadChats({
      currentPage: 1,
      currentSearch: searchInput,
    });
    if (listRef.current) {
      listRef.current.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  };

  // ================= ENTER SEARCH =================

  const handleSearchEnter = async (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();

      await handleSearch();
    }
  };

  // ================= LOAD SINGLE CHAT =================

  const loadSingleChat = async ({
    receiver,
    currentPage = 1,
  }: {
    receiver: string;
    currentPage?: number;
  }) => {
    try {
      setReceiver(receiver);
      const response = await getChat({ receiver, page: currentPage });
      const chatData = response?.data?.chat || [];
      const messages = response?.data?.messages || [];
      const receiverData = response?.data?.receiver || [];
      const newPaginationChat = response?.data?.pagination;
      setReceiverData(receiverData);
      setChatData(chatData);
      setMessages(messages ? [...messages].reverse() : []);
      setPaginationChat(newPaginationChat);
      setPageChat(currentPage);
      setScrollDirectionChat('top');
    } catch {
      toast.error('Failed to load chat');
    }
  };

  // ================= AUTO SCROLL =================

  useEffect(() => {
    if (!messages.length) return;

    if (scrollDirectionChat === 'bottom') {
      messagesStartRef.current?.scrollIntoView({
        behavior: 'smooth',
      });
    }

    if (scrollDirectionChat === 'top') {
      messagesEndRef.current?.scrollIntoView({
        behavior: 'smooth',
      });
    }

    if (!scrollDirectionChat) {
      messagesEndRef.current?.scrollIntoView({
        behavior: 'smooth',
      });
    }
  }, [messages, scrollDirectionChat]);

  // ================= PAGINATION =================

  const nextPageChat = async () => {
    if (pageChat >= paginationChat.pages) return;

    const newPageChat = pageChat + 1;

    setScrollDirectionChat('bottom');

    await loadSingleChat({
      receiver,
      currentPage: newPageChat,
    });
  };

  const prevPageChat = async () => {
    if (pageChat <= 1) return;

    const newPageChat = pageChat - 1;

    setScrollDirectionChat('top');

    await loadSingleChat({
      receiver,
      currentPage: newPageChat,
    });
  };

  const handlePageChatEnter = async (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      await handlePageChat();
    }
  };

  const handlePageChat = async () => {
    const pageNumber = Number(pageInputChat);

    if (
      !pageInputChat ||
      Number.isNaN(pageNumber) ||
      pageNumber < 1 ||
      pageNumber > paginationChat.pages
    ) {
      toast.error(
        `Please enter a page number between 1 and ${paginationChat.pages}`,
      );
      return;
    }

    setScrollDirectionChat('bottom');

    await loadSingleChat({
      receiver,
      currentPage: pageNumber,
    });

    setPageInputChat('');
  };

  // ================= SEND =================

  const handleSend = async () => {
    if (!message.trim() || !receiver) return;

    const text = message;

    setMessage('');
    const chatId = chatData?._id || '';
    try {
      await sendMessage({
        chatId,
        text,
      });

      setScrollDirectionChat('top');
      await loadSingleChat({
        receiver: receiver,
        currentPage: 1,
      });
    } catch {
      toast.error('Message send failed');
    }
  };

  // ================= ENTER SEND =================

  const handleEnter = async (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();

      await handleSend();
    }
  };

  // ================= LIVE CHAT DATA FETCHED =================
  useEffect(() => {
    if (!user || !receiver || !chatData) return;
    const interval = setInterval(async () => {
      try {
        const response = await checkChatLive({
          receiver: user?._id,
          chat: chatData?._id,
        });
        if (response?.data?.hasUpdate) {
          await loadSingleChat({
            receiver,
            currentPage: pageChat,
          });
        }
      } catch (error) {
        console.log(error);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [user, receiver, chatData, pageChat]);

  useEffect(() => {
    const loadChatFromUsername = async () => {
      const username = searchParams.get('username') || '';
      if (!username) return;
      try {
        const userData = await getUserByUsername(username);
        const receiverId = userData?.data?._id;
        if (!receiverId || receiver === receiverId) return;
        await loadSingleChat({
          receiver: receiverId,
          currentPage: 1,
        });
      } catch (error) {
        console.log(error);
        toast.error('Failed to load user');
      }
    };
    loadChatFromUsername();
  }, [searchParams, receiver]);

  return (
    <section className="min-h-screen bg-black p-2 text-white sm:p-4">
      <div className="mx-auto flex h-[160vh] max-w-7xl flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] lg:h-[96vh] lg:flex-row">
        {/* ================= SIDEBAR ================= */}

        <div className="flex h-[75vh] w-full flex-col border-b border-white/10 bg-black/40 lg:h-[100vh] lg:w-[340px] lg:border-b-0 lg:border-r">
          {/* HEADER */}

          <div className="border-b border-white/10 p-5">
            <div>
              <h1 className="text-2xl font-black text-orange-400">NBComart</h1>

              <p className="text-sm text-white/50">Community Chat</p>
            </div>

            {/* SEARCH */}
            <div className="sticky top-0 z-10 border-b border-white/10 bg-black/70 p-3 backdrop-blur">
              <div className="flex gap-2">
                <input
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  onKeyDown={handleSearchEnter}
                  placeholder="Search sliders..."
                  className="w-full rounded bg-white/10 p-2 text-sm text-white outline-none"
                />

                <button
                  onClick={handleSearch}
                  className="rounded bg-orange-500 px-4 text-sm font-semibold text-black transition hover:bg-orange-400"
                >
                  Search
                </button>
              </div>
            </div>
          </div>

          {/* USER LIST */}

          <div className="flex flex-1 flex-col overflow-hidden p-3">
            <div className="flex-1 space-y-3 overflow-y-auto pr-1">
              {chatLists.map((user) => {
                const receiver = user?._id || '';
                return (
                  <button
                    key={user._id}
                    onClick={() =>
                      loadSingleChat({
                        receiver,
                        currentPage: paginationChat.pages,
                      })
                    }
                    className={`w-full rounded-2xl border p-3 text-left transition ${
                      receiverData?._id === user._id
                        ? 'border-orange-400 bg-orange-500/10'
                        : 'border-white/10 bg-black/40 hover:border-orange-400'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {/* IMAGE */}

                      <div className="relative shrink-0">
                        <div className="relative h-14 w-14 overflow-hidden rounded-full border border-white/10">
                          <Image
                            src={
                              getAvatarUrl(user?.avatar) || '/nbcomart-logo.png'
                            }
                            alt={user?.name || 'User'}
                            fill
                            className="object-cover"
                          />
                        </div>

                        {user?.isOnline && (
                          <div className="absolute bottom-1 right-1 h-3.5 w-3.5 rounded-full border-2 border-black bg-green-500" />
                        )}
                      </div>

                      {/* INFO */}

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h2 className="truncate text-sm font-semibold">
                            {user?.name}
                          </h2>
                          <div className="flex items-center gap-2 shrink-0">
                            {user?.unreadCount > 0 && (
                              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-orange-500 px-1.5 text-[10px] font-bold text-black">
                                {user.unreadCount > 99
                                  ? '99+'
                                  : user.unreadCount}
                              </span>
                            )}
                          </div>

                          <span className="text-[10px] text-white/40">
                            {user?.lastSeen && (
                              <div className="flex flex-col items-end leading-tight">
                                <span className="text-[10px] text-orange-400">
                                  last seen
                                </span>
                                <span className="text-[10px] text-orange-400">
                                  {new Date(user.lastSeen).toLocaleTimeString(
                                    [],
                                    {
                                      hour: '2-digit',
                                      minute: '2-digit',
                                    },
                                  )}
                                </span>

                                <span className="text-[9px] text-orange-400">
                                  {new Date(user.lastSeen).toLocaleDateString(
                                    [],
                                    {
                                      day: '2-digit',
                                      month: 'short',
                                      year: 'numeric',
                                    },
                                  )}
                                </span>
                              </div>
                            )}
                          </span>
                        </div>

                        <div className="mt-1 flex items-center justify-between gap-2">
                          <p className="truncate text-xs text-white/50">
                            {user?.lastMessage}
                          </p>

                          {user?.lastMessageAt && (
                            <span className="text-[10px] text-white/40">
                              <div className="flex flex-col items-end leading-tight">
                                <span className="text-[10px] text-white/40">
                                  {new Date(
                                    user.lastMessageAt,
                                  ).toLocaleTimeString([], {
                                    hour: '2-digit',
                                    minute: '2-digit',
                                  })}
                                </span>

                                <span className="text-[9px] text-white/25">
                                  {new Date(
                                    user.lastMessageAt,
                                  ).toLocaleDateString([], {
                                    day: '2-digit',
                                    month: 'short',
                                    year: 'numeric',
                                  })}
                                </span>
                              </div>
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}

              {chatLists && chatLists.length === 0 && (
                <div className="py-20 text-center text-sm text-white/40">
                  No users Found
                </div>
              )}
            </div>
            {/* NAVIGATION */}
            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
              <button
                onClick={prevPage}
                disabled={page === 1}
                className="rounded-xl border border-white/10 bg-black/40 p-3 transition hover:border-orange-400 disabled:opacity-40"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                onClick={nextPage}
                disabled={page === pagination.pages}
                className="rounded-xl border border-white/10 bg-black/40 p-3 transition hover:border-orange-400 disabled:opacity-40"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* ================= CHAT SECTION ================= */}

        <div className="flex flex-1 flex-col">
          {/* TOPBAR */}

          <div className="flex items-center justify-between border-b border-white/10 bg-black/50 px-4 py-4 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <div className="relative">
                <div className="relative h-12 w-12 overflow-hidden rounded-full border border-white/10">
                  <Image
                    src={
                      getAvatarUrl(receiverData?.avatar) || '/nbcomart-logo.png'
                    }
                    alt={receiverData?.name || 'User'}
                    fill
                    className="object-cover"
                  />
                </div>

                {receiverData?.isOnline && (
                  <div className="absolute bottom-1 right-1 h-3.5 w-3.5 rounded-full border-2 border-black bg-green-500" />
                )}
              </div>

              <div className="min-w-0">
                <h2 className="truncate text-sm font-semibold sm:text-lg">
                  {receiverData?.name}
                </h2>

                <p className="text-xs text-green-400">
                  {receiverData?.isOnline ? 'Online' : 'Offline'}
                </p>
              </div>
            </div>
          </div>

          {/* CHAT BOX */}

          <div className="flex-1 overflow-hidden bg-black/80 p-3 sm:p-4">
            <div className="flex h-full flex-col rounded-3xl border border-white/10 bg-black/40 p-4 sm:p-5">
              {/* MESSAGES */}
              <div className="flex-1 space-y-4 overflow-y-auto pr-1">
                <div ref={messagesStartRef} />
                {messages && messages?.length > 0 && (
                  <div className="flex justify-center py-2">
                    <button
                      onClick={nextPageChat}
                      disabled={pageChat === paginationChat.pages}
                      className="flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-4 py-2 text-xs text-white/70 transition hover:border-orange-400 hover:text-orange-400 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Load Previous Messages
                      <ChevronUp className="h-4 w-4" />
                    </button>
                  </div>
                )}
                {messages.map((msg: MessageType) => (
                  <div
                    key={msg._id}
                    className={`flex ${
                      msg.sender?._id !== receiverData?._id
                        ? 'justify-end'
                        : 'justify-start'
                    }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-3xl px-4 py-3 sm:max-w-[70%] ${
                        msg.sender?._id !== receiverData?._id
                          ? 'rounded-br-md bg-orange-500/15 text-white'
                          : 'rounded-bl-md border border-white/10 bg-black/60 text-white'
                      }`}
                    >
                      <p className="whitespace-pre-line break-words text-sm leading-7 sm:text-base">
                        {msg.text}
                      </p>

                      <div
                        className={`mt-2 flex items-center justify-end gap-1 text-[11px] ${
                          msg.sender?._id !== receiverData?._id
                            ? 'text-black/70'
                            : 'text-white/40'
                        }`}
                      >
                        {msg.createdAt && (
                          <div className="flex flex-col items-end leading-tight">
                            <span className="text-[10px] text-orange-500">
                              - {msg?.sender?.name}
                            </span>
                            <span className="text-[10px] text-white">
                              {new Date(msg.createdAt).toLocaleTimeString([], {
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                            </span>

                            <span className="text-[9px] text-white">
                              {new Date(msg.createdAt).toLocaleDateString([], {
                                day: '2-digit',
                                month: 'short',
                                year: 'numeric',
                              })}
                            </span>
                          </div>
                        )}
                        {msg.sender?._id !== receiverData?._id &&
                          msg?.isRead && (
                            <CheckCheck className="h-3.5 w-3.5 text-green-500" />
                          )}
                      </div>
                    </div>
                  </div>
                ))}
                {messages && messages?.length > 0 && (
                  <div className="flex justify-center py-2">
                    <button
                      onClick={prevPageChat}
                      disabled={pageChat === 1}
                      className="flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-4 py-2 text-xs text-white/70 transition hover:border-orange-400 hover:text-orange-400 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ChevronDown className="h-4 w-4" />
                      Load More Messages
                    </button>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* CHAT NAVIGATION */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 border-t border-white/10 pt-4">
                <button
                  onClick={nextPageChat}
                  disabled={pageChat === paginationChat.pages}
                  className="rounded-lg border border-white/10 bg-black/40 p-2 transition hover:border-orange-400 disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                <div className="flex items-center overflow-hidden rounded-lg border border-white/10 bg-black/40">
                  <input
                    type="number"
                    min={1}
                    max={paginationChat.pages}
                    value={pageInputChat}
                    onChange={(e) =>
                      setPageInputChat(e.target.value.replace(/[^0-9]/g, ''))
                    }
                    onKeyDown={handlePageChatEnter}
                    placeholder={`${pageChat}`}
                    className="w-12 bg-transparent px-2 py-1 text-center text-xs text-white outline-none"
                  />

                  <span className="border-l border-white/10 px-2 text-xs text-white/60">
                    / {paginationChat.pages}
                  </span>

                  <button
                    onClick={handlePageChat}
                    className="border-l border-white/10 bg-orange-500 px-2 py-1 text-xs font-semibold text-black transition hover:bg-orange-400"
                  >
                    Go
                  </button>
                </div>

                <button
                  onClick={prevPageChat}
                  disabled={pageChat === 1}
                  className="rounded-lg border border-white/10 bg-black/40 p-2 transition hover:border-orange-400 disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* INPUT */}

          <div className="border-t border-white/10 bg-black/70 p-3 sm:p-4">
            <div className="flex items-end gap-2 sm:gap-3">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={handleEnter}
                rows={1}
                placeholder="Type your message..."
                className="max-h-40 min-h-[52px] flex-1 resize-none rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none placeholder:text-white/30"
              />

              <button
                onClick={handleSend}
                className="flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-orange-500 text-black transition hover:bg-orange-400"
              >
                <Send className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
