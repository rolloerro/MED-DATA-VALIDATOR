export default function validatePatient(p) {
  const errors = [];
  const warnings = [];

  // ФИО (русские буквы, пробел, дефис), минимум 3 символа
  if (!/^[А-ЯЁа-яё\s-]{3,}$/.test(p.fullName || "")) {
    errors.push("Некорректное ФИО");
  }

  // Дата рождения
  const dob = new Date(p.dob);
  if (isNaN(dob.getTime())) {
    errors.push("Некорректная дата рождения");
    return { errors, warnings };
  }

  const age = (Date.now() - dob.getTime()) / 31556952000;
  if (age < 0 || age > 120) warnings.push("Подозрительный возраст");

  return { errors, warnings };
}
