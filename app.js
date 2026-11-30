import { differenceText, productText, sumText } from "./src/display-sum.js";

const first = document.querySelector("#first");
const second = document.querySelector("#second");
const result = document.querySelector("#sum");
const difference = document.querySelector("#difference");
const product = document.querySelector("#product");
const swap = document.querySelector("#swap");
const subtract = document.querySelector("#subtract");
const multiply = document.querySelector("#multiply");
const clearButton = document.querySelector("#clear");

const differenceHint = "Enter two numbers to see their difference.";
const productHint = "Enter two numbers to see their product.";

/** Shows the sum of both inputs, or a hint while they are incomplete, and clears an old difference and product. */
const updateSum = () => {
  const total = sumText(first.value, second.value);
  result.textContent = total === "" ? "Enter two numbers to see their sum." : total;
  difference.textContent = differenceHint;
  product.textContent = productHint;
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

first.addEventListener("input", updateSum);
second.addEventListener("input", updateSum);
swap.addEventListener("click", swapNumbers);
subtract.addEventListener("click", showDifference);
multiply.addEventListener("click", showProduct);
clearButton.addEventListener("click", clearSum);
updateSum();
