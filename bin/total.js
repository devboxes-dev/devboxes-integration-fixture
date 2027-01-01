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
 * Reads the amounts and the options between them: every whole number is an amount in cents,
 * "--tax" takes a whole, non-negative percent and "--german" formats the total the German way.
 * Returns { amounts, percent, german }, or undefined when the arguments are malformed.
 */
const parseArguments = (args) => {
  const options = { amounts: [], percent: 0, german: false, taxSeen: false };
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
      const cents = wholeNumber(flag);
      if (cents === undefined) {
        return undefined;
      }
      options.amounts.push(cents);
    }
  }
  return options;
};

const options = parseArguments(process.argv.slice(2));

if (options === undefined || options.amounts.length === 0) {
  console.error("Usage: bin/total.js <amount-in-cents>... [--tax <percent>] [--german]");
  console.error('Prints the sum of each amount in cents as a decimal total, such as "150 200 50" as "4.00".');
  console.error('Adds an optional whole-percent tax rate on the sum, such as "--tax 19" for 19%, rounded to the cent, and prints the tax on a line under the total.');
  console.error('Formats the total the German way with "--german", such as "123456789" as "1.234.567,89".');
  process.exitCode = 1;
} else {
  const cents = options.amounts.reduce((sum, amount) => sum + BigInt(amount), 0n);
  const total = totalWithTax(cents, options.percent);
  console.log(formatTotal(total, options.german));
  if (options.taxSeen) {
    const tax = (typeof total === "bigint" ? total : BigInt(total)) - cents;
    console.log(formatTotal(tax, options.german));
  }
}
