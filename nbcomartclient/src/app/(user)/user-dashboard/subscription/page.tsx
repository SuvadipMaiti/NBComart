'use client';

import { useMemo, useState } from 'react';

const productOptions = [
  { label: '10 Products / Shop', value: 10, price: 0 },
  { label: '20 Products / Shop', value: 20, price: 100 },
  { label: '50 Products / Shop', value: 50, price: 250 },
  { label: '100 Products / Shop', value: 100, price: 500 },
];

const salesOptions = [
  { label: '₹10,000 Sales', value: 10000, price: 0 },
  { label: '₹20,000 Sales', value: 20000, price: 100 },
  { label: '₹50,000 Sales', value: 50000, price: 300 },
  { label: '₹1,00,000 Sales', value: 100000, price: 500 },
  { label: '₹5,00,000 Sales', value: 500000, price: 1000 },
];

export default function SubscriptionPlans() {
  const [products, setProducts] = useState(productOptions[0]);
  const [sales, setSales] = useState(salesOptions[0]);

  const total = useMemo(() => {
    return products.price + sales.price;
  }, [products, sales]);

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-orange-400">
          Build Your Seller Plan
        </h1>

        <p className="mt-3 text-gray-400 max-w-2xl mx-auto">
          Select products per shop and monthly sales capacity that fits your business.
        </p>
      </div>

      {/* ONLY 2 CARDS NOW */}
      <div className="grid gap-6 xl:grid-cols-2">
        <SelectorCard
          title="Products Per Shop"
          options={productOptions}
          selected={products}
          onSelect={setProducts}
        />

        <SelectorCard
          title="Monthly Sales Limit"
          options={salesOptions}
          selected={sales}
          onSelect={setSales}
        />
      </div>

      <div className="rounded-2xl border border-orange-400 bg-orange-500/10 p-6">
        <h2 className="text-2xl font-bold text-orange-400">
          Selected Plan
        </h2>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl bg-black/30 p-4">
            <p className="text-sm text-gray-400">Products</p>
            <p className="mt-1 font-semibold text-white">
              {products.label}
            </p>
          </div>

          <div className="rounded-xl bg-black/30 p-4">
            <p className="text-sm text-gray-400">Sales Capacity</p>
            <p className="mt-1 font-semibold text-white">
              {sales.label}
            </p>
          </div>
        </div>

        <div className="my-6 h-px bg-white/10" />

        <div className="flex items-center justify-between">
          <span className="text-lg text-white">
            Monthly Subscription
          </span>

          <span className="text-4xl font-bold text-orange-400">
            ₹{total}
          </span>
        </div>

        <button className="mt-6 w-full rounded-xl bg-orange-500 py-3 font-semibold text-white transition hover:bg-orange-600">
          Subscribe Now
        </button>
      </div>
    </div>
  );
}

type Option = {
  label: string;
  value: number;
  price: number;
};

type SelectorCardProps = {
  title: string;
  options: Option[];
  selected: Option;
  onSelect: (option: Option) => void;
};

function SelectorCard({
  title,
  options,
  selected,
  onSelect,
}: SelectorCardProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/40 p-5">
      <h3 className="mb-4 text-lg font-bold text-white">
        {title}
      </h3>

      <div className="space-y-3">
        {options.map((option) => {
          const active = selected.value === option.value;

          return (
            <button
              key={option.value}
              onClick={() => onSelect(option)}
              className={`w-full rounded-xl border p-4 text-left transition ${
                active
                  ? 'border-orange-400 bg-orange-500/10'
                  : 'border-white/10 hover:border-orange-400/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-medium text-white">
                  {option.label}
                </span>

                <span className="font-semibold text-orange-400">
                  {option.price === 0 ? 'Free' : `₹${option.price}`}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}