import { test } from "node:test";
import assert from "node:assert/strict";
import { cubeText, differenceText, formatSum, powerText, productText, quotientText, remainderText, squareText, sumText } from "../src/display-sum.js";

test("formatSum hides floating-point noise", () => {
  assert.equal(formatSum(0.1 + 0.2), "0.3");
  assert.equal(formatSum(3), "3");
  assert.equal(formatSum(-1), "-1");
  assert.equal(formatSum(0), "0");
});

test("sumText adds two numeric inputs", () => {
  assert.equal(sumText("2", "3"), "5");
  assert.equal(sumText("2.5", "0.5"), "3");
  assert.equal(sumText("-2", "3"), "1");
  assert.equal(sumText(" 2 ", "3"), "5");
  assert.equal(sumText("0.1", "0.2"), "0.3");
});

test("formatSum keeps sums with more than 15 significant digits", () => {
  assert.equal(formatSum(1234567890123456), "1234567890123456");
  assert.equal(formatSum(9007199254740992), "9007199254740992");
  assert.equal(formatSum(123456789012345.6), "123456789012345.6");
  assert.equal(formatSum(0.1234567890123456), "0.1234567890123456");
});

test("sumText keeps exact sums with more than 15 significant digits", () => {
  assert.equal(sumText("1234567890123456", "0"), "1234567890123456");
  assert.equal(sumText("9007199254740992", "0"), "9007199254740992");
  assert.equal(sumText("123456789012345.6", "0"), "123456789012345.6");
  assert.equal(sumText("0.1234567890123456", "0"), "0.1234567890123456");
  assert.equal(sumText("1234567890123456", "1"), "1234567890123457");
});

test("formatSum writes large sums as plain decimal numbers", () => {
  assert.equal(formatSum(1e21), "1000000000000000000000");
  assert.equal(formatSum(-1e21), "-1000000000000000000000");
  assert.equal(sumText("1e21", "0"), "1000000000000000000000");
  assert.equal(sumText("5e20", "5e20"), "1000000000000000000000");
});

test("formatSum keeps tiny sums instead of rounding them down to zero", () => {
  assert.equal(sumText("0.0000000000001", "0"), "1e-13");
});

test("sumText shows the hint when the sum is too large", () => {
  assert.equal(sumText("1e308", "1e308"), "");
  assert.equal(sumText("-1e308", "-1e308"), "");
  assert.equal(formatSum(Infinity), "");
  assert.equal(formatSum(NaN), "");
});

test("sumText asks for both numbers while an input is empty or not a number", () => {
  assert.equal(sumText("", ""), "");
  assert.equal(sumText("2", ""), "");
  assert.equal(sumText("", "3"), "");
  assert.equal(sumText("abc", "3"), "");
  assert.equal(sumText("2", "abc"), "");
  assert.equal(sumText("Infinity", "3"), "");
});

test("differenceText subtracts the second input from the first", () => {
  assert.equal(differenceText("7", "3"), "4");
  assert.equal(differenceText("3", "7"), "-4");
  assert.equal(differenceText("5", "5"), "0");
});

test("differenceText handles decimal and negative inputs", () => {
  assert.equal(differenceText("2.5", "0.5"), "2");
  assert.equal(differenceText("2.5", "-1"), "3.5");
  assert.equal(differenceText("-4", "-6"), "2");
  assert.equal(differenceText(" 2 ", "3"), "-1");
});

test("differenceText hides floating-point noise", () => {
  assert.equal(differenceText("0.3", "0.1"), "0.2");
});

test("differenceText writes large differences as plain decimal numbers", () => {
  assert.equal(differenceText("1e21", "0"), "1000000000000000000000");
  assert.equal(differenceText("-1e21", "0"), "-1000000000000000000000");
});

test("differenceText keeps tiny differences instead of rounding them down to zero", () => {
  assert.equal(differenceText("0.0000000000001", "0"), "1e-13");
});

test("differenceText shows the hint when the difference is too large", () => {
  assert.equal(differenceText("1e308", "-1e308"), "");
  assert.equal(differenceText("-1e308", "1e308"), "");
});

test("differenceText asks for both numbers while an input is empty or not a number", () => {
  assert.equal(differenceText("", ""), "");
  assert.equal(differenceText("2", ""), "");
  assert.equal(differenceText("", "3"), "");
  assert.equal(differenceText("abc", "3"), "");
  assert.equal(differenceText("2", "abc"), "");
  assert.equal(differenceText("Infinity", "3"), "");
});

test("quotientText divides the first input by the second", () => {
  assert.equal(quotientText("7", "2"), "3.5");
  assert.equal(quotientText("1", "4"), "0.25");
  assert.equal(quotientText("5", "5"), "1");
  assert.equal(quotientText("0", "5"), "0");
});

