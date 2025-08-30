function calculateShippingCost(order, method) {
  if (method === "standard") {
    return order.weight * 1;
  } else if (method === "express") {
    return order.weight * 2 + 10;
  } else if (method === "overnight") {
    return order.weight * 3 + 20;
  }
}

const order = { weight: 5 };

console.log(calculateShippingCost(order, "standard"));   // 5
console.log(calculateShippingCost(order, "express"));    // 20
console.log(calculateShippingCost(order, "overnight"));  // 35
