import { sumText } from "./src/display-sum.js";

const first = document.querySelector("#first");
const second = document.querySelector("#second");
const result = document.querySelector("#sum");
const swap = document.querySelector("#swap");

/** Shows the sum of both inputs, or a hint while they are incomplete. */
const updateSum = () => {
  const total = sumText(first.value, second.value);
  result.textContent = total === "" ? "Enter two numbers to see their sum." : total;
};

/** Exchanges the text in both inputs, then shows the sum of the new order. */
const swapNumbers = () => {
  const firstValue = first.value;
  first.value = second.value;
  second.value = firstValue;
  updateSum();
};

first.addEventListener("input", updateSum);
second.addEventListener("input", updateSum);
swap.addEventListener("click", swapNumbers);
updateSum();
