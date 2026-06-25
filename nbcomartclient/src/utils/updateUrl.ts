'use client';

import { useRouter, usePathname } from 'next/navigation';

export const useUpdateURL = () => {
  const router = useRouter();
  const pathname = usePathname();

  const updateURL = (page: number, search: string) => {
    const params = new URLSearchParams();

    if (page > 1) params.set('page', String(page));

    if (search.trim()) {
      params.set('search', search.trim());
    }

    const qs = params.toString();

    const url = qs ? `${pathname}?${qs}` : pathname;

    if (window.location.pathname + window.location.search === url) {
      return;
    }

    router.replace(url, { scroll: false });
  };

  return { updateURL };
};

export const useUpdateJokeURL = () => {
  const router = useRouter();
  const pathname = usePathname();

  const updateJokeURL = (search: string, topic: string) => {
    const params = new URLSearchParams();

    // TOPIC SLUG (MAIN FIX)
    if (topic) {
      params.set('topic', topic);
    }

    // SEARCH
    if (search.trim()) {
      params.set('search', search.trim());
    }

    const qs = params.toString();

    const url = qs ? `${pathname}?${qs}` : pathname;

    if (window.location.pathname + window.location.search === url) {
      return;
    }

    router.replace(url, { scroll: false });
  };

  return { updateJokeURL };
};



export const useUpdateJobURL = () => {
  const router = useRouter();
  const pathname = usePathname();

  const updateJobURL = (search: string, topic: string) => {
    const params = new URLSearchParams();

    // TOPIC SLUG (MAIN FIX)
    if (topic) {
      params.set('topic', topic);
    }

    // SEARCH
    if (search.trim()) {
      params.set('search', search.trim());
    }

    const qs = params.toString();

    const url = qs ? `${pathname}?${qs}` : pathname;

    if (window.location.pathname + window.location.search === url) {
      return;
    }

    router.replace(url, { scroll: false });
  };

  return { updateJobURL };
};



export const useUpdateProductURL = () => {
  const router = useRouter();
  const pathname = usePathname();

  const updateProductURL = (
    page: number,
    search: string,
    sort: string,
    category: string,
    minPrice: number,
    maxPrice: number,
    color: string,
    size: string,
    weight: number,
    unit: string,
  ) => {
    const params = new URLSearchParams();

    if (page > 1) {
      params.set('page', String(page));
    }

    if (search.trim()) {
      params.set('search', search.trim());
    }

    if (sort) {
      params.set('sort', sort);
    }

    if (category) {
      params.set('category', category);
    }

    if (minPrice > 0) {
      params.set('minPrice', String(minPrice));
    }

    if (maxPrice > 0) {
      params.set('maxPrice', String(maxPrice));
    }

    if (color.trim()) {
      params.set('color', color.trim());
    }

    if (size.trim()) {
      params.set('size', size.trim());
    }

    if (weight > 0) {
      params.set('weight', String(weight));
    }

    if (unit.trim()) {
      params.set('unit', unit.trim());
    }

    const qs = params.toString();

    const url = qs ? `${pathname}?${qs}` : pathname;

    if (window.location.pathname + window.location.search === url) {
      return;
    }

    router.replace(url, { scroll: false });
  };

  return { updateProductURL };
};

export const useUpdateOrderURL = () => {
  const router = useRouter();
  const pathname = usePathname();

  const updateOrderURL = (page: number, search: string, sort: string) => {
    const params = new URLSearchParams();

    if (page > 1) params.set('page', String(page));

    if (search.trim()) {
      params.set('search', search.trim());
    }

    if (sort) {
      params.set('sort', sort);
    }
    
    const qs = params.toString();

    const url = qs ? `${pathname}?${qs}` : pathname;

    if (window.location.pathname + window.location.search === url) {
      return;
    }

    router.replace(url, { scroll: false });
  };

  return { updateOrderURL };
};
