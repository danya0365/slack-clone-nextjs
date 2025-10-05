"use client";

import { useRouter } from "next/navigation";
import { LoginForm } from "@/src/presentation/components/organisms/LoginForm";
import { useAuth } from "@/src/presentation/hooks/useAuth";

export default function LoginPage() {
  const router = useRouter();
  const { signIn } = useAuth();

  const handleLogin = async (data: { email: string; password: string }) => {
    try {
      await signIn(data.email, data.password);
      router.push("/workspace");
    } catch (error) {
      throw new Error(error instanceof Error ? error.message : "เข้าสู่ระบบไม่สำเร็จ");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 flex items-center justify-center p-4">
      <LoginForm
        onSubmit={handleLogin}
        onSignUpClick={() => router.push("/signup")}
      />
    </div>
  );
}
