import { describe, expect, test } from "vitest";
import type { ImportedTransaction } from "../types/Import";
import { prepareTransactionsForImport, readJsonFile } from "../helpers/importActions";
import type { Categories } from "../types/Categories";

const transaction: ImportedTransaction = {
  title: "Test",
  description: null,
  type: "expense",
  amount: 12.5,
  currency: "PLN",
  category: " Test",
  date: "2027-01-01",
};

const createJsonFile = (data: unknown) =>
  new File([JSON.stringify(data)], "transactions.json", {
    type: "application/json",
  });

describe("readJsonFile", () => {
  test("reads a valid transactions file", async () => {
    const data = { transactions: [transaction] };
    const file = createJsonFile(data);

    const result = await readJsonFile(file);

    expect(result).toEqual(data);
  });

  test("rejects an empty transactions array", async () => {
    const file = createJsonFile({ transactions: [] });

    await expect(readJsonFile(file)).rejects.toThrow("Not valid JSON file");
  });

  test.each([
    ["title", ""],
    ["description", undefined],
    ["type", "any"],
    ["amount", 0],
    ["amount", 12.345],
    ["currency", "GBP"],
    ["date", "2027-01-32"],
    ["category", ""],
  ])("rejects %s = %s", async (field, value) => {
    const invalidTransaction = { ...transaction, [field]: value };

    const file = createJsonFile({
      transactions: [transaction, invalidTransaction],
    });

    await expect(readJsonFile(file)).rejects.toThrow("Not valid JSON file");
  });

  test("rejects error JSON format", async () => {
    const file = new File(["{"], "transactions.json");

    await expect(readJsonFile(file)).rejects.toThrow(SyntaxError);
  });

  test.each([
    ["null", null],
    ["string", "hello"],
    ["an array instead of an object", [transaction]],
    ["an object without transactions", {}],
    ["a null transactions field", { transactions: null }],
    ["a single transaction instead of an array", { transactions: transaction }],
  ])("rejects %s", async (_, data) => {
    const file = createJsonFile(data);

    await expect(readJsonFile(file)).rejects.toThrow("Not valid JSON file");
  });
});

describe("prepareTransactionsForImport", () => {
  const categories: Categories = [
    {
      id: "income-id",
      user_id: "user-1",
      name: "Test",
      type: "income",
      created_at: "2027-01-01",
    },
    {
      id: "expense-id",
      user_id: "user-1",
      name: "TEsT  ",
      type: "expense",
      created_at: "2027-01-01",
    },
  ];

  test("matches the category by name and transaction type", () => {
    const result = prepareTransactionsForImport([transaction], categories);

    expect(result).toEqual([
      {
        title: "Test",
        description: null,
        type: "expense",
        amount: 12.5,
        currency: "PLN",
        category_id: "expense-id",
        date: "2027-01-01",
      },
    ]);
  });

  test("uses the default Other category when no category matches", () => {
    const other = { name: "Other", created_at: "2027-01-01" };

    const categoriesWithOther: Categories = [
      ...categories,
      // Find the default category with the same transaction type
      { ...other, id: "other-income", type: "income", user_id: null },
      { ...other, id: "user-not-null-other", type: "expense", user_id: "user-1" },
      { ...other, id: "other-expense", type: "expense", user_id: null }, //this one
    ];

    const result = prepareTransactionsForImport(
      [{ ...transaction, category: "Unknown" }],
      categoriesWithOther,
    );

    expect(result[0]?.category_id).toBe("other-expense");
  });

  test("throws when the matching category or category Other not exists", () => {
    //no category with type === transaction.type and name === "Other" and user_id === null in categories
    const unknownTransaction = { ...transaction, category: "Unknown" };

    expect(() => prepareTransactionsForImport([unknownTransaction], categories)).toThrow(
      "Default category not found",
    );
  });

  test("trims the transaction title and description", () => {
    const transactionWithSpaces = {
      ...transaction,
      title: "  Test  ",
      description: "  tesSst  ",
    };

    const result = prepareTransactionsForImport([transactionWithSpaces], categories);

    expect(result[0]?.title).toBe("Test");
    expect(result[0]?.description).toBe("tesSst");
  });

  test("set description to null when it is an empty string", () => {
    const transactionWithoutDescription = {
      ...transaction,
      description: "", //can be " " or "   " etc
    };

    const result = prepareTransactionsForImport(
      [transactionWithoutDescription],
      categories,
    );

    expect(result[0]?.description).toBe(null);
  });
});
