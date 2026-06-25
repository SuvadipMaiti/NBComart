'use client';
import { Provider, useDispatch } from 'react-redux';
import { store } from '@/redux/store';
import { useEffect } from 'react';
import { hydrateAuth } from '@/redux/slices/authSlice';
import Cookies from 'js-cookie';

function AuthLoader({ children }: { children: React.ReactNode }) {
  const dispatch = useDispatch();

  useEffect(() => {
    const token = Cookies.get('token');
    const user = Cookies.get('user') ? JSON.parse(Cookies.get('user')!) : null;

    if (token && user) {
      dispatch(
        hydrateAuth({
          token,
          user: user,
        }),
      );
    }
  }, [dispatch]);

  return <>{children}</>;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <AuthLoader>{children}</AuthLoader>
    </Provider>
  );
}
