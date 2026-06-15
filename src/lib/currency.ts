const formatter = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  maximumFractionDigits: 2,
});

export const formatPHP = (amount: number): string => formatter.format(amount);
