export default function validateEmail(value) {
  return /\S+@\S+\.\S+/.test(value);
}

export default function validatePhone(value) {
  return /^\d{10}$/.test(value);
}