'use client';

import { useState, FormEvent, useEffect, useRef, KeyboardEvent } from 'react';

import toast from 'react-hot-toast';
import Link from 'next/link';

import { useCategory } from '@/hooks/useCategory';
import { CategoryType } from '@/types/category.types';
import { useSearchParams } from 'next/navigation';
import { useUpdateURL } from '@/utils/updateUrl';
import CategoryList from './CategoryList';
import CategoryForm from './CategoryForm';

export default function AdminCategorieClients() {
  const searchParams = useSearchParams();
  const { updateURL } = useUpdateURL();
  const { getCategories, createCategory, updateCategory, deleteCategory } =
    useCategory();

  const formRef = useRef<HTMLDivElement>(null);

  const listRef = useRef<HTMLDivElement>(null);

  // ================= STATES =================
  const [categories, setCategories] = useState<CategoryType[]>([]);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    pages: 1,
  });

  const [searchInput, setSearchInput] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [page, setPage] = useState(1);

  const [editingId, setEditingId] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: '',
    isActive: true,
    images: [] as File[],
  });

  // ================= LOAD =================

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
        limit: pagination.limit,
        search: currentSearch,
      });
      const newCategories = response?.data?.categories || [];
      const newPagination = response?.data?.pagination;
      setPagination(newPagination);
      setPage(currentPage);
      setCategories(newCategories);
    } catch (error) {
      console.log(error);

      toast.error('Failed to load categories');
    }
  };

  // ================= INITIAL LOAD =================

  useEffect(() => {
    const pageParam = Number(searchParams.get('page') || 1);
    const searchParam = searchParams.get('search') || '';

    setSearchInput(searchParam);
    setActiveSearch(searchParam);
    loadCategories({
      currentPage: pageParam,
      currentSearch: searchParam,
    });
  }, [searchParams]);

  // ================= PAGINATION =================

  const nextPage = async () => {
    if (page >= pagination.pages) return;
    const newPage = page + 1;
    updateURL(newPage, activeSearch);
    await loadCategories({
      currentPage: newPage,
      currentSearch: activeSearch,
    });
  };

  const prevPage = async () => {
    if (page <= 1) return;
    const newPage = page - 1;
    updateURL(newPage, activeSearch);
    await loadCategories({
      currentPage: newPage,
      currentSearch: activeSearch,
    });
  };

  // ================= SEARCH =================

  const handleSearch = async () => {
    setPage(1);
    setActiveSearch(searchInput);
    updateURL(1, searchInput);
    await loadCategories({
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

  const moveImage = (index: number, direction: 'left' | 'right') => {
    setForm((prev) => {
      const newImages = [...prev.images];

      const targetIndex = direction === 'left' ? index - 1 : index + 1;

      if (targetIndex < 0 || targetIndex >= newImages.length) {
        return prev;
      }

      [newImages[index], newImages[targetIndex]] = [
        newImages[targetIndex],
        newImages[index],
      ];

      return {
        ...prev,
        images: newImages,
      };
    });
  };

  // ================= RESET =================

  const resetForm = () => {
    setEditingId(null);

    setForm({
      name: '',
      isActive: true,
      images: [],
    });
  };

  // ================= SUBMIT =================

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.name.trim()) {
      toast.error('Category name required');

      return;
    }

    const toastId = toast.loading(
      editingId ? 'Updating category...' : 'Creating category...',
    );

    try {
      const formData = new FormData();
      formData.append('name', form.name);
      formData.append('isActive', String(form.isActive));
      form.images.forEach((img) => {
        formData.append('images', img);
      });

      if (editingId) {
        await updateCategory(editingId, formData);
      } else {
        await createCategory(formData);
      }

      await loadCategories({
        currentPage: 1,
        currentSearch: activeSearch,
      });

      resetForm();

      toast.success('Success');
    } catch (err: unknown) {
      const error = err as {
        message?: string;
      };

      toast.error(error.message ?? 'Error');
    } finally {
      toast.dismiss(toastId);
    }
  };

  // ================= DELETE =================

  const handleDelete = async (_id: string) => {
    const toastId = toast.loading('Deleting...');

    try {
      await deleteCategory(_id);

      await loadCategories({
        currentPage: 1,
        currentSearch: activeSearch,
      });

      toast.success('Deleted');
    } catch {
      toast.error('Delete failed');
    } finally {
      toast.dismiss(toastId);
    }
  };

  // ================= EDIT =================

  const handleEdit = (category: CategoryType) => {
    setForm({
      name: category.name ?? '',
      isActive: category.isActive ?? true,
      images: [],
    });

    setEditingId(category._id);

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
    <div className="min-h-screen bg-black p-3 md:p-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-4">
        {/* HEADER */}

        <div className="rounded-xl border border-white/10 bg-black/40 p-4 text-white">
          <div className="mb-4 flex items-center justify-between gap-3">
            <Link
              href="/admin-dashboard"
              className="rounded-lg border border-white/10 bg-white/10 px-3 py-2 text-sm text-white transition hover:bg-white/20"
            >
              ← Back To Dashboard
            </Link>

            <div className="text-xs text-white/40">Categories Manager</div>
          </div>

          <div className="flex flex-col gap-2">
            <h1 className="text-2xl font-bold text-orange-400">Categories</h1>

            <p className="text-sm text-white/60">Manage all categories here.</p>

            <div className="flex flex-wrap gap-4 text-xs">
              <p>
                Total:
                <span className="ml-1 text-blue-400">{pagination.total}</span>
              </p>

              <p>
                Current Page:
                <span className="ml-1 text-green-400">{page}</span>
              </p>
            </div>
          </div>
        </div>

        {/* MAIN */}

        <div className="flex flex-col gap-4 lg:flex-row">
          {/* FORM */}
          <CategoryForm
            formRef={formRef}
            editingId={editingId}
            form={form}
            setForm={setForm}
            handleSubmit={handleSubmit}
            handleImageChange={handleImageChange}
            moveImage={moveImage}
            removeImage={removeImage}
            resetForm={resetForm}
          />
          {/* LIST */}
          <div className="flex flex-1 flex-col rounded-xl border border-white/10 bg-black/40">
            <CategoryList
              searchInput={searchInput}
              setSearchInput={setSearchInput}
              handleSearch={handleSearch}
              handleSearchEnter={handleSearchEnter}
              categories={categories}
              handleEdit={handleEdit}
              handleDelete={handleDelete}
              listRef={listRef}
              page={page}
              pagination={pagination}
              prevPage={prevPage}
              nextPage={nextPage}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
