export const LOGIN_ERROR_MESSAGES = {
  email: "Enter your email address",
  password: "Enter your password",
};

// Returns only the fields that fail, in field order (email, then password).
// Email is trimmed before the check; passwords are not, because spaces can be part of one.
export function getLoginErrors({ email, password }) {
  const errors = {};
  if (email.trim() === "") errors.email = LOGIN_ERROR_MESSAGES.email;
  if (password === "") errors.password = LOGIN_ERROR_MESSAGES.password;
  return errors;
}
