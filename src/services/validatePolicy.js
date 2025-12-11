export default function validatePolicy(policy) {
  const clean = String(policy).replace(/\D/g, "");
  // простой формат: 16 цифр (можешь менять под свои требования)
  if (clean.length === 16) return { valid: true };
  return { valid: false, error: "Полис должен содержать 16 цифр" };
}
