'use client';

import Link from 'next/link';
import {
  Package,
  Users,
  ShoppingCart,
  IndianRupee,
  Tags,
  ImageIcon,
  Database,
} from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-orange-400">Admin Dashboard</h1>
        <p className="text-sm text-white/60 mt-1">
          Manage your store, categories, sliders and products.
        </p>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <ActionCard
            title="Manage Categories"
            description="Create, edit and delete categories"
            href="/admin-dashboard/category"
            icon={<Tags size={22} />}
          />

          <ActionCard
            title="Manage Sliders"
            description="Homepage banner sliders"
            href="/admin-dashboard/slider"
            icon={<ImageIcon size={22} />}
          />

          <ActionCard
            title="Manage Delivery Location"
            description="Create, edit and delete Delivery Locations"
            href="/admin-dashboard/delivery-location"
            icon={<ImageIcon size={22} />}
          />
          <ActionCard
            title="Database Backup"
            description="Export all MongoDB collections as JSON"
            href="/admin-dashboard/backup"
            icon={<Database size={22} />}
          />
        </div>
      </div>

      {/* Statistics */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Overview</h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card title="Users" value="1,240" icon={<Users size={20} />} />

          <Card title="Orders" value="320" icon={<ShoppingCart size={20} />} />

          <Card
            title="Revenue"
            value="₹45,000"
            icon={<IndianRupee size={20} />}
          />

          <Card title="Products" value="890" icon={<Package size={20} />} />
        </div>
      </div>
    </div>
  );
}

type CardProps = {
  title: string;
  value: string;
  icon?: React.ReactNode;
};

function Card({ title, value, icon }: CardProps) {
  return (
    <div className="bg-black/40 p-4 rounded-xl border border-white/10">
      <div className="flex items-center justify-between mb-2">
        <p className="text-white/60 text-sm">{title}</p>
        {icon}
      </div>

      <h2 className="text-xl text-orange-400 font-bold">{value}</h2>
    </div>
  );
}

type ActionCardProps = {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
};

function ActionCard({ title, description, href, icon }: ActionCardProps) {
  return (
    <Link
      href={href}
      className="bg-black/40 border border-white/10 rounded-xl p-5 hover:border-orange-400 transition"
    >
      <div className="text-orange-400 mb-3">{icon}</div>

      <h3 className="font-semibold text-white">{title}</h3>

      <p className="text-sm text-white/60 mt-1">{description}</p>
    </Link>
  );
}
