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

/**
 * Reads the options after the amount: "--tax" takes a whole, non-negative percent and
 * "--german" formats the total the German way. Returns { percent, german, taxSeen }, or
 * undefined when the arguments are malformed.
 */
const parseOptions = (args) => {
  const options = { percent: 0, german: false, taxSeen: false };
  const rest = [...args];
  while (rest.length > 0) {
    const flag = rest.shift();
    if (flag === "--german") {
      options.german = true;
    } else if (flag === "--tax" && !options.taxSeen) {
      const percent = wholeNumber(rest.shift());
      if (percent === undefined || percent < 0) {
        return undefined;
      }
      options.percent = percent;
      options.taxSeen = true;
    } else {
      return undefined;
    }
  }
  return options;
};

const usage = [
  "Usage: bin/total.js <amount-in-cents> [--tax <percent>] [--german]",
  'Prints the amount in cents as a decimal total, such as "150" as "1.50".',
  'Adds an optional whole-percent tax rate, such as "--tax 19" for 19%, rounded to the cent.',
  'Formats the total the German way with "--german", such as "123456789" as "1.234.567,89".',
];

const [argument, ...rest] = process.argv.slice(2);
const cents = wholeNumber(argument);
const options = cents === undefined ? undefined : parseOptions(rest);

if (argument === "--help" && rest.length === 0) {
  for (const line of usage) {
    console.log(line);
  }
} else if (cents === undefined || options === undefined) {
  for (const line of usage) {
    console.error(line);
  }
  process.exitCode = 1;
} else {
  console.log(formatTotal(totalWithTax(cents, options.percent), options.german));
}
