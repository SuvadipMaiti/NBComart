'use client';
import { useState, FormEvent, useEffect, useRef, KeyboardEvent } from 'react';
import toast from 'react-hot-toast';
import Link from 'next/link';

import { useSlider } from '@/hooks/useSlider';
import { SliderType } from '@/types/slider.types';
import { useSearchParams } from 'next/navigation';
import { useUpdateURL } from '@/utils/updateUrl';
import SliderList from './SliderList';
import SliderForm from './SliderForm';

export default function AdminSliderClients() {
  const searchParams = useSearchParams();
  const { updateURL } = useUpdateURL();

  const { getSliders, createSlider, updateSlider, deleteSlider } = useSlider();

  const formRef = useRef<HTMLDivElement>(null);

  const listRef = useRef<HTMLDivElement>(null);

  // ================= STATES =================

  const [sliders, setSliders] = useState<SliderType[]>([]);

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
    title: '',
    description: '',
    isActive: true,
    images: [] as File[],
  });

  // ================= LOAD =================

  const loadSliders = async ({
    currentPage = 1,
    currentSearch = '',
  }: {
    currentPage?: number;
    currentSearch?: string;
  }) => {
    try {
      const response = await getSliders({
        page: currentPage,
        limit: pagination.limit,
        search: currentSearch,
      });

      const newSliders = response?.data?.sliders || [];

      const newPagination = response?.data?.pagination;

      setPagination(newPagination);
      setPage(currentPage);
      setSliders(newSliders);      
    } catch (error) {
      console.log(error);

      toast.error('Failed to load sliders');
    }
  };

  // ================= INITIAL LOAD =================

  useEffect(() => {
    const pageParam = Number(searchParams.get('page') || 1);
    const searchParam = searchParams.get('search') || '';

    setSearchInput(searchParam);
    setActiveSearch(searchParam);

    loadSliders({
      currentPage: pageParam,
      currentSearch: searchParam,
    });
  }, [searchParams]);

  // ================= PAGINATION =================

  const nextPage = async () => {
    if (page >= pagination.pages) return;

    const newPage = page + 1;
    updateURL(newPage, activeSearch);
    await loadSliders({
      currentPage: newPage,
      currentSearch: activeSearch,
    });
  };

  const prevPage = async () => {
    if (page <= 1) return;

    const newPage = page - 1;
    updateURL(newPage, activeSearch);

    await loadSliders({
      currentPage: newPage,
      currentSearch: activeSearch,
    });
  };

  // ================= SEARCH =================

  const handleSearch = async () => {
    setPage(1);
    setActiveSearch(searchInput);
    updateURL(1, searchInput);
    await loadSliders({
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
      title: '',
      description: '',
      isActive: true,
      images: [],
    });
  };

  // ================= SUBMIT =================

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.title.trim()) {
      toast.error('Slider title required');

      return;
    }

    const toastId = toast.loading(
      editingId ? 'Updating slider...' : 'Creating slider...',
    );

    try {
      const formData = new FormData();

      formData.append('title', form.title);
      formData.append('description', form.description);
      formData.append('isActive', String(form.isActive));

      form.images.forEach((img) => {
        formData.append('images', img);
      });

      if (editingId) {
        await updateSlider(editingId, formData);
      } else {
        await createSlider(formData);
      }

      await loadSliders({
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
      await deleteSlider(_id);

      await loadSliders({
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

  const handleEdit = (slider: SliderType) => {
    setForm({
      title: slider.title ?? '',
      description: slider.description ?? '',
      isActive: slider.isActive ?? true,
      images: [],
    });

    setEditingId(slider._id);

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

            <div className="text-xs text-white/40">Sliders Manager</div>
          </div>

          <div className="flex flex-col gap-2">
            <h1 className="text-2xl font-bold text-orange-400">Sliders</h1>

            <p className="text-sm text-white/60">Manage all sliders here.</p>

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
          <SliderForm
            formRef={formRef}
            editingId={editingId}
            form={form}
            setForm={setForm}
            handleImageChange={handleImageChange}
            handleSubmit={handleSubmit}
            moveImage={moveImage}
            removeImage={removeImage}
            resetForm={resetForm}
          />
          <div className="flex flex-1 flex-col rounded-xl border border-white/10 bg-black/40">
            {/* LIST */}
            <SliderList
              sliders={sliders}
              listRef={listRef}
              searchInput={searchInput}
              setSearchInput={setSearchInput}
              handleSearch={handleSearch}
              handleSearchEnter={handleSearchEnter}
              handleEdit={handleEdit}
              handleDelete={handleDelete}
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
