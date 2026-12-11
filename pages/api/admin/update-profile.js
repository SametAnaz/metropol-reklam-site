import bcrypt from 'bcryptjs';
import prisma from '../../../lib/db';
import { requireAdmin, sameOrigin, validEmail } from '../../../lib/apiAuth';

export default async function handler(req, res) {
  if (req.method !== 'PUT') return res.status(405).end();
  if (!sameOrigin(req)) return res.status(403).json({ message: 'Geçersiz kaynak' });
  const auth = await requireAdmin(req, res);
  if (!auth) return;
  const { name, title, bio, currentPassword } = req.body || {};
  const email = typeof req.body?.email === 'string' && req.body.email.trim().toLowerCase();
  if (typeof name !== 'string' || !name.trim() || name.length > 80 || !validEmail(email) ||
      (title != null && (typeof title !== 'string' || title.length > 120)) ||
      (bio != null && (typeof bio !== 'string' || bio.length > 1000))) {
    return res.status(400).json({ message: 'Profil bilgileri geçersiz' });
  }
  try {
    const where = { id: auth.user.id, email: auth.user.email, isActive: true };
    if (email !== auth.user.email.toLowerCase()) {
      const account = await prisma.user.findUnique({ where, select: { password: true } });
      if (!account || typeof currentPassword !== 'string' || !currentPassword || currentPassword.length > 200 ||
          !await bcrypt.compare(currentPassword, account.password)) {
        return res.status(403).json({ message: 'Mevcut şifre hatalı' });
      }
      where.password = account.password;
    }
    const user = await prisma.user.update({
      where, data: { name: name.trim(), email, title, bio },
      select: { id: true, name: true, email: true, title: true, bio: true }
    });
    return res.status(200).json({ message: 'Profil güncellendi', user });
  } catch (error) {
    console.error('Profile update error:', error);
    if (error.code === 'P2002') return res.status(400).json({ message: 'E-posta zaten kullanılıyor' });
    return res.status(500).json({ message: 'Profil güncellenemedi' });
  }
}
