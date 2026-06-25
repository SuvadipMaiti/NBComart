'use client';

import { useOrder } from '@/hooks/useOrder';
import { formatPaymentStatus, formatStatus } from '@/utils/formStatus';
import { getProductVariantUrl, getShopUrl } from '@/utils/getAvatarUrl';
import { Phone } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

export default function UserOrderView() {
  const params = useParams();
  const orderId = params.orderId as string;
  const { getOrderByOrderId, updateOrderStatus } = useOrder();
  const [order, setOrder] = useState<any | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null);
  const [showInvoice, setShowInvoice] = useState(false);

  // ================= LOAD ORDER =================
  const loadOrder = async () => {
    try {
      const response = await getOrderByOrderId(orderId);
      setOrder(response.data);
    } catch (error) {
      console.log(error);
      toast.error('Failed to load order');
    }
  };

  useEffect(() => {
    loadOrder();
  }, []);

  const openInvoice = (order: any) => {
    setSelectedOrder(order);
    setShowInvoice(true);
  };

  const handleStatusUpdate = async (orderId: string, status: string) => {
    if (
      status &&
      status === 'delivered' &&
      order?.status !== 'out_for_delivery'
    ) {
      toast.error('The seller has not started delivery for this order yet.');
      return;
    }
    if (
      status &&
      status === 'replace_requested' &&
      order?.status !== 'delivered'
    ) {
      toast.error(
        'Replace requests are available only after the product has been delivered.',
      );
      return;
    }
    if (
      status &&
      status === 'refund_requested' &&
      order?.status !== 'delivered'
    ) {
      toast.error(
        'Refund requests are available only after the product has been delivered.',
      );
      return;
    }
    if (
      status &&
      status === 'replaced' &&
      order?.status !== 'replace_approved'
    ) {
      toast.error('Seller not approved your replace request.');
      return;
    }
    if (
      status &&
      status === 'refunded' &&
      order?.status !== 'refund_approved'
    ) {
      toast.error('Seller not approved your refund request.');
      return;
    }

    try {
      await updateOrderStatus({
        orderId,
        status,
      });
      await loadOrder();
      toast.success('Order status updated');
    } catch (error) {
      console.log(error);
      toast.error('Failed to update order status');
    }
  };

  return (
    <section className="min-h-screen pb-20">
      <div className="mx-auto max-w-7xl space-y-5 px-3 sm:px-4 md:px-6">
        {/* ================= HEADER ================= */}

        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-white sm:text-3xl md:text-5xl">
            My Order
          </h1>

          <p className="max-w-2xl text-sm leading-6 text-white/50">
            Track your orders, delivery progress, shipment updates, and
            completed deliveries.
          </p>
        </div>

        {/* ================= ORDER ================= */}

        <div className="space-y-5">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-black/40">
            {/* ================= TOP ================= */}

            <div className="border-b border-white/10 p-4">
              <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                {/* SELLER */}

                <div className="flex items-start gap-3">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-white/10 sm:h-14 sm:w-14">
                    <Image
                      src={
                        order?.shop?.images[0]
                          ? getShopUrl(order?.shop?.images[0])
                          : '/nbcomart-logo.png'
                      }
                      alt={order?.shop?.name || 'shop'}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="min-w-0">
                    <h2 className="line-clamp-1 text-base font-bold text-white sm:text-xl">
                      {order?.shop?.name}
                    </h2>

                    <p className="text-xs text-white/50 sm:text-sm">
                      Ships From: {order?.shop?.deliveryLocation}
                    </p>

                    <a
                      href={`tel:${order?.shop?.phone}`}
                      className="flex items-center gap-2 text-green-400"
                    >
                      <Phone size={16} />
                      {order?.shop?.phone}
                    </a>

                    <p className="mt-1 break-all text-xs text-orange-400">
                      Order ID: {order?.orderId}
                    </p>
                  </div>
                </div>

                {/* DATES */}

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-white/10 bg-black/40 px-3 py-3">
                    <p className="text-[10px] text-white/40 sm:text-xs">
                      Ordered
                    </p>

                    <p className="mt-1 text-xs font-semibold text-white sm:text-sm">
                      {new Date(order?.createdAt).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-white sm:text-sm">
                      {new Date(order?.createdAt).toLocaleDateString([], {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-black/40 px-3 py-3">
                    <p className="text-[10px] text-white/40 sm:text-xs">
                      Status
                    </p>

                    <p className="mt-1 text-xs font-semibold text-green-400 sm:text-sm">
                      {formatStatus(order?.status)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* ================= PROGRESS ================= */}
            <div className="border-b border-white/10 p-4">
              <div className="space-y-2 relative">
                {/* line */}
                <div className="absolute left-3 top-2 bottom-2 w-[2px] bg-white/10" />

                {/* STEP 1 */}
                <div className="flex items-center gap-3 relative">
                  <div className="w-4 h-4 rounded-full bg-orange-500 z-10" />
                  {order?.status &&
                  (order?.status === 'pending' ||
                    order?.status === 'confirmed' ||
                    order?.status === 'packaged' ||
                    order?.status === 'shipped' ||
                    order?.status === 'out_for_delivery' ||
                    order?.status === 'delivered' ||
                    order?.status === 'cancelled' ||
                    order?.status === 'replace_requested' ||
                    order?.status === 'replace_approved' ||
                    order?.status === 'replaced' ||
                    order?.status === 'refund_requested' ||
                    order?.status === 'refund_approved' ||
                    order?.status === 'refunded') ? (
                    <div className="px-2 py-1 rounded-md text-[11px] font-semibold bg-white/10 text-white">
                      Pending
                    </div>
                  ) : (
                    <div className="px-2 py-1 rounded-md text-[11px] font-semibold bg-orange-500 text-black ">
                      Pending
                    </div>
                  )}
                </div>

                {/* STEP 2 */}
                <div className="flex items-center gap-3 relative">
                  <div className="w-4 h-4 rounded-full bg-orange-500 z-10" />
                  {order?.status &&
                  (order?.status === 'confirmed' ||
                    order?.status === 'packaged' ||
                    order?.status === 'shipped' ||
                    order?.status === 'out_for_delivery' ||
                    order?.status === 'delivered' ||
                    order?.status === 'cancelled' ||
                    order?.status === 'replace_requested' ||
                    order?.status === 'replace_approved' ||
                    order?.status === 'replaced' ||
                    order?.status === 'refund_requested' ||
                    order?.status === 'refund_approved' ||
                    order?.status === 'refunded') ? (
                    <div className="px-2 py-1 rounded-md text-[11px] font-semibold bg-white/10 text-white">
                      Confirmed
                    </div>
                  ) : (
                    <div className="px-2 py-1 rounded-md text-[11px] font-semibold bg-orange-500 text-black ">
                      Confirmed
                    </div>
                  )}
                </div>
                {/* STEP 3 */}
                <div className="flex items-center gap-3 relative">
                  <div className="w-4 h-4 rounded-full bg-orange-500 z-10" />
                  {order?.status &&
                  (order?.status === 'packaged' ||
                    order?.status === 'shipped' ||
                    order?.status === 'out_for_delivery' ||
                    order?.status === 'delivered' ||
                    order?.status === 'cancelled' ||
                    order?.status === 'replace_requested' ||
                    order?.status === 'replace_approved' ||
                    order?.status === 'replaced' ||
                    order?.status === 'refund_requested' ||
                    order?.status === 'refund_approved' ||
                    order?.status === 'refunded') ? (
                    <div className="px-2 py-1 rounded-md text-[11px] font-semibold bg-white/10 text-white">
                      Packaged
                    </div>
                  ) : (
                    <div className="px-2 py-1 rounded-md text-[11px] font-semibold bg-orange-500 text-black ">
                      Packaged
                    </div>
                  )}
                </div>

                {/* STEP 4 */}
                <div className="flex items-center gap-3 relative">
                  <div className="w-4 h-4 rounded-full bg-orange-500 z-10" />
                  {order?.status &&
                  (order?.status === 'shipped' ||
                    order?.status === 'out_for_delivery' ||
                    order?.status === 'delivered' ||
                    order?.status === 'cancelled' ||
                    order?.status === 'replace_requested' ||
                    order?.status === 'replace_approved' ||
                    order?.status === 'replaced' ||
                    order?.status === 'refund_requested' ||
                    order?.status === 'refund_approved' ||
                    order?.status === 'refunded') ? (
                    <div className="px-2 py-1 rounded-md text-[11px] font-semibold bg-white/10 text-white">
                      Shipped
                    </div>
                  ) : (
                    <div className="px-2 py-1 rounded-md text-[11px] font-semibold bg-orange-500 text-black ">
                      Shipped
                    </div>
                  )}
                </div>

                {/* STEP 5 */}
                <div className="flex items-center gap-3 relative">
                  <div className="w-4 h-4 rounded-full bg-orange-500 z-10" />
                  {order?.status &&
                  (order?.status === 'out_for_delivery' ||
                    order?.status === 'delivered' ||
                    order?.status === 'cancelled' ||
                    order?.status === 'replace_requested' ||
                    order?.status === 'replace_approved' ||
                    order?.status === 'replaced' ||
                    order?.status === 'refund_requested' ||
                    order?.status === 'refund_approved' ||
                    order?.status === 'refunded') ? (
                    <div className="px-2 py-1 rounded-md text-[11px] font-semibold bg-white/10 text-white">
                      Out for Delivery
                    </div>
                  ) : (
                    <div className="px-2 py-1 rounded-md text-[11px] font-semibold bg-orange-500 text-black ">
                      Out for Delivery
                    </div>
                  )}
                </div>

                {/* STEP 6 */}
                <div className="flex items-center gap-3 relative">
                  <div className="w-4 h-4 rounded-full bg-orange-500 z-10" />
                  {order?.status &&
                  (order?.status === 'delivered' ||
                    order?.status === 'cancelled' ||
                    order?.status === 'replace_requested' ||
                    order?.status === 'replace_approved' ||
                    order?.status === 'replaced' ||
                    order?.status === 'refund_requested' ||
                    order?.status === 'refund_approved' ||
                    order?.status === 'refunded') ? (
                    <div className="px-2 py-1 rounded-md text-[11px] font-semibold bg-white/10 text-white">
                      Delivered
                    </div>
                  ) : (
                    <button
                      className="px-2 py-1 rounded-md text-[11px] font-semibold bg-green-500 text-black "
                      onClick={() =>
                        handleStatusUpdate(order?._id, 'delivered')
                      }
                    >
                      Delivered{' '}
                      <span className="text-white">
                        ( Order delivered? Click Confirm Delivery if you have
                        received your product.)
                      </span>
                    </button>
                  )}
                </div>

                {/* STEP 7 */}
                <div className="flex items-center gap-3 relative">
                  <div className="w-4 h-4 rounded-full bg-orange-500 z-10" />
                  {order?.status &&
                  (order?.status === 'cancelled' ||
                    order?.status === 'replace_requested' ||
                    order?.status === 'replace_approved' ||
                    order?.status === 'replaced' ||
                    order?.status === 'refund_requested' ||
                    order?.status === 'refund_approved' ||
                    order?.status === 'refunded' ||
                    order?.status === 'delivered') ? (
                    <div className="px-2 py-1 rounded-md text-[11px] font-semibold bg-white/10 text-white">
                      Cancelled
                    </div>
                  ) : (
                    <button
                      className="px-2 py-1 rounded-md text-[11px] font-semibold bg-green-500 text-black "
                      onClick={() =>
                        handleStatusUpdate(order?._id, 'cancelled')
                      }
                    >
                      Cancelled{' '}
                      <span className="text-white">
                        ( Don't want this product? Click here to confirm.)
                      </span>
                    </button>
                  )}
                </div>

                {/* STEP 8 */}
                <div className="flex items-center gap-3 relative">
                  <div className="w-4 h-4 rounded-full bg-orange-500 z-10" />
                  {order?.status &&
                  (order?.status === 'replace_requested' ||
                    order?.status === 'replace_approved' ||
                    order?.status === 'replaced' ||
                    order?.status === 'refund_requested' ||
                    order?.status === 'refund_approved' ||
                    order?.status === 'refunded' ||
                    order?.status === 'cancelled') ? (
                    <div className="px-2 py-1 rounded-md text-[11px] font-semibold bg-white/10 text-white">
                      Replace Requested
                    </div>
                  ) : (
                    <button
                      className="px-2 py-1 rounded-md text-[11px] font-semibold bg-green-500 text-black "
                      onClick={() =>
                        handleStatusUpdate(order?._id, 'replace_requested')
                      }
                    >
                      Replace Requested{' '}
                      <span className="text-white">
                        ( Do you want replacement? click here to send a
                        request.)
                      </span>
                    </button>
                  )}
                </div>

                {/* STEP 9 */}
                <div className="flex items-center gap-3 relative">
                  <div className="w-4 h-4 rounded-full bg-orange-500 z-10" />
                  {order?.status &&
                  (order?.status === 'replace_approved' ||
                    order?.status === 'replaced' ||
                    order?.status === 'refund_requested' ||
                    order?.status === 'refund_approved' ||
                    order?.status === 'refunded' ||
                    order?.status === 'cancelled') ? (
                    <div className="px-2 py-1 rounded-md text-[11px] font-semibold bg-white/10 text-white">
                      Replace Approved
                    </div>
                  ) : (
                    <div className="px-2 py-1 rounded-md text-[11px] font-semibold bg-orange-500 text-black ">
                      Replace Approved
                    </div>
                  )}
                </div>

                {/* STEP 10 */}
                <div className="flex items-center gap-3 relative">
                  <div className="w-4 h-4 rounded-full bg-orange-500 z-10" />
                  {order?.status &&
                  (order?.status === 'replaced' ||
                    order?.status === 'refund_requested' ||
                    order?.status === 'refund_approved' ||
                    order?.status === 'refunded' ||
                    order?.status === 'cancelled') ? (
                    <div className="px-2 py-1 rounded-md text-[11px] font-semibold bg-white/10 text-white">
                      Replaced
                    </div>
                  ) : (
                    <button
                      className="px-2 py-1 rounded-md text-[11px] font-semibold bg-green-500 text-black "
                      onClick={() => handleStatusUpdate(order?._id, 'replaced')}
                    >
                      Replaced{' '}
                      <span className="text-white">
                        ( Did you receved replaced product? Click here to
                        confirm.)
                      </span>
                    </button>
                  )}
                </div>

                {/* STEP 11 */}
                <div className="flex items-center gap-3 relative">
                  <div className="w-4 h-4 rounded-full bg-orange-500 z-10" />
                  {order?.status &&
                  (order?.status === 'refund_requested' ||
                    order?.status === 'refund_approved' ||
                    order?.status === 'refunded' ||
                    order?.status === 'cancelled') ? (
                    <div className="px-2 py-1 rounded-md text-[11px] font-semibold bg-white/10 text-white">
                      Refund Requested
                    </div>
                  ) : (
                    <button
                      className="px-2 py-1 rounded-md text-[11px] font-semibold bg-green-500 text-black "
                      onClick={() =>
                        handleStatusUpdate(order?._id, 'refund_requested')
                      }
                    >
                      Refund Requested{' '}
                      <span className="text-white">
                        ( Do you want refund? click here to send a request.)
                      </span>
                    </button>
                  )}
                </div>

                {/* STEP 12 */}
                <div className="flex items-center gap-3 relative">
                  <div className="w-4 h-4 rounded-full bg-orange-500 z-10" />
                  {order?.status &&
                  (order?.status === 'refund_approved' ||
                    order?.status === 'refunded' ||
                    order?.status === 'cancelled') ? (
                    <div className="px-2 py-1 rounded-md text-[11px] font-semibold bg-white/10 text-white">
                      Refund Approved
                    </div>
                  ) : (
                    <div className="px-2 py-1 rounded-md text-[11px] font-semibold bg-orange-500 text-black ">
                      Refund Approved
                    </div>
                  )}
                </div>

                {/* STEP 13 */}
                <div className="flex items-center gap-3 relative">
                  <div className="w-4 h-4 rounded-full bg-orange-500 z-10" />
                  {order?.status &&
                  (order?.status === 'refunded' ||
                    order?.status === 'cancelled') ? (
                    <div className="px-2 py-1 rounded-md text-[11px] font-semibold bg-white/10 text-white">
                      Refunded
                    </div>
                  ) : (
                    <button
                      className="px-2 py-1 rounded-md text-[11px] font-semibold bg-green-500 text-black "
                      onClick={() => handleStatusUpdate(order?._id, 'refunded')}
                    >
                      Refunded{' '}
                      <span className="text-white">
                        ( Did you receive a refund for your product? Click here
                        to confirm.)
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* ================= PRODUCTS ================= */}

            <div className="divide-y divide-white/10">
              {order?.groups.map((group: any, index: any) => (
                <div key={group.shop?._id || `group-${index}`}>
                  {group.items.map((item: any) => (
                    <div
                      key={`${item.product?._id}-${
                        item.variant?._id ||
                        item.variant?.productVariantId ||
                        index
                      }`}
                      className="p-4"
                    >
                      <div className="flex flex-col gap-4 lg:flex-row">
                        {/* IMAGE */}

                        <div className="relative h-40 w-full overflow-hidden rounded-2xl border border-white/10 sm:h-52 lg:h-32 lg:w-32 lg:min-w-[128px]">
                          <Image
                            src={
                              item.product?.images?.[0]
                                ? getProductVariantUrl(
                                    item.variant?.images?.[0],
                                  )
                                : '/nbcomart-logo.png'
                            }
                            alt={item.product?.name}
                            fill
                            className="object-cover"
                          />
                        </div>

                        {/* DETAILS */}

                        <div className="flex flex-1 flex-col gap-4">
                          <div className="space-y-2">
                            <Link
                              href={`/product/${item.product.productId}/${item.variant.productVariantId}`}
                            >
                              <h3 className="line-clamp-2 text-base font-semibold text-white transition hover:text-orange-400 sm:text-lg">
                                {item.product.name}
                              </h3>
                            </Link>

                            <div className="flex flex-wrap gap-2">
                              <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] text-white/70 sm:text-xs">
                                Variant: {item.variant?.sku}
                              </span>

                              <span className="rounded-full bg-orange-500/10 px-3 py-1 text-[11px] text-orange-400 sm:text-xs">
                                Qty: {item.quantity}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between">
                            <span className="text-xs text-white/50 sm:text-sm">
                              ₹{item.price}
                            </span>

                            <span className="text-xl font-bold text-orange-400">
                              ₹{item.price * item.quantity}
                            </span>
                            {/* ACTIONS */}

                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                              <Link
                                href={`/product/${item.product.productId}/${item.variant.productVariantId}`}
                                className="w-full rounded-xl bg-orange-500 px-3 py-2 text-xs sm:px-5 sm:py-3 sm:text-sm font-semibold text-black text-center transition hover:bg-orange-400"
                              >
                                Buy Again
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {/* ================= BOTTOM ================= */}

            <div className="border-t border-white/10 bg-black/30 p-4">
              <div className="grid gap-5 xl:grid-cols-2">
                {/* ADDRESS */}

                <div className="space-y-3">
                  <h3 className="text-base font-semibold text-white sm:text-lg">
                    Delivery Address
                  </h3>

                  <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                    <p className="text-sm font-medium text-white">
                      {order?.user?.name}
                    </p>

                    <p className="mt-2 text-sm leading-6 text-white/60">
                      <span className="text-orange-400">Delivery Address:</span>{' '}
                      {order?.deliveryAddress}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-white/60">
                      <span className="text-orange-400">
                        Delivery Location:
                      </span>{' '}
                      {order?.deliveryLocation}
                    </p>

                    <a
                      href={`tel:${order?.phone}`}
                      className="flex items-center gap-2 text-green-400"
                    >
                      <Phone size={16} />
                      {order?.phone}
                    </a>

                    <p className="mt-3 text-xs text-green-400">
                      {order?.status === 'delivered'
                        ? 'Delivered Successfully'
                        : 'Delivery In Progress'}
                    </p>
                  </div>
                </div>

                {/* SUMMARY */}

                <div className="space-y-4 rounded-2xl border border-white/10 bg-black/40 p-4">
                  <h3 className="text-base font-semibold text-white sm:text-lg">
                    Order Summary
                  </h3>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm text-white/70">
                      <span>Product Total</span>
                      <span>₹</span>
                    </div>

                    <div className="flex items-center justify-between text-sm text-white/70">
                      <span>Delivery</span>

                      <span>₹{order?.totalAmount}</span>
                    </div>

                    <div className="h-px bg-white/10" />

                    <div className="flex items-center justify-between gap-3">
                      <span className="text-base font-bold text-white sm:text-lg">
                        Order Amount
                      </span>

                      <span className="text-xl font-bold text-orange-400 sm:text-2xl">
                        ₹{order?.totalAmount}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-base font-bold text-white">
                        Payment Status
                      </span>

                      <span className="text-sm font-bold text-green-400">
                        {formatPaymentStatus(order?.paymentStatus)}
                      </span>
                    </div>
                  </div>

                  {/* ACTIONS */}

                  <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                    {order?.paymentStatus &&
                      order?.paymentStatus === 'paid' && (
                        <button
                          onClick={() => openInvoice(order)}
                          className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-3 text-sm font-bold text-white transition hover:border-orange-400"
                        >
                          Invoice
                        </button>
                      )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= EMPTY ================= */}

        {!order && (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-white/10 bg-black/40 px-4 py-16 text-center sm:px-6 sm:py-20">
            <div className="relative h-24 w-24 sm:h-32 sm:w-32">
              <Image
                src="/nbcomart-logo.png"
                alt="Empty Orders"
                fill
                className="object-contain opacity-50"
              />
            </div>

            <h2 className="mt-6 text-2xl font-bold text-white">
              No Orders Yet
            </h2>

            <p className="mt-3 max-w-md text-sm leading-7 text-white/50">
              You have not placed any orders yet.
            </p>

            <Link href="/product">
              <button className="mt-6 rounded-2xl bg-orange-500 px-8 py-4 text-sm font-bold text-black transition hover:bg-orange-400">
                Start Shopping
              </button>
            </Link>
          </div>
        )}
      </div>
      {showInvoice && selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 p-4">
          {/* MODAL */}
          <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-black/10 bg-white/90">
            {/* HEADER */}
            <div className="sticky top-0 flex items-center justify-between border-b border-black/10 bg-white/90 p-4">
              <h2 className="text-lg font-bold text-black">Invoice</h2>

              <button
                onClick={() => setShowInvoice(false)}
                className="text-white/60 hover:text-black"
              >
                ✕
              </button>
            </div>

            {/* BODY */}
            <div className="print-area space-y-5 p-5 text-sm text-black">
              {/* SHOP HEADER */}
              <div className="flex items-center gap-3">
                <Image
                  src={
                    selectedOrder.shop?.images?.[0]
                      ? getShopUrl(selectedOrder.shop.images[0])
                      : '/nbcomart-logo.png'
                  }
                  alt="shop"
                  width={50}
                  height={50}
                  className="rounded-full"
                />

                <div>
                  <p className="text-base font-semibold text-black">
                    {selectedOrder.shop?.name}
                  </p>

                  <p className="text-xs text-black/60">
                    Order ID: {selectedOrder.orderId}
                  </p>

                  {/* FIXED TIME DISPLAY */}
                  <p className="text-xs text-black/40">
                    {new Date(selectedOrder.createdAt).toLocaleString('en-IN', {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    })}
                  </p>
                </div>
              </div>

              {/* ITEMS */}
              <div className="space-y-2">
                {selectedOrder.groups?.map((group: any, i: number) =>
                  group.items.map((item: any, j: number) => (
                    <div
                      key={`${i}-${j}`}
                      className="flex justify-between border-b border-black/10 pb-2"
                    >
                      <div>
                        <p className="text-black/80">{item.product.name}</p>
                        <p className="text-xs text-black/40">
                          Qty: {item.quantity} × ₹{item.price}
                        </p>
                      </div>

                      <p className="font-semibold text-orange-400">
                        ₹{item.price * item.quantity}
                      </p>
                    </div>
                  )),
                )}
              </div>

              {/* TOTAL CALCULATION */}
              {(() => {
                const items =
                  selectedOrder.groups?.flatMap((g: any) => g.items) || [];

                const subtotal = items.reduce(
                  (sum: number, item: any) => sum + item.price * item.quantity,
                  0,
                );

                const delivery = Math.max(
                  selectedOrder.totalAmount - subtotal,
                  0,
                );

                return (
                  <>
                    <div className="space-y-2 border-t border-black/10 pt-3 text-black/70">
                      <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span>₹{subtotal}</span>
                      </div>

                      <div className="flex justify-between">
                        <span>Delivery Charge</span>
                        <span>₹{delivery}</span>
                      </div>
                    </div>

                    <div className="flex justify-between border-t border-black/10 pt-3">
                      <span className="text-base font-bold text-black">
                        Total Amount
                      </span>

                      <span className="text-xl font-bold text-orange-400">
                        ₹{selectedOrder.totalAmount}
                      </span>
                    </div>
                  </>
                );
              })()}

              {/* ACTIONS */}
              <div className="flex gap-3 pt-3">
                <button
                  onClick={() => window.print()}
                  className="w-full rounded-xl bg-orange-500 px-4 py-2 font-semibold text-black"
                >
                  Print Invoice
                </button>

                <button
                  onClick={() => setShowInvoice(false)}
                  className="w-full rounded-xl border border-white/10 px-4 py-2 text-black"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
