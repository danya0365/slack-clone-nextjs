"use client";

import { useRouter } from "next/navigation";
import { SignUpForm } from "@/src/presentation/components/organisms/SignUpForm";
import { useAuth } from "@/src/presentation/hooks/useAuth";

export default function SignUpPage() {
  const router = useRouter();
  const { signUp } = useAuth();

  const handleSignUp = async (data: {
    displayName: string;
    email: string;
    password: string;
  }) => {
    try {
      await signUp(data.email, data.password, data.displayName);
      router.push("/workspace");
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : "สมัครสมาชิกไม่สำเร็จ");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 flex items-center justify-center p-4">
      <SignUpForm
        onSubmit={handleSignUp}
        onLoginClick={() => router.push("/login")}
      />
    </div>
  );
}
