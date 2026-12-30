export function formatPrice(paise: number): string {
  return `₹${(paise / 100).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function parseTargetPrice(value: string): number | null {
  const trimmed = value.trim();
  if (!/^\d+(?:\.\d{1,2})?$/.test(trimmed)) return null;
  const paise = Math.round(Number(trimmed) * 100);
  return Number.isSafeInteger(paise) && paise > 0 ? paise : null;
}

export function calculateChange(
  lastPrice: number,
  previousClose: number,
): number {
  return lastPrice - previousClose;
}

export function calculateChangePercent(
  lastPrice: number,
  previousClose: number,
): number {
  if (previousClose <= 0) return 0;
  return ((lastPrice - previousClose) / previousClose) * 100;
}

export function formatPercent(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  return `${rounded > 0 ? "+" : ""}${rounded.toFixed(2)}%`;
}

export function formatChange(paise: number): string {
  const amount = formatPrice(Math.abs(paise));
  return `${paise > 0 ? "+" : paise < 0 ? "−" : ""}${amount}`;
}
