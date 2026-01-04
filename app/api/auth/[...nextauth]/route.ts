import NextAuth, { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { getDatabaseConnection } from "@/app/lib/database";
import { User } from "@/app/entities/User";

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async signIn({ user }) {
      try {
        const connection = await getDatabaseConnection();
        const repo = connection.getRepository(User);

        // Check if user already exists
        let dbUser = await repo.findOne({ where: { email: user.email! } });

        if (!dbUser) {
          // Create a new user if not found
          dbUser = repo.create({
            email: user.email!,
            name: user.name || "Unknown",
            image: user.image || null,
          });
          await repo.save(dbUser);
        }

        return true; // allow sign in
      } catch (error) {
        console.error("Google signIn DB error:", error);
        return false; // reject login if DB fails
      }
    },
    async session({ session }) {
      // You could add DB fields to session here if needed
      return session;
    },
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
