import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const cli = fileURLToPath(new URL("../bin/total.js", import.meta.url));

/** Writes lines to a file in a temporary directory for --file tests. */
const amountsDir = mkdtempSync(join(tmpdir(), "total-cli-"));
const amountsFile = (name, lines) => {
  const path = join(amountsDir, name);
  writeFileSync(path, lines);
  return path;
};
process.on("exit", () => rmSync(amountsDir, { recursive: true, force: true }));

/** Runs the command-line tool and captures how it exited. */
const runTotal = (...args) => {
  const { stdout, stderr, status } = spawnSync(process.execPath, [cli, ...args], {
    encoding: "utf8",
  });
  return { stdout, stderr, status };
};

const assertUsage = (result) => {
  assert.equal(result.status, 1);
  assert.equal(result.stdout, "");
  assert.match(result.stderr, /^Usage: .*total\.js <amount-in-cents>/);
  assert.match(result.stderr, /amount in cents/);
  assert.match(result.stderr, /--tax <percent>/);
  assert.doesNotMatch(result.stderr, /NaN/);
};

test("prints usage without an amount", () => {
  assertUsage(runTotal());
});

test("prints usage for an amount that is not a number", () => {
  assertUsage(runTotal("abc"));
  assertUsage(runTotal("1.2.3"));
});

test("prints usage for an empty amount", () => {
  assertUsage(runTotal(""));
});

test("prints usage for a fractional amount", () => {
  assertUsage(runTotal("1.5"));
  assertUsage(runTotal("-0.5"));
  assertUsage(runTotal("2.25"));
});

test("prints the formatted total for several amounts", () => {
  assert.deepEqual(runTotal("150", "200", "50"), { stdout: "4.00\n", stderr: "", status: 0 });
  assert.deepEqual(runTotal("100", "200"), { stdout: "3.00\n", stderr: "", status: 0 });
  assert.deepEqual(runTotal("150", "-200"), { stdout: "-0.50\n", stderr: "", status: 0 });
  assert.deepEqual(runTotal("123456789", "1"), { stdout: "1,234,567.90\n", stderr: "", status: 0 });
  assert.deepEqual(runTotal("150", "200", "--german"), { stdout: "3,50\n", stderr: "", status: 0 });
});

test("adds the tax once on the sum of several amounts", () => {
  assert.deepEqual(runTotal("1000", "999", "--tax", "19"), { stdout: "23.79\n", stderr: "", status: 0 });
  assert.deepEqual(runTotal("1000", "999", "--tax", "19", "--german"), { stdout: "23,79\n", stderr: "", status: 0 });
  assert.deepEqual(runTotal("100", "200", "300", "--tax", "25"), { stdout: "7.50\n", stderr: "", status: 0 });
  assert.deepEqual(runTotal("150", "200", "--tax", "0"), { stdout: "3.50\n", stderr: "", status: 0 });
});

test("keeps the sum of large amounts exact", () => {
  assert.deepEqual(runTotal("9007199254740991", "9007199254740991", "--tax", "1"), {
    stdout: "181,945,424,945,768.02\n",
    stderr: "",
    status: 0,
  });
});

test("prints usage for an amount that is not a whole number among several", () => {
  assertUsage(runTotal("150", "abc"));
  assertUsage(runTotal("150", "1.5"));
  assertUsage(runTotal("1.5", "150"));
  assertUsage(runTotal("150", "--tax", "19", "2.5"));
});

test("prints the formatted total for a number of cents", () => {
  assert.deepEqual(runTotal("150"), { stdout: "1.50\n", stderr: "", status: 0 });
  assert.deepEqual(runTotal("-150"), { stdout: "-1.50\n", stderr: "", status: 0 });
  assert.deepEqual(runTotal("0"), { stdout: "0.00\n", stderr: "", status: 0 });
  assert.deepEqual(runTotal("12345"), { stdout: "123.45\n", stderr: "", status: 0 });
  assert.deepEqual(runTotal("123456789"), { stdout: "1,234,567.89\n", stderr: "", status: 0 });
});

