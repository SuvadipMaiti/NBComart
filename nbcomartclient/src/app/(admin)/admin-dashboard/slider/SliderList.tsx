import { SliderType } from '@/types/slider.types';
import { getSliderUrl } from '@/utils/getAvatarUrl';
import Image from 'next/image';
import type { KeyboardEvent } from 'react';

interface SliderListProps {
  sliders: SliderType[];
  listRef: React.RefObject<HTMLDivElement>;
  page: number;
  pagination: {
    pages: number;
  };
  searchInput: string;
  setSearchInput: React.Dispatch<React.SetStateAction<string>>;
  handleSearch: () => void;
  handleSearchEnter: (e: KeyboardEvent<HTMLInputElement>) => void;
  handleEdit: (slider: SliderType) => void;
  handleDelete: (_id: string) => void;
  prevPage: () => void;
  nextPage: () => void;
}

export default function SliderList({
  sliders,
  listRef,
  page,
  pagination,
  searchInput,
  setSearchInput,
  handleSearch,
  handleSearchEnter,
  handleEdit,
  handleDelete,
  prevPage,
  nextPage,
}: SliderListProps) {
  return (
    <>
      {/* SEARCH */}
      <div className="sticky top-0 z-10 border-b border-white/10 bg-black/70 p-3 backdrop-blur">
        <div className="flex gap-2">
          <input
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyDown={handleSearchEnter}
            placeholder="Search sliders..."
            className="w-full rounded bg-white/10 p-2 text-sm text-white outline-none"
          />

          <button
            onClick={handleSearch}
            className="rounded bg-orange-500 px-4 text-sm font-semibold text-black transition hover:bg-orange-400"
          >
            Search
          </button>
        </div>
      </div>
      <div
        ref={listRef}
        className="h-[100vh] overflow-y-auto p-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="space-y-3">
          {sliders.map((slid: SliderType) => (
            <div
              key={slid._id}
              className="rounded-lg border border-white/10 bg-black/50 p-3"
            >
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div className="space-y-2">
                  <h2 className="text-sm font-semibold text-orange-400 md:text-base">
                    {slid.title}
                  </h2>
                  <div
                    className="prose prose-invert max-w-none text-sm"
                    dangerouslySetInnerHTML={{
                      __html: slid.description,
                    }}
                  />
                  <span
                    className={`rounded px-2 py-1 text-[11px] ${
                      slid.isActive
                        ? 'bg-green-500/20 text-green-300'
                        : 'bg-red-500/20 text-red-300'
                    }`}
                  >
                    {slid.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(slid)}
                    className="rounded bg-blue-500 px-2 py-1 text-xs text-white"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(slid._id)}
                    className="rounded bg-red-500 px-2 py-1 text-xs text-white"
                  >
                    Delete
                  </button>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-4 gap-2 md:grid-cols-6">
                {slid.images?.map((img: string, i: number) => (
                  <Image
                    key={i}
                    src={getSliderUrl(img)}
                    alt="slider"
                    width={60}
                    height={60}
                    className="h-14 w-14 rounded object-cover"
                  />
                ))}
              </div>
            </div>
          ))}
          {sliders.length === 0 && (
            <div className="py-20 text-center text-white/40">
              No Sliders Found
            </div>
          )}
        </div>
      </div>
      {/* PAGINATION */}
      <div className="flex items-center justify-center gap-3 mt-6 px-4 py-2 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md text-white shadow-lg">
        <button
          onClick={prevPage}
          disabled={page === 1}
          className="px-3 py-1 bg-white/10 rounded"
        >
          Prev
        </button>

        <span>
          Page {page} / {pagination.pages}
        </span>

        <button
          onClick={nextPage}
          disabled={page === pagination.pages}
          className="px-3 py-1 bg-white/10 rounded"
        >
          Next
        </button>
      </div>
    </>
  );
}
