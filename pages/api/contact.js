// pages/api/contact.js

import { validEmail, rateLimit, sameOrigin } from '../../lib/apiAuth';
import { Resend } from 'resend';

const getResend = () => new Resend(process.env.RESEND_API_KEY);

// reCAPTCHA doğrulama fonksiyonu
async function verifyRecaptcha(token) {
  const secretKey = process.env.RECAPTCHA_SECRET_KEY;
  
  if (!secretKey) return false;
  const response = await fetch('https://www.google.com/recaptcha/api/siteverify', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({ secret: secretKey, response: token }),
  });

  const data = await response.json();
  return response.ok && data.success === true;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  if (!sameOrigin(req)) return res.status(403).json({ message: 'Geçersiz kaynak' });
  try {
    if (!rateLimit(req, 'contact', { limit: 5, windowMs: 10 * 60000 })) {
      return res.status(429).json({ message: 'Çok fazla mesaj gönderdiniz. Daha sonra tekrar deneyin.' });
    }
    const { name, email, message, recaptchaToken } = req.body || {};

    // Form validation
    if (typeof name !== 'string' || !name.trim() || name.length > 100 || !validEmail(email) ||
        typeof message !== 'string' || !message.trim() || message.length > 5000) {
      return res.status(400).json({ message: 'Tüm alanları doldurun' });
    }

    // reCAPTCHA doğrulaması
    if (typeof recaptchaToken !== 'string' || !recaptchaToken) {
      return res.status(400).json({ message: 'reCAPTCHA doğrulaması gerekli' });
    }

    const isRecaptchaValid = await verifyRecaptcha(recaptchaToken);
    if (!isRecaptchaValid) {
      return res.status(400).json({ message: 'reCAPTCHA doğrulaması başarısız' });
    }

    // Email content
    const emailContent = `
      Yeni İletişim Formu Mesajı:
      
      İsim: ${name}
      E-posta: ${email}
      
      Mesaj:
      ${message}
    `;

    // Send email using Resend
    const data = await getResend().emails.send({
      from: 'onboarding@resend.dev',
      to: process.env.EMAIL_TO,
      reply_to: email,
      subject: `Yeni İletişim Formu Mesajı - ${name.replace(/[\r\n]/g, ' ')}`,
      text: emailContent,
    });

    if (data.error) throw new Error('E-posta gönderilemedi');
    return res.status(200).json({ message: 'Mesajınız başarıyla gönderildi' });
  } catch (error) {
    console.error('Contact form error:', error);
    return res.status(500).json({ message: 'Mesaj gönderilirken bir hata oluştu' });
  }
}
