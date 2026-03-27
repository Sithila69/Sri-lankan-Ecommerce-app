export const isEmpty = (value?: string | null) =>
  !value || value.trim().length === 0;

export const isValidEmail = (email: string) => /\S+@\S+\.\S+/.test(email);

export const isStrongPassword = (password: string) =>
  /(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password);

export const isValidOTP = (otp: string) => otp.length === 6;

// Example: your Sri Lankan phone validator
export const isValidSriLankanPhone = (phone: string) =>
  /^(\+94|0)?7\d{8}$/.test(phone);

export const validateSriLankanPhone = (phone: string) => {
  // Remove all spaces, dashes, and parentheses
  const cleanPhone = phone.replace(/[\s\-()]/g, "");

  // Sri Lankan mobile number patterns
  const patterns = [
    /^07[0-9]{8}$/, // Local format: 0771234567
    /^\+9407[0-9]{8}$/, // International format: +94771234567
    /^9407[0-9]{8}$/, // International without +: 94771234567
  ];

  return patterns.some((pattern) => pattern.test(cleanPhone));
};

export const validateLogin = (email: string, password: string) => {
  const errors: Record<string, string> = {};

  if (isEmpty(email)) {
    errors.email = "Email is required";
  } else if (!isValidEmail(email)) {
    errors.email = "Invalid email format";
  }

  if (isEmpty(password)) {
    errors.password = "Password is required";
  }

  return errors;
};
