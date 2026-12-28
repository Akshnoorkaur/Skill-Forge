export function checkPasswordStrength(password = "") {
  const value = String(password);
  const checks = {
    length: value.length >= 8,
    upper: /[A-Z]/.test(value),
    lower: /[a-z]/.test(value),
    number: /[0-9]/.test(value),
  };

  let error = "";
  if (!checks.length) {
    error = "Password must be at least 8 characters long.";
  } else if (!checks.upper) {
    error = "Password must include at least one uppercase letter (A-Z).";
  } else if (!checks.lower) {
    error = "Password must include at least one lowercase letter (a-z).";
  } else if (!checks.number) {
    error = "Password must include at least one number (0-9).";
  }

  return {
    valid: checks.length && checks.upper && checks.lower && checks.number,
    checks,
    error,
    score:
      (checks.length ? 1 : 0) +
      (checks.upper ? 1 : 0) +
      (checks.lower ? 1 : 0) +
      (checks.number ? 1 : 0),
  };
}
