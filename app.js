import { differenceText, quotientText, sumText } from "./src/display-sum.js";

const first = document.querySelector("#first");
const second = document.querySelector("#second");
const result = document.querySelector("#sum");
const difference = document.querySelector("#difference");
const quotient = document.querySelector("#quotient");
const swap = document.querySelector("#swap");
const subtract = document.querySelector("#subtract");
const divide = document.querySelector("#divide");
const clearButton = document.querySelector("#clear");

const differenceHint = "Enter two numbers to see their difference.";
const quotientHint = "Enter two numbers to see their quotient.";

/** Shows the sum of both inputs, or a hint while they are incomplete, and clears an old difference and quotient. */
const updateSum = () => {
  const total = sumText(first.value, second.value);
  result.textContent = total === "" ? "Enter two numbers to see their sum." : total;
  difference.textContent = differenceHint;
  quotient.textContent = quotientHint;
};

/** Shows the first input minus the second, or a hint while they are incomplete. */
const showDifference = () => {
  const value = differenceText(first.value, second.value);
  difference.textContent = value === "" ? differenceHint : value;
};

/** Shows the first input divided by the second, or a hint while they are incomplete. */
const showQuotient = () => {
  const value = quotientText(first.value, second.value);
  quotient.textContent = value === "" ? quotientHint : value;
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
divide.addEventListener("click", showQuotient);
clearButton.addEventListener("click", clearSum);
updateSum();
