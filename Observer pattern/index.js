import EventEmitter from 'events'

class OrderService extends EventEmitter {
  constructor(stock) {
    super();
    this.stock = stock;
  }

  createOrder(order) {
    if (this.stock > 0) {
      this.stock = this.stock - 1;
      console.log("Tạo đơn hàng:", order);
      this.emit("orderCreated", order); // notify observers
      return
    }
    this.emit('error', new Error('Hết hàng'));
  }
}

const orderService = new OrderService(2);

console.log(orderService.eventNames()); // Trả về danh sách sự kiện


// Observer 1: gửi email
orderService.on("orderCreated", (order) => {
  console.log("📧 Gửi email xác nhận cho khách:", order.id);
});

// Observer 2: cập nhật hệ thống kho
orderService.on("orderCreated", (order) => {
  console.log("📦 Trừ số lượng tồn kho:", order.product);
});

// Tạo đơn hàng
orderService.createOrder({ id: 1, product: "Laptop" });
// Tạo đơn hàng: { id: 1, product: 'Laptop' }
// 📧 Gửi email xác nhận cho khách: 1
// 📦 Trừ số lượng tồn kho: Laptop

orderService.createOrder({ id: 2, product: "PC" });
// Tạo đơn hàng: { id: 2, product: 'PC' }
// 📧 Gửi email xác nhận cho khách: 2
// 📦 Trừ số lượng tồn kho: PC

orderService.createOrder({ id: 3, product: "PC" }); // Error: Hết hàng
