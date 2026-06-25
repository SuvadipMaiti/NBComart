'use client';

import Image from 'next/image';
import Link from 'next/link';
import useEmblaCarousel from 'embla-carousel-react';
import { useEffect, useState } from 'react';
import { useSlider } from '@/hooks/useSlider';
import { SliderType } from '@/types/slider.types';
import {
  getCategoryUrl,
  getProductUrl,
  getShopUrl,
  getSliderUrl,
} from '@/utils/getAvatarUrl';
import { CategoryType } from '@/types/category.types';
import { useCategory } from '@/hooks/useCategory';
import { useRouter } from 'next/navigation';
import { Bike, MapPin, ShieldCheck, Store, UserPlus } from 'lucide-react';
import { useProduct } from '@/hooks/useProduct';
import { ProductType } from '@/types/product.types';

export default function PublicDashboardClient() {
  const router = useRouter();
  const { getProducts } = useProduct();

  const { getSliders } = useSlider();
  const { getCategories } = useCategory();

  const [sliders, setSliders] = useState<SliderType[]>([]);
  const [categories, setCategories] = useState<CategoryType[]>([]);
  const [trendingProducts, setTrendingProducts] = useState<ProductType[]>([]);

  // ================= BANNER =================

  const [sliderRef] = useEmblaCarousel({
    loop: true,
    align: 'start',
  });

  // ================= INITIAL LOAD =================

  useEffect(() => {
    const loadSliders = async ({
      currentPage = 1,
      currentSearch = '',
    }: {
      currentPage?: number;
      currentSearch?: string;
    }) => {
      try {
        const response = await getSliders({
          page: currentPage,
          limit: 100,
          search: currentSearch,
        });

        const newSliders = response?.data?.sliders || [];

        setSliders(newSliders);
      } catch (error) {
        console.log(error);
      }
    };

    loadSliders({
      currentPage: 1,
      currentSearch: '',
    });
  }, []);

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

  // ================= CATEGORY FILTER =================

  const handleCategoryFilter = async (categoryId: string) => {
    router.push(`/product?category=${categoryId}`);
  };

  // ================= LOAD =================

  const loadPublicProducts = async ({
    currentPage = 1,
  }: {
    currentPage?: number;
  }) => {
    try {
      const response = await getProducts({
        page: currentPage,
        limit: 10,
      });
      const newProducts = response?.data?.products || [];
      setTrendingProducts(newProducts);
    } catch (error) {
      console.log(error);
    }
  };

  // ================= INITIAL LOAD =================

  useEffect(() => {
    loadPublicProducts({
      currentPage: 1,
    });
  }, []);

  return (
    <section className="w-full overflow-x-hidden pb-20">
      <div className="space-y-10">
        {/* ================= HERO BANNER ================= */}

        <div className="w-full overflow-hidden rounded-2xl" ref={sliderRef}>
          <div className="flex">
            {sliders.map((slider, index) => (
              <div key={index} className="min-w-0 flex-[0_0_100%]">
                <div className="relative h-[180px] w-full sm:h-[260px] md:h-[400px] lg:h-[500px] overflow-hidden">
                  {/* IMAGE */}
                  <Image
                    src={
                      slider.images?.length
                        ? getSliderUrl(slider.images[0])
                        : '/nbcomart-banner.png'
                    }
                    alt={slider.title || 'slider'}
                    fill
                    priority
                    className="object-cover"
                  />
                  <div className="absolute inset-0 z-10 flex items-end justify-end">
                    <div className="max-w-2xl px-4 md:px-10 text-white space-y-3 bg-black">
                      <h1 className="text-xl sm:text-3xl md:text-5xl font-bold">
                        {slider.title}
                      </h1>
                      <p
                        dangerouslySetInnerHTML={{
                          __html: slider.description ?? '',
                        }}
                        className="text-xs sm:text-sm md:text-lg text-white/80 line-clamp-3"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================= NOTICE ================= */}

        <div className="rounded-3xl border border-blue-500/20 bg-blue-500/10 p-5 md:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-4xl space-y-3">
              <div className="flex items-center gap-2">
                <MapPin className="h-6 w-6 text-blue-400" />

                <h2 className="text-2xl font-bold">
                  Find Nearby Products Faster
                </h2>
              </div>

              <p className="text-sm leading-7 text-white/70 md:text-base">
                To discover nearest products and local delivery options, create
                an account and add your delivery address in the profile section.
              </p>

              <p className="text-sm leading-7 text-white/70 md:text-base">
                NBComart helps users connect with nearby sellers for faster
                delivery, local trust, and quick support experiences.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/register"
                className="rounded-xl bg-orange-500 px-6 py-3 text-sm font-semibold text-black transition hover:bg-orange-400"
              >
                Create Account
              </Link>

              <Link
                href="/user-dashboard/profile"
                className="rounded-xl border border-white/10 px-6 py-3 text-sm font-semibold transition hover:border-orange-400 hover:text-orange-400"
              >
                Add Address
              </Link>
              <Link
                href="/product"
                className="rounded-xl bg-orange-500 px-6 py-3 text-sm font-semibold text-black transition hover:bg-orange-400"
              >
                Product List
              </Link>
            </div>
          </div>
        </div>

        {/* ================= CATEGORY ================= */}

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white md:text-2xl">
              Categories
            </h2>
          </div>

          <div
            className="
              grid
              grid-cols-5
              gap-2
              sm:grid-cols-6
              md:grid-cols-8
              lg:grid-cols-10
            "
          >
            {categories.map((category, index) => (
              <div
                key={index}
                onClick={() => handleCategoryFilter(category.categoryId || '')}
                className={`
                      flex
                      aspect-square
                      flex-col
                      items-center
                      justify-center
                      rounded-xl
                      border
                      border-white/10
                      bg-black/40
                      p-1
                      transition
                      hover:border-orange-400
                      `}
              >
                <div className="relative h-8 w-8 sm:h-10 sm:w-10">
                  <Image
                    src={
                      category.images?.length
                        ? getCategoryUrl(category.images[0])
                        : '/nbcomart-banner.png'
                    }
                    alt={category.name || 'category'}
                    fill
                    priority
                    className="object-contain"
                  />
                </div>

                <h3 className="mt-1 line-clamp-1 text-center text-[9px] text-white sm:text-[10px] md:text-xs">
                  {category.name}
                </h3>
              </div>
            ))}
          </div>
        </div>

        {/* ================= FEATURES ================= */}

        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-black/40 p-6">
            <Bike className="mb-4 h-10 w-10 text-orange-400" />

            <h2 className="mb-3 text-xl font-semibold">Fast Local Delivery</h2>

            <p className="text-sm leading-7 text-white/70">
              Nearby sellers can often provide faster local delivery and more
              direct customer support for nearby areas.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-black/40 p-6">
            <ShieldCheck className="mb-4 h-10 w-10 text-orange-400" />

            <h2 className="mb-3 text-xl font-semibold">
              Trusted Local Sellers
            </h2>

            <p className="text-sm leading-7 text-white/70">
              Buy products from trusted nearby sellers with easier refunds and
              better communication.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-black/40 p-6">
            <Store className="mb-4 h-10 w-10 text-orange-400" />

            <h2 className="mb-3 text-xl font-semibold">
              Start Selling from Home
            </h2>

            <p className="text-sm leading-7 text-white/70">
              Anyone can become a seller with a small storage space, bicycle or
              bike, and mobile internet connection.
            </p>
          </div>
        </div>

        {/* ================= PRODUCTS ================= */}

        <div className="space-y-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-bold text-white md:text-3xl">
              Trending Products
            </h2>

            <Link href="/product" className="rounded-xl bg-orange-500 px-4 py-2 text-xs font-semibold text-black transition hover:bg-orange-400">
                View All
            </Link>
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
            {trendingProducts.map((product) => (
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
                        Delivery Location:{' '}
                        {product?.shop?.deliveryLocation ?? ''}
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
        </div>
        {/* ================= SELLER CTA ================= */}

        <div className="rounded-3xl border border-orange-500/20 bg-orange-500/10 p-6 md:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl space-y-4">
              <div className="flex items-center gap-3">
                <UserPlus className="h-10 w-10 text-orange-400" />

                <h2 className="text-3xl font-bold">
                  Become a Seller on NBComart
                </h2>
              </div>

              <p className="text-sm leading-7 text-white/70 md:text-base">
                Start your own local business from home with low investment.
                Earn product profit and delivery charges together while building
                your own trusted local customer base.
              </p>

              <p className="text-sm leading-7 text-white/70 md:text-base">
                No physical shop needed. A small storage space, mobile phone,
                internet connection, and bicycle or bike are enough to start.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/become-a-seller"
                className="rounded-xl bg-orange-500 px-6 py-3 text-sm font-semibold text-black transition hover:bg-orange-400"
              >
                Become Seller
              </Link>

              <Link
                href="/about-us"
                className="rounded-xl border border-white/10 px-6 py-3 text-sm font-semibold transition hover:border-orange-400 hover:text-orange-400"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>

        {/* ================= FOOTER LINKS ================= */}

        <div className="flex flex-wrap items-center justify-center gap-4 border-t border-white/10 pt-8 text-sm">
          <Link
            href="/about-us"
            className="text-orange-400 transition hover:text-orange-300"
          >
            About Us
          </Link>

          <Link
            href="/faq"
            className="text-orange-400 transition hover:text-orange-300"
          >
            FAQ
          </Link>

          <Link
            href="/contact-us"
            className="text-orange-400 transition hover:text-orange-300"
          >
            Contact Us
          </Link>

          <Link
            href="/become-a-seller"
            className="text-orange-400 transition hover:text-orange-300"
          >
            Become a Seller
          </Link>

          <Link
            href="/privacy-policy"
            className="text-orange-400 transition hover:text-orange-300"
          >
            Privacy Policy
          </Link>

          <Link
            href="/terms-condition"
            className="text-orange-400 transition hover:text-orange-300"
          >
            Terms & Conditions
          </Link>
        </div>
      </div>
    </section>
  );
}
