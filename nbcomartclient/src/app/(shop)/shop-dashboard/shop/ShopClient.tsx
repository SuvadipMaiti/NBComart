'use client';

import { useEffect, useState, FormEvent, KeyboardEvent, useRef } from 'react';
import toast from 'react-hot-toast';
import { useShop } from '@/hooks/useShop';
import { ShopType } from '@/types/shop.types';
import ShopList from './ShopList';
import ShopForm from './ShopForm';
import { useUpdateURL } from '@/utils/updateUrl';
import { useSearchParams } from 'next/navigation';

const emptyForm = {
  name: '',
  description: '',
  phone: '',
  baseDeliveryCharge: '',
  deliveryLocation: '',
  isActive: true,
  isDeliveryAvailable: true,
  images: [] as File[],
};

export default function SellerShopClients() {
  const searchParams = useSearchParams();
  const { updateURL } = useUpdateURL();
  const { getMyShops, createShop, updateShop, deleteShop } = useShop();
  const [shops, setShops] = useState<ShopType[]>([]);

  const listRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    pages: 1,
  });
  const [searchInput, setSearchInput] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [page, setPage] = useState(1);

  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);

  // ================= LOAD =================

  const loadShops = async ({
    currentPage = 1,
    currentSearch = '',
  }: {
    currentPage?: number;
    currentSearch?: string;
  }) => {
    try {
      const response = await getMyShops({
        page: currentPage,
        limit: pagination.limit,
        search: currentSearch,
      });

      const newShops = response?.data?.shops || [];
      const newPagination = response?.data?.pagination;
      setPagination(newPagination);
      setPage(currentPage);
      setShops(newShops);
    } catch (error) {
      console.log(error);

      toast.error('Failed to load shops');
    }
  };

  // ================= INITIAL LOAD =================

  useEffect(() => {
    const pageParam = Number(searchParams.get('page') || 1);
    const searchParam = searchParams.get('search') || '';

    setSearchInput(searchParam);
    setActiveSearch(searchParam);

    loadShops({
      currentPage: pageParam,
      currentSearch: searchParam,
    });
  }, [searchParams]);

  // ================= PAGINATION =================

  const nextPage = async () => {
    if (page >= pagination.pages) return;
    const newPage = page + 1;
    updateURL(newPage, activeSearch);
    await loadShops({
      currentPage: newPage,
      currentSearch: activeSearch,
    });
  };

  const prevPage = async () => {
    if (page <= 1) return;
    const newPage = page - 1;
    updateURL(newPage, activeSearch);
    await loadShops({
      currentPage: newPage,
      currentSearch: activeSearch,
    });
  };

  // ================= SEARCH =================

  const handleSearch = async () => {
    setPage(1);
    setActiveSearch(searchInput);
    updateURL(1, searchInput);
    await loadShops({
      currentPage: 1,
      currentSearch: searchInput,
    });

    if (listRef.current) {
      listRef.current.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  };

  // ================= ENTER SEARCH =================

  const handleSearchEnter = async (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();

      await handleSearch();
    }
  };

  // ================= IMAGE =================
  const handleImageChange = (files: FileList | null) => {
    if (!files) return;
    setForm((prev) => ({
      ...prev,
      images: [...prev.images, ...Array.from(files)],
    }));
  };

  const removeImage = (index: number) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  // MOVE IMAGE (NEW)
  const moveImage = (index: number, direction: 'left' | 'right') => {
    setForm((prev) => {
      const newImages = [...prev.images];
      const targetIndex = direction === 'left' ? index - 1 : index + 1;

      if (targetIndex < 0 || targetIndex >= newImages.length) return prev;

      [newImages[index], newImages[targetIndex]] = [
        newImages[targetIndex],
        newImages[index],
      ];

      return { ...prev, images: newImages };
    });
  };

  // ================= SUBMIT =================
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name) {
      toast.error('Name required');
      return;
    }

    const loading = toast.loading(editingId ? 'Updating...' : 'Adding...');

    try {
      const formData = new FormData();
      formData.append('name', form.name);
      formData.append('description', form.description || '');
      formData.append('phone', form.phone || '');
      formData.append(
        'baseDeliveryCharge',
        String(form.baseDeliveryCharge ? Number(form.baseDeliveryCharge) : 0),
      );
      formData.append('deliveryLocation', form.deliveryLocation || '');
      formData.append('isActive', String(form.isActive));
      formData.append('isDeliveryAvailable', String(form.isDeliveryAvailable));
      // IMAGES
      form.images.forEach((img) => {
        formData.append('images', img);
      });
      if (editingId) {
        await updateShop(editingId, formData);
        setEditingId(null);
      } else {
        await createShop(formData);
      }

      await loadShops({
        currentPage: 1,
        currentSearch: activeSearch,
      });
      setForm(emptyForm);

      toast.success('Success');
    } catch (err: unknown) {
      const error = err as {
        message?: string;
      };
      toast.error(error.message ?? 'Error');
    } finally {
      toast.dismiss(loading);
    }
  };

  // ================= DELETE =================
  const handleDelete = async (_id: string) => {
    const loading = toast.loading('Deleting...');

    try {
      await deleteShop(_id);
      await loadShops({
        currentPage: 1,
        currentSearch: activeSearch,
      });
      toast.success('Deleted');
    } catch {
      toast.error('Delete failed');
    } finally {
      toast.dismiss(loading);
    }
  };

  // ================= EDIT =================
  const handleEdit = (shop: ShopType) => {
    setForm({
      name: shop.name ?? '',
      description: shop.description ?? '',
      phone: shop.phone ?? '',
      baseDeliveryCharge:
        shop.baseDeliveryCharge != null ? String(shop.baseDeliveryCharge) : '',
      deliveryLocation: shop.deliveryLocation ?? '',
      isActive: shop.isActive ?? true,
      isDeliveryAvailable: shop.isDeliveryAvailable ?? true,
      images: [],
    });

    setEditingId(shop._id);

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });

    setTimeout(() => {
      formRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 200);
  };

  return (
    <div className="min-h-[140vh] flex flex-col bg-gradient-to-br from-orange-500 to-black p-3 md:p-6 gap-4">
      <h1 className="text-lg md:text-2xl font-bold text-white">Admin Shops</h1>

      <div className="flex gap-4 flex-col lg:flex-row">
        {/* ================= FORM ================= */}
        <ShopForm
          form={form}
          setForm={setForm}
          editingId={editingId}
          handleImageChange={handleImageChange}
          moveImage={moveImage}
          removeImage={removeImage}
          handleSubmit={handleSubmit}
        />

        {/* ================= LIST ================= */}
        <ShopList
          shops={shops}
          searchInput={searchInput}
          setSearchInput={setSearchInput}
          handleSearchEnter={handleSearchEnter}
          handleSearch={handleSearch}
          prevPage={prevPage}
          nextPage={nextPage}
          page={page}
          pagination={pagination}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />
      </div>
    </div>
  );
}
