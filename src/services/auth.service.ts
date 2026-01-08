import { db } from '@/db'
import { refreshTokens, users, verificationTokens } from '@/db/schema'
import {
  generateAccessToken,
  generateOTP,
  generateOTPExpiry,
  generateRefreshToken,
  generateRefreshTokenExpiry,
  hashOTP,
  hashPassword,
  hashToken,
  isTokenExpired,
  normalizeEmail,
  verifyOTP,
  verifyPassword,
  verifyToken,
  type JWTPayload,
} from '@/lib/auth'
import { emailService } from '@/services/email.service'
import { TRPCError } from '@trpc/server'
import { and, desc, eq } from 'drizzle-orm'

export class AuthService {
  async signup(data: { name: string; email: string; password: string }) {
    const { name, email, password } = data
    const normalizedEmail = normalizeEmail(email)

    console.log('[AuthService] Starting signup for:', normalizedEmail)
    console.log('[AuthService] DATABASE_URL exists:', !!process.env.DATABASE_URL)

    let existingUser
    try {
      existingUser = await db.select().from(users).where(eq(users.email, normalizedEmail)).limit(1)
      console.log('[AuthService] Query succeeded, existingUser:', existingUser)
    } catch (error) {
      console.error('[AuthService] Query failed with error:', error)
      throw error
    }

    if (existingUser.length > 0) {
      throw new TRPCError({
        code: 'CONFLICT',
        message: 'An account with this email already exists',
      })
    }

    const hashedPassword = await hashPassword(password)

    const [newUser] = await db
      .insert(users)
      .values({
        name,
        email: normalizedEmail,
        password: hashedPassword,
        role: 'user',
        isEmailVerified: false,
        status: 'active',
      })
      .returning()

    await this.sendVerificationOTP(newUser.id, normalizedEmail, name)

    return {
      success: true,
      message: 'Account created! Please check your email for verification code.',
      email: normalizedEmail,
    }
  }

  async verifyEmail(data: { email: string; otp: string }) {
    const { email, otp } = data
    const normalizedEmail = normalizeEmail(email)

    const [user] = await db.select().from(users).where(eq(users.email, normalizedEmail)).limit(1)

    if (!user) {
      throw new TRPCError({
        code: 'NOT_FOUND',
        message: 'User not found',
      })
    }

    const [tokenRecord] = await db
      .select()
      .from(verificationTokens)
      .where(
        and(
          eq(verificationTokens.userId, user.id),
          eq(verificationTokens.type, 'email_verification'),
          eq(verificationTokens.used, false),
        ),
      )
      .orderBy(desc(verificationTokens.createdAt))
      .limit(1)

    if (!tokenRecord) {
      throw new TRPCError({
        code: 'NOT_FOUND',
        message: 'Invalid or expired verification code',
      })
    }

    if (isTokenExpired(tokenRecord.expiresAt)) {
      throw new TRPCError({
        code: 'BAD_REQUEST',
        message: 'Verification code has expired. Please request a new one.',
      })
    }

    const isValid = await verifyOTP(otp, tokenRecord.token)
    if (!isValid) {
      throw new TRPCError({
        code: 'BAD_REQUEST',
        message: 'Invalid verification code',
      })
    }

    await db.update(users).set({ isEmailVerified: true }).where(eq(users.id, user.id))

    await db.update(verificationTokens).set({ used: true }).where(eq(verificationTokens.id, tokenRecord.id))

    return {
      success: true,
      message: 'Email verified successfully! You can now login.',
    }
  }

  async resendOTP(email: string) {
    const normalizedEmail = normalizeEmail(email)

    const [user] = await db.select().from(users).where(eq(users.email, normalizedEmail)).limit(1)

    if (!user) {
      return {
        success: true,
        message: 'If an account exists with this email, a verification code has been sent.',
      }
    }

    if (user.isEmailVerified) {
      throw new TRPCError({
        code: 'BAD_REQUEST',
        message: 'Email is already verified',
      })
    }

    await this.sendVerificationOTP(user.id, normalizedEmail, user.name)

    return {
      success: true,
      message: 'A new verification code has been sent to your email',
    }
  }

  async login(
    data: { email: string; password: string },
    setCookie: (key: string, value: string, options: string) => void,
  ) {
    const { email, password } = data
    const normalizedEmail = normalizeEmail(email)

    const [user] = await db.select().from(users).where(eq(users.email, normalizedEmail)).limit(1)

    if (!user) {
      throw new TRPCError({
        code: 'UNAUTHORIZED',
        message: 'Invalid email or password',
      })
    }

    if (!user.isEmailVerified) {
      throw new TRPCError({
        code: 'FORBIDDEN',
        message: 'Please verify your email before logging in',
      })
    }

    if (user.status !== 'active') {
      throw new TRPCError({
        code: 'FORBIDDEN',
        message: 'Your account has been suspended',
      })
    }

    const isValidPassword = await verifyPassword(password, user.password)
    if (!isValidPassword) {
      throw new TRPCError({
        code: 'UNAUTHORIZED',
        message: 'Invalid email or password',
      })
    }

    const accessToken = await this.generateTokens(user.id, user.email, user.role)

    setCookie('access_token', accessToken.token, `Max-Age=${15 * 60}`)
    setCookie('refresh_token', accessToken.refreshToken, `Max-Age=${7 * 24 * 60 * 60}`)

    await db.update(users).set({ lastLoginAt: new Date() }).where(eq(users.id, user.id))

    const { password: _, ...userWithoutPassword } = user

    return {
      success: true,
      user: userWithoutPassword,
      message: 'Login successful',
    }
  }

