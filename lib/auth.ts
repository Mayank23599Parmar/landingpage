import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/mongodb";
import { User } from "@/lib/models/User";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        await connectDB();
        const user = await User.findOne({ email: credentials.email.toLowerCase() });

        if (!user) {
          return null;
        }

        const valid = await bcrypt.compare(credentials.password, user.passwordHash);
        if (!valid) {
          return null;
        }

        return {
          id: user._id.toString(),
          email: user.email,
          name: user.name,
          isPaid: user.isPaid,
          onboardingComplete: user.onboardingComplete,
          currentPageId: user.currentPageId?.toString(),
        };
      },
    }),
  ],
  session: { strategy: "jwt" },
  pages: {
    signIn: "/auth/login",
  },
  callbacks: {
    async jwt({ token, user, trigger }) {
      if (user) {
        token.id = user.id;
        token.isPaid = (user as { isPaid?: boolean }).isPaid ?? false;
        token.onboardingComplete =
          (user as { onboardingComplete?: boolean }).onboardingComplete ?? false;
        token.currentPageId = (user as { currentPageId?: string }).currentPageId;
      }

      if (trigger === "update" && token.id) {
        await connectDB();
        const dbUser = await User.findById(token.id);
        if (dbUser) {
          token.isPaid = dbUser.isPaid;
          token.onboardingComplete = dbUser.onboardingComplete;
          token.currentPageId = dbUser.currentPageId?.toString();
        }
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.isPaid = token.isPaid as boolean;
        session.user.onboardingComplete = token.onboardingComplete as boolean;
        session.user.currentPageId = token.currentPageId as string | undefined;
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};
