"use client";

import { SignIn } from "@clerk/nextjs";
import { AuthShell, useAuthAppearance } from "@/_components/auth-shell";

export default function SignInPage() {
  const appearance = useAuthAppearance();

  return (
    <AuthShell>
      <SignIn appearance={appearance} />
    </AuthShell>
  );
}
