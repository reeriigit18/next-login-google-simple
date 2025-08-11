// src/hooks/use-toast.ts
'use client';

import { useState } from 'react';

// กำหนดประเภทของ variant สำหรับ Toast
type ToastVariant = 'default' | 'destructive' | 'success' | 'info';

interface ToastOptions {
  title: string;
  description: string;
  variant?: ToastVariant;
}

interface Toast extends ToastOptions {
  id: string;
}

export const useToast = () => {
  const [toasts, setToasts] = useState<Toast[]>([
    {
      id: 'initial-toast-1',
      title: 'Welcome back!',
      description: 'This is a default toast to welcome the user.',
      variant: 'success',
    },
    {
      id: 'initial-toast-2',
      title: 'Important Update',
      description: 'Please check your settings for important updates.',
      variant: 'info',
    },
  ]);

  // ฟังก์ชันสำหรับแสดง toast ใหม่
  const toast = (options: ToastOptions) => {
    const id = Math.random().toString(36).substring(7); // สร้าง id ที่ไม่ซ้ำกัน

    // กำหนดค่า default สำหรับ toast
    const defaultOptions: ToastOptions = {
      title: 'Default Title',  // ค่า default title
      description: 'Default description message.',  // ค่า default description
      variant: 'default',  // ค่า default variant
    };

    // รวมค่า options ที่ให้มาพร้อมกับค่า default
    const mergedOptions = { ...defaultOptions, ...options };

    // เพิ่ม toast ใหม่เข้าไปใน state
    setToasts((prev) => [...prev, { ...mergedOptions, id }]);

    // ลบ toast ออกหลังจาก 5 วินาที
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 5000);
  };

  // ฟังก์ชันสำหรับลบ toast ตาม id
  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  return {
    toasts,
    toast,
    removeToast,
  };
};
