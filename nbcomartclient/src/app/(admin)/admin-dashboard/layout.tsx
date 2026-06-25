'use client';
import { useState, useEffect } from 'react';
import AdminSidebar from '@/components/layout/admin/AdminSidebar';
import AdminTopbar from '@/components/layout/admin/AdminTopbar';
import AdminFooter from '@/components/layout/admin/AdminFooter';
import { ThemeProvider } from '@/hooks/useTheme';
import Cookies from 'js-cookie';
import { useRouteGuard } from '@/hooks/useRouteGuard';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useRouteGuard();
  const [collapsed, setCollapsed] = useState(false);
  const [open, setOpen] = useState(false);

  // persist sidebar state
  useEffect(() => {
    const saved = Cookies.get('sidebar');
    if (saved) setCollapsed(saved === 'true');
  }, []);

  useEffect(() => {
    Cookies.set('sidebar', String(collapsed));
  }, [collapsed]);

  useEffect(() => {
    
  }, []);

  return (
    <ThemeProvider>
      <div className="min-h-screen flex overflow-x-hidden bg-gradient-to-br from-orange-500 via-orange-700 to-black dark:from-black dark:via-gray-900 dark:to-black text-white">
        <AdminSidebar collapsed={collapsed} open={open} setOpen={setOpen} />

        <div
          className={`
            flex-1 flex flex-col
            transition-all duration-300 ease-in-out
            ${collapsed ? 'md:ml-20' : 'md:ml-72'}
          `}
        >
          <AdminTopbar
            collapsed={collapsed}
            setCollapsed={setCollapsed}
            open={open}
            setOpen={setOpen}
          />

          <main className="flex-1 p-6 max-w-7xl mx-auto w-full">
            {children}
          </main>

          <AdminFooter />
        </div>
      </div>
    </ThemeProvider>
  );
}
