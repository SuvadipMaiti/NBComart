import { CategoryType } from "@/types/category.types";
import { getCategoryUrl } from "@/utils/getAvatarUrl";
import Image from "next/image";

interface CategoryListProps {
    searchInput: string;
    setSearchInput: React.Dispatch<React.SetStateAction<string>>;
    handleSearch: () => void;
    handleSearchEnter: (e: React.KeyboardEvent<HTMLInputElement>) => void;
    categories: CategoryType[];
    handleEdit: (category: CategoryType) => void;
    handleDelete: (_id: string) => void;
    listRef: React.RefObject<HTMLDivElement>;
    page: number;
    pagination: {
        pages: number;
    };
    prevPage: () => void;
    nextPage: () => void;
}

export default function CategoryList({
    searchInput,
    setSearchInput,
    handleSearch,
    handleSearchEnter,
    categories,
    handleEdit,
    handleDelete,
    listRef,
    page,
    pagination,
    prevPage,
    nextPage,
}: CategoryListProps) {
  return (
    <>
      {/* SEARCH */}

      <div className="sticky top-0 z-10 border-b border-white/10 bg-black/70 p-3 backdrop-blur">
        <div className="flex gap-2">
          <input
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyDown={handleSearchEnter}
            placeholder="Search categories..."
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

      {/* LIST */}

      <div
        ref={listRef}
        className="h-[100vh] overflow-y-auto p-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="space-y-3">
          {categories.map((cat: CategoryType) => (
            <div
              key={cat._id}
              className="rounded-lg border border-white/10 bg-black/50 p-3"
            >
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div className="space-y-2">
                  <h2 className="text-sm font-semibold text-orange-400 md:text-base">
                    {cat.name}
                  </h2>

                  <span
                    className={`rounded px-2 py-1 text-[11px] ${
                      cat.isActive
                        ? 'bg-green-500/20 text-green-300'
                        : 'bg-red-500/20 text-red-300'
                    }`}
                  >
                    {cat.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(cat)}
                    className="rounded bg-blue-500 px-2 py-1 text-xs text-white"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(cat._id)}
                    className="rounded bg-red-500 px-2 py-1 text-xs text-white"
                  >
                    Delete
                  </button>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-4 gap-2 md:grid-cols-6">
                {cat.images?.map((img: string, i: number) => (
                  <Image
                    key={i}
                    src={getCategoryUrl(img)}
                    alt="category"
                    width={60}
                    height={60}
                    className="h-14 w-14 rounded object-cover"
                  />
                ))}
              </div>
            </div>
          ))}

          {categories.length == 0 && (
            <div className="py-5 text-center text-xs text-white/30">
              No categories found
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
