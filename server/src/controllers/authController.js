const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const env = require('../config/env');
const {
  normalizePhone,
  isValidAustralianPhone,
  normalizeABN,
  isValidABN,
  isValidEmail,
  validatePasswordStrength,
} = require('../utils/validators');
const { sendVerificationEmail } = require('../utils/email');

function signToken(user) {
  if (!env.jwtSecret) {
    throw new Error('JWT_SECRET is not configured.');
  }
  return jwt.sign(
    {
      sub: user._id.toString(),
      role: user.role,
    },
    env.jwtSecret,
    { expiresIn: env.jwtExpiresIn }
  );
}

function createVerificationTokenPair() {
  const rawToken = crypto.randomBytes(32).toString('hex');
  const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
  const expiresAt = new Date(Date.now() + env.emailVerificationExpiresHours * 60 * 60 * 1000);
  return { rawToken, tokenHash, expiresAt };
}

/**
 * POST /api/auth/register
 * Public customer registration. Role is always forced to 'customer'.
 */
async function register(req, res, next) {
  try {
    const {
      fullName,
      email,
      password,
      businessName,
      phone,
      abn,
      businessAddress,
    } = req.body;

    const fieldErrors = {};

    if (!fullName || !fullName.trim() || fullName.trim().length < 2) {
      fieldErrors.fullName = 'Full name must be at least 2 characters.';
    }

    const normalizedEmail = email ? email.trim().toLowerCase() : '';
    if (!isValidEmail(normalizedEmail)) {
      fieldErrors.email = 'Please enter a valid email address.';
    }

    const passwordCheck = validatePasswordStrength(password);
    if (!passwordCheck.valid) {
      fieldErrors.password = passwordCheck.message;
    }

    if (!businessName || !businessName.trim() || businessName.trim().length < 2) {
      fieldErrors.businessName = 'Business or company name is required.';
    }

    const normalizedPhone = normalizePhone(phone);
    if (!isValidAustralianPhone(phone)) {
      fieldErrors.phone =
        'Please enter a valid Australian phone number (e.g. 0412 345 678 or 02 9123 4567).';
    }

    const normalizedAbn = normalizeABN(abn);
    if (!isValidABN(normalizedAbn)) {
      fieldErrors.abn = 'Please enter a valid 11-digit Australian Business Number (ABN).';
    }

    if (!businessAddress || !businessAddress.trim() || businessAddress.trim().length < 5) {
      fieldErrors.businessAddress = 'Please enter your complete business street address.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Please correct the highlighted registration fields.',
        errors: fieldErrors,
      });
    }

    const existingUser = await User.findOne({
      $or: [{ email: normalizedEmail }, { phone: normalizedPhone }],
    });

    if (existingUser) {
      const duplicateField =
        existingUser.email === normalizedEmail ? 'email address' : 'phone number';
      return res.status(409).json({
        success: false,
        message: `An account with this ${duplicateField} is already registered.`,
      });
    }

    const requireVerification =
      env.emailVerificationRequired && env.emailVerificationMode !== 'disabled';

    let verificationData = null;
    if (requireVerification) {
      verificationData = createVerificationTokenPair();
    }

    const user = await User.create({
      fullName: fullName.trim(),
      email: normalizedEmail,
      password,
      businessName: businessName.trim(),
      phone: normalizedPhone,
      abn: normalizedAbn,
      businessAddress: businessAddress.trim(),
      role: 'customer',
      isEmailVerified: !requireVerification,
      accountStatus: requireVerification ? 'pending_verification' : 'active',
      emailVerificationTokenHash: verificationData ? verificationData.tokenHash : undefined,
      emailVerificationExpires: verificationData ? verificationData.expiresAt : undefined,
    });

    let emailDelivery = { delivered: false, mode: env.emailVerificationMode };
    if (requireVerification && verificationData) {
      try {
        emailDelivery = await sendVerificationEmail({
          to: user.email,
          fullName: user.fullName,
          token: verificationData.rawToken,
        });
      } catch (emailErr) {
        console.error('Failed to send verification email:', emailErr.message);
      }
    }

    return res.status(201).json({
      success: true,
      message: requireVerification
        ? 'Registration successful. Please verify your email address before signing in.'
        : 'Registration successful. Your trade account is now active.',
      requiresEmailVerification: requireVerification,
      emailMode: emailDelivery.mode,
      ...(emailDelivery.previewUrl ? { verificationPreviewUrl: emailDelivery.previewUrl } : {}),
      user: user.toSafeJSON(),
    });
  } catch (error) {
    return next(error);
  }
}

