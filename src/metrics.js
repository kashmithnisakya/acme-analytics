// Metrics the storefront dashboard shows. Each takes plain numbers or arrays and returns a number.

export function conversionRate(visits, orders) {
  if (visits <= 0) return 0;
  return orders / visits;
}

export function cartAbandonmentRate(cartsStarted, orders) {
  if (cartsStarted <= 0) return 0;
  return Math.min(1, Math.max(0, 1 - orders / cartsStarted));
}

export function averageOrderValue(orderTotals) {
  if (orderTotals.length === 0) return 0;
  const sum = orderTotals.reduce((total, value) => total + value, 0);
  return sum / orderTotals.length;
}

// Takes the number of orders for each customer who ordered at least once.
export function repeatCustomerRate(customerOrderCounts) {
  if (customerOrderCounts.length === 0) return 0;
  const repeat = customerOrderCounts.filter((count) => count > 1).length;
  return repeat / customerOrderCounts.length;
}

export function formatPercent(ratio, digits = 1) {
  return `${(ratio * 100).toFixed(digits)}%`;
}
