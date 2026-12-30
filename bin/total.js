#!/usr/bin/env node
import { readFileSync } from "node:fs";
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
 * Reads the amounts in cents from a file that holds one amount per line, skipping blank
 * lines. Throws an error naming the file and the line when the file cannot be read or a
 * line is not a whole number of cents, so a bad line is never silently miscounted.
 */
const readAmountsFile = (path) => {
  let text;
  try {
    text = readFileSync(path, "utf8");
  } catch (error) {
    throw new Error(`cannot read "${path}": ${error.message}`);
  }
  const amounts = [];
  text.split("\n").forEach((line, index) => {
    const trimmed = line.trim();
    if (trimmed !== "") {
      const cents = wholeNumber(trimmed);
      if (cents === undefined) {
        throw new Error(`"${path}", line ${index + 1}, is not a whole number of cents: "${trimmed}"`);
      }
      amounts.push(cents);
    }
  });
  return amounts;
};

/**
 * Reads the amounts and the options between them: every whole number is an amount in cents,
 * "--file" reads more amounts from a file that holds one amount per line, "--tax" takes a
 * whole, non-negative percent and "--german" formats the total the German way.
 * Returns { amounts, files, percent, german }, or undefined when the arguments are malformed.
 */
const parseArguments = (args) => {
  const options = { amounts: [], files: [], percent: 0, german: false, taxSeen: false };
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
    } else if (flag === "--file") {
      const path = rest.shift();
      if (path === undefined) {
        return undefined;
      }
      options.files.push(path);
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

let fileError;
if (options !== undefined) {
  for (const path of options.files) {
    try {
      options.amounts.push(...readAmountsFile(path));
    } catch (error) {
      fileError = error.message;
      break;
    }
  }
}

if (options === undefined || fileError !== undefined || options.amounts.length === 0) {
  if (fileError !== undefined) {
    console.error(`bin/total.js: ${fileError}`);
  }
  console.error("Usage: bin/total.js <amount-in-cents>... [--file <path>] [--tax <percent>] [--german]");
  console.error('Prints the sum of each amount in cents as a decimal total, such as "150 200 50" as "4.00".');
  console.error('Reads more amounts from a text file with one amount in cents per line with "--file <path>", skipping blank lines.');
  console.error('Adds an optional whole-percent tax rate on the sum, such as "--tax 19" for 19%, rounded to the cent.');
  console.error('Formats the total the German way with "--german", such as "123456789" as "1.234.567,89".');
  process.exitCode = 1;
} else {
  const cents = options.amounts.reduce((sum, amount) => sum + BigInt(amount), 0n);
  console.log(formatTotal(totalWithTax(cents, options.percent), options.german));
}
