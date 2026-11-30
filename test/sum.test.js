import { test } from "node:test";
import assert from "node:assert/strict";
import { divide, subtract, sum } from "../src/sum.js";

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
