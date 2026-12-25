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

/** Reads the amounts to total from a file, one per line, or undefined when a line is invalid. */
const readAmounts = (path) => {
  let text;
  try {
    text = readFileSync(path, "utf8");
  } catch {
    return undefined;
  }
  const lines = text.split(/\r?\n/);
  while (lines.length > 0 && lines[lines.length - 1].trim() === "") {
    lines.pop();
  }
  const amounts = [];
  for (const line of lines) {
    const cents = wholeNumber(line);
    if (cents === undefined) {
      return undefined;
    }
    amounts.push(cents);
  }
  return amounts;
};

/** Reads the arguments into the amount, file path and optional tax rate, or undefined when malformed. */
const parseArguments = (args) => {
  let amount;
  let file;
  let percent;
  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (arg === "--tax") {
      if (percent !== undefined) {
        return undefined;
      }
      const rate = wholeNumber(args[index + 1]);
      if (rate === undefined || rate < 0) {
        return undefined;
      }
      percent = rate;
      index += 1;
    } else if (arg === "--file") {
      if (file !== undefined) {
        return undefined;
      }
      const path = args[index + 1];
      if (path === undefined || path === "") {
        return undefined;
      }
      file = path;
      index += 1;
    } else {
      if (amount !== undefined) {
        return undefined;
      }
      amount = arg;
    }
  }
  if (file !== undefined && amount !== undefined) {
    return undefined;
  }
  if (file === undefined && amount === undefined) {
    return undefined;
  }
  return { amount, file, percent: percent ?? 0 };
};

const parsed = parseArguments(process.argv.slice(2));
let amounts;
if (parsed !== undefined) {
  if (parsed.file !== undefined) {
    amounts = readAmounts(parsed.file);
  } else {
    const cents = wholeNumber(parsed.amount);
    amounts = cents === undefined ? undefined : [cents];
  }
}

if (parsed === undefined || amounts === undefined) {
  console.error("Usage: bin/total.js <amount-in-cents> [--tax <percent>]");
  console.error("       bin/total.js --file <path> [--tax <percent>]");
  console.error('Prints the amount in cents as a decimal total, such as "150" as "1.50".');
  console.error('Adds an optional whole-percent tax rate, such as "--tax 19" for 19%, rounded to the cent.');
  console.error("Reads amounts from a file with --file, one per line, and prints each total then their sum.");
  process.exitCode = 1;
} else {
  let sum = 0n;
  for (const cents of amounts) {
    const total = totalWithTax(cents, parsed.percent);
    console.log(formatTotal(total));
    sum += BigInt(total);
  }
  if (parsed.file !== undefined) {
    console.log(formatTotal(sum));
  }
}
