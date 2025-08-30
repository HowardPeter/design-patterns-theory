export function authenticate(user) {
  console.log(`Authenticating user: ${user}`);
  return true;
}

export function calculateTax(amount) {
  console.log("Calculating tax...");
  return amount * 0.1; // 10% VAT
}

export function chargeCreditCard(amount) {
  console.log(`Charging credit card with $${amount}`);
  return true;
}

export function sendReceipt(user, amount) {
  console.log(`Sending receipt to ${user} for $${amount}`);
}