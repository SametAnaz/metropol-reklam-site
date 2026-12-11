import prisma from '../../../lib/db';
import bcrypt from 'bcryptjs';
import { requireAdmin, sameOrigin, rateLimit } from '../../../lib/apiAuth';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  if (!sameOrigin(req)) return res.status(403).json({ message: 'Geçersiz kaynak' });
  const auth = await requireAdmin(req, res);
  if (!auth) return;
  if (!rateLimit(req, 'change-password', { limit: 5, windowMs: 15 * 60000 })) {
    return res.status(429).json({ message: 'Çok fazla deneme. Daha sonra tekrar deneyin.' });
  }
  try {
    const { currentPassword, newPassword } = req.body || {};

    if (typeof currentPassword !== 'string' || !currentPassword || currentPassword.length > 200 || typeof newPassword !== 'string') {
      return res.status(400).json({ message: 'Mevcut şifrenizi ve yeni şifrenizi girin' });
    }

    if (newPassword.length < 10 || newPassword.length > 200 || newPassword === currentPassword) {
      return res.status(400).json({ message: 'Yeni şifre 10–200 karakter olmalı ve mevcut şifreden farklı olmalıdır.' });
    }

    // Get the user from the database
    const user = await prisma.user.findUnique({
      where: {
        id: auth.user.id,
      },
    });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Verify current password
    const isPasswordValid = await bcrypt.compare(currentPassword, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: 'Mevcut şifre hatalı' });
    }

    if (await bcrypt.compare(newPassword, user.password)) {
      return res.status(400).json({ message: 'Yeni şifre mevcut şifreden farklı olmalıdır.' });
    }

    // Hash and update the new password
    const hashedPassword = await bcrypt.hash(newPassword, 12);
    await prisma.user.update({
      where: {
        id: user.id, password: user.password, isActive: true,
      },
      data: {
        password: hashedPassword,
      },
    });

    return res.status(200).json({ message: 'Password updated successfully' });
  } catch (error) {
    console.error('Password change error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
}
