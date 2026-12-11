import { integer, requireAdmin, sameOrigin } from '../../../lib/apiAuth';
import prisma from '../../../lib/db';

export default async function handler(req, res) {
  try {
    const auth = await requireAdmin(req, res);
    if (!auth) return;
    if (req.method === 'GET') return await handleGet(req, res);
    if (!['PUT', 'DELETE'].includes(req.method)) return res.status(405).end();
    if (!sameOrigin(req)) return res.status(403).json({ message: 'Geçersiz kaynak' });

    const id = integer(req.body?.userId);
    if (!(id > 0)) return res.status(400).json({ message: 'Geçersiz kullanıcı kimliği' });
    if (id === auth.user.id) return res.status(400).json({ message: 'Kendi hesabınızda bu işlemi yapamazsınız' });
    const active = req.body?.updates?.isActive;
    if (req.method === 'PUT' && typeof active !== 'boolean') {
      return res.status(400).json({ message: 'Aktiflik durumu geçersiz' });
    }
    // Serialize the active-admin check with the mutation, including concurrent approvals/removals.
    const [status, body] = await prisma.$transaction(async tx => {
      const actor = await tx.user.findUnique({ where: { id: auth.user.id }, select: { isActive: true } });
      if (!actor?.isActive) return [401, { message: 'Yetkisiz erişim' }];
      const user = await tx.user.findUnique({ where: { id }, select: { email: true, isActive: true } });
      if (!user) return [404, { message: 'Kullanıcı bulunamadı' }];
      if (req.method === 'DELETE') {
        if (user.isActive) return [403, { message: 'Aktif kullanıcılar silinemez. Önce deaktif yapınız.' }];
        await tx.user.delete({ where: { id } });
        return [200, { message: 'Kullanıcı başarıyla silindi', deletedUser: { id, email: user.email } }];
      }
      if (user.isActive && !active && await tx.user.count({ where: { isActive: true } }) <= 1) {
        return [403, { message: 'Son aktif yönetici devre dışı bırakılamaz' }];
      }
      const updatedFields = await tx.user.update({
        where: { id }, data: { isActive: active }, select: { isActive: true, updatedAt: true }
      });
      return [200, { message: 'Kullanıcı aktivasyon durumu başarıyla güncellendi', updatedFields }];
    }, { isolationLevel: 'Serializable' });
    return res.status(status).json(body);
  } catch (error) {
    console.error('User management error:', error);
    if (error.code === 'P2034') return res.status(409).json({ message: 'Eşzamanlı işlem. Tekrar deneyin.' });
    return res.status(500).json({ message: 'Sunucu hatası' });
  }
}

// Kullanıcıları listeleme
async function handleGet(req, res) {
  try {
    const users = await prisma.user.findMany({
      orderBy: {
        createdAt: 'desc'
      },
      select: {
        id: true,
        name: true,
        email: true,
        isActive: true,
        image: true,
        emailVerified: true,
        createdAt: true,
        updatedAt: true,
        ipAddress: true,
        userAgent: true,
        deviceInfo: true,
        location: true
      }
    });
    
    return res.status(200).json({ users });
  } catch (error) {
    console.error('Error fetching users:', error);
    return res.status(500).json({ message: 'Kullanıcılar yüklenirken hata oluştu' });
  }
}
