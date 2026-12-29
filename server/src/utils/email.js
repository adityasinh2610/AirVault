const nodemailer = require('nodemailer');
const env = require('../config/env');

let transporter = null;

function getTransporter() {
  if (transporter) return transporter;
  if (env.emailVerificationMode !== 'smtp') return null;

  if (!env.smtp.host || !env.smtp.user || !env.smtp.pass) {
    console.warn(
      'EMAIL_VERIFICATION_MODE is set to "smtp", but SMTP credentials are incomplete. Falling back to console logging.'
    );
    return null;
  }

  transporter = nodemailer.createTransport({
    host: env.smtp.host,
    port: env.smtp.port,
    secure: env.smtp.secure,
    auth: {
      user: env.smtp.user,
      pass: env.smtp.pass,
    },
  });

  return transporter;
}

/**
 * Sends a verification email or logs it in console mode.
 * Never throws if email credentials are absent unless SMTP fails in smtp mode.
 */
async function sendVerificationEmail({ to, fullName, token }) {
  const verifyUrl = `${env.clientUrl}/verify-email?token=${encodeURIComponent(token)}`;

  if (env.emailVerificationMode === 'disabled') {
    return { delivered: false, mode: 'disabled' };
  }

  const smtpTransporter = getTransporter();
  if (smtpTransporter) {
    await smtpTransporter.sendMail({
      from: env.emailFrom,
      to,
      subject: 'Verify your AirVault Trade Account',
      text: `Hello ${fullName},\n\nPlease verify your AirVault trade account by opening the link below:\n${verifyUrl}\n\nThis link expires in ${env.emailVerificationExpiresHours} hours.\n\nAdvanced Air Parts Pty Ltd`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; color: #1e293b;">
          <h2 style="color: #0f4c81;">Verify your AirVault Trade Account</h2>
          <p>Hello ${fullName},</p>
          <p>Thank you for registering with <strong>AirVault</strong> (Advanced Air Parts Pty Ltd).</p>
          <p>Please verify your email address to activate your trade account:</p>
          <p style="margin: 24px 0;">
            <a href="${verifyUrl}" style="background-color: #0f4c81; color: #ffffff; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 600;">
              Verify Email Address
            </a>
          </p>
          <p style="font-size: 13px; color: #64748b;">
            If the button does not work, copy and paste this link into your browser:<br />
            <a href="${verifyUrl}">${verifyUrl}</a>
          </p>
          <p style="font-size: 12px; color: #94a3b8;">
            This verification link expires in ${env.emailVerificationExpiresHours} hours.
          </p>
        </div>
      `,
    });

    return { delivered: true, mode: 'smtp' };
  }

  // Console / development fallback when SMTP is not configured
  console.log('--- [AirVault Email Verification (Console Mode)] ---');
  console.log(`To: ${to}`);
  console.log(`Verification URL: ${verifyUrl}`);
  console.log('----------------------------------------------------');

  return {
    delivered: false,
    mode: 'console',
    previewUrl: env.nodeEnv === 'development' ? verifyUrl : undefined,
  };
}

module.exports = {
  sendVerificationEmail,
};