test("prints the formatted total the German way with --german", () => {
  assert.deepEqual(runTotal("150", "--german"), { stdout: "1,50\n", stderr: "", status: 0 });
  assert.deepEqual(runTotal("-150", "--german"), { stdout: "-1,50\n", stderr: "", status: 0 });
  assert.deepEqual(runTotal("0", "--german"), { stdout: "0,00\n", stderr: "", status: 0 });
  assert.deepEqual(runTotal("12345", "--german"), { stdout: "123,45\n", stderr: "", status: 0 });
  assert.deepEqual(runTotal("123456789", "--german"), { stdout: "1.234.567,89\n", stderr: "", status: 0 });
});

test("prints the total with tax the German way with --tax and --german", () => {
  assert.deepEqual(runTotal("1999", "--tax", "19", "--german"), { stdout: "23,79\n", stderr: "", status: 0 });
  assert.deepEqual(runTotal("123456789", "--tax", "19", "--german"), {
    stdout: "1.469.135,79\n",
    stderr: "",
    status: 0,
  });
  assert.deepEqual(runTotal("-1999", "--tax", "19", "--german"), { stdout: "-23,79\n", stderr: "", status: 0 });
  assert.deepEqual(runTotal("150", "--german", "--tax", "25"), { stdout: "1,88\n", stderr: "", status: 0 });
});

test("prints large taxed totals exactly the German way", () => {
  assert.deepEqual(runTotal("9007199254740991", "--tax", "1", "--german"), {
    stdout: "90.972.712.472.884,01\n",
    stderr: "",
    status: 0,
  });
});

test("prints the total with a whole-percent tax rate", () => {
  assert.deepEqual(runTotal("1999", "--tax", "19"), { stdout: "23.79\n", stderr: "", status: 0 });
  assert.deepEqual(runTotal("1000", "--tax", "25"), { stdout: "12.50\n", stderr: "", status: 0 });
  assert.deepEqual(runTotal("1999", "--tax", "100"), { stdout: "39.98\n", stderr: "", status: 0 });
  assert.deepEqual(runTotal("150", "--tax", "0"), { stdout: "1.50\n", stderr: "", status: 0 });
  assert.deepEqual(runTotal("123456789", "--tax", "19"), { stdout: "1,469,135.79\n", stderr: "", status: 0 });
});

test("prints the total with tax for negative amounts", () => {
  assert.deepEqual(runTotal("-150", "--tax", "19"), { stdout: "-1.79\n", stderr: "", status: 0 });
  assert.deepEqual(runTotal("-1999", "--tax", "19"), { stdout: "-23.79\n", stderr: "", status: 0 });
});

test("rounds half a cent away from zero", () => {
  assert.deepEqual(runTotal("50", "--tax", "19"), { stdout: "0.60\n", stderr: "", status: 0 });
  assert.deepEqual(runTotal("5", "--tax", "19"), { stdout: "0.06\n", stderr: "", status: 0 });
});

test("prints large taxed totals exactly", () => {
  assert.deepEqual(runTotal("9007199254740991", "--tax", "1"), {
    stdout: "90,972,712,472,884.01\n",
    stderr: "",
    status: 0,
  });
  assert.deepEqual(runTotal("-9007199254740991", "--tax", "1"), {
    stdout: "-90,972,712,472,884.01\n",
    stderr: "",
    status: 0,
  });
});

test("prints absurd tax rates as a decimal total", () => {
  for (const amount of ["150", "-150"]) {
    const result = runTotal(amount, "--tax", "1e300");
    assert.equal(result.status, 0);
    assert.equal(result.stderr, "");
    assert.match(result.stdout, /^-?\d{1,3}(,\d{3})*\.\d{2}\n$/);
  }
  const longRate = runTotal("150", "--tax", "999999999999999999999");
  assert.equal(longRate.status, 0);
  assert.equal(longRate.stderr, "");
  assert.match(longRate.stdout, /^\d{1,3}(,\d{3})*\.\d{2}\n$/);
});

