import "next-auth";
import "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      email?: string | null;
      name?: string | null;
      image?: string | null;
      isPaid: boolean;
      onboardingComplete: boolean;
      currentPageId?: string;
    };
  }

  interface User {
    isPaid?: boolean;
    onboardingComplete?: boolean;
    currentPageId?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    isPaid?: boolean;
    onboardingComplete?: boolean;
    currentPageId?: string;
  }
}
