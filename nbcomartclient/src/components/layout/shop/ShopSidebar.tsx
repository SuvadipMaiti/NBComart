'use client';

import {
  Home,
  ShoppingBag,
  Settings,
  BarChart3,
  User,
} from 'lucide-react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useAuthRole } from '@/hooks/useAuthRole';

type Props = {
  collapsed: boolean;
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function ShopSidebar({ collapsed, open, setOpen }: Props) {
  const pathname = usePathname();
  const { user, role, isAdmin, isSeller, isUser } = useAuthRole();

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-14 left-0 z-[60]
          h-[calc(100vh-56px)]
          transition-all duration-300 ease-in-out
          ${open ? 'translate-x-0' : '-translate-x-full'}
          md:translate-x-0
          ${collapsed ? 'md:w-20' : 'md:w-72'}
          w-72
          bg-black/60 backdrop-blur-xl border-r border-white/10
        `}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 p-4 border-b border-white/10">
          <Image
            src="/nbcomart-logo.png"
            alt="NBcomart"
            width={40}
            height={40}
            className="rounded-md"
          />

          {!collapsed && (
            <span className="font-bold text-orange-400 tracking-wide">
              NBComart
            </span>
          )}
        </div>

        {/* Menu */}
        <nav className="p-2 space-y-1 relative">
          <Item
            icon={<Home />}
            label="Home"
            href="/"
            {...{ collapsed, pathname, setOpen }}
          />
          {(isAdmin || isSeller || isUser) && (
            <Item
              icon={<User />}
              label={
                user && user.name && role ? `${user.name} (${role})` : 'Profile'
              }
              href="/user-dashboard"
              {...{ collapsed, pathname, setOpen }}
            />
          )}
          {/* <Item
            icon={<Smile />}
            label="Jokes"
            href="/joke-dashboard"
            {...{ collapsed, pathname, setOpen }}
          /> */}
          {(isAdmin || isSeller) && (
            <Item
              icon={<ShoppingBag />}
              label="Shop"
              href="/shop-dashboard"
              {...{ collapsed, pathname, setOpen }}
            />
          )}
          {isAdmin && (
            <Item
              icon={<BarChart3 />}
              label="Admin"
              href="/admin-dashboard"
              {...{ collapsed, pathname, setOpen }}
            />
          )}
          {(isAdmin || isSeller || isUser) && (
            <Item
              icon={<Settings />}
              label="Settings"
              href="/user-dashboard/profile"
              {...{ collapsed, pathname, setOpen }}
            />
          )}
        </nav>
      </aside>
    </>
  );
}

function Item({
  icon,
  label,
  href,
  collapsed,
  pathname,
  setOpen,
}: {
  icon: React.ReactNode;
  label: string;
  href: string;
  collapsed: boolean;
  pathname: string;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const active = pathname === href;

  return (
    <Link
      href={href}
      onClick={() => setOpen(false)} // mobile auto close
      className={`
        relative group flex items-center gap-3 px-3 py-2 rounded-md
        transition-all duration-300 ease-in-out overflow-hidden
        ${active ? 'text-orange-400' : 'hover:bg-white/10 hover:translate-x-1'}
      `}
    >
      {/* ACTIVE INDICATOR (LEFT BAR ANIMATION) */}
      <span
        className={`
          absolute left-0 top-0 h-full w-1 rounded-r-md
          bg-orange-400 transition-all duration-300
          ${active ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'}
        `}
      />

      {/* ICON */}
      <div
        className={`
          text-lg transition-transform duration-300
          ${active ? 'scale-110 text-orange-400' : 'group-hover:scale-110'}
        `}
      >
        {icon}
      </div>

      {/* LABEL */}
      {!collapsed && (
        <span className="transition-all duration-300">{label}</span>
      )}

      {/* TOOLTIP (collapsed mode) */}
      {collapsed && (
        <span
          className="
          absolute left-20 whitespace-nowrap
          bg-black text-xs px-2 py-1 rounded-md
          opacity-0 group-hover:opacity-100
          transition-all duration-200
        "
        >
          {label}
        </span>
      )}

      {/* ACTIVE BACKGROUND GLOW */}
      {active && (
        <span className="absolute inset-0 bg-orange-500/10 rounded-md blur-sm -z-10" />
      )}
    </Link>
  );
}
