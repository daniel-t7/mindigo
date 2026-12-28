"use client";

import { SignUp } from "@clerk/nextjs";
import { AuthShell, useAuthAppearance } from "@/_components/auth-shell";

export default function SignUpPage() {
  const appearance = useAuthAppearance();

  return (
    <AuthShell>
      <SignUp appearance={appearance} />
    </AuthShell>
  );
}
