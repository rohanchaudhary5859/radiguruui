// ============================================================
// MEDIGRAM EMAIL & OTP SERVICE
// Handles email verification and OTP sending
// ============================================================

const nodemailer = require('nodemailer');
require('dotenv').config();

class EmailService {
  constructor() {
    // Configure email service
    // For development: using Ethereal Email (fake SMTP)
    // For production: use Gmail, SendGrid, AWS SES, etc.
    
    this.isProduction = process.env.NODE_ENV === 'production';
    
    // For testing, we'll use console logging
    // In production, configure a real email service
    this.transporter = null;
    
    if (this.isProduction && process.env.SMTP_HOST) {
      this.transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT || 587,
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS
        }
      });
    } else {
      // Development: fake transporter that logs to console
      this.transporter = {
        sendMail: async (mailOptions) => {
          console.log('📧 [DEV] Email would be sent:');
          console.log(mailOptions);
          return { messageId: `dev_${Date.now()}` };
        }
      };
    }
  }

  // Generate OTP
  generateOTP(length = 6) {
    return Math.floor(Math.pow(10, length - 1) + Math.random() * 9 * Math.pow(10, length - 1)).toString();
  }

  // Send verification OTP email
  async sendVerificationOTP(email, otp, name) {
    const mailOptions = {
      from: process.env.SMTP_FROM || 'noreply@medigram.com',
      to: email,
      subject: '🏥 Medigram Email Verification - Your OTP Code',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <style>
            body { font-family: Arial, sans-serif; background-color: #f5f5f5; }
            .container { max-width: 600px; margin: 0 auto; background-color: white; padding: 40px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
            .header { text-align: center; margin-bottom: 30px; }
            .logo { font-size: 24px; font-weight: bold; color: #00a8b5; margin-bottom: 10px; }
            .otp-box { background-color: #f0f0f0; border: 2px dashed #00a8b5; border-radius: 8px; padding: 20px; text-align: center; margin: 30px 0; }
            .otp-code { font-size: 36px; font-weight: bold; color: #00a8b5; letter-spacing: 5px; }
            .otp-expiry { color: #666; font-size: 12px; margin-top: 10px; }
            .message { color: #333; line-height: 1.6; margin: 20px 0; }
            .footer { text-align: center; color: #999; font-size: 12px; margin-top: 30px; border-top: 1px solid #eee; padding-top: 20px; }
            .button { display: inline-block; background-color: #00a8b5; color: white; padding: 12px 30px; border-radius: 5px; text-decoration: none; margin-top: 20px; }
            .warning { background-color: #fffbea; border-left: 4px solid #ffc107; padding: 10px; margin: 20px 0; color: #856404; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <div class="logo">🏥 Medigram</div>
              <h1 style="color: #333; margin: 10px 0;">Email Verification</h1>
            </div>

            <div class="message">
              <p>Hello ${name || 'User'},</p>
              <p>Thank you for signing up on Medigram! To complete your account setup and verify your email address, please use the OTP code below:</p>
            </div>

            <div class="otp-box">
              <div class="otp-code">${otp}</div>
              <div class="otp-expiry">Valid for 10 minutes</div>
            </div>

            <div class="warning">
              <strong>⚠️ Important:</strong> Never share this code with anyone. Medigram will never ask for this code via email or phone.
            </div>

            <div class="message">
              <p>If you didn't sign up for Medigram, please ignore this email or contact our support team.</p>
            </div>

            <div style="text-align: center;">
              <a href="https://medigram.com" class="button">Back to Medigram</a>
            </div>

            <div class="footer">
              <p>© 2024 Medigram. All rights reserved.<br>
              <a href="https://medigram.com/privacy" style="color: #00a8b5; text-decoration: none;">Privacy Policy</a> | 
              <a href="https://medigram.com/terms" style="color: #00a8b5; text-decoration: none;">Terms of Service</a></p>
            </div>
          </div>
        </body>
        </html>
      `
    };

    try {
      const result = await this.transporter.sendMail(mailOptions);
      console.log(`✓ OTP email sent to ${email}`);
      return { success: true, messageId: result.messageId };
    } catch (error) {
      console.error(`✗ Failed to send OTP email to ${email}:`, error);
      return { success: false, error: error.message };
    }
  }

  // Send password reset email
  async sendPasswordResetEmail(email, resetLink, name) {
    const mailOptions = {
      from: process.env.SMTP_FROM || 'noreply@medigram.com',
      to: email,
      subject: '🏥 Medigram Password Reset Link',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <style>
            body { font-family: Arial, sans-serif; background-color: #f5f5f5; }
            .container { max-width: 600px; margin: 0 auto; background-color: white; padding: 40px; border-radius: 10px; }
            .header { text-align: center; margin-bottom: 30px; }
            .logo { font-size: 24px; font-weight: bold; color: #00a8b5; }
            .button { display: inline-block; background-color: #00a8b5; color: white; padding: 12px 30px; border-radius: 5px; text-decoration: none; margin: 20px 0; }
            .message { color: #333; line-height: 1.6; }
            .footer { text-align: center; color: #999; font-size: 12px; margin-top: 30px; border-top: 1px solid #eee; padding-top: 20px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <div class="logo">🏥 Medigram</div>
              <h1 style="color: #333;">Password Reset</h1>
            </div>

            <div class="message">
              <p>Hi ${name || 'User'},</p>
              <p>We received a request to reset your password. Click the button below to create a new password:</p>
            </div>

            <div style="text-align: center;">
              <a href="${resetLink}" class="button">Reset Password</a>
            </div>

            <div class="message">
              <p><strong>This link expires in 1 hour.</strong></p>
              <p>If you didn't request this, please ignore this email. Your password remains unchanged.</p>
            </div>

            <div class="footer">
              <p>© 2024 Medigram</p>
            </div>
          </div>
        </body>
        </html>
      `
    };

    try {
      const result = await this.transporter.sendMail(mailOptions);
      console.log(`✓ Password reset email sent to ${email}`);
      return { success: true, messageId: result.messageId };
    } catch (error) {
      console.error(`✗ Failed to send password reset email:`, error);
      return { success: false, error: error.message };
    }
  }

  // Send welcome email
  async sendWelcomeEmail(email, name) {
    const mailOptions = {
      from: process.env.SMTP_FROM || 'noreply@medigram.com',
      to: email,
      subject: '🎉 Welcome to Medigram!',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <style>
            body { font-family: Arial, sans-serif; background-color: #f5f5f5; }
            .container { max-width: 600px; margin: 0 auto; background-color: white; padding: 40px; border-radius: 10px; }
            .header { background: linear-gradient(135deg, #00a8b5 0%, #0089a0 100%); color: white; padding: 20px; border-radius: 10px; margin-bottom: 30px; text-align: center; }
            .header h1 { margin: 0; }
            .features { margin: 20px 0; }
            .feature { margin: 15px 0; padding: 10px; background-color: #f9f9f9; border-left: 4px solid #00a8b5; }
            .button { display: inline-block; background-color: #00a8b5; color: white; padding: 12px 30px; border-radius: 5px; text-decoration: none; margin-top: 20px; }
            .footer { text-align: center; color: #999; font-size: 12px; margin-top: 30px; border-top: 1px solid #eee; padding-top: 20px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🏥 Welcome to Medigram, ${name}!</h1>
              <p>Your professional healthcare network awaits</p>
            </div>

            <div class="features">
              <div class="feature">
                <strong>📝 Share Medical Insights</strong> - Post cases, treatments, and experiences
              </div>
              <div class="feature">
                <strong>❓ Expert Q&A</strong> - Get answers from verified specialists
              </div>
              <div class="feature">
                <strong>👥 Join Communities</strong> - Connect with specialists in your field
              </div>
              <div class="feature">
                <strong>💬 Direct Messaging</strong> - Collaborate with colleagues
              </div>
              <div class="feature">
                <strong>✓ Verify Credentials</strong> - Build trust with your credentials
              </div>
            </div>

            <div style="text-align: center;">
              <a href="https://medigram.com/app" class="button">Get Started</a>
            </div>

            <div class="footer">
              <p>© 2024 Medigram | Building the future of healthcare collaboration</p>
            </div>
          </div>
        </body>
        </html>
      `
    };

    try {
      const result = await this.transporter.sendMail(mailOptions);
      console.log(`✓ Welcome email sent to ${email}`);
      return { success: true, messageId: result.messageId };
    } catch (error) {
      console.error(`✗ Failed to send welcome email:`, error);
      return { success: false, error: error.message };
    }
  }

  // Send notification email
  async sendNotificationEmail(email, subject, message, actionUrl, actionText) {
    const mailOptions = {
      from: process.env.SMTP_FROM || 'noreply@medigram.com',
      to: email,
      subject: `🏥 ${subject}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; background-color: #f5f5f5; }
            .container { max-width: 600px; margin: 0 auto; background-color: white; padding: 40px; border-radius: 10px; }
            .header { color: #00a8b5; margin-bottom: 20px; }
            .message { color: #333; line-height: 1.6; margin: 20px 0; }
            .button { display: inline-block; background-color: #00a8b5; color: white; padding: 12px 30px; border-radius: 5px; text-decoration: none; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🏥 Medigram</h1>
            </div>
            <div class="message">${message}</div>
            <div style="text-align: center;">
              <a href="${actionUrl}" class="button">${actionText}</a>
            </div>
          </div>
        </body>
        </html>
      `
    };

    try {
      const result = await this.transporter.sendMail(mailOptions);
      return { success: true, messageId: result.messageId };
    } catch (error) {
      console.error(`✗ Failed to send notification email:`, error);
      return { success: false, error: error.message };
    }
  }
}

module.exports = new EmailService();
