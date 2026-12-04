import { test } from "node:test";
import assert from "node:assert/strict";
import { cube, divide, modulo, multiply, power, square, subtract, sum, triple } from "../src/sum.js";

test("sum adds two numbers", () => {
  assert.equal(sum(2, 3), 5);
});

test("sum adds numbers supplied as text", () => {
  assert.equal(sum("2", "3"), 5);
  assert.equal(sum(" 2 ", "3"), 5);
});

test("sum adds decimal and negative text", () => {
  assert.equal(sum("2.5", "0.5"), 3);
  assert.equal(sum("-2", "3"), 1);
});

test("sum adds mixed numbers and text", () => {
  assert.equal(sum("2", 3), 5);
  assert.equal(sum(2, "3"), 5);
});

test("subtract subtracts the second number from the first", () => {
  assert.equal(subtract(7, 3), 4);
  assert.equal(subtract(3, 7), -4);
  assert.equal(subtract(5, 5), 0);
});

test("subtract subtracts numbers supplied as text", () => {
  assert.equal(subtract("2.5", "0.5"), 2);
  assert.equal(subtract(" 2 ", "3"), -1);
  assert.equal(subtract("-4", "-6"), 2);
});

test("subtract subtracts mixed numbers and text", () => {
  assert.equal(subtract("2", 3), -1);
  assert.equal(subtract(2, "3"), -1);
});

test("divide divides the first number by the second", () => {
  assert.equal(divide(7, 2), 3.5);
  assert.equal(divide(2, 7), 2 / 7);
  assert.equal(divide(5, 5), 1);
});

test("divide divides numbers supplied as text", () => {
  assert.equal(divide("2.5", "0.5"), 5);
  assert.equal(divide(" 2 ", "4"), 0.5);
  assert.equal(divide("-6", "-3"), 2);
});

test("divide divides mixed numbers and text", () => {
  assert.equal(divide("2", 4), 0.5);
  assert.equal(divide(2, "4"), 0.5);
});

test("multiply multiplies two numbers", () => {
  assert.equal(multiply(7, 3), 21);
  assert.equal(multiply(3, 7), 21);
  assert.equal(multiply(5, 0), 0);
});

test("multiply multiplies numbers supplied as text", () => {
  assert.equal(multiply("2.5", "0.5"), 1.25);
  assert.equal(multiply(" 2 ", "3"), 6);
  assert.equal(multiply("-4", "-6"), 24);
});

test("multiply multiplies mixed numbers and text", () => {
  assert.equal(multiply("2", 3), 6);
  assert.equal(multiply(2, "3"), 6);
});

test("modulo finds the remainder of the first number divided by the second", () => {
  assert.equal(modulo(7, 3), 1);
  assert.equal(modulo(10, 5), 0);
  assert.equal(modulo(3, 7), 3);
});

test("modulo handles decimals and negative numbers", () => {
  assert.equal(modulo("7.5", "2"), 1.5);
  assert.equal(modulo("-7", "3"), -1);
  assert.equal(modulo("7", "-3"), 1);
  assert.equal(modulo("-7", "-3"), -1);
  assert.equal(modulo(" 2 ", "3"), 2);
});

test("modulo handles mixed numbers and text", () => {
  assert.equal(modulo("2", 3), 2);
  assert.equal(modulo(2, "3"), 2);
});

test("modulo returns NaN when dividing by zero", () => {
  assert.ok(Number.isNaN(modulo(7, 0)));
  assert.ok(Number.isNaN(modulo(0, 0)));
});

test("power raises the first number to the second", () => {
  assert.equal(power(2, 3), 8);
  assert.equal(power(5, 0), 1);
  assert.equal(power(2, -1), 0.5);
  assert.equal(power(-2, 3), -8);
  assert.equal(power(-2, 2), 4);
  assert.equal(power(0, 5), 0);
});

test("power raises numbers supplied as text", () => {
  assert.equal(power("2.5", "2"), 6.25);
  assert.equal(power(" 2 ", "3"), 8);
  assert.equal(power("-4", "2"), 16);
});

test("power raises mixed numbers and text", () => {
  assert.equal(power("2", 3), 8);
  assert.equal(power(2, "3"), 8);
});

test("square multiplies a number by itself", () => {
  assert.equal(square(2), 4);
  assert.equal(square(-3), 9);
  assert.equal(square(2.5), 6.25);
  assert.equal(square(0), 0);
});

test("square squares numbers supplied as text", () => {
  assert.equal(square("3"), 9);
  assert.equal(square(" 2.5 "), 6.25);
  assert.equal(square("-4"), 16);
});

test("cube multiplies a number by itself twice", () => {
  assert.equal(cube(2), 8);
  assert.equal(cube(-3), -27);
  assert.equal(cube(2.5), 15.625);
  assert.equal(cube(0), 0);
});

test("cube cubes numbers supplied as text", () => {
  assert.equal(cube("3"), 27);
  assert.equal(cube(" 0.5 "), 0.125);
  assert.equal(cube("-2"), -8);
});

test("triple multiplies a number by three", () => {
  assert.equal(triple(4), 12);
  assert.equal(triple(0), 0);
  assert.equal(triple(-2), -6);
});

test("triple multiplies numbers supplied as text", () => {
  assert.equal(triple("2.5"), 7.5);
  assert.equal(triple(" 2 "), 6);
  assert.equal(triple("-4"), -12);
});
