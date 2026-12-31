import { test } from "node:test";
import assert from "node:assert/strict";
import { averageOrderValue, cartAbandonmentRate, conversionRate, formatPercent } from "../src/metrics.js";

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

test("cart abandonment is the share of started carts with no order", () => {
  assert.equal(cartAbandonmentRate(100, 25), 0.75);
});

test("cart abandonment with no carts is 0", () => {
  assert.equal(cartAbandonmentRate(0, 0), 0);
});

test("cart abandonment is 0 when every cart becomes an order", () => {
  assert.equal(cartAbandonmentRate(50, 50), 0);
});

test("cart abandonment is 1 when no cart becomes an order", () => {
  assert.equal(cartAbandonmentRate(50, 0), 1);
});

test("cart abandonment never goes below 0 when orders exceed carts", () => {
  assert.equal(cartAbandonmentRate(10, 15), 0);
});

test("a ratio reads as a percent", () => {
  assert.equal(formatPercent(0.0525), "5.3%");
  assert.equal(formatPercent(0.5, 0), "50%");
});
