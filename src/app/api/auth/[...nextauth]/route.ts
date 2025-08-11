import NextAuth, { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { prisma } from "@/lib/prisma/prisma";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { JWT } from "next-auth/jwt";
import { Session } from "next-auth";

// เพิ่ม field ลงใน token และ session
interface ExtendedToken extends JWT {
  id: string;
  role: string;
}

interface ExtendedSession extends Session {
  user: {
    name: string;
    email: string;
    image?: string | null;
    role: string;
  };
}

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user, account }) {
      if (account && user) {
        const existingUser = await prisma.user.findUnique({
          where: { email: `${user.email}` },
          include: { role: true },
        });

        if (existingUser) {
          (token as ExtendedToken).id = existingUser.id;
          (token as ExtendedToken).role = existingUser.role?.roleName || "store";
        } else {
          const storeRole = await prisma.role.findUnique({
            where: { roleName: "user" },
          });

          if (!storeRole) throw new Error('Role "store" not found');

          const newUser = await prisma.user.create({
            data: {
              email: user.email!,
              name: user.name ?? "No Name",
              avatar: user.image ?? null,
              googleId: account.providerAccountId,
              roleId: storeRole.id,
              referralCode: user.email + Math.random().toString(36).substring(2, 15),
            },
            include: { role: true },
          });

          (token as ExtendedToken).id = newUser.id;
          (token as ExtendedToken).role = newUser.role.roleName;
        }
      }
      return token;
    },

    async session({ session, token }) {
      const extToken = token as ExtendedToken;
      (session as ExtendedSession).user.role = extToken.role;
      return session;
    },
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
