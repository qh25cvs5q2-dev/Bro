const validator = require('validator');

const validateEmail = (email) => {
  if (!email || !validator.isEmail(email)) {
    return { valid: false, error: 'Invalid email address' };
  }
  return { valid: true };
};

const validatePassword = (password) => {
  if (!password || password.length < 8) {
    return { valid: false, error: 'Password must be at least 8 characters long' };
  }
  if (!/[A-Z]/.test(password)) {
    return { valid: false, error: 'Password must contain at least one uppercase letter' };
  }
  if (!/[a-z]/.test(password)) {
    return { valid: false, error: 'Password must contain at least one lowercase letter' };
  }
  if (!/[0-9]/.test(password)) {
    return { valid: false, error: 'Password must contain at least one number' };
  }
  return { valid: true };
};

const validateName = (name, fieldName = 'Name') => {
  if (!name || name.trim().length === 0) {
    return { valid: false, error: `${fieldName} is required` };
  }
  if (name.length > 100) {
    return { valid: false, error: `${fieldName} must be less than 100 characters` };
  }
  return { valid: true };
};

const validatePhone = (phone) => {
  if (phone && !validator.isMobilePhone(phone, 'any', { strictMode: false })) {
    return { valid: false, error: 'Invalid phone number' };
  }
  return { valid: true };
};

const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  return validator.escape(input.trim());
};

module.exports = {
  validateEmail,
  validatePassword,
  validateName,
  validatePhone,
  sanitizeInput,
};
