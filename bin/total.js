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

/** Reads the optional tax rate and currency from the arguments after the amount, or undefined when they are malformed. */
const parseOptions = (args) => {
  let percent = 0;
  let currency;
  let taxed = false;
  for (let index = 0; index < args.length; index += 2) {
    const option = args[index];
    const value = args[index + 1];
    if (option === "--tax" && !taxed) {
      const tax = wholeNumber(value);
      if (tax === undefined || tax < 0) {
        return undefined;
      }
      percent = tax;
      taxed = true;
    } else if (option === "--currency" && currency === undefined) {
      if (value === undefined || !/^[A-Za-z]{3}$/.test(value)) {
        return undefined;
      }
      currency = value.toUpperCase();
    } else {
      return undefined;
    }
  }
  return { percent, currency };
};

const [argument, ...rest] = process.argv.slice(2);
const cents = wholeNumber(argument);
const options = cents === undefined ? undefined : parseOptions(rest);

if (cents === undefined || options === undefined) {
  console.error("Usage: bin/total.js <amount-in-cents> [--tax <percent>] [--currency <code>]");
  console.error('Prints the amount in cents as a decimal total, such as "150" as "1.50".');
  console.error('Adds an optional whole-percent tax rate, such as "--tax 19" for 19%, rounded to the cent.');
  console.error('Prints an optional three-letter currency code after the total, such as "--currency EUR" for "1.50 EUR".');
  process.exitCode = 1;
} else {
  const formatted = formatTotal(totalWithTax(cents, options.percent));
  console.log(options.currency === undefined ? formatted : `${formatted} ${options.currency}`);
}
