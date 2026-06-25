export const getDiscountPercent = (price: number, discountedPrice: number) => {
  const p = Number(price);
  const d = Number(discountedPrice);

  if (!p || !d || d >= p) return 0;

  return Math.round(((p - d) / p) * 100);
};