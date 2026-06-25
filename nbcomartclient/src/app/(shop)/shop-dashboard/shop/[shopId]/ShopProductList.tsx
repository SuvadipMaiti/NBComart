import { ProductType } from '@/types/product.types';
import { getProductUrl } from '@/utils/getAvatarUrl';
import Image from 'next/image';
import Link from 'next/link';

interface ShopProductListProps {
  searchInput: string;
  setSearchInput: React.Dispatch<React.SetStateAction<string>>;
  products: ProductType[];
  shop: string;
  handleSearchEnter: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  handleSearch: () => void;
  prevPage: () => void;
  nextPage: () => void;
  page: number;
  pagination: {
    pages: number;
  };
  handleEdit: (product: ProductType) => void;
  handleDelete: (_id: string) => void;
}

export default function ShopProductList({
  searchInput,
  setSearchInput,
  products,
  shop,
  handleSearchEnter,
  handleSearch,
  prevPage,
  nextPage,
  page,
  pagination,
  handleEdit,
  handleDelete,
}: ShopProductListProps) {
  return (
    <>
      <div className="flex-1 bg-black/40 border border-white/10 rounded-xl flex flex-col">
        {/* SEARCH */}
        <div className="sticky top-0 z-10 border-b border-white/10 bg-black/70 p-3 backdrop-blur">
          <div className="flex gap-2">
            <input
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={handleSearchEnter}
              placeholder="Search shops..."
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
        <div className="h-[100vh] overflow-y-auto p-3 space-y-3">
          {products.map((p: ProductType) => (
            <div
              key={p._id}
              className="bg-black/50 border border-white/10 rounded-lg p-3"
            >
              <div className="flex flex-col md:flex-row md:justify-between gap-2">
                <Link
                  href={`/shop-dashboard/shop/${shop}/product/${p.productId}`}
                >
                  <div className="space-y-1">
                    <h2 className="text-orange-400 font-semibold text-sm md:text-base">
                      {p.name}
                    </h2>

                    <p className="text-white/40 text-[10px] md:text-xs">
                      {p.productId}
                    </p>

                    <div className="flex flex-wrap gap-2 text-[11px] md:text-xs">
                      <span className="bg-blue-500/20 text-blue-300 px-2 py-1 rounded">
                        {p.category?.name}
                      </span>
                    </div>
                    <p
                      className="prose prose-invert max-w-none text-sm"
                      dangerouslySetInnerHTML={{
                        __html: p.description ?? '',
                      }}
                    />
                    <div className="flex flex-wrap gap-2 text-[11px]">
                      <span
                        className={`px-2 py-1 rounded ${
                          p.isAvailable
                            ? 'bg-green-500/20 text-green-300'
                            : 'bg-red-500/20 text-red-300'
                        }`}
                      >
                        {p.isAvailable ? 'Available' : 'Unavailable'}
                      </span>
                    </div>
                  </div>
                </Link>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(p)}
                    className="px-2 py-1 bg-blue-500 text-white rounded text-xs"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(p._id)}
                    className="px-2 py-1 bg-red-500 text-white rounded text-xs"
                  >
                    Delete
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-4 md:grid-cols-6 gap-2 mt-3">
                {p.images?.map((img: string, i: number) => (
                  <Image
                    key={i}
                    src={getProductUrl(img)}
                    alt="product"
                    width={48}
                    height={48}
                    className="w-12 h-12 rounded object-cover"
                  />
                ))}
              </div>
            </div>
          ))}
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
      </div>
    </>
  );
}
