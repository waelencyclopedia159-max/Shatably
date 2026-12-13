const arNumber = new Intl.NumberFormat("ar-EG");
const arRating = new Intl.NumberFormat("ar-EG", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export const toArabicNumber = (n: number) => arNumber.format(n);
export const formatEGP = (n: number) => `${arNumber.format(n)} ج.م`;
export const formatRating = (n: number) => arRating.format(n);

export const formatEGPRange = (low: number, high: number) => `${arNumber.format(low)} – ${arNumber.format(high)} ج.م`;
