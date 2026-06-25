'use client';

import Link from 'next/link';

export default function ShopDashboard() {
  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-orange-400">
            Shop Dashboard
          </h1>

          <p className="text-sm text-white/50">
            Manage your shops, products, orders & analytics
          </p>
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          
          {/* GET ALL ORDERS */}
          <Link
            href="/shop-dashboard/order"
            className="rounded-lg border border-white/10 bg-black/40 px-4 py-2 text-center text-sm font-semibold text-white transition hover:border-orange-400"
          >
            View All Orders
          </Link>

          {/* CREATE SHOP */}
          <Link
            href="/shop-dashboard/shop"
            className="rounded-lg bg-orange-500 px-4 py-2 text-center text-sm font-semibold text-black transition hover:bg-orange-400"
          >
            + Create Shop
          </Link>
        </div>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <Card title="Users" value="1,240" />
        <Card title="Orders" value="320" />
        <Card title="Revenue" value="₹45,000" />
        <Card title="Products" value="890" />
      </div>
    </div>
  );
}

type CardProps = {
  title: string;
  value: string;
};

function Card({ title, value }: CardProps) {
  return (
    <div className="rounded-xl border border-white/10 bg-black/40 p-4">
      <p className="text-sm text-white/60">{title}</p>
      <h2 className="text-xl font-bold text-orange-400">{value}</h2>
    </div>
  );
}