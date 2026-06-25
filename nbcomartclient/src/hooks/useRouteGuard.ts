"use client";

import { useEffect } from "react";
import Cookies from "js-cookie";
import { useRouter, usePathname } from "next/navigation";

const routeRoles: Record<string, string[]> = {
  "/admin-dashboard": ["admin"],
  "/shop-dashboard": ["admin", "seller"],
  "/user-dashboard": ["admin", "seller", "user"],
};

export function useRouteGuard() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
 
    const matchedRoute = Object.keys(routeRoles).find((route) =>
      pathname.startsWith(route)
    );

    if (!matchedRoute) return;

    const userData = Cookies.get("user");

    if (!userData) {
      router.replace("/login");
      return;
    }

    try {
      const user = JSON.parse(userData);

      const allowedRoles = routeRoles[matchedRoute];

      console.log(!allowedRoles.includes(user.role));
      if (!allowedRoles.includes(user.role)) {
        router.push("/"); 
      }
    } catch (err) {
      console.log(err);
      router.replace("/login");
      return;
    }
  }, [pathname, router]);
}