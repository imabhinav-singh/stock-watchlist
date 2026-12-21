import type { Stock } from "../types";

export const STOCKS: Stock[] = [
  { symbol: "RELIANCE", name: "Reliance Industries", initialPrice: 145000 },
  { symbol: "TCS", name: "Tata Consultancy Services", initialPrice: 380000 },
  { symbol: "INFY", name: "Infosys", initialPrice: 165000 },
  { symbol: "HDFCBANK", name: "HDFC Bank", initialPrice: 175000 },
  { symbol: "ICICIBANK", name: "ICICI Bank", initialPrice: 125000 },
  { symbol: "SBIN", name: "State Bank of India", initialPrice: 85000 },
  { symbol: "ITC", name: "ITC Limited", initialPrice: 42000 },
  { symbol: "LT", name: "Larsen & Toubro", initialPrice: 360000 },
  { symbol: "BHARTIARTL", name: "Bharti Airtel", initialPrice: 195000 },
  { symbol: "AXISBANK", name: "Axis Bank", initialPrice: 115000 },
];

export const STOCK_BY_SYMBOL = Object.fromEntries(
  STOCKS.map((stock) => [stock.symbol, stock]),
) as Record<string, Stock>;
