'use client';
import { useRef, useState, KeyboardEvent, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useShop } from '@/hooks/useShop';
import { useSearchParams } from 'next/navigation';
import { useUpdateURL } from '@/utils/updateUrl';
import { ShopType } from '@/types/shop.types';
import { getAvatarUrl, getShopUrl } from '@/utils/getAvatarUrl';

export default function PublicShopClients() {
  const searchParams = useSearchParams();
  const { updateURL } = useUpdateURL();
  const { getShops } = useShop();
  const [shops, setShops] = useState<ShopType[]>([]);

  const listRef = useRef<HTMLDivElement>(null);

  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    pages: 1,
  });
  const [searchInput, setSearchInput] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [page, setPage] = useState(1);
  // ================= LOAD =================

  const loadShops = async ({
    currentPage = 1,
    currentSearch = '',
  }: {
    currentPage?: number;
    currentSearch?: string;
  }) => {
    try {
      const response = await getShops({
        page: currentPage,
        limit: pagination.limit,
        search: currentSearch,
      });

      const newShops = response?.data?.shops || [];
      const newPagination = response?.data?.pagination;
      setPagination(newPagination);
      setPage(currentPage);
      setShops(newShops);
    } catch (error) {
      console.log(error);
    }
  };

  // ================= INITIAL LOAD =================

  useEffect(() => {
    const pageParam = Number(searchParams.get('page') || 1);
    const searchParam = searchParams.get('search') || '';

    setSearchInput(searchParam);
    setActiveSearch(searchParam);

    loadShops({
      currentPage: pageParam,
      currentSearch: searchParam,
    });
  }, [searchParams]);

  // ================= PAGINATION =================

  const nextPage = async () => {
    if (page >= pagination.pages) return;
    const newPage = page + 1;
    updateURL(newPage, activeSearch);
    await loadShops({
      currentPage: newPage,
      currentSearch: activeSearch,
    });
  };

  const prevPage = async () => {
    if (page <= 1) return;
    const newPage = page - 1;
    updateURL(newPage, activeSearch);
    await loadShops({
      currentPage: newPage,
      currentSearch: activeSearch,
    });
  };

  // ================= SEARCH =================

  const handleSearch = async () => {
    setPage(1);
    setActiveSearch(searchInput);
    updateURL(1, searchInput);
    await loadShops({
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



  return (
    <section className="min-h-screen pb-20">
      <div className="mx-auto max-w-7xl space-y-6 px-3 sm:px-4 md:px-6">
        {/* ================= SEARCH ================= */}

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white md:text-3xl">
              NBComart Shops
            </h2>

            <p className="mt-1 text-sm text-white/50">Browse all sellers</p>
          </div>

          <div className="w-full lg:w-[380px]">
            {/* SEARCH */}
            <div className="sticky top-0 z-10 border-b border-white/10 bg-black/70 p-3 backdrop-blur">
              <div className="flex gap-2">
                <input
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  onKeyDown={handleSearchEnter}
                  placeholder="Search shops..."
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
        </div>
        {/* ================= PRODUCT GRID ================= */}

        <div
          className="
            grid
            grid-cols-1
            gap-5
            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-4
          "
        >
          {shops.map((shop) => (
            <Link key={shop.shopId} href={`/shop/${shop.shopId}`}>
              <div className="group h-full overflow-hidden rounded-3xl border border-white/10 bg-black/40 transition hover:border-orange-400">
                {/* IMAGE */}

                <div className="relative h-52 overflow-hidden sm:h-56">
                  <Image
                    src={
                      shop.images?.length
                        ? getShopUrl(shop.images[0])
                        : '/nbcomart-logo.png'
                    }
                    alt={shop.name}
                    fill
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>

                {/* DETAILS */}

                <div className="flex h-[calc(100%-208px)] flex-col space-y-4 p-4">
                  <div>
                    <h2 className="line-clamp-1 text-lg font-semibold text-white">
                      {shop.name}
                    </h2>

                    <p className="mt-1 text-xs text-white/50">
                      Email: {shop.email}
                    </p>
                    <p className="mt-1 text-xs text-orange-400">
                      Delivery Location: {shop.deliveryLocation}
                    </p>
                  </div>
                  {/* ================= SELLER ================= */}
                  <div className="flex items-center gap-3">
                    <div className="relative h-10 w-10 overflow-hidden rounded-full border border-white/10">
                      <Image
                        src={
                          shop.owner?.avatar
                            ? getAvatarUrl(shop.owner.avatar)
                            : '/nbcomart-logo.png'
                        }
                        alt={shop.owner?.name || 'user'}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div>
                      <p className="text-sm font-medium text-white">
                        {shop.owner?.name}
                      </p>

                      <p className="text-xs text-white/40">Verified Seller</p>
                    </div>
                  </div>

                  {/* DELIVERY LOCATION */}

                  <div className="mt-auto flex items-center justify-between pt-2">
                    <button className="rounded-xl bg-orange-500 px-4 py-2 text-xs font-semibold text-black transition hover:bg-orange-400">
                      View
                    </button>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        {/* PAGINATION */}
        <div className="flex items-center justify-center gap-3 mt-6 px-4 py-2 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md text-white shadow-lg">
          <button
            onClick={prevPage}
            disabled={page === 1}
            className="px-3 py-1 bg-white/10 rounded"
          >
            Prev
          </button>

          <span>
            Page {page} / {pagination.pages}
          </span>

          <button
            onClick={nextPage}
            disabled={page === pagination.pages}
            className="px-3 py-1 bg-white/10 rounded"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}
