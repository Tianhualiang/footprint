import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface User {
    id: string | undefined;
    role: string | undefined;
    email?: string | undefined;
  }

  interface Session {
    user: {
      id: string | undefined;
      role: string | undefined;
      email?: string | undefined;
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