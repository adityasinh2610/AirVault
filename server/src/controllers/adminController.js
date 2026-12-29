const User = require('../models/User');
const {
  normalizePhone,
  isValidAustralianPhone,
  isValidEmail,
  validatePasswordStrength,
} = require('../utils/validators');

/**
 * POST /api/admin/create
 * Creates a new administrator account. Requires authenticated admin.
 */
async function createAdmin(req, res, next) {
  try {
    const { fullName, email, password, phone } = req.body;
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

    const normalizedPhone = normalizePhone(phone);
    if (!isValidAustralianPhone(phone)) {
      fieldErrors.phone = 'Please enter a valid Australian phone number.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Please correct the highlighted fields.',
        errors: fieldErrors,
      });
    }

    const existing = await User.findOne({
      $or: [{ email: normalizedEmail }, { phone: normalizedPhone }],
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email or phone number already exists.',
      });
    }

    const adminUser = await User.create({
      fullName: fullName.trim(),
      email: normalizedEmail,
      password,
      phone: normalizedPhone,
      businessName: 'Advanced Air Parts Pty Ltd',
      businessAddress: 'Guildford, NSW 2161, Australia',
      role: 'admin',
      isEmailVerified: true,
      accountStatus: 'active',
      createdBy: req.user._id,
    });

    return res.status(201).json({
      success: true,
      message: 'Administrator account created successfully.',
      admin: adminUser.toSafeJSON(),
    });
  } catch (error) {
    return next(error);
  }
}

/**
 * GET /api/admin/overview
 * Returns real user statistics for the Admin Dashboard.
 */
async function getOverview(req, res, next) {
  try {
    const [totalCustomers, verifiedCustomers, pendingCustomers, totalAdmins, recentCustomers] =
      await Promise.all([
        User.countDocuments({ role: 'customer' }),
        User.countDocuments({ role: 'customer', isEmailVerified: true }),
        User.countDocuments({ role: 'customer', isEmailVerified: false }),
        User.countDocuments({ role: 'admin' }),
        User.find({ role: 'customer' })
          .sort({ createdAt: -1 })
          .limit(5)
          .select('-password -emailVerificationTokenHash -emailVerificationExpires'),
      ]);

    return res.status(200).json({
      success: true,
      stats: {
        totalCustomers,
        verifiedCustomers,
        pendingCustomers,
        totalAdmins,
      },
      recentCustomers: recentCustomers.map((c) => c.toSafeJSON()),
    });
  } catch (error) {
    return next(error);
  }
}

/**
 * GET /api/admin/customers
 */
async function getCustomers(req, res, next) {
  try {
    const { search = '', status = 'all' } = req.query;
    const filter = { role: 'customer' };

    if (status && status !== 'all') {
      filter.accountStatus = status;
    }

    if (search.trim()) {
      const regex = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [
        { fullName: regex },
        { email: regex },
        { businessName: regex },
        { phone: regex },
        { abn: regex },
      ];
    }

    const customers = await User.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      customers: customers.map((c) => c.toSafeJSON()),
    });
  } catch (error) {
    return next(error);
  }
}

/**
 * GET /api/admin/customers/:id
 */
async function getCustomerById(req, res, next) {
  try {
    const customer = await User.findOne({ _id: req.params.id, role: 'customer' });
    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Customer account not found.',
      });
    }

    return res.status(200).json({
      success: true,
      customer: customer.toSafeJSON(),
    });
  } catch (error) {
    return next(error);
  }
}

/**
 * GET /api/admin/admins
 */
async function getAdmins(req, res, next) {
  try {
    const admins = await User.find({ role: 'admin' }).sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      admins: admins.map((a) => a.toSafeJSON()),
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createAdmin,
  getOverview,
  getCustomers,
  getCustomerById,
  getAdmins,
};
