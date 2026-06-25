'use client';

import { useEffect, useState, KeyboardEvent, FormEvent, useRef } from 'react';
import toast from 'react-hot-toast';
import { useProduct } from '@/hooks/useProduct';
import { ProductType } from '@/types/product.types';
import { useParams, useSearchParams } from 'next/navigation';
import { useShop } from '@/hooks/useShop';
import Link from 'next/link';
import { useCategory } from '@/hooks/useCategory';
import { CategoryType } from '@/types/category.types';
import ShopProductList from './ShopProductList';
import ShopProductForm from './ShopProductForm';
import { useUpdateURL } from '@/utils/updateUrl';
import { ShopType } from '@/types/shop.types';

export default function ShopProductClients() {
  const searchParams = useSearchParams();
  const params = useParams();
  const shop = params.shopId as string;
  const { getProductsByShopId, createProduct, updateProduct, deleteProduct } =
    useProduct();
  const { getCategories } = useCategory();
  const { getShopByShopId } = useShop();
  const { updateURL } = useUpdateURL();
  const [categories, setCategories] = useState<CategoryType[]>([]);
  const [shopData, setShopData] = useState<ShopType | null>(null);
  const [products, setProducts] = useState<ProductType[]>([]);

  const listRef = useRef<HTMLDivElement>(null);

  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    pages: 1,
  });
  const [searchInput, setSearchInput] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [page, setPage] = useState(1);

  // ================= LOAD =================
  useEffect(() => {
    const loadCategories = async ({
      currentPage = 1,
      currentSearch = '',
    }: {
      currentPage?: number;
      currentSearch?: string;
    }) => {
      try {
        const response = await getCategories({
          page: currentPage,
          limit: 100,
          search: currentSearch,
        });
        const newCategories = response?.data?.categories || [];
        setCategories(newCategories);
      } catch (error) {
        console.log(error);
        toast.error('Failed to load categories');
      }
    };
    loadCategories({
      currentPage: 1,
      currentSearch: '',
    });
  }, []);

  const [form, setForm] = useState({
    shop: shop,
    name: '',
    description: '',
    category: '',
    isAvailable: true,
    images: [] as File[],
  });

  const [editingId, setEditingId] = useState<string | null>(null);

  // ================= LOAD =================

  const loadShopProducts = async ({
    shop,
    currentPage = 1,
    currentSearch = '',
  }: {
    shop: string;
    currentPage?: number;
    currentSearch?: string;
  }) => {
    try {
      const shopRes = await getShopByShopId(shop);
      setShopData(shopRes?.data);
      const response = await getProductsByShopId({
        shopId: shop,
        page: currentPage,
        limit: pagination.limit,
        search: currentSearch,
      });

      const newProducts = response?.data?.products || [];
      const newPagination = response?.data?.pagination;
      setPagination(newPagination);
      setPage(currentPage);
      setProducts(newProducts);      
    } catch (error) {
      console.log(error);
      toast.error('Failed to load shop products');
    }
  };

  // ================= INITIAL LOAD =================

  useEffect(() => {
    const pageParam = Number(searchParams.get('page') || 1);
    const searchParam = searchParams.get('search') || '';

    setSearchInput(searchParam);
    setActiveSearch(searchParam);

    loadShopProducts({
      shop,
      currentPage: pageParam,
      currentSearch: searchParam,
    });
  }, [searchParams, shop]);

  // ================= SEARCH =================

  const handleSearch = async () => {
    setPage(1);
    setActiveSearch(searchInput);
    updateURL(1, searchInput);
    await loadShopProducts({
      shop,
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

  // ================= PAGINATION =================

  const nextPage = async () => {
    if (page >= pagination.pages) return;
    const newPage = page + 1;
    updateURL(newPage, activeSearch);
    await loadShopProducts({
      shop,
      currentPage: newPage,
      currentSearch: activeSearch,
    });
  };

  const prevPage = async () => {
    if (page <= 1) return;
    const newPage = page - 1;
    updateURL(newPage, activeSearch);
    await loadShopProducts({
      shop,
      currentPage: newPage,
      currentSearch: activeSearch,
    });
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

    if (!form.name || !form.category) {
      toast.error('Name & Category required');
      return;
    }

    const loading = toast.loading(editingId ? 'Updating...' : 'Adding...');

    try {
      const formData = new FormData();
      formData.append('shop', form.shop);
      formData.append('name', form.name);
      formData.append('description', form.description);
      formData.append('category', form.category);
      formData.append('isAvailable', String(form.isAvailable));

      form.images.forEach((img) => {
        formData.append('images', img);
      });

      if (editingId) {
        await updateProduct(editingId, formData);
        setEditingId(null);
      } else {
        await createProduct(formData);
      }

      await loadShopProducts({
        shop,
        currentPage: 1,
        currentSearch: activeSearch,
      });

      setForm({
        shop,
        name: '',
        description: '',
        category: '',
        isAvailable: true,
        images: [],
      });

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
      await deleteProduct(_id);
      await loadShopProducts({
        shop,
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
  const handleEdit = (product: ProductType) => {
    setForm({
      shop,
      name: product.name,
      description: product.description,
      category: product.category?._id || '',
      isAvailable: product.isAvailable ?? true,
      images: [],
    });
    setEditingId(product._id);
  };

  return (
    <div className="min-h-[140vh] flex flex-col bg-gradient-to-br to-black p-3 md:p-6 gap-4">
      <div className="bg-black/40 border border-white/10 rounded-xl p-4 text-white">
        {/* TOP ACTIONS */}
        <div className="flex items-center justify-between gap-3 mb-4">
          <Link
            href="/shop-dashboard/shop"
            className="px-3 py-2 bg-white/10 hover:bg-white/20 transition rounded-lg text-sm text-white border border-white/10"
          >
            ← Back To Shops
          </Link>

          <div className="text-xs text-white/40">Shop Products Manager</div>
        </div>
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold text-orange-400">
            {shopData?.name}
          </h1>
          <p
            className="prose prose-invert max-w-none text-sm"
            dangerouslySetInnerHTML={{
              __html: shopData?.description ?? '',
            }}
          />

          <div className="flex flex-wrap gap-4 text-xs">
            <p>
              Shop ID:
              <span className="text-blue-400 ml-1">{shopData?.shopId}</span>
            </p>

            <p>
              Delivery:
              <span className="text-yellow-400 ml-1">
                ₹{shopData?.baseDeliveryCharge}
              </span>
            </p>

            <p>
              Status:
              <span className="ml-1">
                {shopData?.isActive ? 'Active' : 'Inactive'}
              </span>
            </p>
          </div>
        </div>
      </div>
      {/* TITLE */}
      <h1 className="text-lg md:text-2xl font-bold text-white">Products</h1>

      {/* MAIN */}
      <div className="flex gap-4 flex-col lg:flex-row">
        {/* ================= FORM ================= */}
        <ShopProductForm
          editingId={editingId}
          form={form}
          setForm={setForm}
          handleImageChange={handleImageChange}
          handleSubmit={handleSubmit}
          moveImage={moveImage}
          removeImage={removeImage}
          categories={categories}
        />
        {/* ================= PRODUCT LIST ================= */}
        <ShopProductList
          products={products}
          shop={shop}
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
