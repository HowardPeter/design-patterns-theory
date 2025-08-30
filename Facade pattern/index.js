// Before
import { authenticate, calculateTax, chargeCreditCard, sendReceipt } from './payment.js'

function processPayment(user, amount) {
  if (authenticate(user)) {
    const tax = calculateTax(amount);
    const total = amount + tax;
    if (chargeCreditCard(total)) {
      sendReceipt(user, total);
      console.log("Payment successful!");
    }
  }
}

processPayment("Alice", 100);

// After
import { PaymentFacade } from './paymentFacade.js';

// Client chỉ cần gọi 1 hàm duy nhất
PaymentFacade.process("Alice", 100);

// Ví dụ computer
import ComputerFacade from './computer.js'

const pc = new ComputerFacade();
pc.start(); // Gọi 1 hàm duy nhất thay vì nhiều bước