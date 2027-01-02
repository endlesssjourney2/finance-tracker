const toMinorUnits = (amount: number) => Math.round(amount * 100);

export const isValidAmount = (amount: number) => {
  const units = toMinorUnits(amount);
  return units > 0 && Number.isSafeInteger(units) && units / 100 === amount;
};

export const addAmounts = (a: number, b: number) =>
  (toMinorUnits(a) + toMinorUnits(b)) / 100;

export const subtractAmounts = (a: number, b: number) =>
  (toMinorUnits(a) - toMinorUnits(b)) / 100;
