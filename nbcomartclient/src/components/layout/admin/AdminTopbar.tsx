'use client';

import { ShoppingCart, Search, Sun, Moon, Menu, Bell } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { useAuthRole } from '@/hooks/useAuthRole';
import Link from 'next/link';
import Image from 'next/image';
import { getAvatarUrl } from '@/utils/getAvatarUrl';
import { useState, KeyboardEvent, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/store';
import { useNotification } from '@/hooks/useNotification';
import NotificationPopup from '@/components/ui/NotificationPopup';

type Props = {
  collapsed: boolean;
  setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function AdminTopbar({
  collapsed,
  setCollapsed,
  open,
  setOpen,
}: Props) {
  const { darkMode, toggleTheme } = useTheme();
  const { user } = useAuthRole();
  const router = useRouter();

  const [search, setSearch] = useState('');
  const [searchType, setSearchType] = useState('product');
  const [notificationOpen, setNotificationOpen] = useState(false);
  const { unreadCount, getUnreadCount } = useNotification();
  const cartCount = useSelector(
    (state: RootState) => state.cartReducer.cartCount,
  );

  const toggleSidebar = () => {
    if (window.innerWidth < 768) {
      setOpen(!open);
    } else {
      setCollapsed(!collapsed);
    }
  };

  useEffect(() => {
    if (user) {
      getUnreadCount();
    }
  }, [user]);

  // ================= SEARCH =================

  const handleSearch = () => {
    const keyword = search.trim();

    if (!keyword) return;

    // PRODUCT SEARCH
    if (searchType === 'product') {
      router.push(`/product?search=${encodeURIComponent(keyword)}`);
    }

    // SHOP SEARCH
    if (searchType === 'shop') {
      router.push(`/shop?search=${encodeURIComponent(keyword)}`);
    }
  };

  // ================= ENTER SEARCH =================

  const handleEnter = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 h-14 flex items-center justify-between px-4 md:px-6 bg-black/60 backdrop-blur-xl border-b border-white/10 shadow-md">
        {/* LEFT */}
        <div className="flex items-center gap-3 flex-1">
          <button
            onClick={toggleSidebar}
            className="p-2 rounded-md hover:bg-white/10 transition"
          >
            <Menu size={20} />
          </button>

          <div
            className="
    flex items-center gap-2
    w-full md:w-auto
    bg-white/10
    px-3 py-1
    rounded-md
  "
          >
            <Search size={16} className="text-white/60" />

            {/* INPUT */}

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={handleEnter}
              placeholder="Search..."
              className="
      bg-transparent
      outline-none
      text-sm
      w-full md:w-64
    "
            />

            {/* DROPDOWN */}

            <select
              value={searchType}
              onChange={(e) => setSearchType(e.target.value)}
              className="
    bg-black/40
    border border-white/10
    rounded-md
     py-1
    text-[10px] sm:text-xs
    w-[65px]
    outline-none
  "
            >
              <option value="product" className="text-black">
                Product
              </option>

              <option value="shop" className="text-black">
                Shop
              </option>
            </select>

            {/* BUTTON */}

            <button
              onClick={handleSearch}
              className="
      bg-orange-500
      hover:bg-orange-400
      text-black
      text-xs font-semibold
      px-3 py-1.5
      w-[40px]
      rounded-md
      transition
    "
            >
              <Search className="text-white" size={14} />
            </button>
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-1 md:gap-4">
          <button
            onClick={toggleTheme}
            className="py-2 rounded-md hover:bg-white/10 transition"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {user && (
            <div className="relative py-2 md:p-2 rounded-md hover:bg-white/10 cursor-pointer">
              <button onClick={() => setNotificationOpen(!notificationOpen)}>
                <Bell size={18} />
                {unreadCount > 0 && (
                  <span
                    className="
          absolute -top-2 -right-2 min-w-[18px] h-[18px] rounded-full bg-red-500 text-white text-xs flex items-center justify-center
        "
                  >
                    {unreadCount > 99 ? '99+' : unreadCount}
                  </span>
                )}
              </button>
              <NotificationPopup
                open={notificationOpen}
                onClose={() => setNotificationOpen(false)}
              />
            </div>
          )}
          <div className="relative py-2 md:p-2 rounded-md hover:bg-white/10 cursor-pointer">
            <Link href="/cart">
              <ShoppingCart size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
          <Link
            href="/user-dashboard/profile"
            className="w-8 h-8 rounded-full border border-white/20 cursor-pointer hover:scale-105 transition"
          >
            <Image
              src={getAvatarUrl(user?.avatar)}
              alt="User"
              width={32}
              height={32}
              className="w-8 h-8 rounded-full border border-white/20"
            />
          </Link>
        </div>
      </header>

      <div className="h-14" />
    </>
  );
}
