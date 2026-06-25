import { ProductVariantType } from '@/types/productVariant.types';
import { getDiscountPercent } from '@/utils/calculations';
import { getProductVariantUrl } from '@/utils/getAvatarUrl';
import Image from 'next/image';

interface ProductVariantListProps {
  productVariants: ProductVariantType[];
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
  handleEdit: (productVariant: ProductVariantType) => void;
  handleDelete: (_id: string) => void;
}

export default function ProductVariantList({
  searchInput,
  setSearchInput,
  handleSearchEnter,
  handleSearch,
  productVariants,
  prevPage,
  nextPage,
  page,
  pagination,
  handleEdit,
  handleDelete,
}: ProductVariantListProps) {
  return (
    <>
      <div className="flex-1 bg-black/40 border border-white/10 rounded-xl flex flex-col">
        {/* LIST */}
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
          {productVariants.map((pv: ProductVariantType) => (
            <div
              key={pv._id}
              className="bg-black/50 border border-white/10 rounded-lg p-3"
            >
              <div className="flex flex-col md:flex-row md:justify-between gap-2">
                <div className="space-y-1">
                  <h2 className="text-orange-400 font-semibold text-sm md:text-base">
                    {pv.sku && `SKU: ${pv.sku}`}
                  </h2>

                  <p className="text-blue-400 text-xs">
                    {pv.color && `Color: ${pv.color}`}
                  </p>
                  <p className="text-blue-400 text-xs">
                    {pv.size && `Size: ${pv.size}`}
                  </p>
                  <p className="text-blue-400 text-xs">
                    {pv.weight && pv.unit && `Weight: ${pv.weight} ${pv.unit}`}
                  </p>
                  <p className="text-green-400 text-xs">
                    {pv.price && `Price: ₹${pv.price}`}
                  </p>
                  {pv.discountedPrice &&
                    Number(pv.discountedPrice) > 0 &&
                    Number(pv.discountedPrice) <= Number(pv.price) && (
                      <p className="text-green-400 text-xs">
                        Discounted Price: ₹{pv.discountedPrice}{' '}
                        <span className="text-red-400 text-xs">
                          ({' '}
                          {getDiscountPercent(
                            Number(pv.price),
                            Number(pv.discountedPrice),
                          )}
                          % OFF )
                        </span>
                      </p>
                    )}
                  <p className="text-green-400 text-xs">
                    {pv.variantDeliveryPrice &&
                      `Variant Delivery Price: ₹${pv.variantDeliveryPrice}`}
                  </p>
                  <p className="text-blue-400 text-xs">
                    {pv.stock && `Stock: ${pv.stock}`}
                  </p>
                  <p className="text-blue-400 text-xs">
                    {pv.maxOrderQuantity &&
                      `Max Order Qty: ${pv.maxOrderQuantity}`}
                  </p>

                  <div className="flex flex-wrap gap-2 text-[11px]">
                    <span
                      className={`px-2 py-1 rounded ${
                        pv.isAvailable
                          ? 'bg-green-500/20 text-green-300'
                          : 'bg-red-500/20 text-red-300'
                      }`}
                    >
                      {pv.isAvailable ? 'Available' : 'Unavailable'}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(pv)}
                    className="px-2 py-1 bg-blue-500 text-white rounded text-xs"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(pv._id)}
                    className="px-2 py-1 bg-red-500 text-white rounded text-xs"
                  >
                    Delete
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-4 md:grid-cols-6 gap-2 mt-3">
                {pv.images?.map((img: string, i: number) => (
                  <Image
                    key={i}
                    src={getProductVariantUrl(img)}
                    alt="productVariant"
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
