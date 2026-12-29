const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Normalize an Australian phone number to digits (e.g. 0412345678 or 0291234567).
 * Accepts formats like +61 412 345 678, 0412 345 678, (02) 9123 4567, 0412-345-678.
 */
function normalizePhone(rawPhone) {
  if (!rawPhone || typeof rawPhone !== 'string') return '';
  let cleaned = rawPhone.replace(/[\s\-().]/g, '');
  if (cleaned.startsWith('+61')) {
    cleaned = '0' + cleaned.slice(3);
  } else if (cleaned.startsWith('61') && cleaned.length === 11) {
    cleaned = '0' + cleaned.slice(2);
  }
  return cleaned;
}

function isValidAustralianPhone(rawPhone) {
  const normalized = normalizePhone(rawPhone);
  // Australian mobile (04xx xxx xxx) or landline (02/03/07/08 xxxx xxxx) or 1300/1800
  return /^0[23478]\d{8}$/.test(normalized) || /^1[38]00\d{6}$/.test(normalized);
}

/**
 * Normalize ABN by stripping spaces and hyphens.
 */
function normalizeABN(rawAbn) {
  if (!rawAbn || typeof rawAbn !== 'string') return '';
  return rawAbn.replace(/[\s-]/g, '');
}

/**
 * Validate 11-digit Australian Business Number using the official ATO weighting check.
 */
function isValidABN(rawAbn) {
  const abn = normalizeABN(rawAbn);
  if (!/^\d{11}$/.test(abn)) return false;

  const weights = [10, 1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
  const digits = abn.split('').map(Number);
  digits[0] -= 1;

  const sum = digits.reduce((acc, digit, idx) => acc + digit * weights[idx], 0);
  return sum % 89 === 0;
}

function isValidEmail(email) {
  if (!email || typeof email !== 'string') return false;
  return EMAIL_REGEX.test(email.trim().toLowerCase());
}

function validatePasswordStrength(password) {
  if (!password || typeof password !== 'string') {
    return { valid: false, message: 'Password is required.' };
  }
  if (password.length < 8) {
    return { valid: false, message: 'Password must be at least 8 characters long.' };
  }
  if (!/[A-Z]/.test(password)) {
    return { valid: false, message: 'Password must include at least one uppercase letter.' };
  }
  if (!/[a-z]/.test(password)) {
    return { valid: false, message: 'Password must include at least one lowercase letter.' };
  }
  if (!/\d/.test(password)) {
    return { valid: false, message: 'Password must include at least one number.' };
  }
  if (!/[^A-Za-z0-9]/.test(password)) {
    return { valid: false, message: 'Password must include at least one special character.' };
  }
  return { valid: true };
}

module.exports = {
  normalizePhone,
  isValidAustralianPhone,
  normalizeABN,
  isValidABN,
  isValidEmail,
  validatePasswordStrength,
};
