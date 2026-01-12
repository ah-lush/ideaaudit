import nodemailer from 'nodemailer'

const SMTP_HOST = process.env.SMTP_HOST || 'smtp.gmail.com'
const SMTP_PORT = parseInt(process.env.SMTP_PORT || '587')
const SMTP_USER = process.env.SMTP_USER
const SMTP_PASSWORD = process.env.SMTP_PASSWORD
const FROM_EMAIL = process.env.FROM_EMAIL || SMTP_USER

export class EmailService {
  private transporter: nodemailer.Transporter

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: SMTP_PORT,
      secure: false,
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASSWORD,
      },
    })
  }

  async sendVerificationEmail(email: string, name: string, otp: string): Promise<void> {
    const mailOptions = {
      from: `"Idea Audit" <${FROM_EMAIL}>`,
      to: email,
      subject: 'Verify Your Email - Idea Audit',
      html: this.getVerificationTemplate(name, otp),
    }

    try {
      await this.transporter.sendMail(mailOptions)
      console.log(`Verification email sent to ${email}`)
    } catch (error) {
      console.error('Error sending verification email:', error)
      throw new Error('Failed to send verification email')
    }
  }

  async sendPasswordResetEmail(email: string, name: string, resetLink: string): Promise<void> {
    const mailOptions = {
      from: `"BioPet" <${FROM_EMAIL}>`,
      to: email,
      subject: 'Reset Your Password - BioPet',
      html: this.getPasswordResetTemplate(name, resetLink),
    }

    try {
      await this.transporter.sendMail(mailOptions)
      console.log(`Password reset email sent to ${email}`)
    } catch (error) {
      console.error('Error sending password reset email:', error)
      throw new Error('Failed to send password reset email')
    }
  }

  private getVerificationTemplate(name: string, otp: string): string {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Verify Your Email</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      background-color: #f5f5f5;
      line-height: 1.6;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      padding: 20px;
    }
    .header {
      background: linear-gradient(135deg, oklch(0.55 0.17 145) 0%, oklch(0.45 0.15 145) 100%);
      padding: 30px;
      text-align: center;
      border-radius: 8px 8px 0 0;
    }
    .header h1 {
      margin: 0;
      color: white;
      font-size: 28px;
      font-weight: 700;
    }
    .content {
      background-color: white;
      padding: 40px;
      border-radius: 0 0 8px 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    .greeting {
      font-size: 18px;
      color: #333;
      margin-bottom: 20px;
    }
    .message {
      color: #666;
      margin-bottom: 30px;
    }
    .otp-container {
      background-color: oklch(0.95 0.02 145);
      padding: 25px;
      border-radius: 8px;
      text-align: center;
      margin: 30px 0;
      border: 2px dashed oklch(0.55 0.17 145);
    }
    .otp-label {
      font-size: 14px;
      color: #666;
      margin-bottom: 10px;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .otp-code {
      font-size: 36px;
      font-weight: 700;
      color: oklch(0.55 0.17 145);
      letter-spacing: 8px;
      font-family: 'Courier New', monospace;
    }
    .expiry-notice {
      background-color: #fff3cd;
      border-left: 4px solid #ffc107;
      padding: 15px;
      margin: 20px 0;
      border-radius: 4px;
    }
    .expiry-notice p {
      margin: 0;
      color: #856404;
      font-size: 14px;
    }
    .security-notice {
      background-color: #f8d7da;
      border-left: 4px solid #dc3545;
      padding: 15px;
      margin: 20px 0;
      border-radius: 4px;
    }
    .security-notice p {
      margin: 0;
      color: #721c24;
      font-size: 14px;
    }
    .footer {
      text-align: center;
      padding: 20px;
      color: #999;
      font-size: 14px;
    }
    .footer a {
      color: oklch(0.55 0.17 145);
      text-decoration: none;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1> Idea Audit</h1>
    </div>
    <div class="content">
      <p class="greeting">Hi ${name},</p>
      <p class="message">Thank you for signing up for BioPet! To complete your registration, please verify your email address using the OTP code below:</p>

      <div class="otp-container">
        <div class="otp-label">Your Verification Code</div>
        <div class="otp-code">${otp}</div>
      </div>

      <div class="expiry-notice">
        <p>⏰ <strong>This code will expire in 15 minutes.</strong></p>
      </div>

      <div class="security-notice">
        <p>🔒 <strong>Security Notice:</strong> Never share this code with anyone. Our team will never ask for your OTP.</p>
      </div>

      <p class="message">If you didn't create an account with BioPet, you can safely ignore this email.</p>

      <p class="message">Best regards,<br>The BioPet Team</p>
    </div>
    <div class="footer">
      <p>© 2025 BioPet. All rights reserved.</p>
      <p>Need help? <a href="mailto:support@biopet.com">Contact Support</a></p>
    </div>
  </div>
</body>
</html>
    `.trim()
  }

  private getPasswordResetTemplate(name: string, resetLink: string): string {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reset Your Password</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      background-color: #f5f5f5;
      line-height: 1.6;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      padding: 20px;
    }
    .header {
      background: linear-gradient(135deg, oklch(0.55 0.17 145) 0%, oklch(0.45 0.15 145) 100%);
      padding: 30px;
      text-align: center;
      border-radius: 8px 8px 0 0;
    }
    .header h1 {
      margin: 0;
      color: white;
      font-size: 28px;
      font-weight: 700;
    }
    .content {
      background-color: white;
      padding: 40px;
      border-radius: 0 0 8px 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    .greeting {
      font-size: 18px;
      color: #333;
      margin-bottom: 20px;
    }
    .message {
      color: #666;
      margin-bottom: 30px;
    }
    .reset-button {
      display: inline-block;
      background-color: oklch(0.55 0.17 145);
      color: white;
      padding: 15px 40px;
      text-decoration: none;
      border-radius: 6px;
      font-weight: 600;
      font-size: 16px;
      text-align: center;
      margin: 30px 0;
    }
    .reset-button:hover {
      background-color: oklch(0.5 0.15 145);
    }
    .expiry-notice {
      background-color: #fff3cd;
      border-left: 4px solid #ffc107;
      padding: 15px;
      margin: 20px 0;
      border-radius: 4px;
    }
    .expiry-notice p {
      margin: 0;
      color: #856404;
      font-size: 14px;
    }
    .security-notice {
      background-color: #f8d7da;
      border-left: 4px solid #dc3545;
      padding: 15px;
      margin: 20px 0;
      border-radius: 4px;
    }
    .security-notice p {
      margin: 0;
      color: #721c24;
      font-size: 14px;
    }
    .footer {
      text-align: center;
      padding: 20px;
      color: #999;
      font-size: 14px;
    }
    .footer a {
      color: oklch(0.55 0.17 145);
      text-decoration: none;
    }
    .link-fallback {
      word-break: break-all;
      color: oklch(0.55 0.17 145);
      font-size: 12px;
      margin-top: 20px;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🐾 BioPet</h1>
    </div>
    <div class="content">
      <p class="greeting">Hi ${name},</p>
      <p class="message">We received a request to reset your password for your BioPet account. Click the button below to create a new password:</p>

      <div style="text-align: center;">
        <a href="${resetLink}" class="reset-button">Reset Password</a>
      </div>

      <p class="message">Or copy and paste this link into your browser:</p>
      <p class="link-fallback">${resetLink}</p>

      <div class="expiry-notice">
        <p>⏰ <strong>This link will expire in 1 hour.</strong></p>
      </div>

      <div class="security-notice">
        <p>🔒 <strong>Security Notice:</strong> If you didn't request a password reset, please ignore this email or contact support if you have concerns.</p>
      </div>

      <p class="message">Best regards,<br>The BioPet Team</p>
    </div>
    <div class="footer">
      <p>© 2025 BioPet. All rights reserved.</p>
      <p>Need help? <a href="mailto:support@biopet.com">Contact Support</a></p>
    </div>
  </div>
</body>
</html>
    `.trim()
  }
}

export const emailService = new EmailService()
