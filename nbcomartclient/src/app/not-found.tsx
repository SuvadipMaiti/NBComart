import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-black text-white relative overflow-hidden">
      {/* glow background effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,120,0,0.25),transparent_60%)]" />

      {/* 404 */}
      <h1 className="text-8xl font-extrabold text-orange-500 drop-shadow-lg z-10">
        404
      </h1>

      {/* Title */}
      <h2 className="mt-4 text-2xl font-semibold z-10">Page not found</h2>

      <p className="mt-2 text-white/60 max-w-md z-10">
        The page you are looking for doesn’t exist, was moved, or is temporarily
        unavailable.
      </p>

      {/* ACTION BUTTONS */}
      <div className="mt-8 flex flex-wrap gap-4 justify-center z-10">
        {/* HOME */}
        <Link
          href="/"
          className="px-6 py-2 rounded-xl bg-orange-500 text-black font-semibold hover:bg-orange-400 transition"
        >
          Home
        </Link>

        <Link
          href="/product"
          className="px-6 py-2 rounded-xl bg-orange-500 text-black font-semibold hover:bg-orange-400 transition"
        >
          Product Page
        </Link>

        {/* MARKETPLACE */}
        <Link
          href="/shop"
          className="px-6 py-2 rounded-xl border border-orange-500 text-orange-400 hover:bg-orange-500/10 transition"
        >
          Marketplace
        </Link>

        {/* TOOLS */}
        <Link
          href="/tool/image-compressor"
          className="px-6 py-2 rounded-xl border border-white/20 text-white hover:bg-white/10 transition"
        >
          Image Compressor
        </Link>

        {/* JOKES */}
        <Link
          href="/joke-dashboard"
          className="px-6 py-2 rounded-xl border border-white/20 text-white hover:bg-white/10 transition"
        >
          Jokes
        </Link>
      </div>

      {/* subtle bottom branding */}
      <div className="absolute bottom-6 text-xs text-white/30 z-10">
        NBComart • Community Marketplace
      </div>
    </div>
  );
}
