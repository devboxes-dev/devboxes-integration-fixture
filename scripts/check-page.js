import assert from "node:assert/strict";
import { chromium } from "playwright";
import { startServer } from "../server.js";

/** Values to type into the fields, with the sum the page should show for them. */
const cases = [
  ["2", "3", "5"],
  ["2.5", "-1", "1.5"],
  ["0.1", "0.2", "0.3"],
  ["-4", "-6", "-10"],
];

const { server, url } = await startServer({ port: 0 });
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH || undefined });
  const page = await browser.newPage();
  const problems = [];
  page.on("pageerror", (error) => problems.push(String(error)));
  page.on("console", (message) => {
    if (message.type() === "error") problems.push(message.text());
  });

  await page.goto(url);
  const first = page.locator("#first");
  const second = page.locator("#second");
  const sum = page.locator("#sum");

  for (const [left, right, expected] of cases) {
    await first.fill(left);
    await second.fill(right);
    assert.equal(await sum.textContent(), expected, `${left} + ${right}`);
    console.log(`${left} + ${right} = ${expected}`);
  }

  const swap = page.locator("#swap");
  assert.equal(await swap.textContent(), "Swap");
  await first.fill("2.5");
  await second.fill("-1");
  await swap.click();
  assert.equal(await first.inputValue(), "-1", "swap moves the second number first");
  assert.equal(await second.inputValue(), "2.5", "swap moves the first number second");
  assert.equal(await sum.textContent(), "1.5", "the sum is still shown after swapping");
  await swap.click();
  assert.equal(await first.inputValue(), "2.5", "swapping again restores the order");
  assert.equal(await second.inputValue(), "-1");
  console.log("swap passed");

  await first.fill("");
  assert.match(await sum.textContent(), /Enter two numbers/);
  await swap.click();
  assert.equal(await first.inputValue(), "-1", "swap still works with a blank field");
  assert.equal(await second.inputValue(), "");
  assert.match(await sum.textContent(), /Enter two numbers/, "a blank field still shows the hint");

  await first.fill("7");
  await second.fill("8");
  assert.equal(await sum.textContent(), "15");
  await page.getByRole("button", { name: "Clear" }).click();
  assert.equal(await first.inputValue(), "");
  assert.equal(await second.inputValue(), "");
  assert.match(await sum.textContent(), /Enter two numbers/);
  console.log("Clear empties both inputs and the result.");

  const difference = page.locator("#difference");
  const subtract = page.locator("#subtract");
  assert.equal(await subtract.textContent(), "Subtract");
  for (const [left, right, expected] of [
    ["7", "3", "4"],
    ["3", "7", "-4"],
    ["2.5", "-1", "3.5"],
    ["0.3", "0.1", "0.2"],
    ["-4", "-6", "2"],
  ]) {
    await first.fill(left);
    await second.fill(right);
    await subtract.click();
    assert.equal(await difference.textContent(), expected, `${left} - ${right}`);
    console.log(`${left} - ${right} = ${expected}`);
  }

  await first.fill("7");
  await second.fill("3");
  await subtract.click();
  assert.equal(await difference.textContent(), "4");
  await swap.click();
  await subtract.click();
  assert.equal(await difference.textContent(), "-4", "swapping changes the sign of the difference");
  console.log("Subtract shows the first number minus the second.");

  await first.fill("");
  await subtract.click();
  assert.match(await difference.textContent(), /Enter two numbers/, "a blank field shows the hint");
  await first.fill("7");
  await second.fill("8");
  await subtract.click();
  assert.equal(await difference.textContent(), "-1");
  await page.getByRole("button", { name: "Clear" }).click();
  assert.match(await difference.textContent(), /Enter two numbers/, "Clear resets the difference");
  console.log("Clear resets the difference.");

  const product = page.locator("#product");
  const multiply = page.locator("#multiply");
  assert.equal(await multiply.textContent(), "Multiply");
  for (const [left, right, expected] of [
    ["7", "3", "21"],
    ["3", "7", "21"],
    ["2.5", "-1", "-2.5"],
    ["0.1", "0.2", "0.02"],
    ["-4", "-6", "24"],
    ["0", "5", "0"],
  ]) {
    await first.fill(left);
    await second.fill(right);
    await multiply.click();
    assert.equal(await product.textContent(), expected, `${left} x ${right}`);
    console.log(`${left} x ${right} = ${expected}`);
  }

  await first.fill("7");
  await second.fill("3");
  await multiply.click();
  assert.equal(await product.textContent(), "21");
  assert.equal(await sum.textContent(), "10", "the sum is still shown after multiplying");
  assert.match(await difference.textContent(), /Enter two numbers/, "multiplying leaves the difference alone");
  console.log("Multiply shows the first number times the second.");

  await first.fill("");
  await multiply.click();
  assert.match(await product.textContent(), /Enter two numbers/, "a blank field shows the hint");
  await first.fill("7");
  await second.fill("8");
  await multiply.click();
  assert.equal(await product.textContent(), "56");
  await page.getByRole("button", { name: "Clear" }).click();
  assert.match(await product.textContent(), /Enter two numbers/, "Clear resets the product");
  console.log("Clear resets the product.");

  const quotient = page.locator("#quotient");
  const divide = page.locator("#divide");
  assert.equal(await divide.textContent(), "Divide");
  for (const [left, right, expected] of [
    ["7", "2", "3.5"],
    ["1", "4", "0.25"],
    ["2.5", "-1", "-2.5"],
    ["0.3", "0.1", "3"],
    ["-6", "-3", "2"],
    ["0", "5", "0"],
  ]) {
    await first.fill(left);
    await second.fill(right);
    await divide.click();
    assert.equal(await quotient.textContent(), expected, `${left} / ${right}`);
    console.log(`${left} / ${right} = ${expected}`);
  }

  await first.fill("7");
  await second.fill("0");
  await divide.click();
  assert.match(await quotient.textContent(), /Enter two numbers/, "dividing by zero shows the hint");
  console.log("Dividing by zero shows the hint.");

  await first.fill("7");
  await second.fill("2");
  await divide.click();
  assert.equal(await quotient.textContent(), "3.5");
  await swap.click();
  await divide.click();
  assert.equal(await quotient.textContent(), "0.2857142857142857", "swapping changes the quotient");
  console.log("Divide shows the first number divided by the second.");

  await first.fill("8");
  assert.match(await quotient.textContent(), /Enter two numbers/, "editing a field resets the quotient");
  await first.fill("7");
  await second.fill("8");
  await divide.click();
  assert.equal(await quotient.textContent(), "0.875");
  await page.getByRole("button", { name: "Clear" }).click();
  assert.match(await quotient.textContent(), /Enter two numbers/, "Clear resets the quotient");
  console.log("Clear resets the quotient.");

  const remainder = page.locator("#remainder");
  const modulo = page.locator("#modulo");
  assert.equal(await modulo.textContent(), "Modulo");
  for (const [left, right, expected] of [
    ["7", "3", "1"],
    ["10", "5", "0"],
    ["7.5", "2", "1.5"],
    ["-7", "3", "-1"],
    ["0.3", "0.2", "0.1"],
  ]) {
    await first.fill(left);
    await second.fill(right);
    await modulo.click();
    assert.equal(await remainder.textContent(), expected, `${left} % ${right}`);
    console.log(`${left} % ${right} = ${expected}`);
  }

  await first.fill("7");
  await second.fill("3");
  await modulo.click();
  assert.equal(await remainder.textContent(), "1");
  await swap.click();
  await modulo.click();
  assert.equal(await remainder.textContent(), "3", "swapping changes the remainder");
  console.log("Modulo shows the remainder of the first number divided by the second.");

  await first.fill("7");
  await second.fill("0");
  await modulo.click();
  assert.match(await remainder.textContent(), /Enter two numbers/, "dividing by zero shows the hint");
  console.log("Modulo with zero shows the hint.");

  await first.fill("8");
  await second.fill("3");
  await modulo.click();
  assert.equal(await remainder.textContent(), "2");
  await first.fill("9");
  assert.match(await remainder.textContent(), /Enter two numbers/, "editing a field resets the remainder");
  await first.fill("7");
  await second.fill("8");
  await modulo.click();
  assert.equal(await remainder.textContent(), "7");
  await page.getByRole("button", { name: "Clear" }).click();
  assert.match(await remainder.textContent(), /Enter two numbers/, "Clear resets the remainder");
  console.log("Clear resets the remainder.");

  const powerResult = page.locator("#power-result");
  const power = page.locator("#power");
  assert.equal(await power.textContent(), "Power");
  for (const [left, right, expected] of [
    ["2", "3", "8"],
    ["2.5", "2", "6.25"],
    ["5", "0", "1"],
    ["2", "-1", "0.5"],
    ["-2", "3", "-8"],
    ["-2", "2", "4"],
    ["0", "5", "0"],
    ["0", "0", "1"],
    ["1.1", "2", "1.21"],
  ]) {
    await first.fill(left);
    await second.fill(right);
    await power.click();
    assert.equal(await powerResult.textContent(), expected, `${left} ^ ${right}`);
    console.log(`${left} ^ ${right} = ${expected}`);
  }

  await first.fill("2");
  await second.fill("3");
  await power.click();
  assert.equal(await powerResult.textContent(), "8");
  await swap.click();
  await power.click();
  assert.equal(await powerResult.textContent(), "9", "swapping changes the power");
  console.log("Power shows the first number raised to the second.");

  await first.fill("");
  await power.click();
  assert.match(await powerResult.textContent(), /Enter two numbers/, "a blank field shows the hint");
  await first.fill("8");
  await second.fill("2");
  assert.match(await powerResult.textContent(), /Enter two numbers/, "editing a field resets the power");
  await power.click();
  assert.equal(await powerResult.textContent(), "64");
  await page.getByRole("button", { name: "Clear" }).click();
  assert.match(await powerResult.textContent(), /Enter two numbers/, "Clear resets the power");
  console.log("Clear resets the power.");

  const squareResult = page.locator("#square-result");
  const square = page.locator("#square");
  assert.equal(await square.textContent(), "Square");
  for (const [value, expected] of [
    ["2", "4"],
    ["2.5", "6.25"],
    ["-3", "9"],
    ["0", "0"],
    ["0.5", "0.25"],
  ]) {
    await first.fill(value);
    await second.fill("");
    await square.click();
    assert.equal(await squareResult.textContent(), expected, `${value} squared`);
    console.log(`${value} squared = ${expected}`);
  }

  await first.fill("4");
  await second.fill("3");
  await square.click();
  assert.equal(await squareResult.textContent(), "16", "the second number does not change the square");
  console.log("Square shows the first number squared.");

  await first.fill("2");
  await second.fill("3");
  await square.click();
  assert.equal(await squareResult.textContent(), "4");
  await swap.click();
  await square.click();
  assert.equal(await squareResult.textContent(), "9", "swapping squares the new first number");
  console.log("Swapping changes the number that is squared.");

  await first.fill("");
  await square.click();
  assert.match(await squareResult.textContent(), /Enter a number/, "a blank first field shows the hint");
  await first.fill("8");
  await second.fill("2");
  await square.click();
  assert.equal(await squareResult.textContent(), "64");
  await second.fill("3");
  assert.match(await squareResult.textContent(), /Enter a number/, "editing a field resets the square");
  await square.click();
  assert.equal(await squareResult.textContent(), "64", "the second number does not affect the square");
  await page.getByRole("button", { name: "Clear" }).click();
  assert.match(await squareResult.textContent(), /Enter a number/, "Clear resets the square");
  console.log("Clear resets the square.");

  const cubeResult = page.locator("#cube-result");
  const cube = page.locator("#cube");
  assert.equal(await cube.textContent(), "Cube");
  for (const [value, expected] of [
    ["2", "8"],
    ["2.5", "15.625"],
    ["-3", "-27"],
    ["0", "0"],
    ["0.5", "0.125"],
  ]) {
    await first.fill(value);
    await second.fill("");
    await cube.click();
    assert.equal(await cubeResult.textContent(), expected, `${value} cubed`);
    console.log(`${value} cubed = ${expected}`);
  }

  await first.fill("4");
  await second.fill("3");
  await cube.click();
  assert.equal(await cubeResult.textContent(), "64", "the second number does not change the cube");
  console.log("Cube shows the first number cubed.");

  await first.fill("2");
  await second.fill("3");
  await cube.click();
  assert.equal(await cubeResult.textContent(), "8");
  await swap.click();
  await cube.click();
  assert.equal(await cubeResult.textContent(), "27", "swapping cubes the new first number");
  console.log("Swapping changes the number that is cubed.");

  await first.fill("");
  await cube.click();
  assert.match(await cubeResult.textContent(), /Enter a number/, "a blank first field shows the hint");
  await first.fill("8");
  await second.fill("2");
  await cube.click();
  assert.equal(await cubeResult.textContent(), "512");
  await second.fill("3");
  assert.match(await cubeResult.textContent(), /Enter a number/, "editing a field resets the cube");
  await cube.click();
  assert.equal(await cubeResult.textContent(), "512", "the second number does not affect the cube");
  await page.getByRole("button", { name: "Clear" }).click();
  assert.match(await cubeResult.textContent(), /Enter a number/, "Clear resets the cube");
  console.log("Clear resets the cube.");

  assert.deepEqual(problems, [], "the page logged errors");
  console.log("Browser check passed.");
} finally {
  await browser?.close();
  await new Promise((resolve) => server.close(resolve));
}