test("quotientText handles decimal and negative inputs", () => {
  assert.equal(quotientText("2.5", "0.5"), "5");
  assert.equal(quotientText("-6", "3"), "-2");
  assert.equal(quotientText("-6", "-3"), "2");
  assert.equal(quotientText(" 2 ", "4"), "0.5");
});

test("quotientText hides floating-point noise", () => {
  assert.equal(quotientText("0.3", "0.1"), "3");
});

test("quotientText writes large quotients as plain decimal numbers", () => {
  assert.equal(quotientText("1e21", "1"), "1000000000000000000000");
  assert.equal(quotientText("-1e21", "1"), "-1000000000000000000000");
});

test("quotientText keeps tiny quotients instead of rounding them down to zero", () => {
  assert.equal(quotientText("0.0000000000001", "1"), "1e-13");
});

test("quotientText shows the hint when the quotient is not finite", () => {
  assert.equal(quotientText("1", "0"), "");
  assert.equal(quotientText("0", "0"), "");
  assert.equal(quotientText("-1", "0"), "");
  assert.equal(quotientText("1e308", "1e-308"), "");
});

test("quotientText asks for both numbers while an input is empty or not a number", () => {
  assert.equal(quotientText("", ""), "");
  assert.equal(quotientText("2", ""), "");
  assert.equal(quotientText("", "3"), "");
  assert.equal(quotientText("abc", "3"), "");
  assert.equal(quotientText("2", "abc"), "");
  assert.equal(quotientText("Infinity", "3"), "");
});

test("productText multiplies the two inputs", () => {
  assert.equal(productText("7", "3"), "21");
  assert.equal(productText("3", "7"), "21");
  assert.equal(productText("5", "0"), "0");
});

test("productText handles decimal and negative inputs", () => {
  assert.equal(productText("2.5", "0.5"), "1.25");
  assert.equal(productText("2.5", "-1"), "-2.5");
  assert.equal(productText("-4", "-6"), "24");
  assert.equal(productText(" 2 ", "3"), "6");
});

test("productText hides floating-point noise", () => {
  assert.equal(productText("0.1", "0.2"), "0.02");
  assert.equal(productText("0.1", "0.3"), "0.03");
});

test("productText writes large products as plain decimal numbers", () => {
  assert.equal(productText("1e21", "1"), "1000000000000000000000");
  assert.equal(productText("-1e21", "1"), "-1000000000000000000000");
});

test("productText keeps tiny products instead of rounding them down to zero", () => {
  assert.equal(productText("0.0000000000001", "1"), "1e-13");
});

test("productText shows the hint when the product is too large", () => {
  assert.equal(productText("1e308", "10"), "");
  assert.equal(productText("-1e308", "10"), "");
});

test("productText asks for both numbers while an input is empty or not a number", () => {
  assert.equal(productText("", ""), "");
  assert.equal(productText("2", ""), "");
  assert.equal(productText("", "3"), "");
  assert.equal(productText("abc", "3"), "");
  assert.equal(productText("2", "abc"), "");
  assert.equal(productText("Infinity", "3"), "");
});

test("remainderText finds the remainder of the first input divided by the second", () => {
  assert.equal(remainderText("7", "3"), "1");
  assert.equal(remainderText("10", "5"), "0");
  assert.equal(remainderText("3", "7"), "3");
});

test("remainderText handles decimal and negative inputs", () => {
  assert.equal(remainderText("7.5", "2"), "1.5");
  assert.equal(remainderText("-7", "3"), "-1");
  assert.equal(remainderText("7", "-3"), "1");
  assert.equal(remainderText("-7", "-3"), "-1");
  assert.equal(remainderText(" 2 ", "3"), "2");
});

test("remainderText hides floating-point noise", () => {
  assert.equal(remainderText("0.3", "0.2"), "0.1");
});

test("remainderText writes large remainders as plain decimal numbers", () => {
  assert.equal(remainderText("1e21", "1e21"), "0");
  assert.equal(remainderText("1e21", "3"), "1");
});

test("remainderText keeps tiny remainders instead of rounding them down to zero", () => {
  assert.equal(remainderText("0.0000000000001", "1"), "1e-13");
});

test("remainderText shows the hint when dividing by zero", () => {
  assert.equal(remainderText("7", "0"), "");
  assert.equal(remainderText("0", "0"), "");
  assert.equal(remainderText("-7", "-0"), "");
});

