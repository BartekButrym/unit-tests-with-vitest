import { describe, expect, it } from "vitest";
import { isPrime, longestString, shippingCost } from "../src/examples";

describe("examples.longestString", () => {
  it("returns the longest string", () => {
    const result = longestString("a", "ab");

    expect(result).toBe("ab");
  });

  it("returns the first string when both are of equal length", () => {
    const result = longestString("ditto", "pidgy");

    expect(result).toBe("ditto");
  });

  it("handles empty strings", () => {
    const result1 = longestString("", "mario");
    const result2 = longestString("luigi", "");
    const result3 = longestString("", "");

    expect(result1).toBe("mario");
    expect(result2).toBe("luigi");
    expect(result3).toBe("");
  });

  it("ignores leading/trailing whitespace", () => {
    const result = longestString("  ash  ", "misty");

    expect(result).toBe("misty");
  });
});

describe("examples.isPrime", () => {
  it("treats 0 and 1 as non-prime, and 2 as prime", () => {
    expect(isPrime(0)).toBe(false);
    expect(isPrime(1)).toBe(false);
    expect(isPrime(2)).toBe(true);
  });

  it("returns false all even numbers > 2", () => {
    expect(isPrime(4)).toBe(false);
    expect(isPrime(10)).toBe(false);
    expect(isPrime(100)).toBe(false);
  });

  it("identifies common primes", () => {
    expect(isPrime(3)).toBe(true);
    expect(isPrime(5)).toBe(true);
  });

  it("returns false for perfect squares reliably", () => {
    expect(isPrime(49)).toBe(false);
    expect(isPrime(121)).toBe(false);
  });

  it("return false for non-integers", () => {
    expect(isPrime(2.5)).toBe(false);
  });

  it("throws an error for non-number inputs", () => {
    const badCall = () => isPrime("pikachu");

    expect(badCall).toThrow();
  });
});

describe("examples.shippingCost", () => {
  it("returns a number", () => {
    expect(shippingCost(2)).toBeTypeOf("number");
  });

  it.each([
    { weight: 0.5, expected: 3.99 },
    { weight: 3, expected: 5.99 },
    { weight: 10, expected: 8.99 },
    { weight: 50, expected: 14.99 },
  ])("charges $expected for weight $weight", ({ weight, expected }) => {
    expect(shippingCost(weight)).toBe(expected);
  });

  it.each([
    { weight: 1, expected: 3.99 },
    { weight: 5, expected: 5.99 },
    { weight: 20, expected: 8.99 },
    { weight: 21, expected: 14.99 },
  ])(
    "charges correct tiers at boundaries: $weight => $expected",
    ({ weight, expected }) => {
      expect(shippingCost(weight)).toBe(expected);
    }
  );

  it("applies FREESHIPPING coupon exactly", () => {
    expect(shippingCost(1, "FREESHIPPING")).toBe(0);
    expect(shippingCost(21, "FREESHIPPING")).toBe(0);
  });

  it("ignores non-matching coupons", () => {
    expect(shippingCost(1, "freeshipping")).toBe(3.99);
    expect(shippingCost(1, "NOTHING")).toBe(3.99);
    expect(shippingCost(1)).toBe(3.99);
  });

  it("throws an error for invalid weights", () => {
    // expect(() => shippingCost(0)).toThrow("the weight must be greater than 0");
    expect(() => shippingCost(0)).toThrow(/(?=.*weight)(?=.*0)/i);
    expect(() => shippingCost(-5)).toThrow(/(?=.*weight)(?=.*0)/i);
    expect(() => shippingCost("2")).toThrow(/(?=.*weight)(?=.*number)/i);
  });

  it("throws when coupon is not a string", () => {
    expect(() => shippingCost(1, 123)).toThrow(/coupon/i);
    expect(() => shippingCost(1, null)).toThrow(/coupon/i);
  });
});
