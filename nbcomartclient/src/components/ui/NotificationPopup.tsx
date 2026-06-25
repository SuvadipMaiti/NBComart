'use client';

import { CheckCheck, Trash2, X } from 'lucide-react';
import { useNotification } from '@/hooks/useNotification';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function NotificationPopup({
  open,
  onClose,
}: Props) {
  const router = useRouter();

  const {
    notifications,
    getNotifications,
    markAsRead,
    markAllAsRead,
    deleteNotification,
  } = useNotification();

  useEffect(() => {
    if (!open) return;

    void getNotifications({
      page: 1,
      limit: 20,
    });
  }, [open]);

  const handleNotificationClick = async (
    item: (typeof notifications)[number],
  ) => {
    try {
      if (!item.isRead) {
        await markAsRead(item._id);
      }

      if (item.link) {
        onClose();
        router.push(item.link);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (
    e: React.MouseEvent<HTMLButtonElement>,
    _id: string,
  ) => {
    e.stopPropagation();

    try {
      await deleteNotification(_id);
    } catch (error) {
      console.error(error);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await markAllAsRead();
    } catch (error) {
      console.error(error);
    }
  };

  if (!open) return null;

  return (
    <div
      className="
        absolute
        right-0
        top-12
        w-[360px]
        max-h-[500px]
        overflow-y-auto
        bg-zinc-950
        border
        border-white/10
        rounded-xl
        shadow-2xl
        z-50
      "
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10 sticky top-0 bg-zinc-950">
        <h3 className="font-semibold text-white">
          Notifications
        </h3>

        <div className="flex items-center gap-2">
          <button
            onClick={handleMarkAllRead}
            className="text-xs flex items-center gap-1 text-orange-400 hover:text-orange-300 transition"
          >
            <CheckCheck size={14} />
            Read all
          </button>

          <button
            onClick={onClose}
            className="p-1 rounded hover:bg-white/10 transition"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Body */}
      {notifications.length === 0 ? (
        <div className="p-8 text-center text-white/50">
          No notifications
        </div>
      ) : (
        notifications.map((item) => (
          <div
            key={item._id}
            onClick={() =>
              handleNotificationClick(item)
            }
            className={`
              relative
              p-4
              border-b
              border-white/10
              hover:bg-white/5
              transition-all
              cursor-pointer
              ${
                !item.isRead
                  ? 'bg-orange-500/10 border-l-4 border-l-orange-500'
                  : 'opacity-70'
              }
            `}
          >
            <div className="flex justify-between gap-3">
              <div className="flex-1 min-w-0">
                {/* Title + NEW badge */}
                <div className="flex items-center gap-2 mb-1">
                  {!item.isRead && (
                    <span
                      className="
                        text-[10px]
                        px-2
                        py-0.5
                        rounded-full
                        bg-orange-500
                        text-white
                        font-semibold
                        shrink-0
                      "
                    >
                      NEW
                    </span>
                  )}

                  <h4
                    className={`text-sm truncate ${
                      !item.isRead
                        ? 'font-semibold text-white'
                        : 'font-medium text-white/80'
                    }`}
                  >
                    {item.title}
                  </h4>
                </div>

                {/* Message */}
                <p
                  className={`text-xs leading-relaxed ${
                    !item.isRead
                      ? 'text-white/90'
                      : 'text-white/60'
                  }`}
                >
                  {item.message}
                </p>

                {/* Date */}
                {item.createdAt && (
                  <p className="text-[11px] text-white/40 mt-2">
                    {new Date(
                      item.createdAt,
                    ).toLocaleString()}
                  </p>
                )}
              </div>

              {/* Delete */}
              <button
                onClick={(e) =>
                  handleDelete(
                    e,
                    item._id,
                  )
                }
                className="
                  h-fit
                  p-1.5
                  rounded
                  text-red-400
                  hover:text-red-300
                  hover:bg-red-500/10
                  transition
                "
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}