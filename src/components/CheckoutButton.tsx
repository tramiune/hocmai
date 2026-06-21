"use client";

import { Course } from "@/lib/courses";
import { useRouter } from "next/navigation";

export default function CheckoutButton({ course }: { course: Course }) {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push(`/checkout/${course.slug}`)}
      className="btn-primary w-full text-white font-bold py-4 rounded-xl text-base">
      Đăng ký ngay →
    </button>
  );
}
