export function validateName(name) {
  if (!name || name.trim().length === 0) {
    return "Nama tidak boleh kosong";
  }
  if (name.trim().length < 3) {
    return "Nama minimal 3 karakter";
  }
  return null;
}

export function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || email.trim().length === 0) {
    return "Email tidak boleh kosong";
  }
  if (!regex.test(email)) {
    return "Format email tidak valid";
  }
  return null;
}

export function validatePassword(password) {
  if (!password || password.length === 0) {
    return "Password tidak boleh kosong";
  }
  if (password.length < 6) {
    return "Password minimal 6 karakter";
  }
  return null;
}

export function validateLoginForm({ email, password }) {
  const errors = {};
  const emailError = validateEmail(email);
  const passwordError = validatePassword(password);
  if (emailError) errors.email = emailError;
  if (passwordError) errors.password = passwordError;
  return errors;
}

export function validateRegisterForm({ name, email, password }) {
  const errors = {};
  const nameError = validateName(name);
  const emailError = validateEmail(email);
  const passwordError = validatePassword(password);
  if (nameError) errors.name = nameError;
  if (emailError) errors.email = emailError;
  if (passwordError) errors.password = passwordError;
  return errors;
}