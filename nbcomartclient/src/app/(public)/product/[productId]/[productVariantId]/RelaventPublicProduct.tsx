import { ProductType } from '@/types/product.types';
import { getProductUrl, getShopUrl } from '@/utils/getAvatarUrl';
import Link from 'next/dist/client/link';
import Image from 'next/image';

interface RelaventPublicProductProps {
  relatedProducts: ProductType[];
  productid: string | undefined;
}

export default function RelaventPublicProduct({
  relatedProducts,
  productid,
}: RelaventPublicProductProps) {
  return (
    <>
      {/* ================= RELATED PRODUCTS ================= */}

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            Related Products
          </h2>

          <Link href="/products" className="text-sm text-orange-400">
            View All
          </Link>
        </div>

        <div
          className="
              grid
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-3
              xl:grid-cols-4
              gap-5
            "
        >
          {relatedProducts.map(
            (product) =>
              product._id !== productid && (
                <Link
                  key={product.productId}
                  href={`/product/${product.productId}/${product?.variant?.productVariantId}`}
                >
                  <div className="group overflow-hidden rounded-3xl border border-white/10 bg-black/40 transition hover:border-orange-400">
                    {/* ================= PRODUCT IMAGE ================= */}

                    <div className="relative h-52 sm:h-56 overflow-hidden">
                      <Image
                        src={
                          product.images?.length
                            ? getProductUrl(product.images[0])
                            : '/nbcomart-logo.png'
                        }
                        alt={product.name || 'product'}
                        fill
                        className="object-cover transition duration-300 group-hover:scale-105"
                      />
                    </div>

                    {/* ================= PRODUCT DETAILS ================= */}

                    <div className="space-y-4 p-4">
                      <div>
                        <h2 className="line-clamp-1 text-lg font-semibold text-white">
                          {product.name}
                        </h2>

                        <p className="mt-1 text-xs text-white/50">
                          Delivery Location:{' '}
                          {product?.shop?.deliveryLocation ?? ''}
                        </p>
                      </div>

                      {/* ================= SELLER ================= */}

                      <div className="flex items-center gap-3">
                        <div className="relative h-10 w-10 overflow-hidden rounded-full border border-white/10">
                          <Image
                            src={
                              product.shop?.images?.length
                                ? getShopUrl(product.shop.images[0])
                                : '/nbcomart-logo.png'
                            }
                            alt={product.name}
                            fill
                            className="object-cover"
                          />
                        </div>

                        <div>
                          <p className="text-sm font-medium text-white">
                            {product?.shop?.name}
                          </p>

                          <p className="text-xs text-white/40">
                            Verified Seller
                          </p>
                        </div>
                      </div>

                      {/* ================= PRICE ================= */}

                      <div className="flex items-center justify-between pt-2">
                        <span className="text-xl font-bold text-orange-400">
                          ₹{product?.variant?.price}
                        </span>

                        <button className="rounded-xl bg-orange-500 px-4 py-2 text-xs font-semibold text-black transition hover:bg-orange-400">
                          View
                        </button>
                      </div>
                    </div>
                  </div>
                </Link>
              ),
          )}
        </div>
      </div>
    </>
  );
}
