'use client';
import {
  Home,
  Settings,
  BarChart3,
  User,
  Store,
  Scale,
  Tag,
  Palette,
  Weight,
  Smile,
  MessageCircleCheck,
  ToolCase,
  BriefcaseBusiness,
} from 'lucide-react';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { useAuthRole } from '@/hooks/useAuthRole';

type Props = {
  collapsed: boolean;
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const units = ['g', 'mg', 'kg', 'lbs', 'l', 'ml', 'piece', 'pack'];

export default function UserSidebar({ collapsed, open, setOpen }: Props) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, role, isAdmin, isSeller, isUser } = useAuthRole();
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [color, setColor] = useState('');
  const [size, setSize] = useState('');
  const [weight, setWeight] = useState('');
  const [unit, setUnit] = useState('');

  const handleApplyFilters = () => {
    const params = new URLSearchParams(searchParams.toString());

    if (minPrice) {
      params.set('minPrice', minPrice);
    } else {
      params.delete('minPrice');
    }

    if (maxPrice) {
      params.set('maxPrice', maxPrice);
    } else {
      params.delete('maxPrice');
    }

    if (color) {
      params.set('color', color);
    } else {
      params.delete('color');
    }

    if (size) {
      params.set('size', size);
    } else {
      params.delete('size');
    }

    if (weight) {
      params.set('weight', weight);
    } else {
      params.delete('weight');
    }

    if (unit) {
      params.set('unit', unit);
    } else {
      params.delete('unit');
    }

    router.push(`${pathname}?${params.toString()}`);

    setOpen(false);
  };

  return (
    <>
      {/* OVERLAY */}

      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* SIDEBAR */}

      <aside
        className={`
          fixed left-0 top-14 z-[60]

          h-[calc(100vh-56px)]

          overflow-y-auto
          overflow-x-hidden

          scrollbar-thin
          scrollbar-track-transparent
          scrollbar-thumb-white/10

          border-r border-white/10
          bg-black/70 backdrop-blur-xl

          transition-all duration-300

          ${open ? 'translate-x-0' : '-translate-x-full'}

          md:translate-x-0

          ${collapsed ? 'md:w-[72px]' : 'md:w-[300px]'}

          w-[82vw]
          max-w-[300px]
        `}
      >
        {/* LOGO */}

        <div className="sticky top-0 z-20 border-b border-white/10 bg-black/80 p-4 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <Image
              src="/nbcomart-logo.png"
              alt="NBComart"
              width={42}
              height={42}
              className="rounded-xl"
            />

            {!collapsed && (
              <div>
                <h2 className="font-bold text-orange-400">NBComart</h2>

                <p className="text-xs text-white/40">Nearby Community Market</p>
              </div>
            )}
          </div>
        </div>

        {/* MAIN MENU */}

        <nav className="space-y-1 p-3">
          <Item
            icon={<Home />}
            label="Home"
            href="/"
            {...{
              collapsed,
              pathname,
              setOpen,
            }}
          />

          {(isAdmin || isSeller || isUser) && (
            <Item
              icon={<User />}
              label={
                user && user.name && role ? `${user.name} (${role})` : 'Profile'
              }
              href="/user-dashboard"
              {...{
                collapsed,
                pathname,
                setOpen,
              }}
            />
          )}

          <Item
            icon={<Smile />}
            label="Jokes"
            href="/joke-dashboard"
            {...{
              collapsed,
              pathname,
              setOpen,
            }}
          />
          
          <Item
            icon={<BriefcaseBusiness />}
            label="Job"
            href="/job-dashboard"
            {...{
              collapsed,
              pathname,
              setOpen,
            }}
          />
          <Item
            icon={<ToolCase />}
            label="Tools"
            href="/tool/image-compressor"
            {...{
              collapsed,
              pathname,
              setOpen,
            }}
          />
          {user && (
            <Item
              icon={<MessageCircleCheck />}
              label="Chat"
              href="/user-dashboard/chat"
              {...{
                collapsed,
                pathname,
                setOpen,
              }}
            />
          )}
          {(isSeller) && (
            <Item
              icon={<Store />}
              label="Shop"
              href="/shop-dashboard"
              {...{
                collapsed,
                pathname,
                setOpen,
              }}
            />
          )}

          {isAdmin && (
            <Item
              icon={<BarChart3 />}
              label="Admin"
              href="/admin-dashboard"
              {...{
                collapsed,
                pathname,
                setOpen,
              }}
            />
          )}

          {(isAdmin || isSeller || isUser) && (
            <Item
              icon={<Settings />}
              label="Settings"
              href="/user-dashboard/profile"
              {...{
                collapsed,
                pathname,
                setOpen,
              }}
            />
          )}
        </nav>

        {/* ================= PRODUCT FILTERS ================= */}

        {!collapsed && (
          <div className="space-y-4 px-3 pt-4">
            <h3 className="text-sm font-semibold text-white/70">
              Product Filters
            </h3>

            {/* PRICE */}

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="mb-3 flex items-center gap-2">
                <Tag size={16} className="text-orange-400" />

                <h4 className="text-sm font-medium text-white">Price Range</h4>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="
                    rounded-xl border border-white/10
                    bg-black/30 px-3 py-2
                    text-sm text-white
                    outline-none
                    placeholder:text-white/30
                    focus:border-orange-400
                  "
                />

                <input
                  type="number"
                  placeholder="Max"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="
                    rounded-xl border border-white/10
                    bg-black/30 px-3 py-2
                    text-sm text-white
                    outline-none
                    placeholder:text-white/30
                    focus:border-orange-400
                  "
                />
              </div>
            </div>

            {/* COLORS */}

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="mb-3 flex items-center gap-2">
                <Palette size={16} className="text-orange-400" />

                <h4 className="text-sm font-medium text-white">Colors</h4>
              </div>

              <div className="flex flex-wrap gap-3">
                <input
                  type="text"
                  placeholder="Color"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="w-full 
                    rounded-xl border border-white/10
                    bg-black/30 px-3 py-2
                    text-sm text-white
                    outline-none
                    placeholder:text-white/30
                    focus:border-orange-400
                  "
                />
              </div>
            </div>

            {/* SIZE */}

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="mb-3 flex items-center gap-2">
                <Scale size={16} className="text-orange-400" />

                <h4 className="text-sm font-medium text-white">Size</h4>
              </div>

              <div className="flex flex-wrap gap-2">
                <select
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="w-full 
                    rounded-xl border border-white/10
                    bg-black/30 px-3 py-2
                    text-sm text-white
                    outline-none
                    "
                >
                  <option key="select" value="">
                    Select Size
                  </option>
                  {sizes.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* WEIGHT FILTER */}

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 space-y-3">
              <div className="mb-3 flex items-center gap-2">
                <Weight size={16} className="text-orange-400" />
                <h4 className="text-sm font-medium text-white">
                  Weight / Unit
                </h4>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  placeholder="Weight"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="
        rounded-xl border border-white/10
        bg-black/30 px-3 py-2
        text-sm text-white
        outline-none
      "
                />

                <select
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  className="w-full 
                    rounded-xl border border-white/10
                    bg-black/30 px-3 py-2
                    text-sm text-white
                    outline-none
                    "
                >
                  <option key="select" value="">
                    Select Unit
                  </option>
                  {units.map((unit) => (
                    <option key={unit} value={unit}>
                      {unit}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* APPLY */}

            <button
              onClick={handleApplyFilters}
              className="
                w-full rounded-2xl
                bg-orange-500 py-3
                text-sm font-bold text-black
                transition hover:bg-orange-400
              "
            >
              Apply Filters
            </button>
          </div>
        )}

        {/* FOOTER */}

        {!collapsed && (
          <div className="border-t border-white/10 p-4">
            <div className="rounded-2xl bg-orange-500/10 p-4">
              <h3 className="font-semibold text-orange-400">Become Seller</h3>

              <p className="mt-1 text-xs leading-6 text-white/60">
                Start selling products on NBComart marketplace.
              </p>
              <Link href="/user-dashboard/profile">
                <button
                  className="
                  mt-3 w-full rounded-xl
                  bg-orange-500 py-2
                  text-sm font-semibold text-black
                  transition hover:bg-orange-400
                "
                >
                  Start Selling
                </button>
              </Link>
            </div>
          </div>
        )}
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
      onClick={() => setOpen(false)}
      className={`
        group relative flex items-center gap-3
        overflow-hidden rounded-xl
        px-3 py-3
        transition-all duration-300
        
        ${
          active
            ? 'bg-orange-500/10 text-orange-400'
            : 'text-white hover:bg-white/10 hover:translate-x-1'
        }
      `}
    >
      {/* ACTIVE BAR */}

      <span
        className={`
          absolute left-0 top-0 h-full w-1 rounded-r-xl
          bg-orange-400 transition-all duration-300
          
          ${active ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'}
        `}
      />

      {/* ICON */}

      <div
        className={`
          transition duration-300
          
          ${active ? 'scale-110 text-orange-400' : 'group-hover:scale-110'}
        `}
      >
        {icon}
      </div>

      {/* LABEL */}

      {!collapsed && <span className="text-sm font-medium">{label}</span>}

      {/* TOOLTIP */}

      {collapsed && (
        <span
          className="
            absolute left-20
            whitespace-nowrap rounded-md
            bg-black px-2 py-1
            text-xs text-white
            opacity-0 transition-all duration-200
            group-hover:opacity-100
          "
        >
          {label}
        </span>
      )}
    </Link>
  );
}
