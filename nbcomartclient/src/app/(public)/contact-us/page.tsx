import Link from 'next/link';
import {
  Globe,
  Mail,
  MapPin,
  Clock3,
  Store,
  Bike,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { generateSeo } from '@/utils/seo';

export const metadata = generateSeo({
  title:
    'Contact NBComart | Customer Support, Seller Help & Business Inquiries',
  description:
    'Contact NBComart for customer support, seller assistance, partnership opportunities, business inquiries, feedback, and marketplace help. Reach us by email or visit our website.',
  keywords: [
    'contact NBComart',
    'NBComart support',
    'customer support',
    'seller support',
    'business inquiry',
    'contact marketplace',
    'local marketplace support',
    'ecommerce support',
    'seller help',
    'customer service',
    'marketplace contact',
    'NBComart help',
  ],
});

export default function ContactUsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            name: 'Contact NBComart',
            url: `${process.env.NEXT_PUBLIC_URL}/contact-us`,
            contactPoint: {
              '@type': 'ContactPoint',
              email: 'nbcomart@gmail.com',
              contactType: 'customer support',
            },
          }),
        }}
      />
      <section className="min-h-screen bg-black px-4 py-10 text-white">
        <div className="mx-auto max-w-5xl space-y-10 rounded-3xl border border-white/10 bg-white/5 p-6 md:p-10">
          {/* HERO */}

          <div className="space-y-4 border-b border-white/10 pb-8 text-center">
            <h1 className="text-4xl font-bold md:text-5xl">
              Contact NBComart Support & Team
            </h1>

            <p className="mx-auto max-w-3xl text-sm leading-7 text-white/70 md:text-base">
              Have questions, support requests, feedback, or business inquiries?
              Reach out to the NBComart team anytime.
            </p>
          </div>

          {/* QUICK INFO */}

          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-black/40 p-5 text-center">
              <Store className="mx-auto mb-4 h-10 w-10 text-orange-400" />

              <h2 className="mb-3 text-lg font-semibold">Nearby Marketplace</h2>

              <p className="text-sm leading-6 text-white/70">
                Discover nearby products and trusted local sellers faster with
                NBComart.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/40 p-5 text-center">
              <Bike className="mx-auto mb-4 h-10 w-10 text-orange-400" />

              <h2 className="mb-3 text-lg font-semibold">
                Fast Local Delivery
              </h2>

              <p className="text-sm leading-6 text-white/70">
                Get quick local delivery support from nearby sellers and local
                businesses.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/40 p-5 text-center">
              <ShieldCheck className="mx-auto mb-4 h-10 w-10 text-orange-400" />

              <h2 className="mb-3 text-lg font-semibold">Trusted Community</h2>

              <p className="text-sm leading-6 text-white/70">
                NBComart focuses on trusted community-based commerce and local
                business growth.
              </p>
            </div>
          </div>

          {/* CONTACT GRID */}

          <div className="grid gap-5 md:grid-cols-2">
            {/* EMAIL */}

            <div className="rounded-2xl border border-white/10 bg-black/40 p-6">
              <div className="mb-4 flex items-center gap-3">
                <Mail className="h-6 w-6 text-orange-400" />

                <h2 className="text-2xl font-semibold">Email Support</h2>
              </div>

              <p className="mb-4 text-sm leading-7 text-white/70">
                For account support, nearby product issues, seller help, or
                general marketplace assistance, contact us through email.
              </p>

              <a
                href="mailto:nbcomart@gmail.com"
                className="text-sm font-medium text-white transition hover:text-orange-400"
              >
                nbcomart@gmail.com
              </a>
            </div>

            {/* ADDRESS */}

            <div className="rounded-2xl border border-white/10 bg-black/40 p-6">
              <div className="mb-4 flex items-center gap-3">
                <MapPin className="h-6 w-6 text-orange-400" />

                <h2 className="text-2xl font-semibold">Address</h2>
              </div>

              <p className="text-sm leading-7 text-white/70">
                Moyna, Purba Medinipur - 721629
              </p>
            </div>

            {/* RESPONSE */}

            <div className="rounded-2xl border border-white/10 bg-black/40 p-6">
              <div className="mb-4 flex items-center gap-3">
                <Clock3 className="h-6 w-6 text-orange-400" />

                <h2 className="text-2xl font-semibold">Response Time</h2>
              </div>

              <p className="text-sm leading-7 text-white/70">
                Our support team usually responds within 24 hours.
              </p>
            </div>

            {/* WEBSITE */}

            <div className="rounded-2xl border border-white/10 bg-black/40 p-6">
              <div className="mb-4 flex items-center gap-3">
                <Globe className="h-6 w-6 text-orange-400" />

                <h2 className="text-2xl font-semibold">Website</h2>
              </div>

              <a
                href="https://nbcomart.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-white transition hover:text-orange-400"
              >
                {process.env.NEXT_PUBLIC_URL}
              </a>
            </div>
          </div>

          {/* LOCATION NOTICE */}

          <div className="rounded-3xl border border-blue-500/20 bg-blue-500/10 p-6 md:p-8">
            <div className="space-y-4 text-center">
              <Users className="mx-auto h-12 w-12 text-blue-400" />

              <h2 className="text-3xl font-bold">Nearby Product Experience</h2>

              <p className="mx-auto max-w-4xl text-sm leading-7 text-white/70 md:text-base">
                To discover nearest products, nearby sellers, and local delivery
                options, users should create an account and add their delivery
                address in the profile section.
              </p>

              <p className="mx-auto max-w-4xl text-sm leading-7 text-white/70 md:text-base">
                This helps NBComart provide faster local delivery and a better
                nearby shopping experience.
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

          {/* SOCIAL LINKS */}

          <div className="rounded-3xl border border-orange-500/20 bg-orange-500/10 p-6">
            <div className="space-y-5 text-center">
              <h2 className="text-3xl font-bold">Follow NBComart</h2>

              <p className="mx-auto max-w-2xl text-sm leading-7 text-white/70">
                Stay connected with NBComart for updates, marketplace features,
                nearby commerce announcements, and community activities.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4">
                {/* YOUTUBE */}

                <a
                  href="https://youtube.com/@nbcomart"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/40 px-5 py-3 text-sm transition hover:border-orange-400 hover:text-orange-400"
                >
                  <span className="text-lg font-bold">Y</span>
                  YouTube
                </a>

                {/* WEBSITE */}

                <a
                  href="https://nbcomart.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/40 px-5 py-3 text-sm transition hover:border-orange-400 hover:text-orange-400"
                >
                  <Globe className="h-5 w-5" />
                  Website
                </a>
              </div>
            </div>
          </div>

          {/* CTA */}

          <div className="rounded-3xl border border-orange-500/20 bg-orange-500/10 p-6 text-center">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold">
                Join the NBComart Community
              </h2>

              <p className="mx-auto max-w-2xl text-sm leading-7 text-white/70">
                Whether you are a buyer, seller, or local business owner,
                NBComart helps connect communities through nearby commerce and
                faster local delivery.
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
    </>
  );
}
