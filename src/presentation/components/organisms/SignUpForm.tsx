"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Input } from "../atoms/Input";
import { Button } from "../atoms/Button";

const signUpSchema = z.object({
  displayName: z.string().min(2, "ชื่อต้องมีอย่างน้อย 2 ตัวอักษร"),
  email: z.string().email("กรุณากรอกอีเมลให้ถูกต้อง"),
  password: z.string().min(6, "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "รหัสผ่านไม่ตรงกัน",
  path: ["confirmPassword"],
});

type SignUpFormData = z.infer<typeof signUpSchema>;

export interface SignUpFormProps {
  onSubmit: (data: Omit<SignUpFormData, "confirmPassword">) => Promise<void>;
  onLoginClick?: () => void;
}

export function SignUpForm({ onSubmit, onLoginClick }: SignUpFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
  });

  const handleFormSubmit = async (data: SignUpFormData) => {
    setIsLoading(true);
    setError(null);
    try {
      const { confirmPassword, ...signUpData } = data;
      await onSubmit(signUpData);
    } catch (err) {
      setError(err instanceof Error ? err.message : "เกิดข้อผิดพลาด");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-8 bg-white rounded-xl shadow-lg">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          สมัครสมาชิก Slack
        </h1>
        <p className="text-gray-600">สร้างบัญชีใหม่</p>
      </div>

      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        <Input
          label="ชื่อที่แสดง"
          type="text"
          placeholder="John Doe"
          error={errors.displayName?.message}
          {...register("displayName")}
        />

        <Input
          label="อีเมล"
          type="email"
          placeholder="your@email.com"
          error={errors.email?.message}
          {...register("email")}
        />

        <Input
          label="รหัสผ่าน"
          type="password"
          placeholder="••••••••"
          error={errors.password?.message}
          {...register("password")}
        />

        <Input
          label="ยืนยันรหัสผ่าน"
          type="password"
          placeholder="••••••••"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />

        <Button type="submit" fullWidth loading={isLoading}>
          สมัครสมาชิก
        </Button>

        <div className="text-center">
          <button
            type="button"
            onClick={onLoginClick}
            className="text-sm text-purple-600 hover:text-purple-700 font-medium"
          >
            มีบัญชีแล้ว? เข้าสู่ระบบ
          </button>
        </div>
      </form>
    </div>
  );
}