test("remainderText asks for both numbers while an input is empty or not a number", () => {
  assert.equal(remainderText("", ""), "");
  assert.equal(remainderText("2", ""), "");
  assert.equal(remainderText("", "3"), "");
  assert.equal(remainderText("abc", "3"), "");
  assert.equal(remainderText("2", "abc"), "");
  assert.equal(remainderText("Infinity", "3"), "");
});

test("powerText raises the first input to the second", () => {
  assert.equal(powerText("2", "3"), "8");
  assert.equal(powerText("2.5", "2"), "6.25");
  assert.equal(powerText("5", "0"), "1");
  assert.equal(powerText("2", "-1"), "0.5");
  assert.equal(powerText("0", "5"), "0");
  assert.equal(powerText("0", "0"), "1");
  assert.equal(powerText(" 0 ", "0"), "1");
});

test("powerText handles decimal and negative inputs", () => {
  assert.equal(powerText("-2", "3"), "-8");
  assert.equal(powerText("-2", "2"), "4");
  assert.equal(powerText(" 2 ", "3"), "8");
});

test("powerText hides floating-point noise", () => {
  assert.equal(powerText("1.1", "2"), "1.21");
});

test("powerText writes large powers as plain decimal numbers", () => {
  assert.equal(powerText("1e21", "1"), "1000000000000000000000");
  assert.equal(powerText("10", "21"), "1000000000000000000000");
});

test("powerText keeps tiny powers instead of rounding them down to zero", () => {
  assert.equal(powerText("10", "-13"), "1e-13");
});

test("powerText shows the hint when the power is undefined or too large", () => {
  assert.equal(powerText("0", "-1"), "");
  assert.equal(powerText("-4", "0.5"), "");
  assert.equal(powerText("1e308", "2"), "");
});

test("powerText asks for both numbers while an input is empty or not a number", () => {
  assert.equal(powerText("", ""), "");
  assert.equal(powerText("2", ""), "");
  assert.equal(powerText("", "3"), "");
  assert.equal(powerText("abc", "3"), "");
  assert.equal(powerText("2", "abc"), "");
  assert.equal(powerText("Infinity", "3"), "");
});

test("squareText squares the first input", () => {
  assert.equal(squareText("2"), "4");
  assert.equal(squareText("2.5"), "6.25");
  assert.equal(squareText("-3"), "9");
  assert.equal(squareText("0"), "0");
  assert.equal(squareText(" 2 "), "4");
});

test("squareText ignores the second input", () => {
  assert.equal(squareText("4", ""), "16");
  assert.equal(squareText("4", "abc"), "16");
  assert.equal(squareText("4", "9"), "16");
});

test("squareText hides floating-point noise", () => {
  assert.equal(squareText("0.1"), "0.01");
  assert.equal(squareText("1.1"), "1.21");
});

test("squareText writes large squares as plain decimal numbers", () => {
  assert.equal(squareText("1e11"), "10000000000000000000000");
});

test("squareText keeps tiny squares instead of rounding them down to zero", () => {
  assert.equal(squareText("0.0000000000001"), "1e-26");
});

test("squareText shows the hint when the square is too large", () => {
  assert.equal(squareText("1e308"), "");
});

test("squareText asks for a number while the input is empty or not a number", () => {
  assert.equal(squareText(""), "");
  assert.equal(squareText(" "), "");
  assert.equal(squareText("abc"), "");
  assert.equal(squareText("Infinity"), "");
});

test("cubeText cubes the first input", () => {
  assert.equal(cubeText("2"), "8");
  assert.equal(cubeText("2.5"), "15.625");
  assert.equal(cubeText("-3"), "-27");
  assert.equal(cubeText("0"), "0");
  assert.equal(cubeText(" 2 "), "8");
});

test("cubeText ignores the second input", () => {
  assert.equal(cubeText("4", ""), "64");
  assert.equal(cubeText("4", "abc"), "64");
  assert.equal(cubeText("4", "9"), "64");
});

test("cubeText hides floating-point noise", () => {
  assert.equal(cubeText("0.1"), "0.001");
  assert.equal(cubeText("1.1"), "1.331");
});

test("cubeText writes large cubes as plain decimal numbers", () => {
  assert.equal(cubeText("1e7"), "1000000000000000000000");
});

test("cubeText keeps tiny cubes instead of rounding them down to zero", () => {
  assert.equal(cubeText("0.0001"), "1e-12");
});

test("cubeText shows the hint when the cube is too large", () => {
  assert.equal(cubeText("1e308"), "");
});

test("cubeText asks for a number while the input is empty or not a number", () => {
  assert.equal(cubeText(""), "");
  assert.equal(cubeText(" "), "");
  assert.equal(cubeText("abc"), "");
  assert.equal(cubeText("Infinity"), "");
});
