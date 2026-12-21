import { describe, expect, it } from "vitest";
import { calculateChange, calculateChangePercent, formatChange, formatPercent, formatPrice } from "./utils";

describe("money and quote utilities", () => {
  it("formats integer paise as INR with two decimals", () => {
    expect(formatPrice(145250)).toBe("₹1,452.50");
  });

  it("calculates absolute and percentage change", () => {
    expect(calculateChange(10500, 10000)).toBe(500);
    expect(calculateChangePercent(10500, 10000)).toBe(5);
  });

  it("handles a zero previous close safely", () => {
    expect(calculateChangePercent(10500, 0)).toBe(0);
  });

  it("formats positive, negative and zero movements", () => {
    expect(formatChange(125)).toBe("+₹1.25");
    expect(formatChange(-125)).toBe("−₹1.25");
    expect(formatPercent(1.236)).toBe("+1.24%");
    expect(formatPercent(-1.2)).toBe("-1.20%");
  });
});
