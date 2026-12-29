const mongoose = require('mongoose');
const env = require('../config/env');
const connectDB = require('../config/db');
const User = require('../models/User');
const { normalizePhone, isValidEmail, validatePasswordStrength } = require('../utils/validators');

async function seedInitialAdmin() {
  const fullName = (process.env.INITIAL_ADMIN_NAME || 'System Administrator').trim();
  const email = (process.env.INITIAL_ADMIN_EMAIL || '').trim().toLowerCase();
  const password = process.env.INITIAL_ADMIN_PASSWORD || '';
  const phone = normalizePhone(process.env.INITIAL_ADMIN_PHONE || '0400000000');

  if (!isValidEmail(email)) {
    console.error('Invalid or missing INITIAL_ADMIN_EMAIL in .env');
    process.exit(1);
  }

  const passwordCheck = validatePasswordStrength(password);
  if (!passwordCheck.valid) {
    console.error(`Weak INITIAL_ADMIN_PASSWORD: ${passwordCheck.message}`);
    process.exit(1);
  }

  await connectDB();

  const existingAdmin = await User.findOne({ role: 'admin' });
  if (existingAdmin) {
    console.log(`An admin account already exists (${existingAdmin.email}). Skipping seed.`);
    await mongoose.disconnect();
    return;
  }

  const existingEmail = await User.findOne({ email });
  if (existingEmail) {
    console.error(`Cannot seed admin: email ${email} is already in use by another account.`);
    await mongoose.disconnect();
    process.exit(1);
  }

  const admin = await User.create({
    fullName,
    email,
    password,
    phone,
    businessName: 'Advanced Air Parts Pty Ltd',
    businessAddress: 'Guildford, NSW 2161, Australia',
    role: 'admin',
    isEmailVerified: true,
    accountStatus: 'active',
  });

  console.log(`Initial admin created successfully: ${admin.email}`);
  await mongoose.disconnect();
}

seedInitialAdmin().catch(async (err) => {
  console.error('Admin seed failed:', err.message);
  await mongoose.disconnect();
  process.exit(1);
});
