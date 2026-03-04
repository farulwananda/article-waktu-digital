import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "./prisma";
import { envConfig } from "./env";
import bcrypt from "bcryptjs";
import { z } from "zod";

// Constants
const BCRYPT_ROUNDS = 12;

// Password strength schema - CRITICAL SECURITY FIX
const PasswordSchema = z.string()
  .min(8, "Password minimal 8 karakter")
  .regex(/[A-Z]/, "Password harus mengandung huruf kapital")
  .regex(/[a-z]/, "Password harus mengandung huruf kecil")
  .regex(/[0-9]/, "Password harus mengandung angka")
  .regex(/[^A-Za-z0-9]/, "Password harus mengandung karakter khusus");

const loginSchema = z.object({
  email: z.string().email("Format email tidak valid"),
  password: PasswordSchema,
  name: z.string().optional(),
});

const registerSchema = z.object({
  email: z.string().email("Format email tidak valid"),
  password: PasswordSchema,
  name: z.string().min(1, "Nama wajib diisi"),
});

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        name: { label: "Name", type: "text" },
      },
      authorize: async (credentials, request) => {
        // Rate limiting - prevent brute force attacks
        const ip = (request as any)?.ip || 'unknown';
        const rateLimitKey = `auth_${ip}`;
        const windowMs = 60000; // 1 minute
        const maxAttempts = 5;
        
        // @ts-ignore - Simple in-memory rate limiting
        if (!global.rateLimitStore) {
          // @ts-ignore
          global.rateLimitStore = new Map();
        }
        
        // @ts-ignore
        const attempts = global.rateLimitStore.get(rateLimitKey) || { count: 0, resetTime: Date.now() + windowMs };
        
        if (Date.now() > attempts.resetTime) {
          attempts.count = 0;
          attempts.resetTime = Date.now() + windowMs;
        }
        
        if (attempts.count >= maxAttempts) {
          console.warn('[AUTH] Rate limit exceeded for IP:', ip);
          return null; // Rate limited
        }
        
        attempts.count++;
        // @ts-ignore
        global.rateLimitStore.set(rateLimitKey, attempts);
        
        // Validasi input menggunakan Zod
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) {
          return null;
        }

        const { email, password, name } = parsed.data;

        // Check if user exists
        const user = await prisma.users.findUnique({
          where: { email },
        });

        // If user doesn't exist, create new user (register)
        if (!user) {
          // Validasi register schema (name wajib)
          const registerParsed = registerSchema.safeParse(credentials);
          if (!registerParsed.success) {
            return null;
          }

          const hashedPassword = await bcrypt.hash(password, BCRYPT_ROUNDS);

          const newUser = await prisma.users.create({
            data: {
              email,
              name: registerParsed.data.name,
              password: hashedPassword,
            },
          });

          return {
            id: newUser.id,
            email: newUser.email,
            name: newUser.name,
            role: newUser.role,
          };
        }

        // If user exists, verify password (login)
        const isPasswordValid = await bcrypt.compare(
          password,
          user.password || ""
        );

        if (!isPasswordValid) {
          return null;
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
          role: user.role,
        };
      },
    }),
  ],
  trustHost: process.env.NODE_ENV === 'production',
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  cookies: {
    sessionToken: {
      name: `auth-token`,
      options: {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        secure: process.env.NODE_ENV === 'production'
      }
    }
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id as string;
        token.role = user.role as string;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
      }
      return session;
    },
  },
});
