"use client";

import { courses, formatPrice, formatDiscount } from "@/lib/courses";
import Link from "next/link";
import { useState } from "react";

const stats = [
  { value: "2,400+", label: "Học viên" },
  { value: "4", label: "Khoá học" },
  { value: "4.9★", label: "Đánh giá" },
  { value: "72h", label: "Nội dung" },
];

const testimonials = [
  {
    name: "Nguyễn Văn Bình",
    role: "AI Video Creator",
    avatar: "NB",
    color: "from-purple-500 to-violet-600",
    text: "Sau 3 tuần học khoá Video AI Affiliate, mình đã có 2 video đạt 500k views. Thu nhập affiliate tháng đầu được 8 triệu. Khoá học quá thực chiến!",
    course: "Video AI Affiliate",
  },
  {
    name: "Trần Thị Mai",
    role: "Freelancer",
    avatar: "TM",
    color: "from-blue-500 to-cyan-600",
    text: "Profile Fiverr của mình từ 0 đơn lên Level 2 Seller chỉ trong 2 tháng nhờ kỹ năng AI content. Hiện tại kiếm $1,800/tháng làm part-time.",
    course: "Freelance AI Content",
  },
  {
    name: "Phạm Hoàng Nam",
    role: "SaaS Founder",
    avatar: "PN",
    color: "from-emerald-500 to-teal-600",
    text: "Mình không phải developer nhưng vẫn build được tool AI viết content. MRR hiện tại 15 triệu/tháng. Khoá học Tool AI thực sự thay đổi cuộc đời mình.",
    course: "Xây Dựng Tool AI",
  },
];

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState("Tất cả");
  const filters = ["Tất cả", "Video & Affiliate", "Code & SaaS", "Freelance", "E-commerce"];

  const filtered = activeFilter === "Tất cả"
    ? courses
    : courses.filter((c) => c.tag === activeFilter);

  return (
    <div className="min-h-screen" style={{ background: "#0a0a0f" }}>
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-3"
        style={{ background: "rgba(10,10,15,0.85)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold"
              style={{ background: "linear-gradient(135deg, #7c3aed, #2563eb)" }}>H</div>
            <span className="font-bold text-white text-lg">HocMai</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>
            <a href="#courses" className="hover:text-white transition-colors">Khoá học</a>
            <a href="#testimonials" className="hover:text-white transition-colors">Học viên</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
          </div>
          <Link href="#courses"
            className="btn-primary text-white text-sm font-semibold px-4 py-2 rounded-lg">
            Xem khoá học
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-28 pb-20 px-4 overflow-hidden">
        {/* bg blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20"
            style={{ background: "radial-gradient(circle, #7c3aed, transparent)" }} />
          <div className="absolute bottom-10 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-15"
            style={{ background: "radial-gradient(circle, #2563eb, transparent)" }} />
        </div>

        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
            style={{ background: "rgba(124,58,237,0.15)", border: "1px solid rgba(124,58,237,0.3)", color: "#c4b5fd" }}>
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            Đang mở đăng ký · Ưu đãi giới hạn
          </div>

          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
            Học kỹ năng{" "}
            <span className="gradient-text">AI thực chiến</span>
            <br />kiếm tiền từ hôm nay
          </h1>

          <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed"
            style={{ color: "rgba(255,255,255,0.6)" }}>
            Từ làm video AI affiliate đến xây tool SaaS — khoá học thực tế,
            có mentor 1:1, hoàn tiền 100% nếu không hài lòng trong 7 ngày.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-16">
            <Link href="#courses"
              className="btn-primary text-white font-bold px-8 py-4 rounded-xl text-lg w-full sm:w-auto">
              Xem tất cả khoá học →
            </Link>
            <Link href="#testimonials"
              className="text-white font-semibold px-8 py-4 rounded-xl text-lg w-full sm:w-auto text-center"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}>
              Xem học viên nói gì
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="card-glass rounded-2xl p-4 text-center">
                <div className="text-2xl md:text-3xl font-black text-white mb-1">{s.value}</div>
                <div className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses */}
      <section id="courses" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              Chọn khoá học của bạn
            </h2>
            <p className="text-base md:text-lg" style={{ color: "rgba(255,255,255,0.5)" }}>
              Học theo lộ trình, mentor hỗ trợ, kết quả thực tế
            </p>
          </div>

          {/* Filter */}
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className="px-4 py-2 rounded-full text-sm font-medium transition-all"
                style={
                  activeFilter === f
                    ? { background: "linear-gradient(135deg, #7c3aed, #2563eb)", color: "white" }
                    : { background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.6)", border: "1px solid rgba(255,255,255,0.1)" }
                }>
                {f}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((course) => (
              <Link key={course.id} href={`/courses/${course.slug}`}
                className="card-glass rounded-3xl overflow-hidden group transition-all duration-300 hover:scale-[1.02] hover:border-purple-500/30 block"
                style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
                {/* Course header */}
                <div className={`bg-gradient-to-br ${course.gradient} p-8 relative overflow-hidden`}>
                  {course.badge && (
                    <span className={`absolute top-4 right-4 bg-gradient-to-r ${course.badgeColor} text-white text-xs font-black px-3 py-1 rounded-full`}>
                      {course.badge}
                    </span>
                  )}
                  <div className="text-5xl mb-4 animate-float">{course.emoji}</div>
                  <div className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">{course.tag}</div>
                  <h3 className="text-xl md:text-2xl font-black text-white mb-2">{course.title}</h3>
                  <p className="text-sm text-white/70 leading-relaxed">{course.subtitle}</p>
                </div>

                {/* Course body */}
                <div className="p-6">
                  <div className="flex flex-wrap gap-3 mb-5">
                    <span className="text-xs px-3 py-1 rounded-full" style={{ background: "rgba(124,58,237,0.15)", color: "#c4b5fd" }}>
                      {course.totalLessons} bài học
                    </span>
                    <span className="text-xs px-3 py-1 rounded-full" style={{ background: "rgba(37,99,235,0.15)", color: "#93c5fd" }}>
                      {course.totalHours}h nội dung
                    </span>
                    <span className="text-xs px-3 py-1 rounded-full" style={{ background: "rgba(16,185,129,0.15)", color: "#6ee7b7" }}>
                      {course.level}
                    </span>
                  </div>

                  <ul className="space-y-2 mb-6">
                    {course.highlights.slice(0, 3).map((h, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>
                        <span className="text-emerald-400 mt-0.5 flex-shrink-0">✓</span>
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-black text-white">{formatPrice(course.price)}</div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm line-through" style={{ color: "rgba(255,255,255,0.3)" }}>
                          {formatPrice(course.originalPrice)}
                        </span>
                        <span className="text-xs font-bold text-emerald-400">
                          -{formatDiscount(course.originalPrice, course.price)}%
                        </span>
                      </div>
                    </div>
                    <div className="btn-primary text-white font-semibold px-5 py-3 rounded-xl text-sm">
                      Xem chi tiết →
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              Học viên nói gì?
            </h2>
            <p style={{ color: "rgba(255,255,255,0.5)" }}>
              Kết quả thực tế từ cộng đồng HocMai
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="card-glass rounded-2xl p-6"
                style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm">{t.name}</div>
                    <div className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>{t.role}</div>
                  </div>
                </div>
                <div className="flex mb-3">
                  {[1,2,3,4,5].map(s => (
                    <span key={s} className="text-amber-400 text-sm">★</span>
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.7)" }}>
                  "{t.text}"
                </p>
                <div className="text-xs px-3 py-1 rounded-full inline-block"
                  style={{ background: "rgba(124,58,237,0.15)", color: "#c4b5fd" }}>
                  {t.course}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Câu hỏi thường gặp</h2>
          </div>
          <div className="space-y-4">
            {[
              {
                q: "Tôi có cần kinh nghiệm trước không?",
                a: "Không cần! Các khoá học được thiết kế từ 0, phù hợp cho người mới bắt đầu đến người có kinh nghiệm.",
              },
              {
                q: "Học xong có làm được việc thực tế không?",
                a: "Có. Mỗi khoá học đều có project thực tế và bài tập áp dụng ngay. Bạn sẽ có portfolio sau khi học xong.",
              },
              {
                q: "Thanh toán bằng hình thức nào?",
                a: "Chuyển khoản ngân hàng, MOMO, ZaloPay hoặc thẻ Visa/Mastercard. Xác nhận qua email trong 15 phút.",
              },
              {
                q: "Chính sách hoàn tiền thế nào?",
                a: "Hoàn 100% trong vòng 7 ngày nếu bạn không hài lòng, không cần giải thích.",
              },
              {
                q: "Học liệu có được cập nhật không?",
                a: "Có, tất cả học viên được cập nhật nội dung mới miễn phí trọn đời sau khi mua.",
              },
            ].map((faq, i) => (
              <FaqItem key={i} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="rounded-3xl p-8 md:p-12 text-center animate-pulse-glow"
            style={{ background: "linear-gradient(135deg, rgba(124,58,237,0.2), rgba(37,99,235,0.2))", border: "1px solid rgba(124,58,237,0.3)" }}>
            <div className="text-4xl mb-4">🚀</div>
            <h2 className="text-2xl md:text-3xl font-black text-white mb-4">
              Bắt đầu hành trình của bạn hôm nay
            </h2>
            <p className="mb-8 text-base" style={{ color: "rgba(255,255,255,0.6)" }}>
              Hơn 2,400 học viên đã thay đổi thu nhập với HocMai. Bạn tiếp theo?
            </p>
            <Link href="#courses"
              className="btn-primary inline-block text-white font-bold px-10 py-4 rounded-xl text-lg">
              Đăng ký ngay — Ưu đãi hôm nay →
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-4 text-center" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold"
              style={{ background: "linear-gradient(135deg, #7c3aed, #2563eb)" }}>H</div>
            <span className="font-bold text-white text-lg">HocMai</span>
          </div>
          <p className="text-sm mb-4" style={{ color: "rgba(255,255,255,0.4)" }}>
            Học kỹ năng AI thực chiến · Kết quả thực tế
          </p>
          <div className="flex justify-center gap-6 text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
            <a href="#" className="hover:text-white transition-colors">Điều khoản</a>
            <a href="#" className="hover:text-white transition-colors">Chính sách bảo mật</a>
            <a href="#" className="hover:text-white transition-colors">Liên hệ</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="card-glass rounded-2xl overflow-hidden cursor-pointer"
      style={{ border: "1px solid rgba(255,255,255,0.08)" }}
      onClick={() => setOpen(!open)}>
      <div className="flex items-center justify-between p-5">
        <span className="font-semibold text-white text-sm md:text-base">{q}</span>
        <span className="text-xl transition-transform duration-300 flex-shrink-0 ml-3"
          style={{ transform: open ? "rotate(45deg)" : "rotate(0)", color: "#a78bfa" }}>
          +
        </span>
      </div>
      {open && (
        <div className="px-5 pb-5 text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>
          {a}
        </div>
      )}
    </div>
  );
}
