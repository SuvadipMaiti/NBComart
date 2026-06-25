'use client';

import { useOrder } from '@/hooks/useOrder';
import { formatStatus } from '@/utils/formStatus';
import { useUpdateOrderURL } from '@/utils/updateUrl';
import { Phone } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { KeyboardEvent, useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';

export default function SellerOrder() {
  const searchParams = useSearchParams();
  const { updateOrderURL } = useUpdateOrderURL();

  const listRef = useRef<HTMLDivElement>(null);
  const { getMyShopOrders } = useOrder();
  const [orders, setOrders] = useState<any[]>([]);
  const [sort, setSort] = useState('');

  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    pages: 1,
  });

  const [searchInput, setSearchInput] = useState('');

  const [activeSearch, setActiveSearch] = useState('');

  const [page, setPage] = useState(1);

  const loadOrder = async ({
    currentPage = 1,
    currentSearch = '',
    currentSort = '',
  }: {
    currentPage?: number;
    currentSearch?: string;
    currentSort?: string;
  }) => {
    try {
      const response = await getMyShopOrders({
        page: currentPage,
        limit: pagination.limit,
        search: currentSearch,
        sort: currentSort,
      });

      const newOrders = response?.data?.orders || [];
      const newPagination = response?.data?.pagination;

      setPagination(newPagination);
      setPage(currentPage);
      setSort(currentSort);
      setOrders(newOrders);
    } catch (error) {
      console.log(error);
      toast.error('Failed to load orders');
    }
  };

  useEffect(() => {
    const pageParam = Number(searchParams.get('page') || 1);
    const searchParam = searchParams.get('search') || '';

    setSearchInput(searchParam);
    setActiveSearch(searchParam);

    loadOrder({
      currentPage: pageParam,
      currentSearch: searchParam,
    });
  }, [searchParams]);

  const nextPage = async () => {
    if (page >= pagination.pages) return;

    const newPage = page + 1;
    updateOrderURL(newPage, activeSearch, sort);

    await loadOrder({
      currentPage: newPage,
      currentSearch: activeSearch,
    });
  };

  const prevPage = async () => {
    if (page <= 1) return;

    const newPage = page - 1;
    updateOrderURL(newPage, activeSearch, sort);

    await loadOrder({
      currentPage: newPage,
      currentSearch: activeSearch,
    });
  };

  const handleSearch = async () => {
    setPage(1);
    setActiveSearch(searchInput);
    updateOrderURL(1, searchInput, sort);

    await loadOrder({
      currentPage: 1,
      currentSearch: searchInput,
    });

    if (listRef.current) {
      listRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSearchEnter = async (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      await handleSearch();
    }
  };

  const handleSortChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    updateOrderURL(1, searchInput, value);

    await loadOrder({
      currentPage: 1,
      currentSearch: searchInput,
      currentSort: value,
    });

    if (listRef.current) {
      listRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen pb-20">
      <div className="mx-auto max-w-7xl space-y-4 px-3 sm:px-4 md:px-6">
        {/* HEADER */}
        <div className="space-y-1">
          <h1 className="text-lg sm:text-xl md:text-3xl font-bold text-white">
            My Orders
          </h1>
          <p className="text-xs text-white/50">
            Track your orders and delivery status
          </p>
        </div>

        {/* SEARCH + SORT (RESPONSIVE FIXED) */}
        <div className="sticky top-0 z-10 border-b border-white/10 bg-black/70 p-3 backdrop-blur">
          <div className="flex flex-col md:flex-row gap-2 md:items-center">
            {/* SEARCH */}
            <div className="flex w-full gap-2">
              <input
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyDown={handleSearchEnter}
                placeholder="Search orders..."
                className="w-full rounded bg-white/10 p-2 text-sm text-white outline-none"
              />

              <button
                onClick={handleSearch}
                className="rounded bg-orange-500 px-4 text-sm font-semibold text-black hover:bg-orange-400"
              >
                Search
              </button>
            </div>

            {/* SORT */}
            <div className="w-full md:w-[260px]">
              <select
                value={sort}
                onChange={handleSortChange}
                className="w-full rounded bg-white/10 px-3 py-2 text-sm text-white outline-none"
              >
                <option value="" className="text-black">
                  Select One
                </option>
                <option value="pending" className="text-black">
                  Pending
                </option>
                <option value="confirmed" className="text-black">
                  Confirmed
                </option>
                <option value="packaged" className="text-black">
                  Packaged
                </option>
                <option value="shipped" className="text-black">
                  Shipped
                </option>
                <option value="out_for_delivery" className="text-black">
                  Out for Delivery
                </option>
                <option value="delivered" className="text-black">
                  Delivered
                </option>
                <option value="cancelled" className="text-black">
                  Cancelled
                </option>
                <option value="refund_requested" className="text-black">
                  Refund Requested
                </option>
                <option value="refund_approved" className="text-black">
                  Refund Approved
                </option>
                <option value="replace_requested" className="text-black">
                  Replace Requested
                </option>
                <option value="replace_approved" className="text-black">
                  Replace Approved
                </option>
              </select>
            </div>
          </div>
        </div>

        {/* ORDERS LIST */}
        <div ref={listRef} className="h-[100vh] overflow-y-auto p-2 sm:p-3">
          <div className="space-y-3">
            {orders.map((order, index) => (
              <div
                key={`${order._id}-${index}`}
                className="rounded-xl border border-white/10 bg-black/40"
              >
                {/* TOP */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-white/10 px-3 py-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">
                      {order?.shop?.name}
                    </p>
                    <p className="text-[11px] text-white/50">
                      {order?.orderId}
                    </p>
                  </div>

                  <div className="text-[11px] text-white/50">
                    Ships From: {order?.shop?.deliveryLocation}
                    <div className="flex items-center gap-2 text-green-400">
                      <a
                        href={`tel:${order?.shop?.phone}`}
                        className="flex items-center gap-2 text-green-400"
                      >
                        <Phone size={16} />
                        {order?.shop?.phone}
                      </a>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-green-400">
                      {formatStatus(order.status)}
                    </p>
                    <p className="text-[11px] text-white/50">
                      ₹{order.totalAmount}
                    </p>
                  </div>
                </div>

                {/* ITEMS */}
                <div className="px-3 py-2 space-y-1">
                  {order.groups?.map((group: any, i: number) =>
                    group.items.map((item: any, j: number) => (
                      <div
                        key={`${i}-${j}`}
                        className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-xs text-white/70 gap-1"
                      >
                        <span className="truncate">
                          {item.product.name} × {item.quantity}
                        </span>

                        <span className="text-orange-400">
                          ₹{item.price * item.quantity}
                        </span>
                      </div>
                    )),
                  )}
                </div>

                {/* BOTTOM */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-t border-white/10 px-3 py-2 text-[11px] text-white/50">
                  <span>{order?.user?.name}</span>

                  <span>
                    {order?.deliveryAddress}
                    <a
                      href={`tel:${order?.phone}`}
                      className="flex items-center gap-2 text-green-400"
                    >
                      <Phone size={16} />
                      {order?.phone}
                    </a>
                  </span>

                  <Link
                    href={`/shop-dashboard/order/${order.orderId}`}
                    className="text-orange-400"
                  >
                    View →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* EMPTY */}
          {orders.length === 0 && (
            <div className="flex flex-col items-center justify-center rounded-xl border border-white/10 bg-black/40 px-4 py-10 text-center">
              <Image
                src="/nbcomart-logo.png"
                alt="Empty Orders"
                width={80}
                height={80}
                className="opacity-40"
              />
              <h2 className="mt-4 text-lg font-bold text-white">
                No Orders Yet
              </h2>
              <p className="text-xs text-white/50">
                Start shopping to see your orders here
              </p>
            </div>
          )}
        </div>

        {/* PAGINATION */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-6 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white">
          <button
            onClick={prevPage}
            disabled={page === 1}
            className="px-3 py-1 bg-white/10 rounded w-full sm:w-auto"
          >
            Prev
          </button>

          <span className="text-xs sm:text-sm">
            Page {page} / {pagination.pages}
          </span>

          <button
            onClick={nextPage}
            disabled={page === pagination.pages}
            className="px-3 py-1 bg-white/10 rounded w-full sm:w-auto"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}
