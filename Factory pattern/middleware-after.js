export default function validatorFactory(type) {
  switch (type) {
    case "email":
      return (value) => /\S+@\S+\.\S+/.test(value);
    case "phone":
      return (value) => /^\d{10}$/.test(value);
    default:
      return () => false;
  }
}