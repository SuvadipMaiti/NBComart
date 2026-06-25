'use client';
import Image from 'next/image';
import Link from 'next/link';

import { useProduct } from '@/hooks/useProduct';
import { useUpdateProductURL } from '@/utils/updateUrl';
import { useEffect, useRef, useState, KeyboardEvent } from 'react';
import { ProductType } from '@/types/product.types';
import { useSearchParams } from 'next/navigation';
import { getProductUrl, getShopUrl } from '@/utils/getAvatarUrl';
import { useCategory } from '@/hooks/useCategory';
import { CategoryType } from '@/types/category.types';

export default function PublicProductClient() {
  const searchParams = useSearchParams();
  const { getProducts } = useProduct();
  const { getCategories } = useCategory();
  const { updateProductURL } = useUpdateProductURL();
  const [products, setProducts] = useState<ProductType[]>([]);
  const [categories, setCategories] = useState<CategoryType[]>([]);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(0);
  const [color, setColor] = useState('');
  const [size, setSize] = useState('');
  const [weight, setWeight] = useState(0);
  const [unit, setUnit] = useState('');

  const listRef = useRef<HTMLDivElement>(null);

  const [sort, setSort] = useState('-createdAt');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    pages: 1,
  });
  const [searchInput, setSearchInput] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [page, setPage] = useState(1);

  useEffect(() => {
    const loadCategories = async ({
      currentPage = 1,
      currentSearch = '',
    }: {
      currentPage?: number;
      currentSearch?: string;
    }) => {
      try {
        const response = await getCategories({
          page: currentPage,
          limit: 100,
          search: currentSearch,
        });
        const newCategories = response?.data?.categories || [];
        setCategories(newCategories);
      } catch (error) {
        console.log(error);
      }
    };
    loadCategories({
      currentPage: 1,
      currentSearch: '',
    });
  }, []);

  // ================= LOAD =================

  const loadPublicProducts = async ({
    currentPage = 1,
    currentSearch = '',
    currentSort = '-createdAt',
    currentCategory = '',
    currentminPrice = 0,
    currentmaxPrice = 0,
    currentColor = '',
    currentSize = '',
    currentWeight = 0,
    currentUnit = '',
  }: {
    currentPage?: number;
    currentSearch?: string;
    currentSort?: string;
    currentCategory?: string;
    currentminPrice?: number;
    currentmaxPrice?: number;
    currentColor?: string;
    currentSize?: string;
    currentWeight?: number;
    currentUnit?: string;
  }) => {
    try {
      const response = await getProducts({
        page: currentPage,
        limit: pagination.limit,
        search: currentSearch,
        sort: currentSort,
        category: currentCategory,
        minPrice: currentminPrice,
        maxPrice: currentmaxPrice,
        color: currentColor,
        size: currentSize,
        weight: currentWeight,
        unit: currentUnit,
      });
      const newProducts = response?.data?.products || [];
      const newPagination = response?.data?.pagination;
      setPagination(newPagination);
      setPage(currentPage);
      setProducts(newProducts);
      setSort(currentSort);
      setSelectedCategory(currentCategory);
      setMinPrice(currentminPrice);
      setMaxPrice(currentmaxPrice);
      setColor(currentColor);
      setSize(currentSize);
      setWeight(currentWeight);
      setUnit(currentUnit);
    } catch (error) {
      console.log(error);
    }
  };

  // ================= INITIAL LOAD =================

  useEffect(() => {
    const pageParam = Number(searchParams.get('page') || 1);
    const searchParam = searchParams.get('search') || '';
    const sortParam = searchParams.get('sort') || '';
    const categoryParam = searchParams.get('category') || '';
    const minPriceParam = Number(searchParams.get('minPrice')) || 0;
    const maxPriceParam = Number(searchParams.get('maxPrice')) || 0;
    const colorParam = searchParams.get('color') || '';
    const sizeParam = searchParams.get('size') || '';
    const weightParam = Number(searchParams.get('weight')) || 0;
    const unitParam = searchParams.get('unit') || '';

    setSearchInput(searchParam);
    setActiveSearch(searchParam);
    setSort(sortParam);
    setSelectedCategory(categoryParam);
    setMinPrice(minPriceParam);
    setMaxPrice(maxPriceParam);
    setColor(colorParam);
    setSize(sizeParam);
    setWeight(weightParam);
    setUnit(unitParam);

    loadPublicProducts({
      currentPage: pageParam,
      currentSearch: searchParam,
      currentSort: sortParam,
      currentCategory: categoryParam,
      currentminPrice: minPriceParam,
      currentmaxPrice: maxPriceParam,
      currentColor: colorParam,
      currentSize: sizeParam,
      currentWeight: weightParam,
      currentUnit: unitParam,
    });
  }, [searchParams]);

  // ================= SEARCH =================

  const handleSearch = async () => {
    setPage(1);
    setActiveSearch(searchInput);
    updateProductURL(
      1,
      searchInput,
      sort,
      selectedCategory,
      minPrice,
      maxPrice,
      color,
      size,
      weight,
      unit,
    );
    await loadPublicProducts({
      currentPage: 1,
      currentSearch: searchInput,
      currentSort: sort,
      currentCategory: selectedCategory,
      currentminPrice: minPrice,
      currentmaxPrice: maxPrice,
      currentColor: color,
      currentSize: size,
      currentWeight: weight,
      currentUnit: unit,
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

  // ================= CATEGORY CHANGE =================

  const handleCategoryFilter = async (categoryId: string) => {
    setSelectedCategory(categoryId);
    updateProductURL(
      1,
      activeSearch,
      sort,
      categoryId,
      minPrice,
      maxPrice,
      color,
      size,
      weight,
      unit,
    );
    await loadPublicProducts({
      currentPage: 1,
      currentSearch: activeSearch,
      currentSort: sort,
      currentCategory: categoryId,
      currentminPrice: minPrice,
      currentmaxPrice: maxPrice,
      currentColor: color,
      currentSize: size,
      currentWeight: weight,
      currentUnit: unit,
    });
  };

  // ================= SHORT CHANGE =================
  const handleSortChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    updateProductURL(
      1,
      searchInput,
      value,
      selectedCategory,
      minPrice,
      maxPrice,
      color,
      size,
      weight,
      unit,
    );
    await loadPublicProducts({
      currentPage: 1,
      currentSearch: searchInput,
      currentSort: value,
      currentCategory: selectedCategory,
      currentminPrice: minPrice,
      currentmaxPrice: maxPrice,
      currentColor: color,
      currentSize: size,
      currentWeight: weight,
      currentUnit: unit,
    });
    if (listRef.current) {
      listRef.current.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  };

  // ================= PAGINATION =================

  const nextPage = async () => {
    if (page >= pagination.pages) return;
    const newPage = page + 1;
    updateProductURL(
      newPage,
      activeSearch,
      sort,
      selectedCategory,
      minPrice,
      maxPrice,
      color,
      size,
      weight,
      unit,
    );
    await loadPublicProducts({
      currentPage: newPage,
      currentSearch: activeSearch,
      currentSort: sort,
      currentCategory: selectedCategory,
      currentminPrice: minPrice,
      currentmaxPrice: maxPrice,
      currentColor: color,
      currentSize: size,
      currentWeight: weight,
      currentUnit: unit,
    });
  };

  const prevPage = async () => {
    if (page <= 1) return;
    const newPage = page - 1;
    updateProductURL(
      newPage,
      activeSearch,
      sort,
      selectedCategory,
      minPrice,
      maxPrice,
      color,
      size,
      weight,
      unit,
    );
    await loadPublicProducts({
      currentPage: newPage,
      currentSearch: activeSearch,
      currentSort: sort,
      currentCategory: selectedCategory,
      currentminPrice: minPrice,
      currentmaxPrice: maxPrice,
      currentColor: color,
      currentSize: size,
      currentWeight: weight,
      currentUnit: unit,
    });
  };

  return (
    <section className="min-h-screen pb-20">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* ================= HEADER ================= */}

        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl md:text-4xl font-bold text-white">
              NBComart Products
            </h1>

            <p className="mt-2 text-sm md:text-base text-white/60">
              Nearby Marketplace Community & Smart Stock Management Platform
            </p>
          </div>

          {/* ================= SEARCH ================= */}

          <div className="w-full md:w-[380px]">
            <div className="sticky top-0 z-10 border-b border-white/10 bg-black/70 p-3 backdrop-blur">
              <div className="flex gap-2">
                <input
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  onKeyDown={handleSearchEnter}
                  placeholder="Search products..."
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

        {/* ================= FILTERS ================= */}

        <div className="flex flex-wrap gap-3">
          {/* ALL CATEGORY */}

          <button
            onClick={() => handleCategoryFilter('')}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
              selectedCategory === ''
                ? 'bg-orange-500 text-black'
                : 'bg-white/10 text-white'
            }`}
          >
            All
          </button>

          {categories.map((category, index) => (
            <button
              key={index}
              onClick={() => handleCategoryFilter(category.categoryId || '')}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                selectedCategory === category.categoryId
                  ? 'bg-orange-500 text-black'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {category.name || 'category'}
            </button>
          ))}
        </div>

        {/* ================= PRODUCT GRID ================= */}

        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-4
            gap-5
          "
        >
          {products.map((product) => (
            <Link
              key={product.productId}
              href={`/product/${product.productId}/${product?.variant?.productVariantId}`}
            >
              <div className="group overflow-hidden rounded-3xl border border-white/10 bg-black/40 transition hover:border-orange-400">
                {/* ================= PRODUCT IMAGE ================= */}

                <div className="relative h-52 sm:h-56 overflow-hidden">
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

                {/* ================= PRODUCT DETAILS ================= */}

                <div className="space-y-4 p-4">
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

                  {/* ================= SELLER ================= */}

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

                    <div>
                      <p className="text-sm font-medium text-white">
                        {product?.shop?.name}
                      </p>

                      <p className="text-xs text-white/40">Verified Seller</p>
                    </div>
                  </div>

                  {/* ================= PRICE ================= */}

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xl font-bold text-orange-400">
                      ₹{product?.variant?.price}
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
