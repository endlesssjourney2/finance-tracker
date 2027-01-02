import { describe, expect, test } from "vitest";
import { validateGoalForm, validateTransactionForm } from "../helpers/validateForms";

describe("validateTransactionForm", () => {
  test.each([
    ["", 10, true, "Enter a title"],
    [" ", 10, true, "Enter a title"],
    ["Test", 0, true, "Enter a positive amount with up to two decimal places"],
    ["Test", -1, false, "Enter a positive amount with up to two decimal places"],
    ["Test", 10, false, "Select a category"],
    ["Test", 10, true, null],
  ])('title="%s", amount=%s, hasCategory=%s', (title, amount, hasCategory, expected) => {
    const result = validateTransactionForm(title, amount, hasCategory);

    expect(result).toBe(expected);
  });
});

describe("validateGoalForm", () => {
  test.each([
    ["", 10, "Enter a title"],
    [" ", 10, "Enter a title"],
    ["Test", 0, "Enter a positive amount with up to two decimal places"],
    ["Test", -1, "Enter a positive amount with up to two decimal places"],
    ["Test", 10, null],
  ])('title="%s", target=%s', (title, target, expected) => {
    const result = validateGoalForm(title, target);
    expect(result).toBe(expected);
  });
});
