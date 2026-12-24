/** Returns the arithmetic mean of a list of numbers, or 0 for an empty list. */
export const average = (numbers) =>
  numbers.length === 0
    ? 0
    : numbers.reduce((total, value) => total + Number(value), 0) / numbers.length;
