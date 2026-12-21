export function formatPrice(paise: number): string {
  return `₹${(paise / 100).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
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
