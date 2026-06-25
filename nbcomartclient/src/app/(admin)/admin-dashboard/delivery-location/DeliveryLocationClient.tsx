'use client';
import { useState, FormEvent, useEffect, useRef, KeyboardEvent } from 'react';
import toast from 'react-hot-toast';
import Link from 'next/link';

import { useDeliveryLocation } from '@/hooks/useDeliveryLocation';
import { DeliveryLocationType } from '@/types/deliveryLocation.types';
import { useSearchParams } from 'next/navigation';
import { useUpdateURL } from '@/utils/updateUrl';
import DeliveryLocationList from './DeliveryLocationList';
import DeliveryLocationForm from './DeliveryLocationForm';

export default function AdminDeliveryLocationClients() {
  const searchParams = useSearchParams();
  const { updateURL } = useUpdateURL();

  const { getDeliveryLocations, createDeliveryLocation, updateDeliveryLocation, deleteDeliveryLocation } = useDeliveryLocation();

  const formRef = useRef<HTMLDivElement>(null);

  const listRef = useRef<HTMLDivElement>(null);

  // ================= STATES =================

  const [deliveryLocations, setDeliveryLocations] = useState<DeliveryLocationType[]>([]);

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
    isActive: true,
  });

  // ================= LOAD =================

  const loadDeliveryLocations = async ({
    currentPage = 1,
    currentSearch = '',
  }: {
    currentPage?: number;
    currentSearch?: string;
  }) => {
    try {
      const response = await getDeliveryLocations({
        page: currentPage,
        limit: pagination.limit,
        search: currentSearch,
      });

      const newDeliveryLocations = response?.data?.deliveryLocations || [];

      const newPagination = response?.data?.pagination;

      setPagination(newPagination);
      setPage(currentPage);
      setDeliveryLocations(newDeliveryLocations);      
    } catch (error) {
      console.log(error);

      toast.error('Failed to load delivery locations');
    }
  };

  // ================= INITIAL LOAD =================

  useEffect(() => {
    const pageParam = Number(searchParams.get('page') || 1);
    const searchParam = searchParams.get('search') || '';

    setSearchInput(searchParam);
    setActiveSearch(searchParam);

    loadDeliveryLocations({
      currentPage: pageParam,
      currentSearch: searchParam,
    });
  }, [searchParams]);

  // ================= PAGINATION =================

  const nextPage = async () => {
    if (page >= pagination.pages) return;

    const newPage = page + 1;
    updateURL(newPage, activeSearch);
    await loadDeliveryLocations({
      currentPage: newPage,
      currentSearch: activeSearch,
    });
  };

  const prevPage = async () => {
    if (page <= 1) return;

    const newPage = page - 1;
    updateURL(newPage, activeSearch);

    await loadDeliveryLocations({
      currentPage: newPage,
      currentSearch: activeSearch,
    });
  };

  // ================= SEARCH =================

  const handleSearch = async () => {
    setPage(1);
    setActiveSearch(searchInput);
    updateURL(1, searchInput);
    await loadDeliveryLocations({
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


  // ================= RESET =================

  const resetForm = () => {
    setEditingId(null);

    setForm({
      title: '',
      isActive: true,
    });
  };

  // ================= SUBMIT =================

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.title.trim()) {
      toast.error('Delivery Location title required');

      return;
    }

    const toastId = toast.loading(
      editingId ? 'Updating delivery location...' : 'Creating delivery location...',
    );

    try {
      const formData = new FormData();

      formData.append('title', form.title);
      formData.append('isActive', String(form.isActive));

      if (editingId) {
        await updateDeliveryLocation(editingId, formData);
      } else {
        await createDeliveryLocation(formData);
      }

      await loadDeliveryLocations({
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
      await deleteDeliveryLocation(_id);

      await loadDeliveryLocations({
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

  const handleEdit = (deliveryLocation: DeliveryLocationType) => {
    setForm({
      title: deliveryLocation.title ?? '',
      isActive: deliveryLocation.isActive ?? true,
    });

    setEditingId(deliveryLocation._id);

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

            <div className="text-xs text-white/40">Delivery Locations Manager</div>
          </div>

          <div className="flex flex-col gap-2">
            <h1 className="text-2xl font-bold text-orange-400">Delivery Locations</h1>

            <p className="text-sm text-white/60">Manage all delivery locations here.</p>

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
          <DeliveryLocationForm
            formRef={formRef}
            editingId={editingId}
            form={form}
            setForm={setForm}
            handleSubmit={handleSubmit}
            resetForm={resetForm}
          />
          <div className="flex flex-1 flex-col rounded-xl border border-white/10 bg-black/40">
            {/* LIST */}
            <DeliveryLocationList
              deliveryLocations={deliveryLocations}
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
