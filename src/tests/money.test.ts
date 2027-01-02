import { expect, test, describe } from "vitest";
import { addAmounts, isValidAmount, subtractAmounts } from "../helpers/money";

describe("addAmounts", () => {
  test("addAmounts adds 0.1 and 0.2 correctly", () => {
    //js 0.1 + 0.2 = 0.30000000000000004
    const result = addAmounts(0.1, 0.2);
    expect(result).toBe(0.3);
  });

  test("addAmounts adds to 0 correctly", () => {
    const result = addAmounts(0, 0.1);
    expect(result).toBe(0.1);
  });
});

describe("subtractAmounts", () => {
  test("subtracts 0.1 from 0.3 correctly", () => {
    //js 0.3 - 0.1 = 0.19999999999999998
    const result = subtractAmounts(0.3, 0.1);
    expect(result).toBe(0.2);
  });

  test("returns a negative balance when expenses exceed income", () => {
    const result = subtractAmounts(50, 80);
    expect(result).toBe(-30);
  });
});

describe("isValidAmount", () => {
  test.each([0.01, 0.29, 12.5, 100])("true %s", (amount) => {
    expect(isValidAmount(amount)).toBe(true);
  });

  test.each([0, -0.01, -1, 0.001, 12.345, NaN, Infinity])("false %s", (amount) => {
    expect(isValidAmount(amount)).toBe(false);
  });
});
