import prisma from '../../../lib/db';
import { validEmail, sameOrigin, rateLimit } from '../../../lib/apiAuth';
import bcrypt from 'bcryptjs';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!sameOrigin(req)) return res.status(403).json({ error: 'Geçersiz kaynak' });
  if (!rateLimit(req, 'register', { limit: 5, windowMs: 3600000 })) {
    return res.status(429).json({ error: 'Çok fazla kayıt isteği. Daha sonra tekrar deneyin.' });
  }
  const { password } = req.body || {};
  const email = typeof req.body?.email === 'string' && req.body.email.trim().toLowerCase();
  const name = typeof req.body?.name === 'string' && req.body.name.trim();
  if (!validEmail(email) || !name || name.length < 2 || name.length > 80 ||
      typeof password !== 'string' || password.length < 10 || password.length > 200) {
    return res.status(400).json({ error: 'Geçerli bir e-posta, 2–80 karakterlik ad ve 10–200 karakterlik şifre girin.' });
  }
  const success = { success: true, message: 'Kayıt talebiniz alındı. Yeni hesaplar yönetici onayından sonra açılır.' };
  try {
    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Get user's IP address
    const forwarded = req.headers["x-forwarded-for"];
    const ip = forwarded ? String(forwarded).split(',')[0].trim() : req.socket.remoteAddress;
    
    // Get user agent info
    const userAgent = req.headers["user-agent"];

    // Create user - inactive by default
    await prisma.user.create({
      data: {
        email,
        name,
        password: hashedPassword,
        isActive: false, // Inactive by default until manually approved
        ipAddress: ip,
        userAgent: userAgent,
        // We'll get more detailed device info from userAgent
        deviceInfo: JSON.stringify({
          browser: userAgent?.split('(')[0] || 'Unknown',
          os: userAgent?.split('(')[1]?.split(')')[0] || 'Unknown'
        }),
      },
    });

    return res.status(201).json(success);
  } catch (error) {
    if (error.code === 'P2002') return res.status(201).json(success);
    console.error('Registration error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
