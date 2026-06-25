'use client';

import { useEffect, useRef, useState } from 'react';
import Cookies from 'js-cookie';
import { useAuth } from './useAuth';
import { UserType } from '@/types/user.types';



export function useAuthRole() {
  const [user, setUser] = useState<UserType | null>(null);
  const [loading, setLoading] = useState(true);

  const { getUserById } = useAuth();
  const hasFetched = useRef(false); // prevent double call

  useEffect(() => {
    if (hasFetched.current) return;
    hasFetched.current = true;

    const fetchUser = async () => {
      try {
        const stored = Cookies.get('user');
        if (!stored) {
          setLoading(false);
          return;
        }

        let cookieUser: UserType | null = null;

        try {
          cookieUser = JSON.parse(stored);
        } catch {
          Cookies.remove('user'); // invalid cookie cleanup
          setLoading(false);
          return;
        }

        const userId = cookieUser?._id;
        if (!userId) {
          setLoading(false);
          return;
        }

        // instant UI (no flash)
        setUser(cookieUser);

        // fetch latest user
        const res = await getUserById(userId);
        const freshUser = res?.data;

        if (freshUser) {
          setUser(freshUser);

          // avoid unnecessary cookie rewrite
          if (JSON.stringify(freshUser) !== stored) {
            Cookies.set('user', JSON.stringify(freshUser));
          }
        }
      } catch (err) {
        console.error('useAuthRole API error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [getUserById]);

  return {
    user,
    loading,
    _id: user?._id,
    role: user?.role,
    username: user?.username,
    isAdmin: user?.role === 'admin',
    isSeller: user?.role === 'seller',
    isUser: user?.role === 'user',
  };
}