export function formatEtb(cents: number): string {
  const whole = Math.round(cents) / 100;
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: Number.isInteger(whole) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(whole);
}
