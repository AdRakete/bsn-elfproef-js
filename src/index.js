// Dutch BSN validation with the 11-proof (elfproef).
const WEIGHTS = [9, 8, 7, 6, 5, 4, 3, 2, -1];

export function validateBsn(value) {
  let s = value.replace(/[\s.]/g, "");
  if (!/^[0-9]+$/.test(s)) return { valid: false, reason: "only digits are allowed" };
  if (s.length === 8) s = "0" + s;
  if (s.length !== 9) return { valid: false, reason: "must be 8 or 9 digits" };
  if (/^0+$/.test(s)) return { valid: false, reason: "all zeros is not a BSN" };
  let total = 0;
  for (let i = 0; i < 9; i++) total += Number(s[i]) * WEIGHTS[i];
  if (total % 11 !== 0) return { valid: false, reason: "11-proof failed", weighted_sum: total };
  return { valid: true, reason: null, weighted_sum: total, formatted: `${s.slice(0, 3)} ${s.slice(3, 6)} ${s.slice(6)}` };
}
