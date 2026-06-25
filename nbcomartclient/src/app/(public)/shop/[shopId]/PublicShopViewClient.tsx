'use client';

import { useRef, useState, KeyboardEvent, useEffect } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import useEmblaCarousel from 'embla-carousel-react';
import { useParams, useSearchParams } from 'next/navigation';
import { useProduct } from '@/hooks/useProduct';
import { ShopType } from '@/types/shop.types';
import { ProductType } from '@/types/product.types';
import { useShop } from '@/hooks/useShop';
import { useUpdateURL } from '@/utils/updateUrl';
import { getAvatarUrl, getProductUrl, getShopUrl } from '@/utils/getAvatarUrl';
import { Mail, MessageCircleCheck, Phone } from 'lucide-react';

export default function PublicShopViewClient() {
  const searchParams = useSearchParams();
  const params = useParams();
  const shop = params.shopId as string;
  const { getProductsByShopId } = useProduct();
  const { getShopByShopId } = useShop();
  const { updateURL } = useUpdateURL();
  const [shopData, setShopData] = useState<ShopType | null>(null);
  const [products, setProducts] = useState<ProductType[]>([]);
  const listRef = useRef<HTMLDivElement>(null);
  const shopImages = shopData?.images ?? [];

  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    pages: 1,
  });
  const [searchInput, setSearchInput] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState('-createdAt');

  const [shopRef] = useEmblaCarousel({
    loop: true,
  });

  // ================= LOAD =================

  const loadShopProducts = async ({
    shop,
    currentPage = 1,
    currentSearch = '',
    currentSort = '-createdAt',
  }: {
    shop: string;
    currentPage?: number;
    currentSearch?: string;
    currentSort?: string;
  }) => {
    try {
      const shopRes = await getShopByShopId(shop);
      setShopData(shopRes?.data);
      const response = await getProductsByShopId({
        shopId: shop,
        page: currentPage,
        limit: pagination.limit,
        search: currentSearch,
        sort: currentSort,
      });

      const newProducts = response?.data?.products || [];
      const newPagination = response?.data?.pagination;
      setPagination(newPagination);
      setPage(currentPage);
      setProducts(newProducts);
      setSort(currentSort);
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

    loadShopProducts({
      shop,
      currentPage: pageParam,
      currentSearch: searchParam,
      currentSort: sort,
    });
  }, [searchParams, shop]);

  // ================= SEARCH =================

  const handleSearch = async () => {
    setPage(1);
    setActiveSearch(searchInput);
    updateURL(1, searchInput);
    await loadShopProducts({
      shop,
      currentPage: 1,
      currentSearch: searchInput,
      currentSort: sort,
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

  // ================= PAGINATION =================

  const nextPage = async () => {
    if (page >= pagination.pages) return;
    const newPage = page + 1;
    updateURL(newPage, activeSearch);
    await loadShopProducts({
      shop,
      currentPage: newPage,
      currentSearch: activeSearch,
      currentSort: sort,
    });
  };

  const prevPage = async () => {
    if (page <= 1) return;
    const newPage = page - 1;
    updateURL(newPage, activeSearch);
    await loadShopProducts({
      shop,
      currentPage: newPage,
      currentSearch: activeSearch,
      currentSort: sort,
    });
  };

  // ================= SHORT CHANGE =================
  const handleSortChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    await loadShopProducts({
      shop,
      currentPage: 1,
      currentSearch: searchInput,
      currentSort: value,
    });
    if (listRef.current) {
      listRef.current.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="min-h-screen pb-20">
      <div className="mx-auto max-w-7xl space-y-6 px-3 sm:px-4 md:px-6">
        {/* ================= SHOP ================= */}

        <div className="overflow-hidden rounded-3xl" ref={shopRef}>
          <div className="flex">
            {shopImages.length > 0 &&
              shopImages.map((image, index) => (
                <div key={index} className="min-w-0 flex-[0_0_100%]">
                  <div className="relative h-[180px] overflow-hidden sm:h-[260px] md:h-[380px] lg:h-[450px]">
                    <Image
                      src={image ? getShopUrl(image) : '/nbcomart-logo.png'}
                      alt="Shop Banner"
                      fill
                      priority
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* ================= SHOP DETAILS ================= */}

        <div className="rounded-3xl border border-white/10 bg-black/40 p-4 sm:p-6">
          <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
            {/* LEFT */}

            <div className="flex items-start gap-4">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border border-white/10 sm:h-24 sm:w-24">
                <Image
                  src={
                    shopData?.owner?.avatar
                      ? getAvatarUrl(shopData?.owner?.avatar)
                      : '/nbcomart-logo.png'
                  }
                  alt="user"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="min-w-0">
                <h1 className="line-clamp-1 text-2xl font-bold text-white sm:text-3xl">
                  {shopData?.name}
                </h1>

                <p className="mt-1 text-lg text-green-400">
                  {shopData?.owner?.name}
                </p>
                <p className="mt-1 text-sm text-orange-400">Verified Seller</p>

                <p
                  dangerouslySetInnerHTML={{
                    __html: shopData?.description ?? '',
                  }}
                  className="mt-3 text-sm leading-6 text-white/60"
                />

                {/* <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/70">
                    ⭐ 4.9 Rating
                  </span>

                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/70">
                    12k Products Sold
                  </span>

                  <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-400">
                    Fast Delivery
                  </span>
                </div> */}
              </div>
            </div>

            {/* RIGHT */}

            {/* <div className="w-full lg:w-auto lg:max-w-[420px]">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-2xl border border-white/10 bg-black/40 p-4 text-center">
                  <p className="text-lg font-bold text-orange-400 sm:text-2xl">
                    850+
                  </p>

                  <p className="mt-1 text-[11px] text-white/50 sm:text-xs">
                    Products
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/40 p-4 text-center">
                  <p className="text-lg font-bold text-orange-400 sm:text-2xl">
                    25k+
                  </p>

                  <p className="mt-1 text-[11px] text-white/50 sm:text-xs">
                    Customers
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/40 p-4 text-center">
                  <p className="text-lg font-bold text-orange-400 sm:text-2xl">
                    4.9
                  </p>

                  <p className="mt-1 text-[11px] text-white/50 sm:text-xs">
                    Rating
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/40 p-4 text-center">
                  <p className="text-lg font-bold text-orange-400 sm:text-2xl">
                    24h
                  </p>

                  <p className="mt-1 text-[11px] text-white/50 sm:text-xs">
                    Delivery
                  </p>
                </div>
              </div>
            </div> */}
          </div>

          {/* EXTRA DETAILS */}

          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
              <p className="text-xs text-white/40">Delivery Area</p>

              <p className="mt-2 text-sm font-medium text-white">
                {shopData?.deliveryLocation}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
              <p className="text-xs text-white/40">Chat</p>
              <Link
                href={`/user-dashboard/chat?username=${shopData?.owner?.username}`}
              >
                <p className="mt-2 text-sm font-medium text-white">
                  <MessageCircleCheck /> Click here
                </p>
              </Link>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
              <p className="text-xs text-white/40">Delivery Time</p>

              <p className="mt-2 text-sm font-medium text-white">24h</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
              <p className="text-xs text-white/40">Support</p>

              <p className="mt-2 text-sm font-medium text-white">
                24/7 Customer Support
                <a
                  href={`tel:${shopData?.phone}`}
                  className="flex items-center gap-2 text-green-400"
                >
                  <Phone size={16} />
                  {shopData?.phone}
                </a>
                <a
                  href={`mail:${shopData?.email}`}
                  className="flex items-center gap-2 text-green-400"
                >
                  <Mail size={16} />
                  {shopData?.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* ================= SEARCH ================= */}

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white md:text-3xl">
              Shop Products
            </h2>

            <p className="mt-1 text-sm text-white/50">Browse seller products</p>
          </div>

          <div className="w-full lg:w-[380px]">
            {/* SEARCH */}
            <div className="sticky top-0 z-10 border-b border-white/10 bg-black/70 p-3 backdrop-blur">
              <div className="flex gap-2">
                <input
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  onKeyDown={handleSearchEnter}
                  placeholder="Search shop products..."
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
          <div className="w-full md:w-[380px]">
            <div className="sticky top-0 z-10 border-b border-white/10 bg-black/70 p-3 backdrop-blur">
              <div className="flex gap-2">
                {/* SORT DROPDOWN */}
                <select
                  value={sort}
                  onChange={handleSortChange}
                  className="w-full rounded bg-white/10 px-3 py-2 text-sm text-white outline-none"
                >
                  <option value="" className="text-black">
                    Select One
                  </option>
                  <option value="bestRated" className="text-black">
                    Best Rated
                  </option>
                  <option value="mostReviewed" className="text-black">
                    Most Reviewed
                  </option>
                  <option value="-createdAt" className="text-black">
                    Newest
                  </option>
                  <option value="createdAt" className="text-black">
                    Oldest
                  </option>
                  <option value="priceLowToHigh" className="text-black">
                    Price: Low to High
                  </option>
                  <option value="priceHighToLow" className="text-black">
                    Price: High to Low
                  </option>
                  <option value="name" className="text-black">
                    Name A-Z
                  </option>
                  <option value="-name" className="text-black">
                    Name Z-A
                  </option>
                </select>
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
          {products.map((product) => (
            <Link
              key={product.productId}
              href={`/product/${product.productId}/${product?.variants[0]?.productVariantId}`}
            >
              <div className="group h-full overflow-hidden rounded-3xl border border-white/10 bg-black/40 transition hover:border-orange-400">
                {/* IMAGE */}

                <div className="relative h-52 overflow-hidden sm:h-56">
                  <Image
                    src={
                      product.images?.length
                        ? getProductUrl(product.images[0])
                        : '/nbcomart-logo.png'
                    }
                    alt={product.name || 'product'}
                    fill
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>

                {/* DETAILS */}

                <div className="flex h-[calc(100%-208px)] flex-col space-y-4 p-4">
                  <div>
                    <h2 className="line-clamp-1 text-lg font-semibold text-white">
                      {product.name}
                    </h2>
                    <div className="flex items-center gap-2">
                      <span className="text-yellow-400">
                        {'★'.repeat(Math.round(product?.averageRating || 0))}
                        {'☆'.repeat(
                          5 - Math.round(product?.averageRating || 0),
                        )}
                      </span>

                      <span className="text-xs text-white/60">
                        {product?.averageRating.toFixed(1)}
                      </span>

                      <span className="text-xs text-white/40">
                        ({product.reviewCount || 0} reviews)
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-white/50">
                      Delivery Location: {product?.shop?.deliveryLocation ?? ''}
                    </p>
                  </div>

                  {/* SELLER */}

                  <div className="flex items-center gap-3">
                    <div className="relative h-10 w-10 overflow-hidden rounded-full border border-white/10">
                      <Image
                        src={
                          product.shop?.images?.length
                            ? getShopUrl(product.shop.images[0])
                            : '/nbcomart-logo.png'
                        }
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="min-w-0">
                      <p className="line-clamp-1 text-sm font-medium text-white">
                        {product?.shop?.name}
                      </p>

                      <p className="text-xs text-white/40">Verified Seller</p>
                    </div>
                  </div>

                  {/* PRICE */}

                  <div className="mt-auto flex items-center justify-between pt-2">
                    <span className="text-xl font-bold text-orange-400">
                      ₹{product?.variants[0]?.price}
                    </span>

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
