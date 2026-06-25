'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import toast from 'react-hot-toast';
import { useAuth } from '@/hooks/useAuth';
import {
  GoogleOAuthProvider,
  GoogleLogin,
  CredentialResponse,
} from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import { GoogleJwtPayload } from '@/types/googleJwt.types';
import { GoogleUserData } from '@/types/googleUserData.types';

export default function LoginPage() {
  const router = useRouter();
  const { login, googleLogin } = useAuth();

  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const loading = toast.loading('Logging in...');
    try {
      const res = await login(form);
      toast.success(res.message || 'Login successful');
      router.push('/');
    } catch (err: unknown) {
      const error = err as {
        message?: string;
      };
      toast.error(error.message ?? 'Login failed');
    } finally {
      toast.dismiss(loading);
    }
  };

  const handleSuccess = async (response: CredentialResponse) => {
    const loading = toast.loading('Logging in with Google...');
    try {
      if (!response?.credential) {
        throw new Error('No Google credential received');
      }
      const decoded = jwtDecode<GoogleJwtPayload>(response.credential);
      const userData: GoogleUserData = {
        name: decoded?.name || '',
        email: decoded?.email || '',
        googleAvatar: decoded?.picture || '',
        googleId: decoded?.sub || '',
        token: response.credential,
      };
      const res = await googleLogin(userData);
      toast.success(res.message || 'Google login successful');
      router.push('/');
    } catch (err: unknown) {
      const error = err as {
        message?: string;
      };
      toast.error(error.message ?? 'Google login failed');       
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
        {/* Logo */}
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
            Login to your account
          </h2>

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

          <button className="w-full py-2 sm:py-3 rounded-lg bg-gradient-to-r from-orange-500 to-yellow-500 text-black font-semibold hover:scale-[1.02] transition">
            Login
          </button>

          <div className="text-right">
            <Link
              href="/forgot-password"
              className="text-xs text-orange-400 hover:underline"
            >
              Forgot password?
            </Link>
          </div>
        </form>

        {/* Divider */}
        <div className="flex items-center my-5">
          <div className="flex-1 h-px bg-gray-600"></div>
          <span className="px-3 text-xs text-gray-400">OR</span>
          <div className="flex-1 h-px bg-gray-600"></div>
        </div>

        {/* Google Login */}
        <GoogleOAuthProvider
          clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!}
        >
          <div className="flex justify-center">
            <GoogleLogin
              onSuccess={handleSuccess}
              onError={() => toast.error('Google login failed')}
            />
          </div>
        </GoogleOAuthProvider>

        {/* Register */}
        <p className="text-center text-xs sm:text-sm text-gray-400 mt-4">
          Don’t have an account?{' '}
          <Link href="/register" className="text-orange-400">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
