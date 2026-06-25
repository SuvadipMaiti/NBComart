'use client';
import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import toast from 'react-hot-toast';
import { CartGroupType } from '@/types/cart.types';
import { getProductVariantUrl, getShopUrl } from '@/utils/getAvatarUrl';
import { CheckoutGroupType, PaymentMethodType } from '@/types/checkout.types';
import { useCheckout } from '@/hooks/useCheckout';

export default function CheckoutClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const shopId = searchParams.get('shopId');
  const { getCheckout, placeOrder } = useCheckout();
  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [cartGroups, setCartGroups] = useState<CartGroupType[]>([]);
  const [selectedPayments, setSelectedPayments] = useState<
    Record<string, PaymentMethodType>
  >({});
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [deliveryLocation, setDeliveryLocation] = useState('');
  const [phone, setPhone] = useState('');

  // ================= LOAD CHECKOUT =================

  useEffect(() => {
    const loadCheckout = async () => {
      try {
        setLoading(true);
        if (!shopId) {
          router.push('/cart');
          return;
        }
        const response = await getCheckout(shopId);
        const data = response?.data || response;
        if (!data?.groups?.length) {
          toast.error('Checkout not found');
          router.push('/cart');
          return;
        }

        const groups = data.groups;

        setCartGroups(groups);

        setDeliveryAddress(data?.deliveryAddress || '');
        setDeliveryLocation(data?.deliveryLocation || '');
        setPhone(data?.phone || '');

        // ================= DEFAULT PAYMENT =================

        const paymentMap: Record<string, PaymentMethodType> = {};

        groups.forEach((group: CartGroupType) => {
          const shopId = group?.shop?.shopId || '';

          if (shopId) {
            paymentMap[shopId] = 'cod';
          }
        });

        setSelectedPayments(paymentMap);
      } catch (error) {
        console.log(error);
        toast.error('Failed to load checkout');
        router.push('/cart');
      } finally {
        setLoading(false);
      }
    };

    loadCheckout();
  }, [router]);

  // ================= GRAND TOTAL =================

  const grandTotal = useMemo(() => {
    return cartGroups.reduce((sum, group) => {
      const subtotal =
        group?.items?.reduce((s, item) => {
          return (
            s +
            (item?.variant?.discountedPrice || item?.variant?.price || 0) *
              item.quantity
          );
        }, 0) || 0;

      const subtotalVariantDelivery =
        group?.items?.reduce((s, item) => {
          return s + (item?.variant?.variantDeliveryPrice || 0) * item.quantity;
        }, 0) || 0;

      const totalDeliveryCharge =
        (group?.shop?.baseDeliveryCharge || 0) + subtotalVariantDelivery;

      return sum + subtotal + totalDeliveryCharge;
    }, 0);
  }, [cartGroups]);

  // ================= BUILD ORDER PAYLOAD =================

  const buildOrderPayload = (): CheckoutGroupType[] => {
    return cartGroups.map((group) => {
      const subtotal =
        group.items?.reduce((sum, item) => {
          if (!item.product || !item.variant) return sum;

          const price = item.variant.discountedPrice || 0;

          return sum + price * item.quantity;
        }, 0) || 0;

      const subtotalVariantDelivery =
        group.items?.reduce((sum, item) => {
          if (!item.product || !item.variant) return sum;

          const price = item.variant.variantDeliveryPrice || 0;

          return sum + price * item.quantity;
        }, 0) || 0;

      const total =
        subtotal +
        (group?.shop?.baseDeliveryCharge || 0) +
        subtotalVariantDelivery;

      const totalDeliveryCharge =
        (group?.shop?.baseDeliveryCharge || 0) + subtotalVariantDelivery;

      return {
        shop: {
          _id: group.shop?._id ?? '',
          shopId: group.shop?.shopId ?? '',
          name: group.shop?.name ?? '',
          images: group.shop?.images ?? [],
          deliveryLocation: group.shop?.deliveryLocation ?? '',
          phone: group.shop?.phone ?? '',
          baseDeliveryCharge: totalDeliveryCharge,
        },

        items:
          group.items
            ?.filter((item) => item.product && item.variant)
            .map((item) => {
              const price =
                item.variant?.discountedPrice || item.variant?.price || 0;

              return {
                product: item.product!,
                variant: item.variant!,
                quantity: item.quantity,
                price,
              };
            }) || [],

        subtotal,
        baseDeliveryCharge: totalDeliveryCharge,
        total,
      };
    });
  };

  // ================= PLACE ORDER =================
  const handlePlaceOrder = async () => {
    try {
      if (placingOrder) return;
      if (!deliveryAddress || !deliveryLocation) {
        toast.error('Please add delivery address and delivery location');
        router.push('/user-dashboard/profile');
        return;
      }
      // ================= DELIVERY RANGE VALIDATION =================
      for (const group of cartGroups) {
        const userLocation = String(deliveryLocation || '')
          .toLowerCase()
          .trim();

        const shopLocation = String(group?.shop?.deliveryLocation || '')
          .toLowerCase()
          .trim();

        const isDeliveryAvailable = userLocation === shopLocation;

        if (!isDeliveryAvailable) {
          toast.error(
            `Change address. ${group?.shop?.name} delivers only near ${group?.shop?.deliveryLocation}`,
          );

          return;
        }
      }
      setPlacingOrder(true);
      const groups = buildOrderPayload();
      // ================= PLACE ORDER =================
      const paymentMethod = shopId ? selectedPayments[shopId] : 'cod';
      await placeOrder({
        groups,
        deliveryAddress,
        deliveryLocation,
        phone,
        paymentMethod,
      });
      // const order = response?.data || response;
      // console.log(order);
      // ================= COD SUCCESS =================
      toast.success('Order placed successfully');
      router.push('/user-dashboard/order');
    } catch (error) {
      console.log(error);
      toast.error('Failed to place order');
    } finally {
      setPlacingOrder(false);
    }
  };

  // ================= LOADING =================

  if (loading) {
    return (
      <section className="flex min-h-screen items-center justify-center">
        <div className="space-y-4 text-center">
          <div className="mx-auto h-16 w-16 animate-spin rounded-full border-4 border-orange-500 border-t-transparent" />

          <p className="text-sm text-white/60">Loading checkout...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen pb-20">
      <div className="mx-auto max-w-7xl space-y-6 px-3 sm:px-4 md:px-6">
        {/* ================= HEADER ================= */}

        <div className="space-y-2">
          <h1 className="text-3xl font-black text-white sm:text-5xl">
            Checkout
          </h1>

          <p className="text-sm text-white/50">
            Complete your payment and place your order
          </p>
        </div>

        {/* ================= ADDRESS ================= */}

        <div className="rounded-3xl border border-white/10 bg-black/40 p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-white">
                  Delivery Address
                </h2>

                <span className="rounded-full bg-green-500/20 px-2 py-1 text-xs font-bold text-green-400">
                  Active
                </span>
              </div>

              <p className="max-w-3xl text-sm leading-7 text-white/60">
                <span className="text-orange-400">Delivery Address:</span>{' '}
                {deliveryAddress}
              </p>
              <p className="max-w-3xl text-sm leading-7 text-white/60">
                <span className="text-orange-400">Delivery Location:</span>{' '}
                {deliveryLocation}
              </p>
              <p className="max-w-3xl text-sm leading-7 text-white/60">
                <span className="text-orange-400">Contact No:</span> {phone}
              </p>
            </div>

            <button
              onClick={() => router.push('/user-dashboard/profile')}
              className="rounded-2xl bg-orange-500 px-5 py-3 text-sm font-bold text-black transition hover:bg-orange-400"
            >
              Change Address
            </button>
          </div>
        </div>

        {/* ================= SHOP GROUPS ================= */}

        <div className="space-y-6">
          {cartGroups.map((group, index) => {
            const subtotal =
              group?.items?.reduce(
                (sum, item) =>
                  sum + (item?.variant?.discountedPrice || 0) * item.quantity,
                0,
              ) || 0;

            const subtotalVariantDelivery =
              group?.items?.reduce(
                (sum, item) =>
                  sum +
                  (item?.variant?.variantDeliveryPrice || 0) * item.quantity,
                0,
              ) || 0;

            const totalDeliveryCharge =
              (group?.shop?.baseDeliveryCharge || 0) + subtotalVariantDelivery;

            const shopId = group?.shop?.shopId || '';

            return (
              <div
                key={`${group?.shop?.shopId}-${index}`}
                className="overflow-hidden rounded-3xl border border-white/10 bg-black/40"
              >
                {/* ================= SHOP HEADER ================= */}

                <div className="border-b border-white/10 p-5">
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex items-start gap-4">
                      <div className="relative h-14 w-14 overflow-hidden rounded-full border border-white/10">
                        <Image
                          src={
                            group?.shop?.images?.[0]
                              ? getShopUrl(group.shop.images[0])
                              : '/nbcomart-logo.png'
                          }
                          alt="shop"
                          fill
                          className="object-cover"
                        />
                      </div>

                      <div className="space-y-2">
                        <h2 className="text-xl font-black text-white">
                          {group?.shop?.name}
                        </h2>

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
                              {deliveryAddress || 'your area'} (
                              {deliveryLocation || 'your location'})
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

                        <div className="flex flex-wrap gap-2">
                          <span className="rounded-full bg-green-500/20 px-3 py-1 text-xs font-semibold text-green-400">
                            Fast Local Delivery
                          </span>

                          <span className="rounded-full bg-orange-500/20 px-3 py-1 text-xs font-semibold text-orange-400">
                            Nearby Seller
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-3xl border border-orange-500/20 bg-orange-500/10 px-6 py-5 text-center">
                      <p className="text-xs uppercase tracking-widest text-white/40">
                        Delivery Charge
                      </p>

                      <h3 className="mt-2 text-3xl font-black text-orange-400">
                        ₹{totalDeliveryCharge}
                      </h3>
                    </div>
                    <div className="rounded-3xl border border-orange-500/20 bg-orange-500/10 px-6 py-5 text-center">
                      <p className="text-xs uppercase tracking-widest text-white/40">
                        Product Total
                      </p>

                      <h3 className="mt-2 text-3xl font-black text-orange-400">
                        ₹{subtotal}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* ================= ITEMS ================= */}

                <div className="divide-y divide-white/10">
                  {group?.items?.map((item, idx) => (
                    <div
                      key={`${item?.variant?._id}-${idx}`}
                      className="flex flex-col gap-4 p-5 sm:flex-row"
                    >
                      <div className="relative h-24 w-24 overflow-hidden rounded-2xl border border-white/10">
                        <Image
                          src={
                            item?.variant?.images?.[0]
                              ? getProductVariantUrl(item.variant.images[0])
                              : '/nbcomart-logo.png'
                          }
                          alt="product"
                          fill
                          className="object-cover"
                        />
                      </div>

                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-white">
                          {item?.product?.name}
                        </h3>

                        <div className="mt-2 flex flex-wrap gap-2">
                          <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/70">
                            Qty: {item?.quantity}
                          </span>

                          {item?.variant?.sku && (
                            <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/70">
                              Variant: {item?.variant?.sku}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="text-right">
                        <p className="text-2xl font-black text-orange-400">
                          ₹
                          {(item?.variant?.discountedPrice ||
                            item?.variant?.price ||
                            0) * item.quantity}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* ================= PAYMENT ================= */}

                <div className="space-y-5 border-t border-white/10 p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-white">
                      Payment Method
                    </h3>

                    <div className="rounded-full bg-white/5 px-3 py-1 text-xs text-white/50">
                      Shop Wise Payment
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    {/* COD */}

                    <button
                      onClick={() =>
                        setSelectedPayments((prev) => ({
                          ...prev,

                          [shopId]: 'cod',
                        }))
                      }
                      className={`rounded-3xl border p-5 text-left transition ${
                        selectedPayments[shopId] === 'cod'
                          ? 'border-orange-400 bg-orange-500/10'
                          : 'border-white/10 bg-black/30 hover:border-orange-400/40'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="text-lg font-bold text-white">
                            Cash On Delivery
                          </h4>

                          <p className="mt-3 flex items-center gap-2 text-xs text-green-400">
                            Pay after receiving your order at your address.
                          </p>
                        </div>

                        <div
                          className={`h-5 w-5 rounded-full border-2 ${
                            selectedPayments[shopId] === 'cod'
                              ? 'border-orange-400 bg-orange-400'
                              : 'border-white/20'
                          }`}
                        />
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ================= FINAL CHECKOUT ================= */}

        <div className="sticky bottom-4 z-20">
          <div className="rounded-3xl border border-orange-500/20 bg-black/90 p-5 backdrop-blur-xl">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm text-white/50">Grand Total Amount</p>

                <h2 className="mt-1 text-5xl font-black text-orange-400">
                  ₹{grandTotal}
                </h2>

                <p className="mt-2 text-sm text-white/40">
                  Including delivery charges
                </p>
              </div>

              <button
                onClick={handlePlaceOrder}
                className="rounded-3xl bg-orange-500 px-8 py-5 text-sm font-black text-black transition hover:scale-[1.02] hover:bg-orange-400"
              >
                Place Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
