import Link from 'next/link';
import { generateSeo } from '@/utils/seo';

export const metadata = generateSeo({
  title: 'Privacy Policy | NBComart Marketplace & Community Commerce Platform',
  description:
    'Read the NBComart Privacy Policy to learn how we collect, use, protect, and manage your personal information, account data, authentication details, and marketplace activity.',
  keywords: [
    'NBComart privacy policy',
    'privacy policy',
    'data protection',
    'user privacy',
    'marketplace privacy',
    'Google authentication',
    'personal information',
    'account security',
    'data security',
    'ecommerce privacy policy',
    'privacy rights',
    'NBComart data policy',
  ],
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: process.env.NEXT_PUBLIC_URL,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Privacy Policy',
                item: `${process.env.NEXT_PUBLIC_URL}/privacy-policy`,
              },
            ],
          }),
        }}
      />
      <section className="min-h-screen bg-black px-4 py-10 text-white">
        <div className="mx-auto max-w-5xl space-y-8 rounded-3xl border border-white/10 bg-white/5 p-6 md:p-10">
          {/* HEADER */}

          <div className="space-y-3 border-b border-white/10 pb-6">
            <h1 className="text-3xl font-bold md:text-5xl">Privacy Policy</h1>

            <p className="text-sm text-white/60">Last updated: May 27, 2026</p>

            <p className="max-w-3xl text-sm leading-7 text-white/70 md:text-base">
              NBComart respects your privacy and is committed to protecting your
              personal information. This Privacy Policy explains how we collect,
              use, and protect your data when you use our platform.
            </p>
          </div>

          {/* CONTENT */}

          <div className="space-y-8">
            {/* SECTION */}

            <div className="space-y-3">
              <h2 className="text-xl font-semibold md:text-2xl">
                1. Information We Collect
              </h2>

              <ul className="list-disc space-y-2 pl-6 text-sm leading-7 text-white/70 md:text-base">
                <li>Name and profile information</li>
                <li>Email address</li>
                <li>Phone number (if provided)</li>
                <li>Profile image</li>
                <li>Shop and product information</li>
                <li>Login and usage activity</li>
              </ul>
            </div>

            {/* SECTION */}

            <div className="space-y-3">
              <h2 className="text-xl font-semibold md:text-2xl">
                2. Google Authentication
              </h2>

              <p className="text-sm leading-7 text-white/70 md:text-base">
                If you sign in using Google Authentication, NBComart may access
                basic Google account information such as your name, email
                address, and profile picture. We do not access your password.
              </p>
            </div>

            {/* SECTION */}

            <div className="space-y-3">
              <h2 className="text-xl font-semibold md:text-2xl">
                3. How We Use Your Information
              </h2>

              <ul className="list-disc space-y-2 pl-6 text-sm leading-7 text-white/70 md:text-base">
                <li>To create and manage user accounts</li>
                <li>To provide marketplace functionality</li>
                <li>To improve platform performance and security</li>
                <li>To communicate important updates</li>
                <li>To prevent fraud and unauthorized access</li>
              </ul>
            </div>

            {/* SECTION */}

            <div className="space-y-3">
              <h2 className="text-xl font-semibold md:text-2xl">
                4. Data Sharing
              </h2>

              <p className="text-sm leading-7 text-white/70 md:text-base">
                NBComart does not sell your personal information. We may share
                limited data with trusted services required for authentication,
                hosting, analytics, or payment processing.
              </p>
            </div>

            {/* SECTION */}

            <div className="space-y-3">
              <h2 className="text-xl font-semibold md:text-2xl">
                5. Cookies & Sessions
              </h2>

              <p className="text-sm leading-7 text-white/70 md:text-base">
                We may use cookies, local storage, and secure sessions to
                improve user experience, authentication, and platform
                functionality.
              </p>
            </div>

            {/* SECTION */}

            <div className="space-y-3">
              <h2 className="text-xl font-semibold md:text-2xl">
                6. Data Security
              </h2>

              <p className="text-sm leading-7 text-white/70 md:text-base">
                We use reasonable technical and security measures to protect
                your data from unauthorized access, misuse, or disclosure.
              </p>
            </div>

            {/* SECTION */}

            <div className="space-y-3">
              <h2 className="text-xl font-semibold md:text-2xl">
                7. User Rights
              </h2>

              <p className="text-sm leading-7 text-white/70 md:text-base">
                Users may request account updates, corrections, or deletion of
                their personal information where applicable.
              </p>
            </div>

            {/* SECTION */}

            <div className="space-y-3">
              <h2 className="text-xl font-semibold md:text-2xl">
                8. Third-Party Services
              </h2>

              <p className="text-sm leading-7 text-white/70 md:text-base">
                Our platform may include third-party services such as Google
                Authentication or external payment providers. Their use is
                subject to their respective privacy policies and terms.
              </p>
            </div>

            {/* SECTION */}

            <div className="space-y-3">
              <h2 className="text-xl font-semibold md:text-2xl">
                9. Changes to This Policy
              </h2>

              <p className="text-sm leading-7 text-white/70 md:text-base">
                We may update this Privacy Policy from time to time. Continued
                use of NBComart after updates means you accept the revised
                policy.
              </p>
            </div>

            {/* SECTION */}

            <div className="space-y-3">
              <h2 className="text-xl font-semibold md:text-2xl">
                10. Contact Us
              </h2>

              <p className="text-sm leading-7 text-white/70 md:text-base">
                If you have questions about this Privacy Policy, please contact
                the NBComart support team.
              </p>
            </div>
          </div>

          {/* FOOTER */}

          <div className="flex flex-wrap items-center gap-4 border-t border-white/10 pt-6 text-sm">
            <Link
              href="/terms-condition"
              className="text-orange-400 transition hover:text-orange-300"
            >
              Terms & Conditions
            </Link>

            <Link
              href="/"
              className="text-orange-400 transition hover:text-orange-300"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
