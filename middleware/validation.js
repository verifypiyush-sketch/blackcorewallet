// Phone Number Validation (Indian)
const validatePhone = (phone) => {
  const phoneRegex = /^[6-9]\d{9}$/;
  return phoneRegex.test(phone);
};

// Password Validation
const validatePassword = (password) => {
  return password && password.length >= 6;
};

// Email Validation
const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Name Validation
const validateName = (name) => {
  return name && name.trim().length >= 2 && name.trim().length <= 50;
};

// Amount Validation
const validateAmount = (amount, min = 1, max = 10000) => {
  const num = parseFloat(amount);
  return !isNaN(num) && num >= min && num <= max;
};

// UPI Address Validation
const validateUPI = (upi) => {
  const upiRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z]+$/;
  return upiRegex.test(upi);
};

module.exports = {
  validatePhone,
  validatePassword,
  validateEmail,
  validateName,
  validateAmount,
  validateUPI
};