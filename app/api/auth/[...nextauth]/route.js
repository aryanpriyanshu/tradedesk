import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const DEMO_USERS = [
  { id: "1", name: "Arjun Singh",  email: "arjun@demo.com",  password: "demo123" },
  { id: "2", name: "Priya Sharma", email: "priya@demo.com",  password: "demo123" },
];

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Email & Password",
      credentials: {
        email:    { label: "Email",    type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const user = DEMO_USERS.find(
          (u) => u.email === credentials?.email && u.password === credentials?.password
        );
        return user ?? null;
      },
    }),
  ],
  pages: { signIn: "/login" },
  session: { strategy: "jwt" },
  secret: process.env.NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST };
