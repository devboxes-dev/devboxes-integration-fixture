#!/usr/bin/env node
import { formatTotal, totalWithTax } from "../src/total.js";

/** Reads a whole number from text, or undefined when the text is not one. */
const wholeNumber = (text) => {
  if (text === undefined || text.trim() === "") {
    return undefined;
  }
  const value = Number(text);
  return Number.isInteger(value) ? value : undefined;
};

/** Reads a discount percentage, as a whole or half percent between 0 and 100, or undefined when it is not one. */
const halfPercent = (text) => {
  if (text === undefined || text.trim() === "") {
    return undefined;
  }
  const value = Number(text);
  return Number.isFinite(value) && value >= 0 && value <= 100 && Number.isInteger(value * 2) ? value : undefined;
};

/** Reads the optional tax and discount rates from the arguments after the amount, or undefined when they are malformed. */
const parseRates = (args) => {
  let tax = 0;
  let discount = 0;
  let hasTax = false;
  let hasDiscount = false;
  for (let index = 0; index < args.length; index += 2) {
    const option = args[index];
    const text = args[index + 1];
    if (option === "--tax" && !hasTax) {
      const percent = wholeNumber(text);
      if (percent === undefined || percent < 0) {
        return undefined;
      }
      tax = percent;
      hasTax = true;
    } else if (option === "--discount" && !hasDiscount) {
      const percent = halfPercent(text);
      if (percent === undefined) {
        return undefined;
      }
      discount = percent;
      hasDiscount = true;
    } else {
      return undefined;
    }
  }
  return { tax, discount };
};

const [argument, ...rest] = process.argv.slice(2);
const cents = wholeNumber(argument);
const rates = cents === undefined ? undefined : parseRates(rest);

if (cents === undefined || rates === undefined) {
  console.error("Usage: bin/total.js <amount-in-cents> [--tax <percent>] [--discount <percent>]");
  console.error('Prints the amount in cents as a decimal total, such as "150" as "1.50".');
  console.error('Adds an optional whole-percent tax rate, such as "--tax 19" for 19%, rounded to the cent.');
  console.error('Subtracts an optional whole- or half-percent discount before tax, such as "--discount 2.5" for 2.5%.');
  process.exitCode = 1;
} else {
  console.log(formatTotal(totalWithTax(cents, rates.tax, rates.discount)));
}
