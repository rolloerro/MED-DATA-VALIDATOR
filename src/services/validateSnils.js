export default function validateSnils(snils) {
  const clean = String(snils).replace(/\D/g, "");

  if (clean.length !== 11) return { valid: false, error: "Неверная длина СНИЛС" };

  const nums = clean.substring(0, 9).split("").map(Number);
  const check = parseInt(clean.substring(9), 10);

  let sum = 0;
  for (let i = 0; i < nums.length; i++) sum += nums[i] * (9 - i);

  let control;
  if (sum < 100) control = sum;
  else if (sum === 100 || sum === 101) control = 0;
  else control = sum % 101;

  return {
    valid: control === check,
    error: control === check ? null : "Контрольная сумма не совпадает"
  };
}
