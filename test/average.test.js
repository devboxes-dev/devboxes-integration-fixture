import { test } from "node:test";
import assert from "node:assert/strict";
import { average } from "../src/average.js";

test("average returns the mean of a list of numbers", () => {
  assert.equal(average([2, 4, 6]), 4);
  assert.equal(average([1.5, 2.5]), 2);
  assert.equal(average([-2, 0, 2]), 0);
});

test("average throws a RangeError for an empty list", () => {
  assert.throws(() => average([]), RangeError);
});
