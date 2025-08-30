// Các chiến lược
class StandardShipping {
  calculate(order) {
    return order.weight * 1;
  }
}

class ExpressShipping {
  calculate(order) {
    return order.weight * 2 + 10;
  }
}

class OvernightShipping {
  calculate(order) {
    return order.weight * 3 + 20;
  }
}

// Context: chọn chiến lược cần dùng
class ShippingContext {
  constructor(strategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy) {
    this.strategy = strategy;
  }

  calculate(order) {
    return this.strategy.calculate(order);
  }
}

// Sử dụng
const order = { weight: 5 };

const shipping = new ShippingContext(new StandardShipping());
console.log(shipping.calculate(order)); // 5

shipping.setStrategy(new ExpressShipping());
console.log(shipping.calculate(order)); // 20

shipping.setStrategy(new OvernightShipping());
console.log(shipping.calculate(order)); // 35
