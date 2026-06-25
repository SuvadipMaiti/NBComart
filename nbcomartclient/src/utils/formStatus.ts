export const STATUS_LABELS: Record<string, string> = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  packaged: 'Packaged',
  shipped: 'Shipped',
  out_for_delivery: 'Out for Delivery',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
  refund_requested: 'Refund Requested',
  refund_approved: 'Refund Approved',
  refunded: 'Refunded',
  replace_requested: 'Replace Requested',
  replace_approved: 'Replace Approved',
  replaced: 'Replaced',
};

export const formatStatus = (status: string) =>
  STATUS_LABELS[status] || status;

export const PAYMENT_STATUS_LABELS: Record<string, string> = {
  pending: 'Pending',
  paid: 'Paid',
  failed: 'Failed',
  refunded: 'Refunded',
};
export const formatPaymentStatus = (status: string) =>
  PAYMENT_STATUS_LABELS[status] || status;