'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import toast from 'react-hot-toast';
import { useAuth } from '@/hooks/useAuth';

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    terms: false,
  });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const loading = toast.loading('Registering...');
    try {
      const res = await register(form);
      toast.success(res.message);
      router.push('/login');
    } catch (err: unknown) {
      const error = err as {
        message?: string;
      };
      toast.error(error.message ?? 'Registration failed');
    } finally {
      toast.dismiss(loading);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-black text-white overflow-hidden">
      {/* Glow */}
      <div className="absolute w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] bg-orange-500 opacity-20 blur-[120px] rounded-full top-0 left-0"></div>

      {/* Card */}
      <div
        className="
    relative
    w-full max-w-md
    sm:max-w-lg
    md:max-w-xl
    bg-white/10 backdrop-blur-xl
    border border-white/20
    shadow-2xl
    rounded-[28px]   /* smoother curve */
    p-6 sm:p-8
  "
      >
        {/* Logo + Tagline */}
        <div className="flex flex-col items-center mb-6">
          <Image
            src="/nbcomart-logo.png"
            alt="NBComart Logo"
            width={100}
            height={100}
            className="rounded-xl w-16 h-auto"
          />
          <p className="text-gray-300 text-xs sm:text-sm mt-2 text-center leading-relaxed">
            Nearby Marketplace, Community Platform and Smart Stock Management
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <h2 className="text-lg sm:text-xl font-semibold text-center">
            Create Account
          </h2>

          {/* Inputs */}
          <input
            className="w-full p-2 sm:p-3 rounded-lg bg-white/10 border border-gray-600 focus:outline-none focus:border-orange-400"
            placeholder="Full Name"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            className="w-full p-2 sm:p-3 rounded-lg bg-white/10 border border-gray-600 focus:outline-none focus:border-orange-400"
            type="email"
            placeholder="Email Address"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            className="w-full p-2 sm:p-3 rounded-lg bg-white/10 border border-gray-600 focus:outline-none focus:border-orange-400"
            type="password"
            placeholder="Password"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <input
            className="w-full p-2 sm:p-3 rounded-lg bg-white/10 border border-gray-600 focus:outline-none focus:border-orange-400"
            type="password"
            placeholder="Confirm Password"
            onChange={(e) =>
              setForm({
                ...form,
                confirmPassword: e.target.value,
              })
            }
          />

          {/* Terms */}
          <label className="flex items-start gap-2 text-xs sm:text-sm text-gray-300">
            <input
              type="checkbox"
              onChange={(e) => setForm({ ...form, terms: e.target.checked })}
            />
            I agree to{' '}
            <Link href="/terms-condition">
              <span className="text-orange-400">Terms & Conditions</span>
            </Link>{' '}
            and
            <Link href="/privacy-policy">
              <span className="text-orange-400">Privacy Policy</span>
            </Link>
          </label>

          {/* Button */}
          <button
            className="
        w-full py-2 sm:py-3 rounded-lg
        bg-gradient-to-r from-orange-500 to-yellow-500
        text-black font-semibold
        hover:scale-[1.02] transition
      "
          >
            Register
          </button>
        </form>

        {/* Login */}
        <p className="text-center text-xs sm:text-sm text-gray-400 mt-4">
          Already have an account?{' '}
          <Link href="/login" className="text-orange-400">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
