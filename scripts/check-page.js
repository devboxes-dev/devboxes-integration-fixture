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

  const theme = page.locator("#theme");
  const colors = () =>
    page.evaluate(() => ({
      bodyBackground: getComputedStyle(document.body).backgroundColor,
      bodyColor: getComputedStyle(document.body).color,
      mainBackground: getComputedStyle(document.querySelector("main")).backgroundColor,
      inputBackground: getComputedStyle(document.querySelector("#first")).backgroundColor,
      buttonBackground: getComputedStyle(document.querySelector("#clear")).backgroundColor,
    }));
  const lightColors = {
    bodyBackground: "rgb(244, 245, 247)",
    bodyColor: "rgb(31, 41, 51)",
    mainBackground: "rgb(255, 255, 255)",
    inputBackground: "rgb(255, 255, 255)",
    buttonBackground: "rgb(255, 255, 255)",
  };
  const darkColors = {
    bodyBackground: "rgb(15, 23, 32)",
    bodyColor: "rgb(230, 237, 243)",
    mainBackground: "rgb(24, 34, 46)",
    inputBackground: "rgb(16, 25, 35)",
    buttonBackground: "rgb(34, 46, 60)",
  };

  const waitForBodyBackground = (color) =>
    page.waitForFunction((expected) => getComputedStyle(document.body).backgroundColor === expected, color);
  const waitForTheme = (pressed, background) =>
    page.waitForFunction(
      ({ expectedPressed, expectedBackground }) =>
        document.querySelector("#theme").getAttribute("aria-pressed") === expectedPressed &&
        getComputedStyle(document.body).backgroundColor === expectedBackground,
      { expectedPressed: String(pressed), expectedBackground: background },
    );
  assert.equal(await theme.textContent(), "Dark mode");
  assert.equal(await theme.getAttribute("aria-pressed"), "false", "light mode starts unpressed");
  await page.mouse.move(0, 0);
  assert.deepEqual(await colors(), lightColors, "light mode keeps its colors");

  await theme.click();
  assert.equal(await theme.getAttribute("aria-pressed"), "true", "the toggle switches to dark mode");
  assert.deepEqual(await colors(), darkColors, "dark mode uses dark surfaces and light text");
  await first.fill("2");
  await second.fill("3");
  assert.equal(await sum.textContent(), "5", "calculations still work in dark mode");

  await page.reload();
  assert.equal(await theme.getAttribute("aria-pressed"), "true", "dark mode is remembered");
  assert.deepEqual(await colors(), darkColors, "the remembered dark choice stays active");

  await theme.click();
  assert.equal(await theme.getAttribute("aria-pressed"), "false", "the toggle switches back to light mode");
  assert.deepEqual(await colors(), lightColors, "the explicit light choice uses light colors");

  await page.evaluate(() => localStorage.removeItem("sum-page-theme"));
  await page.reload();
  assert.equal(await theme.getAttribute("aria-pressed"), "false", "with no saved choice the system light setting is used");
  await page.emulateMedia({ colorScheme: "dark" });
  await waitForTheme(true, darkColors.bodyBackground);
  assert.equal(await theme.getAttribute("aria-pressed"), "true", "the system dark setting activates dark mode");
  assert.deepEqual(await colors(), darkColors, "the system dark setting applies dark colors");
  await page.emulateMedia({ colorScheme: "light" });
  await waitForTheme(false, lightColors.bodyBackground);
  assert.equal(await theme.getAttribute("aria-pressed"), "false", "the page follows live system color changes");
  assert.deepEqual(await colors(), lightColors, "live system light changes restore light colors");

  await page.emulateMedia({ colorScheme: "dark" });
  await waitForTheme(true, darkColors.bodyBackground);
  await page.emulateMedia({ media: "print" });
  await waitForBodyBackground(lightColors.bodyBackground);
  assert.deepEqual(await colors(), lightColors, "printing uses light colors even in dark mode");
  await page.emulateMedia({ media: "screen" });
  await waitForBodyBackground(darkColors.bodyBackground);
  assert.deepEqual(await colors(), darkColors, "the screen keeps dark colors after printing");
  await page.emulateMedia({ colorScheme: "light" });
  await waitForBodyBackground(lightColors.bodyBackground);
  console.log("Dark mode follows the system setting, toggles, persists, and prints in light colors.");

  assert.deepEqual(problems, [], "the page logged errors");
  console.log("Browser check passed.");
} finally {
  await browser?.close();
  await new Promise((resolve) => server.close(resolve));
}
