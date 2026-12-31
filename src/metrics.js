// Metrics the storefront dashboard shows. Each takes plain numbers or arrays and returns a number.

export function conversionRate(visits, orders) {
  if (visits <= 0) return 0;
  return orders / visits;
}

export function averageOrderValue(orderTotals) {
  if (orderTotals.length === 0) return 0;
  const sum = orderTotals.reduce((total, value) => total + value, 0);
  return sum / orderTotals.length;
}

export function formatPercent(ratio, digits = 1) {
  return `${(ratio * 100).toFixed(digits)}%`;
}
