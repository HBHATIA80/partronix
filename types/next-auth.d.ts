import NextAuth from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name: string;
      email: string;
      mobile: string;
      role: string;
      userType: string;
      status: string;
    };
  }

  interface User {
    role: string;
    userType: string;
    status: string;
    mobile: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role: string;
    userType: string;
    status: string;
    mobile: string;
  }
}