import { cube, divide, modulo, multiply, power, square, subtract, sum } from "./sum.js";

/** Tells whether text holds a finite number the page can calculate with. */
const isNumber = (text) => text !== "" && Number.isFinite(Number(text));

/** Formats a finite result for display, hiding tiny floating-point noise without dropping real digits. */
export const formatSum = (value) => {
  if (!Number.isFinite(value)) {
    return "";
  }
  if (Math.abs(value) >= 1e21) {
    return BigInt(value).toString();
  }
  if (Number.isInteger(value)) {
    return String(value);
  }
  const rounded = Number(value.toFixed(12));
  const isNoise = Math.abs(rounded - value) <= Math.abs(value) * Number.EPSILON * 4;
  return String(isNoise ? rounded : value);
};

/** Adds two numeric inputs as display text, or returns "" while an input is invalid or the sum is too large. */
export const sumText = (first, second) => {
  const left = String(first).trim();
  const right = String(second).trim();
  if (!isNumber(left) || !isNumber(right)) {
    return "";
  }
  const total = sum(left, right);
  if (!Number.isFinite(total)) {
    return "";
  }
  return formatSum(total);
};

/** Subtracts the second numeric input from the first as display text, or returns "" while an input is invalid or the difference is too large. */
export const differenceText = (first, second) => {
  const left = String(first).trim();
  const right = String(second).trim();
  if (!isNumber(left) || !isNumber(right)) {
    return "";
  }
  const difference = subtract(left, right);
  if (!Number.isFinite(difference)) {
    return "";
  }
  return formatSum(difference);
};

/** Multiplies the two numeric inputs as display text, or returns "" while an input is invalid or the product is too large. */
export const productText = (first, second) => {
  const left = String(first).trim();
  const right = String(second).trim();
  if (!isNumber(left) || !isNumber(right)) {
    return "";
  }
  const product = multiply(left, right);
  if (!Number.isFinite(product)) {
    return "";
  }
  return formatSum(product);
};

/** Divides the first numeric input by the second as display text, or returns "" while an input is invalid or the quotient is not finite. */
export const quotientText = (first, second) => {
  const left = String(first).trim();
  const right = String(second).trim();
  if (!isNumber(left) || !isNumber(right)) {
    return "";
  }
  const quotient = divide(left, right);
  if (!Number.isFinite(quotient)) {
    return "";
  }
  return formatSum(quotient);
};

/** Finds the remainder of the first numeric input divided by the second as display text, or returns "" while an input is invalid or the remainder is not finite. */
export const remainderText = (first, second) => {
  const left = String(first).trim();
  const right = String(second).trim();
  if (!isNumber(left) || !isNumber(right)) {
    return "";
  }
  const remainder = modulo(left, right);
  if (!Number.isFinite(remainder)) {
    return "";
  }
  return formatSum(remainder);
};

/** Raises the first numeric input to the power of the second as display text, or returns "" while the power is undefined, an input is invalid or the power is too large. */
export const powerText = (first, second) => {
  const left = String(first).trim();
  const right = String(second).trim();
  if (!isNumber(left) || !isNumber(right)) {
    return "";
  }
  const value = power(left, right);
  if (!Number.isFinite(value)) {
    return "";
  }
  return formatSum(value);
};

/** Squares the first numeric input as display text, or returns "" while the input is invalid or the square is too large. */
export const squareText = (first) => {
  const value = String(first).trim();
  if (!isNumber(value)) {
    return "";
  }
  const squared = square(value);
  if (!Number.isFinite(squared)) {
    return "";
  }
  return formatSum(squared);
};

/** Cubes the first numeric input as display text, or returns "" while the input is invalid or the cube is too large. */
export const cubeText = (first) => {
  const value = String(first).trim();
  if (!isNumber(value)) {
    return "";
  }
  const cubed = cube(value);
  if (!Number.isFinite(cubed)) {
    return "";
  }
  return formatSum(cubed);
};
