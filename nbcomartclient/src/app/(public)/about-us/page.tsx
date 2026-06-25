import Link from 'next/link';
import {
  Store,
  Bike,
  ShieldCheck,
  Clock3,
  Users,
  IndianRupee,
} from 'lucide-react';
import { generateSeo } from '@/utils/seo';

export const metadata = generateSeo({
  title:
    'About NBComart | Nearby Marketplace & Local Community Commerce Platform',
  description:
    'Learn about NBComart, a nearby marketplace platform connecting local buyers and sellers. Discover our mission to support local businesses, fast delivery, community commerce, and earning opportunities.',
  keywords: [
    'about NBComart',
    'local marketplace',
    'nearby marketplace',
    'community commerce',
    'local ecommerce',
    'local business platform',
    'local shopping',
    'nearby sellers',
    'local delivery',
    'multivendor marketplace',
    'small business platform',
    'community marketplace',
  ],
});

export default function AboutUsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'NBComart',
            url: process.env.NEXT_PUBLIC_URL,
            description:
              'Nearby marketplace and community commerce platform connecting local buyers and sellers.',
            sameAs: [],
          }),
        }}
      />

      <section className="min-h-screen bg-black px-4 py-10 text-white">
        <div className="mx-auto max-w-6xl space-y-10 rounded-3xl border border-white/10 bg-white/5 p-6 md:p-10">
          {/* HERO */}

          <div className="space-y-5 border-b border-white/10 pb-8 text-center">
            <h1 className="text-4xl font-bold md:text-6xl">
              About NBComart - Nearby Marketplace & Community Commerce Platform
            </h1>

            <p className="mx-auto max-w-4xl text-sm leading-7 text-white/70 md:text-lg">
              NBComart is a nearby marketplace and community commerce platform
              designed to connect local buyers and sellers with smarter local
              shopping, fast delivery, and new earning opportunities.
            </p>
          </div>

          {/* MISSION & VISION */}

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/40 p-6">
              <h2 className="mb-4 text-2xl font-semibold">Our Mission</h2>

              <p className="text-sm leading-7 text-white/70 md:text-base">
                Our mission is to empower local people, small businesses, and
                communities by creating an easy-to-use marketplace where nearby
                sellers and buyers can connect directly.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/40 p-6">
              <h2 className="mb-4 text-2xl font-semibold">Our Vision</h2>

              <p className="text-sm leading-7 text-white/70 md:text-base">
                We aim to build one of the most trusted local commerce platforms
                where anyone can start a business from home and customers can
                enjoy faster and more trusted shopping experiences.
              </p>
            </div>
          </div>

          {/* WHY WE BUILT */}

          <div className="rounded-3xl border border-orange-500/20 bg-orange-500/10 p-6 md:p-10">
            <div className="space-y-5 text-center">
              <h2 className="text-3xl font-bold">Why We Built NBComart</h2>

              <p className="mx-auto max-w-4xl text-sm leading-7 text-white/70 md:text-base">
                Many local people want to earn money and start businesses but do
                not have enough money for expensive shops or large investments.
                NBComart helps people start selling products from home using a
                small storage space, mobile phone, and local delivery system.
              </p>

              <p className="mx-auto max-w-4xl text-sm leading-7 text-white/70 md:text-base">
                Our goal is to strengthen local communities, create earning
                opportunities, and make shopping faster, easier, and more
                trusted through nearby sellers.
              </p>
            </div>
          </div>

          {/* WHY CHOOSE */}

          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold">Why Choose NBComart?</h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-black/40 p-5">
                <Bike className="mb-4 h-10 w-10 text-orange-400" />

                <h3 className="mb-3 text-lg font-semibold text-orange-400">
                  Fast Local Delivery
                </h3>

                <p className="text-sm leading-6 text-white/70">
                  Nearby sellers can deliver products quickly within local areas
                  for faster service.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/40 p-5">
                <ShieldCheck className="mb-4 h-10 w-10 text-orange-400" />

                <h3 className="mb-3 text-lg font-semibold text-orange-400">
                  Trusted Local Sellers
                </h3>

                <p className="text-sm leading-6 text-white/70">
                  Customers can buy from nearby sellers and local shop owners
                  they trust.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/40 p-5">
                <Clock3 className="mb-4 h-10 w-10 text-orange-400" />

                <h3 className="mb-3 text-lg font-semibold text-orange-400">
                  Easy Refund & Support
                </h3>

                <p className="text-sm leading-6 text-white/70">
                  Local communication makes support, product replacement, and
                  refunds easier and faster.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/40 p-5">
                <Store className="mb-4 h-10 w-10 text-orange-400" />

                <h3 className="mb-3 text-lg font-semibold text-orange-400">
                  Start Business From Home
                </h3>

                <p className="text-sm leading-6 text-white/70">
                  Anyone can start a local selling business from home without a
                  physical shop.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/40 p-5">
                <IndianRupee className="mb-4 h-10 w-10 text-orange-400" />

                <h3 className="mb-3 text-lg font-semibold text-orange-400">
                  More Earning Opportunity
                </h3>

                <p className="text-sm leading-6 text-white/70">
                  Sellers can earn both product profit and delivery income from
                  local orders.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/40 p-5">
                <Users className="mb-4 h-10 w-10 text-orange-400" />

                <h3 className="mb-3 text-lg font-semibold text-orange-400">
                  Community Driven
                </h3>

                <p className="text-sm leading-6 text-white/70">
                  NBComart focuses on supporting local communities, local shops,
                  and nearby businesses.
                </p>
              </div>
            </div>
          </div>

          {/* HOW IT WORKS */}

          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold">How NBComart Works</h2>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-black/40 p-6 text-center">
                <div className="mb-4 text-4xl font-bold text-orange-400">1</div>

                <h3 className="mb-3 text-xl font-semibold">
                  Find Nearby Products
                </h3>

                <p className="text-sm leading-6 text-white/70">
                  Discover products and local sellers near your area.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/40 p-6 text-center">
                <div className="mb-4 text-4xl font-bold text-orange-400">2</div>

                <h3 className="mb-3 text-xl font-semibold">
                  Order From Local Sellers
                </h3>

                <p className="text-sm leading-6 text-white/70">
                  Buy directly from nearby trusted sellers and local businesses.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/40 p-6 text-center">
                <div className="mb-4 text-4xl font-bold text-orange-400">3</div>

                <h3 className="mb-3 text-xl font-semibold">
                  Get Fast Delivery
                </h3>

                <p className="text-sm leading-6 text-white/70">
                  Receive products faster through nearby local delivery
                  services.
                </p>
              </div>
            </div>
          </div>

          {/* LOCATION NOTICE */}

          <div className="rounded-3xl border border-blue-500/20 bg-blue-500/10 p-6 md:p-8">
            <div className="space-y-4 text-center">
              <h2 className="text-3xl font-bold">
                Find Nearby Products Easily
              </h2>

              <p className="mx-auto max-w-4xl text-sm leading-7 text-white/70 md:text-base">
                To discover the nearest products, local sellers, and fast
                delivery services in your area, users should create an account
                and add their delivery address in the profile section.
              </p>

              <p className="mx-auto max-w-4xl text-sm leading-7 text-white/70 md:text-base">
                This helps NBComart show nearby products, local shops, and
                faster local delivery options based on your location for a
                better shopping experience.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <Link
                  href="/register"
                  className="rounded-xl bg-orange-500 px-6 py-3 text-sm font-semibold text-black transition hover:bg-orange-400"
                >
                  Create Account
                </Link>

                <Link
                  href="user-dashboard/profile"
                  className="rounded-xl border border-white/10 px-6 py-3 text-sm font-semibold transition hover:border-orange-400 hover:text-orange-400"
                >
                  Add Delivery Address
                </Link>
              </div>
            </div>
          </div>

          {/* CTA */}

          <div className="flex flex-col items-center justify-center gap-4 border-t border-white/10 pt-8 text-center">
            <h2 className="text-2xl font-bold">Join the NBComart Community</h2>

            <p className="max-w-3xl text-sm leading-7 text-white/70">
              Whether you are a customer, seller, local shop owner, or someone
              looking to start a business from home, NBComart helps you connect,
              grow, and earn within your local community.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/product"
                className="rounded-xl bg-orange-500 px-6 py-3 text-sm font-semibold text-black transition hover:bg-orange-400"
              >
                Explore Products
              </Link>

              <Link
                href="/become-a-seller"
                className="rounded-xl border border-white/10 px-6 py-3 text-sm font-semibold transition hover:border-orange-400 hover:text-orange-400"
              >
                Become a Seller
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
