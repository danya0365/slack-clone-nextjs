"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Modal } from "../molecules/Modal";
import { Input } from "../atoms/Input";
import { Button } from "../atoms/Button";
import { Hash, Lock } from "lucide-react";

const channelSchema = z.object({
  name: z
    .string()
    .min(1, "กรุณากรอกชื่อช่อง")
    .max(80, "ชื่อช่องยาวเกินไป")
    .regex(/^[a-z0-9-_]+$/, "ใช้ได้เฉพาะตัวอักษรพิมพ์เล็ก ตัวเลข และ - _ เท่านั้น"),
  description: z.string().max(250, "คำอธิบายยาวเกินไป").optional(),
});

type ChannelFormData = z.infer<typeof channelSchema>;

export interface CreateChannelModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: ChannelFormData & { isPrivate: boolean }) => Promise<void>;
}

export function CreateChannelModal({ isOpen, onClose, onSubmit }: CreateChannelModalProps) {
  const [isPrivate, setIsPrivate] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ChannelFormData>({
    resolver: zodResolver(channelSchema),
  });

  const handleFormSubmit = async (data: ChannelFormData) => {
    setIsLoading(true);
    try {
      await onSubmit({ ...data, isPrivate });
      reset();
      onClose();
    } catch (error) {
      console.error("Error creating channel:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    reset();
    setIsPrivate(false);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="สร้างช่องใหม่" size="md">
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
        <div>
          <Input
            label="ชื่อช่อง"
            placeholder="เช่น general, random, dev"
            error={errors.name?.message}
            {...register("name")}
          />
          <p className="mt-1 text-xs text-gray-500">
            ชื่อช่องต้องเป็นตัวพิมพ์เล็ก ไม่มีช่องว่าง
          </p>
        </div>

        <div>
          <Input
            label="คำอธิบาย (ไม่จำเป็น)"
            placeholder="อธิบายว่าช่องนี้ใช้เพื่ออะไร"
            error={errors.description?.message}
            {...register("description")}
          />
        </div>

        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700">
            ความเป็นส่วนตัว
          </label>

          {/* Public Option */}
          <button
            type="button"
            onClick={() => setIsPrivate(false)}
            className={`w-full p-4 border-2 rounded-lg text-left transition-colors ${
              !isPrivate
                ? "border-purple-600 bg-purple-50"
                : "border-gray-200 hover:border-gray-300"
            }`}
          >
            <div className="flex items-start gap-3">
              <Hash className="w-5 h-5 mt-0.5 text-gray-700" />
              <div>
                <p className="font-semibold text-gray-900">สาธารณะ</p>
                <p className="text-sm text-gray-600">
                  ทุกคนใน workspace สามารถเข้าถึงได้
                </p>
              </div>
            </div>
          </button>

          {/* Private Option */}
          <button
            type="button"
            onClick={() => setIsPrivate(true)}
            className={`w-full p-4 border-2 rounded-lg text-left transition-colors ${
              isPrivate
                ? "border-purple-600 bg-purple-50"
                : "border-gray-200 hover:border-gray-300"
            }`}
          >
            <div className="flex items-start gap-3">
              <Lock className="w-5 h-5 mt-0.5 text-gray-700" />
              <div>
                <p className="font-semibold text-gray-900">ส่วนตัว</p>
                <p className="text-sm text-gray-600">
                  เฉพาะสมาชิกที่ได้รับเชิญเท่านั้นที่เข้าได้
                </p>
              </div>
            </div>
          </button>
        </div>

        <div className="flex gap-3 pt-4">
          <Button type="button" variant="outline" onClick={handleClose} fullWidth>
            ยกเลิก
          </Button>
          <Button type="submit" loading={isLoading} fullWidth>
            สร้างช่อง
          </Button>
        </div>
      </form>
    </Modal>
  );
}
