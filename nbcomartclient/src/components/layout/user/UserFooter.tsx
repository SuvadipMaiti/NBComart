import Link from 'next/link';

export default function UserFooter() {
  return (
    <footer className="border-t border-white/10 bg-black/40 px-4 py-6 text-white/60">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-xs sm:flex-row">
        {/* COPYRIGHT */}

        <p>© {new Date().getFullYear()} NBComart. All rights reserved.</p>

        {/* FOOTER LINKS */}

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/about-us" className="transition hover:text-orange-400">
            About Us
          </Link>
          <Link
            href="/become-a-seller"
            className="transition hover:text-orange-400"
          >
            Become a Seller
          </Link>
          <Link href="/faq" className="transition hover:text-orange-400">
            FAQ
          </Link>
          <Link href="/contact-us" className="transition hover:text-orange-400">
            Contact Us
          </Link>

          <Link
            href="/privacy-policy"
            className="transition hover:text-orange-400"
          >
            Privacy Policy
          </Link>

          <Link
            href="/terms-condition"
            className="transition hover:text-orange-400"
          >
            Terms & Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
}
