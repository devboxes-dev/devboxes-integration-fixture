/** Converts a number or numeric text to a number, throwing a TypeError for anything else. */
const toNumber = (value) => {
  if (typeof value === "number") {
    return value;
  }
  if (typeof value === "string" && value.trim() !== "") {
    const number = Number(value);
    if (!Number.isNaN(number)) {
      return number;
    }
  }
  throw new TypeError("Expected a number or numeric text");
};

/** Adds two numbers, converting numeric text such as "2" to a number and throwing a TypeError for non-numeric inputs. */
export const sum = (a, b) => toNumber(a) + toNumber(b);

/** Subtracts the second number from the first, converting numeric text such as "2" to a number. */
export const subtract = (a, b) => Number(a) - Number(b);

/** Multiplies the first number by the second, converting numeric text such as "2" to a number. */
export const multiply = (a, b) => Number(a) * Number(b);

/** Divides the first number by the second, converting numeric text such as "2" to a number. */
export const divide = (a, b) => Number(a) / Number(b);

/** Finds the remainder of the first number divided by the second, converting numeric text such as "2" to a number. */
export const modulo = (a, b) => Number(a) % Number(b);

/** Raises the first number to the power of the second, converting numeric text such as "2" to a number. */
export const power = (a, b) => Number(a) ** Number(b);

/** Multiplies a number by three, converting numeric text such as "2" to a number. */
export const triple = (n) => Number(n) * 3;
