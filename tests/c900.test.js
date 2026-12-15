import { test } from "node:test";
import assert from "node:assert/strict";
import { total } from "../app/total.js";

test("the total of a list of amounts is their sum", () => {
  assert.equal(total([10, -4, 2.5]), 8.5);
  assert.equal(total([1]), 1);
});

test("the total of an empty list is 0", () => {
  assert.equal(total([]), 0);
});
