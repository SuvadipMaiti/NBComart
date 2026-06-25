import Link from 'next/link';
import {
  Bike,
  Store,
  IndianRupee,
  House,
  ShieldCheck,
  Smartphone,
  MapPin,
  Users,
} from 'lucide-react';
import { generateSeo } from '@/utils/seo';

export const metadata = generateSeo({
  title: 'Become a Seller on NBComart | Start a Local Business From Home',
  description:
    'Become a seller on NBComart and start your own local business from home. Sell products nearby, manage inventory, earn from product sales and local delivery, and grow your customer base.',
  keywords: [
    'become seller',
    'local seller',
    'start online business',
    'sell products locally',
    'nearby marketplace',
    'local ecommerce',
    'multivendor marketplace',
    'inventory management',
    'home business',
    'NBComart seller',
  ],
});

export default function BecomeSellerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'Become a Seller on NBComart',
            description:
              'Start a local business from home and sell products nearby using NBComart.',
            url: `${process.env.NEXT_PUBLIC_URL}/become-seller`,
          }),
        }}
      />
      <section className="min-h-screen bg-black px-4 py-10 text-white">
        <div className="mx-auto max-w-6xl space-y-10 rounded-3xl border border-white/10 bg-white/5 p-6 md:p-10">
          {/* HERO */}

          <div className="space-y-5 border-b border-white/10 pb-8 text-center">
            <h1 className="text-4xl font-bold md:text-6xl">
              Become a Seller on NBComart
            </h1>

            <p className="mx-auto max-w-4xl text-sm leading-7 text-white/70 md:text-lg">
              Start your own local business with NBComart. No physical shop is
              required. You can start from home with a small storage space,
              bicycle or bike, and a mobile phone with internet connection.
            </p>
          </div>

          {/* REQUIREMENTS */}

          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold">What You Need</h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-white/10 bg-black/40 p-5">
                <House className="mb-4 h-10 w-10 text-orange-400" />

                <h3 className="mb-3 text-lg font-semibold">
                  Small Storage Space
                </h3>

                <p className="text-sm leading-6 text-white/70">
                  A small room, storage box, or almirah is enough to start your
                  own local business from home.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/40 p-5">
                <Bike className="mb-4 h-10 w-10 text-orange-400" />

                <h3 className="mb-3 text-lg font-semibold">Bicycle or Bike</h3>

                <p className="text-sm leading-6 text-white/70">
                  Deliver products locally within nearby areas quickly and
                  easily.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/40 p-5">
                <Smartphone className="mb-4 h-10 w-10 text-orange-400" />

                <h3 className="mb-3 text-lg font-semibold">
                  Mobile & Internet
                </h3>

                <p className="text-sm leading-6 text-white/70">
                  Manage products, orders, customers, and deliveries directly
                  from your smartphone.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/40 p-5">
                <Store className="mb-4 h-10 w-10 text-orange-400" />

                <h3 className="mb-3 text-lg font-semibold">
                  No Physical Shop Needed
                </h3>

                <p className="text-sm leading-6 text-white/70">
                  Start your own business from home without expensive shop rent
                  or setup costs.
                </p>
              </div>
            </div>
          </div>

          {/* WHO CAN SELL */}

          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold">Who Can Become a Seller?</h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-white/10 bg-black/40 p-5 text-center">
                <Users className="mx-auto mb-4 h-10 w-10 text-orange-400" />

                <h3 className="mb-2 text-lg font-semibold">Students</h3>

                <p className="text-sm leading-6 text-white/70">
                  Start earning part-time while studying.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/40 p-5 text-center">
                <Users className="mx-auto mb-4 h-10 w-10 text-orange-400" />

                <h3 className="mb-2 text-lg font-semibold">
                  Local Shop Owners
                </h3>

                <p className="text-sm leading-6 text-white/70">
                  Expand your local business digitally with NBComart.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/40 p-5 text-center">
                <Users className="mx-auto mb-4 h-10 w-10 text-orange-400" />

                <h3 className="mb-2 text-lg font-semibold">Housewives</h3>

                <p className="text-sm leading-6 text-white/70">
                  Start a business from home with low investment.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/40 p-5 text-center">
                <Users className="mx-auto mb-4 h-10 w-10 text-orange-400" />

                <h3 className="mb-2 text-lg font-semibold">Anyone</h3>

                <p className="text-sm leading-6 text-white/70">
                  Anyone can purchase products and resell locally as a seller.
                </p>
              </div>
            </div>
          </div>

          {/* BENEFITS */}

          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold">Seller Benefits</h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-orange-500/20 bg-orange-500/10 p-6">
                <IndianRupee className="mb-4 h-10 w-10 text-orange-400" />

                <h3 className="mb-4 text-2xl font-semibold">
                  Earn More Income
                </h3>

                <p className="text-sm leading-7 text-white/70 md:text-base">
                  Earn both product profit and delivery charge together. In many
                  platforms these earnings are divided between seller and
                  delivery worker, but in NBComart a seller can earn from both.
                </p>
              </div>

              <div className="rounded-2xl border border-orange-500/20 bg-orange-500/10 p-6">
                <ShieldCheck className="mb-4 h-10 w-10 text-orange-400" />

                <h3 className="mb-4 text-2xl font-semibold">
                  Build Local Trust
                </h3>

                <p className="text-sm leading-7 text-white/70 md:text-base">
                  Nearby local sellers can provide fast support, easier
                  communication, and quick delivery services.
                </p>
              </div>
            </div>
          </div>

          {/* LOCATION NOTICE */}

          <div className="rounded-3xl border border-blue-500/20 bg-blue-500/10 p-6 md:p-8">
            <div className="space-y-4 text-center">
              <MapPin className="mx-auto h-12 w-12 text-blue-400" />

              <h2 className="text-3xl font-bold">Nearby Product System</h2>

              <p className="mx-auto max-w-4xl text-sm leading-7 text-white/70 md:text-base">
                Customers can discover nearby products and local sellers based
                on their delivery address.
              </p>

              <p className="mx-auto max-w-4xl text-sm leading-7 text-white/70 md:text-base">
                To get nearest products and local delivery options, users should
                create an account and add their delivery address in the profile
                section.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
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
                  Add Delivery Address
                </Link>
              </div>
            </div>
          </div>

          {/* ADVANTAGES */}

          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold">Why Local Commerce Matters</h2>
            </div>

            <div className="rounded-3xl border border-white/10 bg-black/40 p-6 md:p-8">
              <div className="grid gap-5 md:grid-cols-2">
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-orange-400">
                    Local Delivery
                  </h3>

                  <p className="text-sm leading-7 text-white/70">
                    Sellers can deliver products quickly within nearby local
                    areas for faster service and customer satisfaction.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-orange-400">
                    Faster Service
                  </h3>

                  <p className="text-sm leading-7 text-white/70">
                    Customers receive products faster through nearby local
                    seller networks.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-orange-400">
                    Easy Refund & Support
                  </h3>

                  <p className="text-sm leading-7 text-white/70">
                    Buyers can directly communicate with nearby sellers for
                    easier support and refunds.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-orange-400">
                    Become a Shop Owner
                  </h3>

                  <p className="text-sm leading-7 text-white/70">
                    Build your own local business and customer base instead of
                    working only as a delivery person.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}

          <div className="rounded-3xl border border-orange-500/20 bg-orange-500/10 p-8 text-center">
            <div className="space-y-5">
              <h2 className="text-3xl font-bold">Start Your Business Today</h2>

              <p className="mx-auto max-w-3xl text-sm leading-7 text-white/70 md:text-base">
                NBComart creates earning opportunities for local communities
                with low investment, local delivery, and trusted nearby
                commerce.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/user-dashboard/profile"
                  className="rounded-xl bg-orange-500 px-6 py-3 text-sm font-semibold text-black transition hover:bg-orange-400"
                >
                  Become a Seller
                </Link>

                <Link
                  href="/contact-us"
                  className="rounded-xl border border-white/10 px-6 py-3 text-sm font-semibold transition hover:border-orange-400 hover:text-orange-400"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>

          {/* FOOTER LINKS */}

          <div className="flex flex-wrap items-center justify-center gap-4 border-t border-white/10 pt-6 text-sm">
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
    </>
  );
}
