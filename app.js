import { differenceText, powerText, productText, quotientText, remainderText, sumText } from "./src/display-sum.js";

const first = document.querySelector("#first");
const second = document.querySelector("#second");
const result = document.querySelector("#sum");
const difference = document.querySelector("#difference");
const product = document.querySelector("#product");
const quotient = document.querySelector("#quotient");
const remainder = document.querySelector("#remainder");
const powerResult = document.querySelector("#power-result");
const swap = document.querySelector("#swap");
const subtract = document.querySelector("#subtract");
const multiply = document.querySelector("#multiply");
const divide = document.querySelector("#divide");
const modulo = document.querySelector("#modulo");
const power = document.querySelector("#power");
const clearButton = document.querySelector("#clear");
const themeButton = document.querySelector("#theme");
const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
const themeKey = "sum-page-theme";

/** Reads the saved light/dark override, or null when the page should follow the system setting. */
const readSavedTheme = () => {
  try {
    const saved = localStorage.getItem(themeKey);
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    return null;
  }
};

let savedTheme = readSavedTheme();

const differenceHint = "Enter two numbers to see their difference.";
const productHint = "Enter two numbers to see their product.";
const quotientHint = "Enter two numbers to see their quotient.";
const remainderHint = "Enter two numbers to see their remainder.";
const powerHint = "Enter two numbers to see their power.";

/** Shows the sum of both inputs, or a hint while they are incomplete, and clears an old difference, product, quotient, remainder and power. */
const updateSum = () => {
  const total = sumText(first.value, second.value);
  result.textContent = total === "" ? "Enter two numbers to see their sum." : total;
  difference.textContent = differenceHint;
  product.textContent = productHint;
  quotient.textContent = quotientHint;
  remainder.textContent = remainderHint;
  powerResult.textContent = powerHint;
};

/** Shows the first input minus the second, or a hint while they are incomplete. */
const showDifference = () => {
  const value = differenceText(first.value, second.value);
  difference.textContent = value === "" ? differenceHint : value;
};

/** Shows the first input times the second, or a hint while they are incomplete. */
const showProduct = () => {
  const value = productText(first.value, second.value);
  product.textContent = value === "" ? productHint : value;
};

/** Shows the first input divided by the second, or a hint while they are incomplete. */
const showQuotient = () => {
  const value = quotientText(first.value, second.value);
  quotient.textContent = value === "" ? quotientHint : value;
};

/** Shows the remainder of the first input divided by the second, or a hint while they are incomplete. */
const showRemainder = () => {
  const value = remainderText(first.value, second.value);
  remainder.textContent = value === "" ? remainderHint : value;
};

/** Shows the first input raised to the power of the second, or a hint while they are incomplete or the power is undefined. */
const showPower = () => {
  const value = powerText(first.value, second.value);
  powerResult.textContent = value === "" ? powerHint : value;
};

/** Exchanges the text in both inputs, then shows the sum of the new order. */
const swapNumbers = () => {
  const firstValue = first.value;
  first.value = second.value;
  second.value = firstValue;
  updateSum();
};

/** Empties both inputs and the results, showing the hints again. */
const clearSum = () => {
  first.value = "";
  second.value = "";
  updateSum();
};

/** Applies the saved override, or follows the system color scheme when there is none. */
const applyTheme = () => {
  if (savedTheme === null) {
    delete document.documentElement.dataset.theme;
  } else {
    document.documentElement.dataset.theme = savedTheme;
  }
  const isDark = (savedTheme ?? (darkQuery.matches ? "dark" : "light")) === "dark";
  themeButton.setAttribute("aria-pressed", String(isDark));
};

/** Switches between light and dark, remembering the choice for later visits. */
const toggleTheme = () => {
  const isDark = (savedTheme ?? (darkQuery.matches ? "dark" : "light")) === "dark";
  savedTheme = isDark ? "light" : "dark";
  try {
    localStorage.setItem(themeKey, savedTheme);
  } catch {
    // The theme still changes for this visit when storage is unavailable.
  }
  applyTheme();
};

first.addEventListener("input", updateSum);
second.addEventListener("input", updateSum);
swap.addEventListener("click", swapNumbers);
subtract.addEventListener("click", showDifference);
multiply.addEventListener("click", showProduct);
divide.addEventListener("click", showQuotient);
modulo.addEventListener("click", showRemainder);
power.addEventListener("click", showPower);
clearButton.addEventListener("click", clearSum);
themeButton.addEventListener("click", toggleTheme);
darkQuery.addEventListener("change", applyTheme);
applyTheme();
updateSum();
