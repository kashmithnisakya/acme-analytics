import { test } from "node:test";
import assert from "node:assert/strict";
import { averageOrderValue, conversionRate, formatPercent } from "../src/metrics.js";

test("conversion rate is orders over visits", () => {
  assert.equal(conversionRate(200, 10), 0.05);
});

test("conversion rate with no visits is 0", () => {
  assert.equal(conversionRate(0, 0), 0);
});

test("average order value is the mean order total", () => {
  assert.equal(averageOrderValue([20, 30, 40]), 30);
});

test("average order value with no orders is 0", () => {
  assert.equal(averageOrderValue([]), 0);
});

test("a ratio reads as a percent", () => {
  assert.equal(formatPercent(0.0525), "5.3%");
  assert.equal(formatPercent(0.5, 0), "50%");
});
