import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface User {
    id: string;
    role: string;
    email?: string | null;
  }

  interface Session {
    user: {
      id: string;
      role: string;
      email?: string | null;
    } & DefaultSession["user"];
  }
}

declare module "@auth/core/jwt" {
  interface JWT {
    id: string;
    role: string;
    email?: string | null;
  }
}