test("prints usage for a missing or invalid tax rate", () => {
  assertUsage(runTotal("150", "--tax"));
  assertUsage(runTotal("150", "--tax", "abc"));
  assertUsage(runTotal("150", "--tax", ""));
  assertUsage(runTotal("150", "--tax", "7.5"));
  assertUsage(runTotal("150", "--tax", "-19"));
  assertUsage(runTotal("150", "--tax=19"));
  assertUsage(runTotal("150", "--tax", "19", "extra"));
  assertUsage(runTotal("150", "foo"));
  assertUsage(runTotal("--tax", "19"));
  assertUsage(runTotal("--german"));
  assertUsage(runTotal("150", "--tax", "19", "--tax", "5"));
  assertUsage(runTotal("150", "--tax", "0", "--tax", "25"));
  assertUsage(runTotal("150", "--german", "extra"));
  assertUsage(runTotal("150", "--german", "--tax"));
  assertUsage(runTotal("150", "--german", "--tax", "abc"));
});

test("reads amounts from a file with one amount per line", () => {
  const file = amountsFile("amounts.txt", "150\n200\n50\n");
  assert.deepEqual(runTotal("--file", file), { stdout: "4.00\n", stderr: "", status: 0 });
});

test("skips blank lines in an amounts file", () => {
  const file = amountsFile("blanks.txt", "\n150\n   \n200\n\n\n50\n");
  assert.deepEqual(runTotal("--file", file), { stdout: "4.00\n", stderr: "", status: 0 });
});

test("adds file amounts to the ones on the command line", () => {
  const file = amountsFile("more.txt", "50\n-100\n");
  assert.deepEqual(runTotal("150", "--file", file, "200"), { stdout: "3.00\n", stderr: "", status: 0 });
});

test("applies --tax and --german to amounts from a file", () => {
  const file = amountsFile("taxed.txt", "1000\n999\n");
  assert.deepEqual(runTotal("--file", file, "--tax", "19"), { stdout: "23.79\n", stderr: "", status: 0 });
  assert.deepEqual(runTotal("--file", file, "--tax", "19", "--german"), {
    stdout: "23,79\n",
    stderr: "",
    status: 0,
  });
});

test("reads amounts from more than one file", () => {
  const first = amountsFile("first.txt", "100\n");
  const second = amountsFile("second.txt", "200\n50\n");
  assert.deepEqual(runTotal("--file", first, "--file", second), { stdout: "3.50\n", stderr: "", status: 0 });
});

test("reports a malformed line instead of miscounting it", () => {
  const file = amountsFile("malformed.txt", "150\nabc\n200\n");
  const { stdout, stderr, status } = runTotal("--file", file);
  assert.equal(status, 1);
  assert.equal(stdout, "");
  assert.match(stderr, /line 2/);
  assert.match(stderr, /abc/);
  assert.match(stderr, /^bin\/total\.js: /);
  assert.match(stderr, /Usage: .*total\.js <amount-in-cents>/);
});

test("reports a fractional line in an amounts file", () => {
  const file = amountsFile("fractional.txt", "150\n1.5\n");
  const { stdout, stderr, status } = runTotal("--file", file);
  assert.equal(status, 1);
  assert.equal(stdout, "");
  assert.match(stderr, /line 2/);
});

test("reports an amounts file that cannot be read", () => {
  const missing = join(amountsDir, "missing.txt");
  const { stdout, stderr, status } = runTotal("--file", missing);
  assert.equal(status, 1);
  assert.equal(stdout, "");
  assert.match(stderr, /cannot read/);
  assert.match(stderr, /missing\.txt/);
  assert.match(stderr, /Usage: .*total\.js <amount-in-cents>/);
});

test("prints usage for --file without a path or with no amounts", () => {
  assertUsage(runTotal("--file"));
  const empty = amountsFile("empty.txt", "\n  \n");
  assertUsage(runTotal("--file", empty));
});