  async logout(refreshToken: string | undefined, setCookie: (key: string, value: string, options: string) => void) {
    if (refreshToken) {
      await db
        .update(refreshTokens)
        .set({ revoked: true })
        .where(eq(refreshTokens.token, await hashToken(refreshToken)))
    }

    setCookie('access_token', '', 'Max-Age=0')
    setCookie('refresh_token', '', 'Max-Age=0')

    return {
      success: true,
      message: 'Logged out successfully',
    }
  }

  async updateProfile(userId: string, data: { name?: string; avatar?: string }) {
    const updateData: Record<string, unknown> = {}
    if (data.name) updateData.name = data.name
    if (data.avatar) updateData.avatar = data.avatar

    const [updatedUser] = await db.update(users).set(updateData).where(eq(users.id, userId)).returning()

    const { password: _, ...userWithoutPassword } = updatedUser

    return {
      success: true,
      user: userWithoutPassword,
    }
  }

  async changePassword(userId: string, currentPassword: string, newPassword: string) {
    const [user] = await db.select().from(users).where(eq(users.id, userId)).limit(1)

    if (!user) {
      throw new TRPCError({
        code: 'NOT_FOUND',
        message: 'User not found',
      })
    }

    const isValidPassword = await verifyPassword(currentPassword, user.password)
    if (!isValidPassword) {
      throw new TRPCError({
        code: 'UNAUTHORIZED',
        message: 'Current password is incorrect',
      })
    }

    const hashedPassword = await hashPassword(newPassword)
    await db.update(users).set({ password: hashedPassword }).where(eq(users.id, userId))
    await db.update(refreshTokens).set({ revoked: true }).where(eq(refreshTokens.userId, userId))

    return {
      success: true,
      message: 'Password changed successfully. Please login again.',
    }
  }

  async forgotPassword(email: string) {
    const normalizedEmail = normalizeEmail(email)

    const [user] = await db.select().from(users).where(eq(users.email, normalizedEmail)).limit(1)

    if (!user) {
      return {
        success: true,
        message: 'If an account exists with this email, a password reset link has been sent.',
      }
    }

    const resetToken = await generateOTP(32)
    const hashedToken = await hashToken(resetToken)
    const expiresAt = generateOTPExpiry(60)

    await db.insert(verificationTokens).values({
      userId: user.id,
      type: 'password_reset',
      token: hashedToken,
      expiresAt,
    })

    const resetLink = `${process.env.PUBLIC_URL || 'http://localhost:3000'}/reset-password/${resetToken}`

    try {
      await emailService.sendPasswordResetEmail(normalizedEmail, user.name, resetLink)
    } catch (error) {
      console.error('Failed to send reset email:', error)
    }

    return {
      success: true,
      message: 'If an account exists with this email, a password reset link has been sent.',
    }
  }

  async resetPassword(token: string, newPassword: string) {
    const tokenRecords = await db
      .select()
      .from(verificationTokens)
      .where(and(eq(verificationTokens.type, 'password_reset'), eq(verificationTokens.used, false)))
      .orderBy(desc(verificationTokens.createdAt))

    let tokenRecord = null
    for (const record of tokenRecords) {
      if (await verifyToken(token, record.token)) {
        tokenRecord = record
        break
      }
    }

    if (!tokenRecord) {
      throw new TRPCError({
        code: 'BAD_REQUEST',
        message: 'Invalid or expired reset token',
      })
    }

    if (isTokenExpired(tokenRecord.expiresAt)) {
      throw new TRPCError({
        code: 'BAD_REQUEST',
        message: 'Reset token has expired. Please request a new one.',
      })
    }

    const hashedPassword = await hashPassword(newPassword)

    await db.update(users).set({ password: hashedPassword }).where(eq(users.id, tokenRecord.userId))
    await db.update(verificationTokens).set({ used: true }).where(eq(verificationTokens.id, tokenRecord.id))
    await db.update(refreshTokens).set({ revoked: true }).where(eq(refreshTokens.userId, tokenRecord.userId))

    return {
      success: true,
      message: 'Password reset successful. You can now login with your new password.',
    }
  }

  private async sendVerificationOTP(userId: string, email: string, name: string) {
    const otp = await generateOTP(6)
    const hashedOTP = await hashOTP(otp)
    const expiresAt = generateOTPExpiry(15)

    await db.insert(verificationTokens).values({
      userId,
      type: 'email_verification',
      token: hashedOTP,
      expiresAt,
    })
    try {
      await emailService.sendVerificationEmail(email, name, otp)
    } catch (error) {
      console.error('Failed to send verification email:', error)
    }
  }

  private async generateTokens(userId: string, email: string, role: string) {
    const payload: JWTPayload = {
      userId,
      email,
      role: role as 'user' | 'admin',
    }

    const accessToken = await generateAccessToken(payload)
    const refreshToken = await generateRefreshToken(payload)
    const hashedRefreshToken = await hashToken(refreshToken)
    const refreshExpiry = generateRefreshTokenExpiry(7)

    await db.insert(refreshTokens).values({
      userId,
      token: hashedRefreshToken,
      expiresAt: refreshExpiry,
    })

    return {
      token: accessToken,
      refreshToken,
    }
  }
}

export const authService = new AuthService()
