import { cubeText, differenceText, powerText, productText, quotientText, remainderText, squareText, sumText } from "./src/display-sum.js";

const first = document.querySelector("#first");
const second = document.querySelector("#second");
const result = document.querySelector("#sum");
const difference = document.querySelector("#difference");
const product = document.querySelector("#product");
const quotient = document.querySelector("#quotient");
const remainder = document.querySelector("#remainder");
const powerResult = document.querySelector("#power-result");
const squareResult = document.querySelector("#square-result");
const cubeResult = document.querySelector("#cube-result");
const swap = document.querySelector("#swap");
const subtract = document.querySelector("#subtract");
const multiply = document.querySelector("#multiply");
const divide = document.querySelector("#divide");
const modulo = document.querySelector("#modulo");
const power = document.querySelector("#power");
const square = document.querySelector("#square");
const cube = document.querySelector("#cube");
const clearButton = document.querySelector("#clear");

const differenceHint = "Enter two numbers to see their difference.";
const productHint = "Enter two numbers to see their product.";
const quotientHint = "Enter two numbers to see their quotient.";
const remainderHint = "Enter two numbers to see their remainder.";
const powerHint = "Enter two numbers to see their power.";
const squareHint = "Enter a number to see its square.";
const cubeHint = "Enter a number to see its cube.";

/** Shows the sum of both inputs, or a hint while they are incomplete, and clears an old difference, product, quotient, remainder, power, square and cube. */
const updateSum = () => {
  const total = sumText(first.value, second.value);
  result.textContent = total === "" ? "Enter two numbers to see their sum." : total;
  difference.textContent = differenceHint;
  product.textContent = productHint;
  quotient.textContent = quotientHint;
  remainder.textContent = remainderHint;
  powerResult.textContent = powerHint;
  squareResult.textContent = squareHint;
  cubeResult.textContent = cubeHint;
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

/** Shows the first input squared, or a hint while it is incomplete or the square is too large. */
const showSquare = () => {
  const value = squareText(first.value);
  squareResult.textContent = value === "" ? squareHint : value;
};

/** Shows the first input cubed, or a hint while it is incomplete or the cube is too large. */
const showCube = () => {
  const value = cubeText(first.value);
  cubeResult.textContent = value === "" ? cubeHint : value;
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
divide.addEventListener("click", showQuotient);
modulo.addEventListener("click", showRemainder);
power.addEventListener("click", showPower);
square.addEventListener("click", showSquare);
cube.addEventListener("click", showCube);
clearButton.addEventListener("click", clearSum);
updateSum();
