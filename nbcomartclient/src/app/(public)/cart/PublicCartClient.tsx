'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/hooks/useCart';
import { useEffect, useState } from 'react';
import { CartGroupType, CartPayloadType } from '@/types/cart.types';
import { useAuthRole } from '@/hooks/useAuthRole';
import toast from 'react-hot-toast';
import { getProductVariantUrl, getShopUrl } from '@/utils/getAvatarUrl';
import { useRouter } from 'next/navigation';

export default function PublicCartClient() {
  const router = useRouter();
  const {
    cartItems,
    getCart,
    guestCart,
    updateCartItem,
    removeCartItem,
    mergeCart,
    clearCart,
  } = useCart();
  const { user } = useAuthRole();
  const [cartGroups, setCartGroups] = useState<CartGroupType[]>([]);

  useEffect(() => {
    const loadCart = async () => {
      if (user) {
        // ================= DB CART =================
        const groups = Array.isArray(cartItems)
          ? (cartItems as CartGroupType[])
          : [];

        setCartGroups(groups);
      } else {
        // ================= LOCAL CART =================
        let localCart = [];

        try {
          localCart = JSON.parse(localStorage.getItem('cart') || '[]');
        } catch {
          localCart = [];
        }

        try {
          if (localCart.length === 0) {
            setCartGroups([]);
            return;
          }
          const response = await guestCart(localCart);
          setCartGroups(response?.data || []);
        } catch (error) {
          console.log(error);
          setCartGroups([]);
        }
      }
    };
    loadCart();
  }, [user, cartItems]);

  useEffect(() => {
    if (user) {
      getCart();
    }
  }, [user]);

  const reloadGuestCart = async () => {
    try {
      const localCart = JSON.parse(localStorage.getItem('cart') || '[]');

      if (!localCart.length) {
        setCartGroups([]);
        return;
      }

      const response = await guestCart(localCart);

      setCartGroups(response?.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const handleIncrease = async (variantId: string, quantity: number) => {
    try {
      if (user) {
        await updateCartItem({
          variantId,
          action: 'increase',
          quantity,
        });

        await getCart();
      } else {
        const localCart = JSON.parse(localStorage.getItem('cart') || '[]');

        const updatedCart = localCart.map((item: CartPayloadType) =>
          item.variantId === variantId
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item,
        );

        localStorage.setItem('cart', JSON.stringify(updatedCart));

        await reloadGuestCart();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleDecrease = async (variantId: string, quantity: number) => {
    try {
      if (user) {
        await updateCartItem({
          variantId,
          action: 'decrease',
          quantity,
        });

        await getCart();
      } else {
        const localCart = JSON.parse(localStorage.getItem('cart') || '[]');
        const updatedCart = localCart
          .map((item: CartPayloadType) =>
            item.variantId === variantId
              ? {
                  ...item,
                  quantity: item.quantity - 1,
                }
              : item,
          )
          .filter((item: CartPayloadType) => item.quantity > 0);

        localStorage.setItem('cart', JSON.stringify(updatedCart));

        await reloadGuestCart();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleRemove = async (variantId: string) => {
    try {
      if (user) {
        await removeCartItem({
          variantId,
        });

        await getCart();
      } else {
        const localCart = JSON.parse(localStorage.getItem('cart') || '[]');

        const updatedCart = localCart.filter(
          (item: CartPayloadType) => item.variantId !== variantId,
        );

        localStorage.setItem('cart', JSON.stringify(updatedCart));

        await reloadGuestCart();
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const mergeGuestCart = async () => {
      if (!user) return;
      const localCart = JSON.parse(localStorage.getItem('cart') || '[]');
      if (!localCart.length) return;
      await mergeCart(localCart);
      localStorage.setItem('cart', '[]');
      await getCart();
    };
    mergeGuestCart();
  }, [user]);

  const clearCartFun = async () => {
    if (user) {
      await clearCart();
    }
    localStorage.setItem('cart', '[]');
    setCartGroups([]);
    toast.success('Cart cleared');
  };

  const handleCheckout = (group: CartGroupType) => {
    if (!cartGroups.length) {
      toast.error('Cart is empty');
      return;
    }

    if (!user) {
      toast.error('Please login first');
      router.push('/login');
      return;
    }

    if (!user.deliveryAddress || !user.deliveryLocation) {
      toast.error('Please add delivery address and delivery location');
      router.push('/login');
      return;
    }
    router.push(`/checkout?shopId=${group?.shop?.shopId}`);
  };

  return (
    <section className="min-h-screen pb-20">
      <div className="mx-auto max-w-7xl space-y-6 px-3 sm:px-4 md:px-6">
        {/* ================= HEADER ================= */}
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-white sm:text-3xl md:text-5xl">
            Shopping Cart
          </h1>
          <button
            onClick={clearCartFun}
            className="rounded-xl bg-red-500 px-4 py-2 text-sm font-semibold text-white"
          >
            Clear Cart
          </button>
          <p className="max-w-2xl text-sm leading-6 text-white/50">
            Seller wise checkout with separate delivery charges and different
            delivery addresses.
          </p>
        </div>

        {/* ================= DELIVERY ADDRESS ================= */}

        <div className="rounded-3xl border border-white/10 bg-black/40 p-4 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-white sm:text-2xl">
                  Delivery Address
                </h2>

                <span className="rounded-full bg-green-500/20 px-2 py-1 text-xs font-semibold text-green-400">
                  Default
                </span>
              </div>

              <div className="space-y-1 text-sm text-white/70">
                <p className="font-semibold text-white">{user?.name}</p>
                <p><span className="text-orange-400">Delivery Address:</span> {user?.deliveryAddress}</p>
                <p><span className="text-orange-400">Delivery Location:</span> {user?.deliveryLocation}</p>
                <p><span className="text-orange-400">Contact No:</span> {user?.phone}</p>
              </div>
            </div>
            <Link href="user-dashboard/profile">
              <button
                onClick={() => toast.success('Open address page')}
                className="rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-black"
              >
                Change Address
              </button>
            </Link>
          </div>
        </div>

        {/* ================= CART GROUPS ================= */}
        <div className="space-y-6">
          {cartGroups.map((group, index) => {
            const items = group.items || [];
            const subtotal = items.reduce(
              (sum: number, item) =>
                sum +
                (item.variant?.discountedPrice || 0) * (item.quantity || 1),
              0,
            );

            const subtotalVariantDelivery = items.reduce(
              (sum: number, item) =>
                sum +
                (item.variant?.variantDeliveryPrice || 0) *
                  (item.quantity || 1),
              0,
            );

            const total =
              subtotal +
              (group?.shop?.baseDeliveryCharge || 0) +
              subtotalVariantDelivery;

            const totalDeliveryCharge =
              (group?.shop?.baseDeliveryCharge || 0) + subtotalVariantDelivery;
            return (
              <div
                key={`${index} - ${group._id}` || group?.shop?.shopId}
                className="overflow-hidden rounded-3xl border border-white/10 bg-black/40"
              >
                {/* ================= SELLER HEADER ================= */}
                <div className="border-b border-white/10 p-4 sm:p-5">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className="relative h-12 w-12 overflow-hidden rounded-full border border-white/10">
                        <Image
                          src={
                            group.shop?.images?.[0]
                              ? getShopUrl(group.shop?.images?.[0])
                              : '/nbcomart-logo.png'
                          }
                          alt={group.shop?.name || 'Shop'}
                          fill
                          className="object-cover"
                        />
                      </div>

                      <div>
                        <h2 className="text-base font-bold text-white sm:text-xl">
                          {group.shop?.name || 'Shop'}
                        </h2>
                        <p className="text-xs text-white/50 sm:text-sm">
                          Ships From: {group.shop?.deliveryLocation || 'N/A'}
                        </p>
                      </div>
                    </div>
                    <Link href={`/shop/${group.shop?.shopId}`}>
                      <button className="w-full rounded-xl bg-orange-500 px-4 py-3 text-sm font-semibold text-black sm:w-fit">
                        Visit Store
                      </button>
                    </Link>
                  </div>
                </div>

                {/* ================= ITEMS ================= */}
                <div className="divide-y divide-white/10">
                  {items.map((item, index) => {
                    const product = item.product;
                    const variant = item.variant;

                    return (
                      <div
                        key={`${index}-${
                          item?.variant?._id || item?.variant?._id
                        }`}
                        className="p-4 sm:p-5"
                      >
                        <div className="flex flex-col gap-4 lg:flex-row">
                          {/* IMAGE */}
                          <div className="relative h-28 w-full overflow-hidden rounded-2xl border border-white/10 sm:h-36 lg:w-36">
                            <Image
                              src={
                                variant?.images?.[0]
                                  ? getProductVariantUrl(variant?.images?.[0])
                                  : '/nbcomart-logo.png'
                              }
                              alt={product?.name || 'Product'}
                              fill
                              className="object-cover"
                            />
                          </div>

                          {/* DETAILS */}
                          <div className="flex flex-1 flex-col gap-4">
                            <Link
                              href={`/product/${product?.productId}/${variant?.productVariantId}`}
                            >
                              <h3 className="text-base font-semibold text-white hover:text-orange-400 sm:text-xl">
                                {product?.name} {}
                              </h3>
                            </Link>

                            <div className="flex flex-wrap gap-2">
                              <span className="rounded-full bg-white/10 px-3 py-1 text-xm font-bold text-orange-400">
                                Price: ₹{variant?.discountedPrice || 0} (
                                <span className="text-lg px-1 sm:text-xm text-white/40 line-through">
                                  ₹{variant?.price || 0}
                                </span>
                                )
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/70">
                                Variant: {variant?.sku || 'Default'}
                              </span>
                            </div>

                            {/* QUANTITY */}
                            <div className="flex items-center gap-3">
                              <button
                                onClick={() =>
                                  handleDecrease(
                                    variant?._id as string,
                                    item.quantity,
                                  )
                                }
                                className="h-8 w-8 rounded bg-white/10"
                              >
                                -
                              </button>

                              <span className="text-white">
                                {item.quantity}
                              </span>

                              <button
                                onClick={() =>
                                  handleIncrease(
                                    variant?._id as string,
                                    item.quantity,
                                  )
                                }
                                className="h-8 w-8 rounded bg-white/10"
                              >
                                +
                              </button>

                              <button
                                onClick={() =>
                                  handleRemove(variant?._id as string)
                                }
                                className="ml-4 text-sm text-red-400"
                              >
                                Remove
                              </button>
                            </div>
                          </div>

                          {/* PRICE */}
                          <div className="text-right">
                            <p className="text-xl font-bold text-orange-400">
                              ₹
                              {(variant?.discountedPrice || 0) *
                                (item.quantity || 1)}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* ================= SUMMARY ================= */}
                <div className="border-t border-white/10 bg-black/30 p-4 sm:p-5">
                  <div className="flex justify-between text-sm text-white/70">
                    <span>Product Total</span>
                    <span>₹{subtotal}</span>
                  </div>

                  <div className="flex justify-between text-sm text-white/70">
                    <span>Delivery</span>
                    <span>₹{totalDeliveryCharge}</span>
                  </div>

                  <div className="my-3 border-t border-white/10" />

                  <div className="flex justify-between text-lg font-bold text-white">
                    <span>Total</span>
                    <span className="text-orange-400">₹{total}</span>
                  </div>
                </div>
                {/* ================= CHECKOUT ================= */}

                <div className="sticky bottom-4 z-20">
                  <div className="rounded-3xl border border-orange-500/20 bg-black/90 p-4 backdrop-blur-xl">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <div className="space-y-2">
                          <p className="text-xs font-semibold uppercase tracking-widest text-orange-400">
                            Local Fast Delivery
                          </p>

                          <h3 className="text-lg font-bold leading-snug text-white">
                            {group.shop?.name || 'Your local seller'} is ready
                            to deliver your order within 24 hours
                          </h3>

                          <p className="max-w-xl text-sm leading-6 text-white/60">
                            Make sure your delivery address at{' '}
                            <span className="font-semibold text-white">
                              {user?.deliveryAddress || 'your area'} ({user?.deliveryLocation || 'your location'})
                            </span>{' '}
                            is within a 1 km range of the seller location at{' '}
                            <span className="font-semibold text-orange-400">
                              {group.shop?.deliveryLocation || 'seller area'}
                            </span>
                            .
                          </p>

                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-400">
                              Nearby Local Seller
                            </span>

                            <span className="rounded-full bg-orange-500/10 px-3 py-1 text-xs font-semibold text-orange-400">
                              Delivery Within 24hr
                            </span>

                            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/70">
                              Delivery Range: 1 KM
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-xs uppercase tracking-widest text-white/40">
                          Total Payable
                        </p>

                        <div className="mt-2 flex items-end gap-2">
                          <h3 className="text-3xl font-black text-orange-400">
                            ₹{total}
                          </h3>

                          <span className="pb-1 text-sm text-white/40">
                            including delivery charges
                          </span>
                        </div>
                        <button
                          onClick={() => handleCheckout(group)}
                          className="rounded-2xl bg-orange-500 px-6 py-4 text-sm font-bold text-black transition hover:scale-[1.02]"
                        >
                          Proceed To Checkout
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ================= EMPTY CART ================= */}
        {cartGroups.length === 0 && (
          <div className="text-center text-white/50">Your cart is empty</div>
        )}
      </div>
    </section>
  );
}
