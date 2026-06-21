import { courses, formatPrice, formatDiscount } from "@/lib/courses";
import Link from "next/link";
import { notFound } from "next/navigation";
import CheckoutButton from "@/components/CheckoutButton";

export async function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  if (!course) return {};
  return {
    title: `${course.title} – HocMai`,
    description: course.description,
  };
}

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  if (!course) notFound();

  const related = courses.filter((c) => c.id !== course.id).slice(0, 2);

  return (
    <div className="min-h-screen" style={{ background: "#0a0a0f" }}>
      {/* Nav */}
      <nav className="sticky top-0 z-50 px-4 py-3"
        style={{ background: "rgba(10,10,15,0.9)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold"
              style={{ background: "linear-gradient(135deg, #7c3aed, #2563eb)" }}>H</div>
            <span className="font-bold text-white text-lg">HocMai</span>
          </Link>
          <Link href="/" className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
            ← Tất cả khoá học
          </Link>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Hero card */}
            <div className={`bg-gradient-to-br ${course.gradient} rounded-3xl p-8 relative overflow-hidden`}>
              {course.badge && (
                <span className={`absolute top-4 right-4 bg-gradient-to-r ${course.badgeColor} text-white text-xs font-black px-3 py-1.5 rounded-full`}>
                  {course.badge}
                </span>
              )}
              <div className="text-6xl mb-4">{course.emoji}</div>
              <div className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-2">{course.tag}</div>
              <h1 className="text-3xl md:text-4xl font-black text-white mb-3">{course.title}</h1>
              <p className="text-white/80 text-base md:text-lg leading-relaxed">{course.subtitle}</p>

              <div className="flex flex-wrap gap-4 mt-6">
                <div className="text-white/80 text-sm flex items-center gap-1">
                  <span className="text-amber-400">★★★★★</span> 4.9
                </div>
                <div className="text-white/60 text-sm">{course.totalLessons} bài học</div>
                <div className="text-white/60 text-sm">{course.totalHours}h nội dung</div>
                <div className="text-white/60 text-sm">{course.level}</div>
              </div>
            </div>

            {/* Description */}
            <div className="card-glass rounded-2xl p-6" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
              <h2 className="text-xl font-black text-white mb-4">Về khoá học này</h2>
              <p className="text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.7)" }}>
                {course.description}
              </p>
            </div>

            {/* Highlights */}
            <div className="card-glass rounded-2xl p-6" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
              <h2 className="text-xl font-black text-white mb-5">Bạn sẽ học được gì?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {course.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ background: "rgba(16,185,129,0.2)" }}>
                      <span className="text-emerald-400 text-xs">✓</span>
                    </div>
                    <span className="text-sm" style={{ color: "rgba(255,255,255,0.75)" }}>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Curriculum */}
            <div className="card-glass rounded-2xl p-6" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
              <h2 className="text-xl font-black text-white mb-5">Chương trình học</h2>
              <div className="space-y-4">
                {course.curriculum.map((section, si) => (
                  <div key={si}>
                    <div className="font-bold text-sm mb-3 px-3 py-2 rounded-lg"
                      style={{ background: "rgba(124,58,237,0.1)", color: "#c4b5fd" }}>
                      {section.section}
                    </div>
                    <div className="space-y-2 pl-2">
                      {section.lessons.map((lesson, li) => (
                        <div key={li} className="flex items-center justify-between py-2 px-3 rounded-lg transition-colors hover:bg-white/5">
                          <div className="flex items-center gap-3">
                            <div className="w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0 text-xs"
                              style={{ borderColor: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.4)" }}>
                              {si * 10 + li + 1}
                            </div>
                            <span className="text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>{lesson.title}</span>
                          </div>
                          <span className="text-xs flex-shrink-0 ml-3" style={{ color: "rgba(255,255,255,0.35)" }}>
                            {lesson.duration}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Instructor */}
            <div className="card-glass rounded-2xl p-6" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
              <h2 className="text-xl font-black text-white mb-5">Giảng viên</h2>
              <div className="flex items-start gap-4">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${course.gradient} flex items-center justify-center text-white font-black text-lg flex-shrink-0`}>
                  {course.instructor.split(" ").map(w => w[0]).join("").slice(0, 2)}
                </div>
                <div>
                  <div className="font-bold text-white text-lg mb-1">{course.instructor}</div>
                  <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>
                    {course.instructorBio}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sticky sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-20 space-y-4">
              {/* Price card */}
              <div className="card-glass rounded-2xl p-6" style={{ border: "1px solid rgba(255,255,255,0.1)" }}>
                <div className="text-center mb-6">
                  <div className="text-4xl font-black text-white mb-1">
                    {formatPrice(course.price)}
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-base line-through" style={{ color: "rgba(255,255,255,0.3)" }}>
                      {formatPrice(course.originalPrice)}
                    </span>
                    <span className="text-sm font-bold text-emerald-400">
                      Tiết kiệm {formatDiscount(course.originalPrice, course.price)}%
                    </span>
                  </div>
                </div>

                <CheckoutButton course={course} />

                <div className="text-center text-xs mt-3" style={{ color: "rgba(255,255,255,0.4)" }}>
                  Hoàn tiền 100% trong 7 ngày
                </div>

                <div className="mt-5 space-y-2">
                  {[
                    { icon: "🎯", text: `${course.totalLessons} bài học video` },
                    { icon: "⏱️", text: `${course.totalHours} giờ nội dung` },
                    { icon: "📱", text: "Học trên mọi thiết bị" },
                    { icon: "♾️", text: "Truy cập trọn đời" },
                    { icon: "🔄", text: "Cập nhật nội dung miễn phí" },
                    { icon: "💬", text: "Hỗ trợ qua nhóm riêng" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>
                      <span>{item.icon}</span>
                      <span>{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Guarantee */}
              <div className="rounded-2xl p-5 text-center"
                style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)" }}>
                <div className="text-2xl mb-2">🛡️</div>
                <div className="font-bold text-emerald-400 text-sm mb-1">Đảm bảo hoàn tiền 7 ngày</div>
                <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
                  Nếu không hài lòng, hoàn 100% — không câu hỏi, không rắc rối.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Related courses */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-black text-white mb-6">Khoá học liên quan</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((c) => (
                <Link key={c.id} href={`/courses/${c.slug}`}
                  className="card-glass rounded-2xl overflow-hidden flex gap-4 p-4 transition-all hover:scale-[1.02]"
                  style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${c.gradient} flex items-center justify-center text-2xl flex-shrink-0`}>
                    {c.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-white text-sm mb-1 truncate">{c.title}</div>
                    <div className="text-xs mb-2 line-clamp-2" style={{ color: "rgba(255,255,255,0.5)" }}>{c.subtitle}</div>
                    <div className="font-black text-white text-sm">{formatPrice(c.price)}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
