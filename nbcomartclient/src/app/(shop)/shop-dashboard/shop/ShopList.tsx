import { ShopType } from '@/types/shop.types';
import { getShopUrl } from '@/utils/getAvatarUrl';
import Image from 'next/image';
import Link from 'next/link';

interface ShopListProps {
  shops: ShopType[];
  searchInput: string;
  setSearchInput: React.Dispatch<React.SetStateAction<string>>;
  handleSearchEnter: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  handleSearch: () => void;
  prevPage: () => void;
  nextPage: () => void;
  page: number;
  pagination: {
    pages: number;
  };
  handleEdit: (shop: ShopType) => void;
  handleDelete: (_id: string) => void;
}

export default function ShopList({
  shops,
  searchInput,
  setSearchInput,
  handleSearchEnter,
  handleSearch,
  prevPage,
  nextPage,
  page,
  pagination,
  handleEdit,
  handleDelete,
}: ShopListProps) {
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

        <div className="h-[100vh] overflow-y-auto p-3 space-y-3">
          {shops.map((s: ShopType) => {
            return (
              <div
                key={s._id}
                className="bg-black/50 border border-white/10 rounded-lg p-3"
              >
                <Link href={`/shop-dashboard/shop/${s.shopId}`}>
                  <h2 className="text-orange-400 font-semibold">{s.name}</h2>
                  <p className="text-xs text-blue-300">{s.shopId}</p>
                  {/* EMAIL */}
                  <p className="text-xs text-blue-300">{s.email}</p>
                  <p className="text-xs text-blue-300">{s.phone}</p>
                  <p
                    className="prose prose-invert max-w-none text-sm"
                    dangerouslySetInnerHTML={{
                      __html: s.description ?? '',
                    }}
                  />

                  <p className="text-xs text-green-400">
                    Delivery: ₹{s.baseDeliveryCharge}
                  </p>
                  <p className="text-xs text-cyan-300">
                    Delivery Areas: {s.deliveryLocation}
                  </p>
                  <p className="text-xs">
                    {s.isActive ? 'Active' : 'Inactive'}
                  </p>

                  <p className="text-xs text-yellow-400">
                    {s.isDeliveryAvailable
                      ? 'Delivery Available'
                      : 'No Delivery'}
                  </p>
                </Link>
                <div className="grid grid-cols-4 md:grid-cols-6 gap-2 mt-3">
                  {s.images?.map((img: string, i: number) => (
                    <Image
                      key={i}
                      src={getShopUrl(img)}
                      alt="shop"
                      width={48}
                      height={48}
                      className="w-12 h-12 rounded object-cover"
                    />
                  ))}
                </div>
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => handleEdit(s)}
                    className="px-2 py-1 bg-blue-500 text-white rounded text-xs"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(s._id)}
                    className="px-2 py-1 bg-red-500 text-white rounded text-xs"
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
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
