/** Returns the arithmetic mean of a non-empty list of numbers, throwing a RangeError for an empty list. */
export const average = (numbers) => {
  if (numbers.length === 0) {
    throw new RangeError("average requires at least one number");
  }

  return numbers.reduce((total, value) => total + Number(value), 0) / numbers.length;
};
