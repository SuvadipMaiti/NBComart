import { generateSeo } from '@/utils/seo';
import Link from 'next/link';

export const metadata = generateSeo({
  title:
    'Terms & Conditions | NBComart Marketplace & Community Commerce Platform',
  description:
    'Read the NBComart Terms & Conditions governing the use of our marketplace, seller accounts, products, orders, payments, local commerce services, and platform features.',
  keywords: [
    'NBComart terms',
    'terms and conditions',
    'marketplace terms',
    'seller terms',
    'buyer terms',
    'ecommerce terms',
    'community commerce terms',
    'marketplace policies',
    'seller agreement',
    'NBComart rules',
    'platform terms',
    'user agreement',
  ],
});

export default function TermsAndConditionPage() {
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
                item: `${process.env.NEXT_PUBLIC_URL}`,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Terms & Conditions',
                item: `${process.env.NEXT_PUBLIC_URL}/terms-condition`,
              },
            ],
          }),
        }}
      />

      <section className="min-h-screen bg-black px-4 py-10 text-white">
        <div className="mx-auto max-w-5xl space-y-8 rounded-3xl border border-white/10 bg-white/5 p-6 md:p-10">
          {/* HEADER */}

          <div className="space-y-3 border-b border-white/10 pb-6">
            <h1 className="text-3xl font-bold md:text-5xl">
              Terms & Conditions
            </h1>

            <p className="text-sm text-white/60">Last updated: May 27, 2026</p>

            <p className="max-w-3xl text-sm leading-7 text-white/70 md:text-base">
              Welcome to NBComart. By accessing or using our platform, you agree
              to comply with these Terms and Conditions. Please read them
              carefully before using our services.
            </p>
          </div>

          {/* CONTENT */}

          <div className="space-y-8">
            {/* SECTION */}

            <div className="space-y-3">
              <h2 className="text-xl font-semibold md:text-2xl">
                1. Acceptance of Terms
              </h2>

              <p className="text-sm leading-7 text-white/70 md:text-base">
                By creating an account, accessing, or using NBComart, you agree
                to be bound by these Terms and Conditions and our Privacy
                Policy.
              </p>
            </div>

            {/* SECTION */}

            <div className="space-y-3">
              <h2 className="text-xl font-semibold md:text-2xl">
                2. User Accounts
              </h2>

              <p className="text-sm leading-7 text-white/70 md:text-base">
                Users are responsible for maintaining the confidentiality of
                their accounts and passwords. You agree to provide accurate
                information and keep your account details updated.
              </p>
            </div>

            {/* SECTION */}

            <div className="space-y-3">
              <h2 className="text-xl font-semibold md:text-2xl">
                3. Marketplace Rules
              </h2>

              <ul className="list-disc space-y-2 pl-6 text-sm leading-7 text-white/70 md:text-base">
                <li>No illegal or prohibited products may be listed.</li>
                <li>Users must provide accurate product information.</li>
                <li>Fraudulent activity is strictly prohibited.</li>
                <li>
                  NBComart reserves the right to remove listings or suspend
                  accounts.
                </li>
              </ul>
            </div>

            {/* SECTION */}

            <div className="space-y-3">
              <h2 className="text-xl font-semibold md:text-2xl">
                4. Payments & Orders
              </h2>

              <p className="text-sm leading-7 text-white/70 md:text-base">
                Prices, payments, and delivery terms are managed by sellers.
                NBComart is not responsible for disputes between buyers and
                sellers, but may assist in resolution where possible.
              </p>
            </div>

            {/* SECTION */}

            <div className="space-y-3">
              <h2 className="text-xl font-semibold md:text-2xl">
                5. Google Authentication
              </h2>

              <p className="text-sm leading-7 text-white/70 md:text-base">
                By signing in with Google, you authorize NBComart to access
                basic account information such as your name, email address, and
                profile picture according to our Privacy Policy.
              </p>
            </div>

            {/* SECTION */}

            <div className="space-y-3">
              <h2 className="text-xl font-semibold md:text-2xl">
                6. Limitation of Liability
              </h2>

              <p className="text-sm leading-7 text-white/70 md:text-base">
                NBComart shall not be liable for any direct, indirect,
                incidental, or consequential damages resulting from the use of
                our platform.
              </p>
            </div>

            {/* SECTION */}

            <div className="space-y-3">
              <h2 className="text-xl font-semibold md:text-2xl">
                7. Changes to Terms
              </h2>

              <p className="text-sm leading-7 text-white/70 md:text-base">
                We may update these Terms and Conditions at any time. Continued
                use of the platform after changes means you accept the updated
                terms.
              </p>
            </div>

            {/* SECTION */}

            <div className="space-y-3">
              <h2 className="text-xl font-semibold md:text-2xl">
                8. Contact Us
              </h2>

              <p className="text-sm leading-7 text-white/70 md:text-base">
                If you have any questions regarding these Terms and Conditions,
                please contact us through the NBComart support system.
              </p>
            </div>
          </div>

          {/* FOOTER */}

          <div className="flex flex-wrap items-center gap-4 border-t border-white/10 pt-6 text-sm">
            <Link
              href="/privacy-policy"
              className="text-orange-400 transition hover:text-orange-300"
            >
              Privacy Policy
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
