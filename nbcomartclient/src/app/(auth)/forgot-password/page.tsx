'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import toast from 'react-hot-toast';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from "next/navigation";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const { forgotPasswordEmailSend } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const loading = toast.loading('Sending reset link...');
    try {
      const res = await forgotPasswordEmailSend(email);
      toast.success(res.message || 'Reset link sent');
      setTimeout(() => {
        router.push('/forgot-password-otp');
      }, 1500);
    } catch (err: unknown) {
      const error = err as {
        message?: string;
      };
      toast.error(error.message ?? 'Failed to send reset link');      
    } finally {
      toast.dismiss(loading);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-black text-white overflow-hidden">

      {/* Glow */}
      <div className="absolute w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] bg-orange-500 opacity-20 blur-[120px] rounded-full top-0 left-0"></div>

      {/* Card */}
      <div className="relative w-full max-w-md sm:max-w-lg md:max-w-xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-[28px] p-6 sm:p-8">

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
            Forgot Password
          </h2>

          {/* Email */}
          <input
            className="w-full p-2 sm:p-3 rounded-lg bg-white/10 border border-gray-600 focus:outline-none focus:border-orange-400"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* Button */}
          <button className="w-full py-2 sm:py-3 rounded-lg bg-gradient-to-r from-orange-500 to-yellow-500 text-black font-semibold hover:scale-[1.02] transition">
            Send Reset Link
          </button>

        </form>

        {/* Login link */}
        <p className="text-center text-xs sm:text-sm text-gray-400 mt-4">
          Remember password?{' '}
          <Link href="/login" className="text-orange-400">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}