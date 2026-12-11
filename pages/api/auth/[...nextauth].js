import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { PrismaAdapter } from "@auth/prisma-adapter";
import prisma from '../../../lib/db';
import { integer, rateLimit, sameOrigin } from '../../../lib/apiAuth';
import bcrypt from 'bcryptjs';

export const authOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    CredentialsProvider({
      id: "admin-credentials",
      name: 'Admin Credentials',
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials, req) {
        if (req && !rateLimit(req, 'login', { limit: 10, windowMs: 15 * 60000 })) {
          throw new Error('Çok fazla giriş denemesi. Daha sonra tekrar deneyin.');
        }
        const { email, password } = credentials || {};
        if (typeof email !== 'string' || !email.trim() || email.length > 254 ||
            typeof password !== 'string' || !password || password.length > 200) return null;
        let user;
        let valid;
        try {
          user = await prisma.user.findUnique({ where: { email: email.trim().toLowerCase() } });
          const dummy = '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy';
          valid = await bcrypt.compare(password, user?.password || dummy);
        } catch (error) {
          console.error('Login verification failed:', error);
          return null;
        }
        if (!user || !valid) return null;
        if (!user.isActive) throw new Error('Hesabınız henüz aktif değil.');
        return {
          id: user.id.toString(),
          email: user.email,
          name: user.name,
          image: user.image,
          isActive: user.isActive
        };
      }
    })
  ],
  session: {
    strategy: "jwt",
    maxAge: 7 * 24 * 60 * 60,
  },
  callbacks: {
    async jwt({ token, user, trigger }) {
      if (user) {
        token.id = user.id;
        token.isActive = user.isActive;
        token.checkedAt = Date.now();
      } else if (!token.checkedAt || Date.now() - token.checkedAt >= 300000) {
        const id = integer(token.id);
        const account = id > 0 && await prisma.user.findUnique({
          where: { id }, select: { isActive: true }
        });
        token.isActive = account?.isActive === true;
        token.checkedAt = Date.now();
      }
      token.isAdmin = token.isActive === true;
      if (trigger === 'update') {
        const profile = await prisma.user.findUnique({
          where: { id: integer(token.id) }, select: { email: true, name: true }
        });
        if (profile) Object.assign(token, profile);
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id;
        session.user.isActive = token.isActive;
        session.user.isAdmin = token.isAdmin;
      }
      return session;
    },
    async redirect({ url, baseUrl }) {
      // URL kontrolü yaparak güvenli bir şekilde döndür
      try {
        const target = new URL(url, baseUrl);
        const base = new URL(baseUrl);
        return target.origin === base.origin && target.protocol === base.protocol ? target.href : baseUrl;
      } catch (e) {
        console.error("Redirect error:", e);
        return baseUrl;
      }
    }
  },
  pages: {
    signIn: '/admin/login',
    error: '/admin/login',
  },
  events: {
    async signIn({ user, account, profile, isNewUser, req }) {
      try {
        // Log sign in event
        await prisma.activityLog.create({
          data: {
            userId: parseInt(user.id),
            action: 'login',
            details: 'Sisteme giriş yapıldı',
            ipAddress: req?.headers['x-forwarded-for'] || req?.socket?.remoteAddress || null,
            userAgent: req?.headers['user-agent'] || null
          }
        });
      } catch (error) {
        console.error("Error logging sign in activity:", error);
      }
    },
    async signOut({ session, token }) {
      try {
        // Log sign out event if we have user information
        if (token?.id) {
          await prisma.activityLog.create({
            data: {
              userId: parseInt(token.id),
              action: 'logout',
              details: 'Sistemden çıkış yapıldı'
            }
          });
        }
      } catch (error) {
        console.error("Error logging sign out activity:", error);
      }
      return { url: '/' };
    }
  },
  secret: process.env.NEXTAUTH_SECRET,
}

export default function handler(req, res) {
  if (req.method === 'POST' && !sameOrigin(req)) {
    return res.status(403).json({ message: 'Geçersiz kaynak' });
  }
  // NextAuth forwards headers but omits the socket from the credentials request.
  if (!req.headers['x-forwarded-for'] && req.socket.remoteAddress) {
    req.headers['x-forwarded-for'] = req.socket.remoteAddress;
  }
  return NextAuth(req, res, authOptions);
}
