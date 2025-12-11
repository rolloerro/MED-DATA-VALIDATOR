export function normalizeFullName(name) {
  if (!name) return "";
  return name.trim().replace(/\s+/g, " ").split(" ").map(s => s[0].toUpperCase() + s.slice(1).toLowerCase()).join(" ");
}
