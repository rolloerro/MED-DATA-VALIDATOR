export default function validateLab(labs) {
  const res = [];

  if (typeof labs !== "object" || labs === null) return res;

  for (const key in labs) {
    const value = Number(labs[key]);
    if (Number.isNaN(value)) {
      res.push(`${key}: нечисловое значение`);
      continue;
    }

    if (key === "hemoglobin" && (value < 70 || value > 250))
      res.push(`${key}: подозрительное значение (${value})`);

    if (key === "glucose" && (value < 2 || value > 20))
      res.push(`${key}: вне нормального диапазона (${value})`);
  }

  return res;
}
