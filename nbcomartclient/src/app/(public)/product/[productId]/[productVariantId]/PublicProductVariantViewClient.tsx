'use client';

import { useEffect, useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import useEmblaCarousel from 'embla-carousel-react';
import { useParams } from 'next/navigation';
import { useProduct } from '@/hooks/useProduct';
import { useCart } from '@/hooks/useCart';
import { CartPayloadType } from '@/types/cart.types';
import { ProductType } from '@/types/product.types';
import {
  getProductUrl,
  getProductVariantUrl,
  getShopUrl,
} from '@/utils/getAvatarUrl';
import { getDiscountPercent } from '@/utils/calculations';
import { useAuthRole } from '@/hooks/useAuthRole';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import ProductPublicReview from './ProductPublicReview';
import RelaventPublicProduct from './RelaventPublicProduct';
import { useDispatch } from 'react-redux';
import { incrementCartCount } from '@/redux/slices/cartSlice';

export default function PublicProductVariantViewClient() {
  const params = useParams();
  const router = useRouter();
  const productId = params.productId as string;
  const productVariantId = params.productVariantId as string;
  const { getProductByProductId, getProducts } = useProduct();
  const { user } = useAuthRole();
  const { addToCart, getCart } = useCart();
  const [productid, setProductid] = useState('');
  const [productImages, setProductImages] = useState('');
  const [productShopImages, setProductShopImages] = useState('');
  const [product, setProduct] = useState<ProductType | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<
    ProductType['variants'][0] | null
  >(null);
  const [relatedProducts, setRelatedProducts] = useState<ProductType[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const [thumbnailImages, setThumbnailImages] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);

  const dispatch = useDispatch();

  const [thumbRef] = useEmblaCarousel({
    dragFree: true,
    align: 'start',
  });

  // ================= LOAD =================
  const loadProductByProductId = async ({
    productId,
  }: {
    productId: string;
  }) => {
    try {
      const newProduct = await getProductByProductId(productId);
      if (newProduct?.data) {
        setProduct(newProduct?.data);
        setProductid(newProduct?.data?._id || '');
        setProductImages(newProduct?.data?.images || '');
        setProductShopImages(newProduct?.data?.shop?.images || '');
        const relatedproductData = await getProducts({
          page: 1,
          limit: 10,
          search: newProduct?.data?.name || '',
          sort: '-createdAt',
        });
        setRelatedProducts(relatedproductData?.data?.products || []);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // ================= INITIAL LOAD =================
  useEffect(() => {
    loadProductByProductId({
      productId,
    });
  }, [productId]);

  useEffect(() => {
    if (!product) return;
    const matchedVariant =
      product?.variants?.find(
        (variant) => variant.productVariantId === productVariantId,
      ) || product?.variants?.[0];
    setSelectedVariant(matchedVariant);
    const variantImages = matchedVariant?.images || [];
    // Product images + selected variant images
    const combinedImages = [...product.images, ...variantImages];
    setThumbnailImages(combinedImages);
    // Default selected image = first variant image
    if (variantImages.length > 0) {
      setSelectedImage(variantImages[0]);
    } else if (product.images.length > 0) {
      setSelectedImage(product.images[0]);
    }
  }, [product]);

  const handleVariantSelect = (variant: ProductType['variants'][0]) => {
    setSelectedVariant(variant);
    const variantImages = variant?.images || [];
    // Product images always visible
    const combinedImages = [...productImages, ...variantImages];
    setThumbnailImages(combinedImages);
    // Auto select first image of clicked variant
    if (variantImages.length > 0) {
      setSelectedImage(variantImages[0]);
    } else if (productImages.length > 0) {
      setSelectedImage(productImages[0]);
    }
    if (product?.productId && variant?.productVariantId) {
      router.replace(
        `/product/${product.productId}/${variant.productVariantId}`,
      );
    }
  };

  const increaseQuantity = () => {
    if (!selectedVariant) return;
    if (quantity >= selectedVariant.stock) return;
    setQuantity((prev) => prev + 1);
  };

  const decreaseQuantity = () => {
    if (quantity <= 1) return;
    setQuantity((prev) => prev - 1);
  };

  const getCartPayload = () => {
    if (!product || !selectedVariant) return null;
    return {
      productId: product._id,
      variantId: selectedVariant._id,
      quantity,
      price: selectedVariant.discountedPrice || selectedVariant.price,
      shopId: product?.shop?._id,
      name: product.name,
      image: selectedVariant.images?.[0] || product.images?.[0] || '',
      color: selectedVariant.color,
      size: selectedVariant.size,
      weight: selectedVariant.weight,
      unit: selectedVariant.unit,
    };
  };

  const handleAddToCart = async () => {
    const payload = getCartPayload();
    if (!payload || !selectedVariant || !product) return;

    try {
      // ================= 1. CHECK LOGIN =================
      if (user) {
        // ================= LOGGED IN → MONGODB CART =================
        await addToCart({
          productId: payload.productId,
          variantId: payload.variantId,
          quantity: payload.quantity,
          shopId: payload.shopId as string,
        });
        await getCart(); // refresh redux cart
      } else {
        // ================= GUEST → LOCAL STORAGE =================
        let localCart: CartPayloadType[] = [];
        try {
          localCart = JSON.parse(localStorage.getItem('cart') || '[]');
        } catch {
          localCart = [];
        }
        const index = localCart.findIndex(
          (item) => item.variantId === payload.variantId,
        );
        if (index > -1) {
          localCart[index].quantity += payload.quantity;
        } else {
          localCart.push({
            productId: payload.productId,
            variantId: payload.variantId,
            quantity: payload.quantity,
            shopId: payload.shopId as string,
          });
        }

        localStorage.setItem('cart', JSON.stringify(localCart));
      }
      dispatch(incrementCartCount(quantity));
      toast.success('Added to cart');
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <section className="min-h-screen pb-20">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* ================= BREADCRUMB ================= */}

        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-white/50">
          <Link href="/" className="hover:text-orange-400">
            Home
          </Link>

          <span>/</span>

          <Link href="/product" className="hover:text-orange-400">
            Products
          </Link>

          <span>/</span>

          <span className="text-white line-clamp-1">{product?.name}</span>
        </div>

        {/* ================= PRODUCT SECTION ================= */}

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* ================= LEFT ================= */}

          <div className="space-y-4">
            {/* ================= BIG IMAGE ================= */}

            <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-black/40 h-[320px] sm:h-[420px] md:h-[520px]">
              <Image
                src={
                  selectedImage
                    ? selectedVariant?.images?.includes(selectedImage)
                      ? getProductVariantUrl(selectedImage)
                      : getProductUrl(selectedImage)
                    : '/nbcomart-logo.png'
                }
                alt={product?.name || 'product'}
                fill
                priority
                className="object-cover transition duration-500 group-hover:scale-[2.3]"
              />

              <div className="absolute right-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs text-white">
                Hover to Zoom
              </div>
            </div>

            {/* ================= THUMBNAIL SLIDER ================= */}

            <div className="overflow-hidden" ref={thumbRef}>
              <div className="flex gap-3">
                {thumbnailImages.map((image, index) => {
                  const isVariantImage =
                    selectedVariant?.images?.includes(image);

                  return (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(image)}
                      className={`
            relative
            h-20
            min-w-[80px]
            sm:h-24
            sm:min-w-[96px]
            overflow-hidden
            rounded-2xl
            border
            transition
            ${selectedImage === image ? 'border-orange-400' : 'border-white/10'}
          `}
                    >
                      <Image
                        src={
                          image
                            ? isVariantImage
                              ? getProductVariantUrl(image)
                              : getProductUrl(image)
                            : '/nbcomart-logo.png'
                        }
                        alt="Product Thumbnail"
                        fill
                        className="object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ================= RIGHT ================= */}

          <div className="space-y-6">
            {/* NAME */}

            <div>
              <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white leading-tight">
                {product?.name}
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-3 text-xs sm:text-sm">
                <span className="rounded-full bg-orange-500/20 px-3 py-1 text-orange-400">
                  ⭐ {product?.averageRating ?? 0} Rating
                </span>

                <span className="text-white/50">
                  {product?.reviewCount ?? 0} Reviews
                </span>
                {selectedVariant?.stock && selectedVariant?.stock > 0 ? (
                  <span className="text-green-400">
                    In Stock ({selectedVariant?.stock})
                  </span>
                ) : (
                  <span className="text-red-400">Out Of Stock</span>
                )}
              </div>
            </div>

            {/* PRICE */}

            <div className="flex flex-wrap items-center gap-3">
              <span className="text-3xl sm:text-4xl font-bold text-orange-400">
                ₹{selectedVariant?.discountedPrice}
              </span>

              <span className="text-lg sm:text-xl text-white/40 line-through">
                ₹{selectedVariant?.price}
              </span>

              <span className="rounded-full bg-green-500/20 px-3 py-1 text-xs sm:text-sm text-green-400">
                {getDiscountPercent(
                  Number(selectedVariant?.price),
                  Number(selectedVariant?.discountedPrice),
                )}
                % OFF
              </span>
            </div>

            {/* DESCRIPTION */}

            <div className="space-y-2">
              <h2 className="text-lg font-semibold text-white">Description</h2>
              <p
                dangerouslySetInnerHTML={{
                  __html: product?.description ?? '',
                }}
                className="text-sm leading-7 text-white/60"
              />
            </div>

            {/* VARIANTS */}

            <div className="space-y-3">
              <h2 className="text-lg font-semibold text-white">Variants</h2>
              <div className="flex flex-wrap gap-3">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {product?.variants?.map(
                    (variant) =>
                      variant?.stock > 0 && (
                        <div
                          key={variant._id}
                          onClick={() => handleVariantSelect(variant)}
                          className={`
  rounded-2xl
  border
  bg-black/40
  p-4
  transition
  cursor-pointer
  ${
    selectedVariant?._id === variant._id
      ? 'border-orange-400'
      : 'border-white/10 hover:border-orange-400'
  }
`}
                        >
                          {/* IMAGE */}
                          <div className="relative mb-3 h-32 overflow-hidden rounded-xl bg-white/5">
                            <Image
                              src={
                                variant.images?.[0]
                                  ? getProductVariantUrl(variant.images[0])
                                  : '/nbcomart-logo.png'
                              }
                              alt={variant.sku || 'variant'}
                              fill
                              className="object-cover"
                            />
                          </div>

                          {/* DETAILS */}
                          <div className="space-y-2">
                            {variant.color && (
                              <p className="text-sm text-white/70">
                                Color:
                                <span className="ml-1 font-medium text-white">
                                  {variant.color}
                                </span>
                              </p>
                            )}

                            {variant.size && (
                              <p className="text-sm text-white/70">
                                Size:
                                <span className="ml-1 font-medium text-white">
                                  {variant.size}
                                </span>
                              </p>
                            )}

                            {variant.weight && (
                              <p className="text-sm text-white/70">
                                Weight:
                                <span className="ml-1 font-medium text-white">
                                  {variant.weight}
                                  {variant.unit}
                                </span>
                              </p>
                            )}

                            <p className="text-sm text-white/70">
                              SKU:
                              <span className="ml-1 font-medium text-white">
                                {variant.sku}
                              </span>
                            </p>

                            {/* PRICE */}
                            <div className="pt-2">
                              {variant.discountedPrice &&
                              variant.discountedPrice > 0 ? (
                                <div className="flex items-center gap-2">
                                  <span className="text-lg font-bold text-orange-400">
                                    ₹{variant.discountedPrice}
                                  </span>

                                  <span className="text-sm text-white/40 line-through">
                                    ₹{variant.price}
                                  </span>
                                </div>
                              ) : (
                                <span className="text-lg font-bold text-orange-400">
                                  ₹{variant.price}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      ),
                  )}
                </div>
              </div>
            </div>

            {/* QUANTITY */}

            <div className="space-y-3">
              <h2 className="text-lg font-semibold text-white">Quantity</h2>

              <div className="flex items-center gap-4">
                <button
                  onClick={decreaseQuantity}
                  className="
        flex
        h-11
        w-11
        items-center
        justify-center
        rounded-xl
        border
        border-white/10
        bg-black/40
        text-white
        hover:border-orange-400
      "
                >
                  -
                </button>

                <span className="text-lg font-semibold text-white">
                  {quantity}
                </span>

                <button
                  onClick={increaseQuantity}
                  className="
        flex
        h-11
        w-11
        items-center
        justify-center
        rounded-xl
        border
        border-white/10
        bg-black/40
        text-white
        hover:border-orange-400
      "
                >
                  +
                </button>

                <span className="text-sm text-white/40">
                  Stock: {selectedVariant?.stock || 0}
                </span>
              </div>
            </div>

            {/* BUTTONS */}

            <div className="flex flex-col gap-4 sm:flex-row">
              <button
                onClick={handleAddToCart}
                className="flex-1 rounded-2xl bg-orange-500 px-6 py-4 text-sm font-bold text-black transition hover:bg-orange-400"
              >
                Add To Cart
              </button>
            </div>

            {/* SELLER */}

            <div className="rounded-3xl border border-white/10 bg-black/40 p-4 sm:p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative h-14 w-14 sm:h-16 sm:w-16 overflow-hidden rounded-full border border-white/10">
                    <Image
                      src={
                        productShopImages[0]
                          ? getShopUrl(productShopImages[0])
                          : '/nbcomart-logo.png'
                      }
                      alt={product?.shop?.name || 'shop'}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div>
                    <h3 className="text-base sm:text-lg font-semibold text-white">
                      {product?.shop?.name}
                    </h3>

                    <p className="text-xs sm:text-sm text-white/50">
                      Delivery Location: {product?.shop?.deliveryLocation}
                    </p>
                  </div>
                </div>
                <Link href={`/shop/${product?.shop?.shopId}`}>
                  <button className="rounded-xl bg-orange-500 px-4 py-2 text-sm font-semibold text-black">
                    Visit Store
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ================= REVIEWS & RATINGS ================= */}
        <ProductPublicReview productid={productid} />
        {/* ================= RELATED PRODUCTS ================= */}
        <RelaventPublicProduct
          relatedProducts={relatedProducts}
          productid={productid}
        />
      </div>
    </section>
  );
}