/**
 * POST /api/auth/login
 * Allows login via email or phone number + password.
 */
async function login(req, res, next) {
  try {
    const rawIdentifier = req.body.identifier || req.body.email || req.body.phone || '';
    const { password, expectedRole } = req.body;

    if (!rawIdentifier.trim() || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email or phone number and password are required.',
      });
    }

    const trimmed = rawIdentifier.trim();
    const isEmailInput = trimmed.includes('@');
    const query = isEmailInput
      ? { email: trimmed.toLowerCase() }
      : { phone: normalizePhone(trimmed) };

    const user = await User.findOne(query).select('+password');
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials. Please check your details and try again.',
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials. Please check your details and try again.',
      });
    }

    if (expectedRole && user.role !== expectedRole) {
      return res.status(403).json({
        success: false,
        message:
          expectedRole === 'admin'
            ? 'This portal is restricted to authorized administrators.'
            : 'Please use the Admin Portal to sign in with an administrator account.',
      });
    }

    if (user.accountStatus === 'suspended') {
      return res.status(403).json({
        success: false,
        message: 'Your account has been suspended. Please contact Advanced Air Parts.',
      });
    }

    if (
      user.role === 'customer' &&
      env.emailVerificationRequired &&
      env.emailVerificationMode !== 'disabled' &&
      !user.isEmailVerified
    ) {
      return res.status(403).json({
        success: false,
        code: 'EMAIL_NOT_VERIFIED',
        message:
          'Your email address has not been verified yet. Please verify your email before accessing the Customer Dashboard.',
        email: user.email,
      });
    }

    user.lastLoginAt = new Date();
    await user.save();

    const token = signToken(user);

    return res.status(200).json({
      success: true,
      message: 'Signed in successfully.',
      token,
      user: user.toSafeJSON(),
    });
  } catch (error) {
    return next(error);
  }
}

/**
 * POST /api/auth/verify-email
 */
async function verifyEmail(req, res, next) {
  try {
    const token = (req.body.token || req.query.token || '').trim();
    if (!token) {
      return res.status(400).json({
        success: false,
        message: 'Verification token is required.',
      });
    }

    const tokenHash = crypto.createHash('sha256').update(token).digest('hex');

    const user = await User.findOne({
      emailVerificationTokenHash: tokenHash,
      emailVerificationExpires: { $gt: new Date() },
    }).select('+emailVerificationTokenHash +emailVerificationExpires');

    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'This verification link is invalid or has expired.',
      });
    }

    user.isEmailVerified = true;
    user.accountStatus = 'active';
    user.emailVerificationTokenHash = undefined;
    user.emailVerificationExpires = undefined;
    await user.save();

    return res.status(200).json({
      success: true,
      message: 'Email verified successfully. You may now sign in to your Customer Dashboard.',
      user: user.toSafeJSON(),
    });
  } catch (error) {
    return next(error);
  }
}

/**
 * POST /api/auth/resend-verification
 */
async function resendVerification(req, res, next) {
  try {
    const email = (req.body.email || '').trim().toLowerCase();
    if (!isValidEmail(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.',
      });
    }

    const user = await User.findOne({ email });
    if (!user || user.role !== 'customer') {
      return res.status(200).json({
        success: true,
        message:
          'If an unverified customer account exists for that email, a new verification link has been issued.',
      });
    }

    if (user.isEmailVerified) {
      return res.status(400).json({
        success: false,
        message: 'This account is already verified. Please sign in.',
      });
    }

    const verificationData = createVerificationTokenPair();
    user.emailVerificationTokenHash = verificationData.tokenHash;
    user.emailVerificationExpires = verificationData.expiresAt;
    await user.save();

    const emailDelivery = await sendVerificationEmail({
      to: user.email,
      fullName: user.fullName,
      token: verificationData.rawToken,
    });

    return res.status(200).json({
      success: true,
      message: 'A new verification link has been generated.',
      emailMode: emailDelivery.mode,
      ...(emailDelivery.previewUrl ? { verificationPreviewUrl: emailDelivery.previewUrl } : {}),
    });
  } catch (error) {
    return next(error);
  }
}

/**
 * GET /api/auth/me
 */
async function getMe(req, res) {
  return res.status(200).json({
    success: true,
    user: req.user.toSafeJSON(),
  });
}

module.exports = {
  register,
  login,
  verifyEmail,
  resendVerification,
  getMe,
};
