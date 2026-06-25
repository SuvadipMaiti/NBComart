'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import Cookies from "js-cookie";

export default function ForgotPasswordOtpPage() {
  const [otp, setOtp] = useState('');
  const router = useRouter();
  const { forgotPasswordOtpSend } = useAuth();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = Cookies.get('reset_email');
    if (!email) {
      toast.error('Email not found. Please try again.');
      router.push('/forgot-password');
      return;
    }
    const loading = toast.loading('Verifying OTP...');

    try {
      const res = await forgotPasswordOtpSend({
        email,
        otp,
      });
      toast.success(res.message || 'OTP verified successfully');
      setTimeout(() => {
        router.push('/forgot-password-new-password');
      }, 1200);
    } catch (err: unknown) {
      const error = err as {
        message?: string;
      };
      toast.error(error.message ?? 'Invalid OTP');       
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
          <p className="text-gray-300 text-xs sm:text-sm mt-2 text-center">
            Nearby Marketplace, Community Platform and Smart Stock Management
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <h2 className="text-lg sm:text-xl font-semibold text-center">
            Verify OTP
          </h2>

          <input
            className="w-full p-2 sm:p-3 rounded-lg bg-white/10 border border-gray-600 focus:outline-none focus:border-orange-400 text-center tracking-widest text-lg"
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />

          <button className="w-full py-2 sm:py-3 rounded-lg bg-gradient-to-r from-orange-500 to-yellow-500 text-black font-semibold hover:scale-[1.02] transition">
            Verify OTP
          </button>
        </form>

        <p className="text-center text-xs sm:text-sm text-gray-400 mt-4">
          Didn’t receive OTP?{' '}
          <Link href="/forgot-password" className="text-orange-400">
            Resend
          </Link>
        </p>
      </div>
    </div>
  );
}
