'use client';
import { useEffect, useState, KeyboardEvent, FormEvent, useRef } from 'react';
import toast from 'react-hot-toast';
import { useProduct } from '@/hooks/useProduct';
import { useProductVariant } from '@/hooks/useProductVariant';
import { ProductType } from '@/types/product.types';
import { useParams, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ProductVariantType } from '@/types/productVariant.types';
import ProductVariantList from './ProductVariantList';
import ProductVariantForm from './ProductVariantForm';
import { useUpdateURL } from '@/utils/updateUrl';

export default function ProductVariantClients() {
  const searchParams = useSearchParams();
  const params = useParams();
  const shop = params.shopId as string;
  const productId = params.productId as string;
  const {
    getProductVariantsByProductId,
    createProductVariant,
    updateProductVariant,
    deleteProductVariant,
  } = useProductVariant();
  const { getProductByProductId } = useProduct();
  const { updateURL } = useUpdateURL();
  const [productData, setProductData] = useState<ProductType | null>(null);
  const [productVariants, setProductVariants] = useState<ProductVariantType[]>(
    [],
  );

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

  const [form, setForm] = useState({
    productId: productId,
    sku: '',
    color: '',
    size: '',
    weight: '',
    unit: '',
    price: '',
    discountedPrice: '',
    variantDeliveryPrice: '',
    stock: '',
    maxOrderQuantity: '',
    isAvailable: true,
    images: [] as File[],
  });
  const [editingId, setEditingId] = useState<string | null>(null);

  // ================= LOAD =================

  const loadProductVariants = async ({
    productId,
    currentPage = 1,
    currentSearch = '',
  }: {
    productId: string;
    currentPage?: number;
    currentSearch?: string;
  }) => {
    try {
      const productRes = await getProductByProductId(productId);
      setProductData(productRes?.data);
      const response = await getProductVariantsByProductId({
        productId,
        page: currentPage,
        limit: pagination.limit,
        search: currentSearch,
      });

      const newProductVariants = response?.data?.productVariants || [];
      const newPagination = response?.data?.pagination;
      setPagination(newPagination);
      setPage(currentPage);
      setProductVariants(newProductVariants);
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

    loadProductVariants({
      productId,
      currentPage: pageParam,
      currentSearch: searchParam,
    });
  }, [searchParams, productId]);

  // ================= SEARCH =================

  const handleSearch = async () => {
    setPage(1);
    setActiveSearch(searchInput);
    updateURL(1, searchInput);
    await loadProductVariants({
      productId,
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
    await loadProductVariants({
      productId,
      currentPage: newPage,
      currentSearch: activeSearch,
    });
  };

  const prevPage = async () => {
    if (page <= 1) return;
    const newPage = page - 1;
    updateURL(newPage, activeSearch);
    await loadProductVariants({
      productId,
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

    if (!form.sku || !form.price) {
      toast.error('SKU, Price required');

      return;
    }

    const loading = toast.loading(editingId ? 'Updating...' : 'Adding...');

    try {
      const formData = new FormData();
      formData.append('productId', form.productId);
      formData.append('sku', form.sku);
      formData.append('color', form.color);
      formData.append('size', form.size);
      formData.append('weight', form.weight);
      formData.append('unit', form.unit);
      formData.append('price', form.price);
      formData.append('discountedPrice', form.discountedPrice);
      formData.append('variantDeliveryPrice', form.variantDeliveryPrice);
      formData.append('stock', form.stock);
      formData.append('maxOrderQuantity', form.maxOrderQuantity);
      formData.append('isAvailable', String(form.isAvailable));

      form.images.forEach((img) => {
        formData.append('images', img);
      });

      if (editingId) {
        await updateProductVariant(editingId, formData);
        setEditingId(null);
      } else {
        await createProductVariant(formData);
      }
      loadProductVariants({
        productId,
        currentPage: 1,
        currentSearch: '',
      });

      setForm({
        productId,
        sku: '',
        color: '',
        size: '',
        weight: '',
        unit: '',
        price: '',
        discountedPrice: '',
        variantDeliveryPrice: '',
        stock: '',
        maxOrderQuantity: '',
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
      await deleteProductVariant(_id);
      loadProductVariants({
        productId,
        currentPage: 1,
        currentSearch: '',
      });
      toast.success('Deleted');
    } catch {
      toast.error('Delete failed');
    } finally {
      toast.dismiss(loading);
    }
  };

  // ================= EDIT =================

  const handleEdit = (productVariant: ProductVariantType) => {
    setForm({
      productId,
      sku: productVariant.sku ?? '',
      color: productVariant.color ?? '',
      size: productVariant.size ?? '',
      weight: productVariant.weight ? String(productVariant.weight) : '',
      unit: productVariant.unit ?? '',
      price: productVariant.price ? String(productVariant.price) : '',
      discountedPrice: productVariant.discountedPrice
        ? String(productVariant.discountedPrice)
        : '',
      variantDeliveryPrice: productVariant.variantDeliveryPrice
        ? String(productVariant.variantDeliveryPrice)
        : '',
      stock: productVariant.stock ? String(productVariant.stock) : '',
      maxOrderQuantity: productVariant.maxOrderQuantity
        ? String(productVariant.maxOrderQuantity)
        : '',
      isAvailable: productVariant.isAvailable ?? true,
      images: [],
    });
    setEditingId(productVariant._id);
  };

  return (
    <div className="min-h-[140vh] flex flex-col bg-gradient-to-br to-black p-3 md:p-6 gap-4">
      <div className="bg-black/40 border border-white/10 rounded-xl p-4 text-white">
        {/* TOP ACTIONS */}

        <div className="flex items-center justify-between gap-3 mb-4">
          <Link
            href={`/shop-dashboard/shop/${shop}`}
            className="px-3 py-2 bg-white/10 hover:bg-white/20 transition rounded-lg text-sm text-white border border-white/10"
          >
            ← Back To Products
          </Link>

          <div className="text-xs text-white/40">Product Variants Manager</div>
        </div>

        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold text-orange-400">
            {productData?.name}
          </h1>
          <p
            className="prose prose-invert max-w-none text-sm"
            dangerouslySetInnerHTML={{
              __html: productData?.description ?? '',
            }}
          />

          <div className="flex flex-wrap gap-4 text-xs">
            <p>
              Product ID:
              <span className="text-blue-400 ml-1">
                {productData?.productId}
              </span>
            </p>

            <p>
              Category:
              <span className="text-green-400 ml-1">
                {productData?.category?.name}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* TITLE */}

      <h1 className="text-lg md:text-2xl font-bold text-white">
        Product Variants
      </h1>

      {/* MAIN */}

      <div className="flex gap-4 flex-col lg:flex-row">
        {/* ================= FORM ================= */}

        <ProductVariantForm
          form={form}
          setForm={setForm}
          handleImageChange={handleImageChange}
          handleSubmit={handleSubmit}
          moveImage={moveImage}
          removeImage={removeImage}
          editingId={editingId}
        />

        {/* ================= LIST ================= */}
        {/* LIST */}
        <ProductVariantList
          productVariants={productVariants}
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
