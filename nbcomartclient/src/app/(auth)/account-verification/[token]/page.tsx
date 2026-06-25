"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import toast from "react-hot-toast";
import { useAuth } from "@/hooks/useAuth";

export default function AccountVerificationPage() {
  const { token } = useParams();
  const router = useRouter();
  const { accountVerify } = useAuth();

  const hasRun = useRef(false);

  useEffect(() => {
    if (!token || hasRun.current) return;

    hasRun.current = true;

    const verifyAccountHandler = async () => {
      const loading = toast.loading("Verifying account...");

      try {
        const res = await accountVerify(token as string);
        toast.success(res.message);

        setTimeout(() => {
          router.push("/login");
        }, 1500);

      } catch (err: unknown) {
        const error = err as {
          message?: string;
        };
        toast.error(error.message ?? 'Verification failed');         
        router.push("/account-verification-link");
      } finally {
        toast.dismiss(loading);
      }
    };

    verifyAccountHandler();
  }, [token, router, accountVerify]); 

  return (
    <div className="min-h-screen flex items-center justify-center text-white bg-black">
      <p className="text-lg animate-pulse">
        Verifying your account...
      </p>
    </div>
  );
}