'use client';

import Link from 'next/link';
import {
  ShoppingCart,
  Package,
  MessageCircle,
} from 'lucide-react';

export default function UserDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-orange-400">
          User Dashboard
        </h1>

        <Link
          href="/product"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 font-semibold text-black transition hover:bg-orange-400"
        >
          <ShoppingCart size={18} />
          Create Order
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card
          title="My Orders"
          value="View"
          href="/user-dashboard/order"
          icon={<Package size={20} />}
        />

        <Card
          title="Cart"
          value="Open"
          href="/cart"
          icon={<ShoppingCart size={20} />}
        />

        <Card
          title="Shop List"
          value="Browse"
          href="/shop"
          icon={<ShoppingCart size={20} />}
        />

        <Card
          title="Messages"
          value="Chat"
          href="/chat"
          icon={<MessageCircle size={20} />}
        />
      </div>
    </div>
  );
}

type CardProps = {
  title: string;
  value: string;
  href: string;
  icon: React.ReactNode;
};

function Card({
  title,
  value,
  href,
  icon,
}: CardProps) {
  return (
    <Link
      href={href}
      className="bg-black/40 p-4 rounded-xl border border-white/10 hover:border-orange-500 transition block"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-orange-400">{icon}</span>
      </div>

      <p className="text-white/60 text-sm">{title}</p>

      <h2 className="text-lg text-orange-400 font-bold">
        {value}
      </h2>
    </Link>
  );
}