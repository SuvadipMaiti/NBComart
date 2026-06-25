'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import Cookies from "js-cookie";

export default function ForgotPasswordNewPassword() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const router = useRouter();
  const { forgotPasswordNewPasswordSend } = useAuth();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const email = Cookies.get('reset_email');
    const otp = Cookies.get('reset_otp');

    if (!email) {
      toast.error('Session expired. Please try again.');
      router.push('/forgot-password');
      return;
    }
    if (!otp) {
      toast.error('Session expired. Please try again.');
      router.push('/forgot-password');
      return;
    }
    const loading = toast.loading('Updating password...');
    try {
      const res = await forgotPasswordNewPasswordSend({
        email,
        otp,
        password,
        confirmPassword,
      });
      toast.success(res.message || 'Password updated successfully');
      // cleanup
      Cookies.remove('reset_email');
      Cookies.remove('reset_otp');
      setTimeout(() => {
        router.push('/login');
      }, 1200);
    } catch (err: unknown) {
      const error = err as {
        message?: string;
      };
      toast.error(error.message ?? 'Failed to reset password');        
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
            Set your new password
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <h2 className="text-lg sm:text-xl font-semibold text-center">
            Reset Password
          </h2>

          {/* New Password */}
          <input
            className="w-full p-2 sm:p-3 rounded-lg bg-white/10 border border-gray-600 focus:outline-none focus:border-orange-400"
            type="password"
            placeholder="New Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* Confirm Password */}
          <input
            className="w-full p-2 sm:p-3 rounded-lg bg-white/10 border border-gray-600 focus:outline-none focus:border-orange-400"
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          {/* Button */}
          <button className="w-full py-2 sm:py-3 rounded-lg bg-gradient-to-r from-orange-500 to-yellow-500 text-black font-semibold hover:scale-[1.02] transition">
            Update Password
          </button>
        </form>

        {/* Login link */}
        <p className="text-center text-xs sm:text-sm text-gray-400 mt-4">
          Back to{' '}
          <Link href="/login" className="text-orange-400">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
