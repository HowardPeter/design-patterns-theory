import { authenticate, calculateTax, chargeCreditCard, sendReceipt } from './payment.js'

export class PaymentFacade {
  static process(user, amount) {
    if (authenticate(user)) {
      const tax = calculateTax(amount);
      const total = amount + tax;
      if (chargeCreditCard(total)) {
        sendReceipt(user, total);
        console.log("Payment successful!");
      }
    }
  }
}