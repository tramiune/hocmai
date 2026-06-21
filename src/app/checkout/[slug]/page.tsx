"use client";

import { courses, formatPrice, formatDiscount } from "@/lib/courses";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

const banks = [
  { id: "momo", name: "MoMo", icon: "💜", color: "from-pink-600 to-purple-600" },
  { id: "zalopay", name: "ZaloPay", icon: "💙", color: "from-blue-500 to-blue-700" },
  { id: "bank", name: "Chuyển khoản", icon: "🏦", color: "from-slate-600 to-slate-700" },
  { id: "card", name: "Thẻ Visa/Master", icon: "💳", color: "from-gray-600 to-gray-800" },
];

export default function CheckoutPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const course = courses.find((c) => c.slug === slug);

  const [step, setStep] = useState<"info" | "payment" | "success">("info");
  const [payMethod, setPayMethod] = useState("momo");
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#0a0a0f" }}>
        <div className="text-center">
          <p className="text-white mb-4">Không tìm thấy khoá học</p>
          <Link href="/" className="text-purple-400 underline">Về trang chủ</Link>
        </div>
      </div>
    );
  }

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Vui lòng nhập họ tên";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Email không hợp lệ";
    if (!form.phone.match(/^(0|\+84)[0-9]{8,10}$/)) e.phone = "Số điện thoại không hợp lệ";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleContinue = () => {
    if (validate()) setStep("payment");
  };

  const handlePay = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("success");
    }, 2000);
  };

  if (step === "success") {
    return (
      <div className="min-h-screen flex items-center justify-center px-4" style={{ background: "#0a0a0f" }}>
        <div className="max-w-md w-full text-center">
          <div className="text-6xl mb-6 animate-bounce">🎉</div>
          <h1 className="text-3xl font-black text-white mb-4">Thanh toán thành công!</h1>
          <p className="text-base mb-2" style={{ color: "rgba(255,255,255,0.6)" }}>
            Xin chào <span className="text-white font-semibold">{form.name}</span>,
          </p>
          <p className="text-base mb-8" style={{ color: "rgba(255,255,255,0.6)" }}>
            Thông tin truy cập khoá học <strong className="text-white">{course.title}</strong> đã được gửi tới{" "}
            <span className="text-purple-400">{form.email}</span>
          </p>

          <div className="card-glass rounded-2xl p-6 mb-8" style={{ border: "1px solid rgba(255,255,255,0.1)" }}>
            <div className={`bg-gradient-to-br ${course.gradient} rounded-xl p-4 flex items-center gap-4 mb-4`}>
              <span className="text-3xl">{course.emoji}</span>
              <div className="text-left">
                <div className="text-white font-bold">{course.title}</div>
                <div className="text-white/70 text-sm">{course.totalLessons} bài · {course.totalHours}h</div>
              </div>
            </div>
            <div className="text-sm space-y-2" style={{ color: "rgba(255,255,255,0.6)" }}>
              <div className="flex justify-between">
                <span>Học viên</span>
                <span className="text-white">{form.name}</span>
              </div>
              <div className="flex justify-between">
                <span>Email</span>
                <span className="text-white">{form.email}</span>
              </div>
              <div className="flex justify-between">
                <span>Số tiền</span>
                <span className="text-emerald-400 font-bold">{formatPrice(course.price)}</span>
              </div>
            </div>
          </div>

          <Link href="/"
            className="btn-primary inline-block text-white font-bold px-8 py-4 rounded-xl text-base">
            Khám phá thêm khoá học →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: "#0a0a0f" }}>
      <nav className="sticky top-0 z-50 px-4 py-3"
        style={{ background: "rgba(10,10,15,0.9)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold"
              style={{ background: "linear-gradient(135deg, #7c3aed, #2563eb)" }}>H</div>
            <span className="font-bold text-white text-lg">HocMai</span>
          </Link>
          <div className="flex items-center gap-2 text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
            <span className={step === "info" ? "text-white font-semibold" : ""}>Thông tin</span>
            <span>→</span>
            <span className={step === "payment" ? "text-white font-semibold" : ""}>Thanh toán</span>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form */}
          <div className="lg:col-span-3">
            {step === "info" && (
              <div className="card-glass rounded-2xl p-6" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
                <h1 className="text-2xl font-black text-white mb-6">Thông tin học viên</h1>
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">Họ và tên *</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Nguyễn Văn A"
                      className="w-full px-4 py-3 rounded-xl text-white text-base transition-colors"
                      style={{
                        background: "rgba(255,255,255,0.05)",
                        border: errors.name ? "1px solid #f87171" : "1px solid rgba(255,255,255,0.1)",
                        outline: "none",
                      }}
                    />
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">Email *</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="email@example.com"
                      className="w-full px-4 py-3 rounded-xl text-white text-base"
                      style={{
                        background: "rgba(255,255,255,0.05)",
                        border: errors.email ? "1px solid #f87171" : "1px solid rgba(255,255,255,0.1)",
                        outline: "none",
                      }}
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">Số điện thoại *</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="0912345678"
                      className="w-full px-4 py-3 rounded-xl text-white text-base"
                      style={{
                        background: "rgba(255,255,255,0.05)",
                        border: errors.phone ? "1px solid #f87171" : "1px solid rgba(255,255,255,0.1)",
                        outline: "none",
                      }}
                    />
                    {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                  </div>

                  <button
                    onClick={handleContinue}
                    className="btn-primary w-full text-white font-bold py-4 rounded-xl text-base mt-2">
                    Tiếp tục → Chọn thanh toán
                  </button>
                </div>
              </div>
            )}

            {step === "payment" && (
              <div className="card-glass rounded-2xl p-6" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
                <button onClick={() => setStep("info")} className="flex items-center gap-2 text-sm mb-6" style={{ color: "rgba(255,255,255,0.5)" }}>
                  ← Quay lại
                </button>
                <h1 className="text-2xl font-black text-white mb-6">Chọn hình thức thanh toán</h1>

                <div className="grid grid-cols-2 gap-3 mb-8">
                  {banks.map((b) => (
                    <button
                      key={b.id}
                      onClick={() => setPayMethod(b.id)}
                      className="p-4 rounded-xl text-left transition-all"
                      style={
                        payMethod === b.id
                          ? { background: "rgba(124,58,237,0.2)", border: "2px solid #7c3aed" }
                          : { background: "rgba(255,255,255,0.04)", border: "2px solid rgba(255,255,255,0.08)" }
                      }>
                      <div className="text-2xl mb-2">{b.icon}</div>
                      <div className="text-white font-semibold text-sm">{b.name}</div>
                    </button>
                  ))}
                </div>

                {payMethod === "bank" && (
                  <div className="rounded-xl p-4 mb-6"
                    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}>
                    <div className="text-sm font-bold text-white mb-3">Thông tin chuyển khoản:</div>
                    <div className="space-y-2 text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>
                      <div className="flex justify-between">
                        <span>Ngân hàng:</span>
                        <span className="text-white font-mono">Vietcombank</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Số tài khoản:</span>
                        <span className="text-white font-mono">1234 5678 9012</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tên:</span>
                        <span className="text-white font-mono">TRAN MINH QUAN</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Nội dung:</span>
                        <span className="text-purple-400 font-mono">{form.email}</span>
                      </div>
                    </div>
                  </div>
                )}

                <button
                  onClick={handlePay}
                  disabled={loading}
                  className="btn-primary w-full text-white font-bold py-4 rounded-xl text-base disabled:opacity-60">
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                      </svg>
                      Đang xử lý...
                    </span>
                  ) : (
                    `Xác nhận thanh toán ${formatPrice(course.price)}`
                  )}
                </button>

                <p className="text-center text-xs mt-3" style={{ color: "rgba(255,255,255,0.35)" }}>
                  🔒 Thanh toán bảo mật · Hoàn tiền 7 ngày
                </p>
              </div>
            )}
          </div>

          {/* Order summary */}
          <div className="lg:col-span-2">
            <div className="sticky top-20 card-glass rounded-2xl p-6" style={{ border: "1px solid rgba(255,255,255,0.1)" }}>
              <h2 className="text-base font-black text-white mb-5">Đơn hàng của bạn</h2>

              <div className={`bg-gradient-to-br ${course.gradient} rounded-xl p-4 flex items-center gap-3 mb-5`}>
                <span className="text-3xl">{course.emoji}</span>
                <div>
                  <div className="text-white font-bold text-sm leading-snug">{course.title}</div>
                  <div className="text-white/60 text-xs mt-0.5">{course.totalLessons} bài · {course.totalHours}h</div>
                </div>
              </div>

              <div className="space-y-3 text-sm mb-5">
                <div className="flex justify-between" style={{ color: "rgba(255,255,255,0.6)" }}>
                  <span>Giá gốc</span>
                  <span className="line-through">{formatPrice(course.originalPrice)}</span>
                </div>
                <div className="flex justify-between text-emerald-400">
                  <span>Giảm giá</span>
                  <span>-{formatDiscount(course.originalPrice, course.price)}%</span>
                </div>
                <div className="border-t pt-3 flex justify-between" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
                  <span className="font-bold text-white text-base">Tổng thanh toán</span>
                  <span className="font-black text-white text-xl">{formatPrice(course.price)}</span>
                </div>
              </div>

              <div className="rounded-xl p-4" style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)" }}>
                <div className="flex items-start gap-2">
                  <span className="text-emerald-400 text-lg">🛡️</span>
                  <div>
                    <div className="text-emerald-400 font-bold text-sm">Đảm bảo hoàn tiền 7 ngày</div>
                    <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.5)" }}>
                      Không hài lòng — hoàn 100%, không cần giải thích.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
