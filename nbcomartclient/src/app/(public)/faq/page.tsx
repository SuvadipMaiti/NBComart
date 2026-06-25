'use client';
import Link from 'next/link';
import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  MapPin,
  Store,
  ShieldCheck,
  Bike,
} from 'lucide-react';

const faqs = [
  {
    question: 'What is NBComart?',
    answer:
      'NBComart is a nearby marketplace and multivendor commerce platform where users can discover products, local sellers, shops, and nearby businesses.',
  },
  {
    question: 'How do I create an account?',
    answer:
      'You can create an account using email registration or secure Google authentication.',
  },
  {
    question: 'How can I find nearby products?',
    answer:
      'To discover nearest products and local delivery options, users should create an account and add their delivery address in the profile section.',
  },
  {
    question: 'How can I become a seller?',
    answer:
      'Anyone can become a seller on NBComart. You can start selling products from home using a small storage space, mobile phone, and local delivery setup.',
  },
  {
    question: 'Do I need a physical shop to become a seller?',
    answer:
      'No. NBComart allows sellers to start their business directly from home without needing a physical shop.',
  },
  {
    question: 'Can I buy products and resell them locally?',
    answer:
      'Yes. Users can purchase products and resell them locally as independent sellers through NBComart.',
  },
  {
    question: 'What are the benefits of becoming a seller?',
    answer:
      'Sellers can earn from both product profit and delivery charges while building their own trusted local customer base.',
  },
  {
    question: 'Is Google login supported?',
    answer:
      'Yes. NBComart supports secure Google authentication for fast and easy sign-in.',
  },
  {
    question: 'How do I contact support?',
    answer:
      'You can contact the NBComart support team through the Contact Us page or by emailing nbcomart@gmail.com.',
  },
  {
    question: 'Can I manage inventory on NBComart?',
    answer:
      'Yes. NBComart includes smart inventory and product management tools for sellers and businesses.',
  },
  {
    question: 'Is NBComart available on mobile devices?',
    answer:
      'Yes. NBComart is designed to work across desktop, tablet, and mobile devices.',
  },
  {
    question: 'How long does support take to respond?',
    answer: 'Our support team usually responds within 24 hours.',
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="min-h-screen bg-black px-4 py-10 text-white">
      <div className="mx-auto max-w-5xl space-y-10 rounded-3xl border border-white/10 bg-white/5 p-6 md:p-10">
        {/* HERO */}

        <div className="space-y-4 border-b border-white/10 pb-8 text-center">
          <h1 className="text-4xl font-bold md:text-5xl">
            Frequently Asked Questions
          </h1>

          <p className="mx-auto max-w-3xl text-sm leading-7 text-white/70 md:text-base">
            Find answers to common questions about NBComart, nearby products,
            sellers, local delivery, and marketplace features.
          </p>
        </div>

        {/* QUICK HIGHLIGHTS */}

        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-black/40 p-5 text-center">
            <MapPin className="mx-auto mb-4 h-10 w-10 text-orange-400" />

            <h2 className="mb-3 text-lg font-semibold">Nearby Products</h2>

            <p className="text-sm leading-6 text-white/70">
              Add your delivery address to discover nearby products and local
              sellers faster.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/40 p-5 text-center">
            <Store className="mx-auto mb-4 h-10 w-10 text-orange-400" />

            <h2 className="mb-3 text-lg font-semibold">Home Business</h2>

            <p className="text-sm leading-6 text-white/70">
              Start your own local selling business directly from home with low
              investment.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/40 p-5 text-center">
            <Bike className="mx-auto mb-4 h-10 w-10 text-orange-400" />

            <h2 className="mb-3 text-lg font-semibold">Local Delivery</h2>

            <p className="text-sm leading-6 text-white/70">
              Enjoy faster delivery and trusted nearby seller support.
            </p>
          </div>
        </div>

        {/* FAQ LIST */}

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="overflow-hidden rounded-2xl border border-white/10 bg-black/40 transition"
              >
                {/* QUESTION */}

                <button
                  onClick={() => handleToggle(index)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left transition hover:bg-white/5"
                >
                  <h2 className="text-sm font-semibold text-orange-400 md:text-lg">
                    {faq.question}
                  </h2>

                  {isOpen ? (
                    <ChevronUp className="h-5 w-5 shrink-0 text-orange-400" />
                  ) : (
                    <ChevronDown className="h-5 w-5 shrink-0 text-white/70" />
                  )}
                </button>

                {/* ANSWER */}

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-white/10 px-5 py-4">
                      <p className="text-sm leading-7 text-white/70 md:text-base">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* TRUST SECTION */}

        <div className="rounded-3xl border border-orange-500/20 bg-orange-500/10 p-6 md:p-8">
          <div className="space-y-4 text-center">
            <ShieldCheck className="mx-auto h-12 w-12 text-orange-400" />

            <h2 className="text-3xl font-bold">Built for Local Communities</h2>

            <p className="mx-auto max-w-3xl text-sm leading-7 text-white/70 md:text-base">
              NBComart focuses on trusted local commerce where buyers and
              sellers can connect directly for faster delivery, easier support,
              and better community-based shopping experiences.
            </p>
          </div>
        </div>

        {/* SUPPORT */}

        <div className="rounded-3xl border border-orange-500/20 bg-orange-500/10 p-6 text-center">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Still Need Help?</h2>

            <p className="mx-auto max-w-2xl text-sm leading-7 text-white/70">
              If you cannot find your answer here, please contact the NBComart
              support team for additional assistance.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact-us"
                className="inline-flex rounded-xl bg-orange-500 px-6 py-3 text-sm font-semibold text-black transition hover:bg-orange-400"
              >
                Contact Support
              </Link>

              <Link
                href="/become-a-seller"
                className="inline-flex rounded-xl border border-white/10 px-6 py-3 text-sm font-semibold transition hover:border-orange-400 hover:text-orange-400"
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
            href="/become-a-seller"
            className="text-orange-400 transition hover:text-orange-300"
          >
            Become a Seller
          </Link>

          <Link
            href="/contact-us"
            className="text-orange-400 transition hover:text-orange-300"
          >
            Contact Us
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
