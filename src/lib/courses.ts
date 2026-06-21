export interface Lesson {
  title: string;
  duration: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  price: number;
  originalPrice: number;
  badge?: string;
  badgeColor?: string;
  emoji: string;
  gradient: string;
  highlights: string[];
  curriculum: { section: string; lessons: Lesson[] }[];
  instructor: string;
  instructorBio: string;
  totalLessons: number;
  totalHours: number;
  level: string;
  tag: string;
}

export const courses: Course[] = [
  {
    id: "1",
    slug: "video-ai-affiliate",
    title: "Làm Video AI Affiliate",
    subtitle: "Dùng Motion Control & AI tạo video triệu view, kiếm hoa hồng thụ động",
    description:
      "Khoá học thực chiến từ A–Z: cách dùng các công cụ AI kết hợp Motion Control để tạo video affiliate chuyên nghiệp, tối ưu hoá để đạt triệu view và kiếm hoa hồng thụ động mỗi ngày.",
    price: 990000,
    originalPrice: 2500000,
    badge: "HOT",
    badgeColor: "from-red-500 to-orange-500",
    emoji: "🎬",
    gradient: "from-violet-600 via-purple-600 to-blue-600",
    tag: "Video & Affiliate",
    level: "Beginner → Pro",
    totalLessons: 42,
    totalHours: 18,
    instructor: "Trần Minh Quân",
    instructorBio: "Creator 5 năm kinh nghiệm, đã tạo 200+ video AI triệu view, thu nhập affiliate $3,000+/tháng.",
    highlights: [
      "Hiểu Motion Control AI từ cơ bản đến nâng cao",
      "Tạo video chuyên nghiệp không cần quay thực tế",
      "Tìm sản phẩm affiliate lợi nhuận cao",
      "Script & hook video triệu view",
      "Tối ưu SEO YouTube & TikTok",
      "Automation pipeline video hàng loạt",
    ],
    curriculum: [
      {
        section: "Module 1: Nền tảng AI Video",
        lessons: [
          { title: "Tổng quan về AI Video & Motion Control", duration: "22 phút" },
          { title: "Setup công cụ: Kling AI, Runway, Pika", duration: "35 phút" },
          { title: "Hiểu nguyên lý Motion Control", duration: "28 phút" },
          { title: "Tạo video đầu tiên với AI", duration: "40 phút" },
        ],
      },
      {
        section: "Module 2: Kỹ thuật tạo video",
        lessons: [
          { title: "Viết prompt hiệu quả cho AI video", duration: "32 phút" },
          { title: "Motion path & camera movement", duration: "45 phút" },
          { title: "Ghép âm thanh AI & voiceover", duration: "30 phút" },
          { title: "Edit nhanh bằng CapCut AI", duration: "38 phút" },
        ],
      },
      {
        section: "Module 3: Chiến lược Affiliate",
        lessons: [
          { title: "Chọn ngách & tìm sản phẩm", duration: "25 phút" },
          { title: "Đăng ký Amazon, ClickBank, Accesstrade", duration: "20 phút" },
          { title: "Tối ưu link affiliate & tracking", duration: "18 phút" },
          { title: "Scale từ $100 lên $3,000/tháng", duration: "50 phút" },
        ],
      },
    ],
  },
  {
    id: "2",
    slug: "xay-dung-tool-ai",
    title: "Xây Dựng Tool AI",
    subtitle: "Code & deploy tool AI thực tế, bán SaaS, kiếm tiền từ subscription",
    description:
      "Học cách xây dựng các tool AI thực chiến từ ý tưởng đến sản phẩm có thể bán được: chatbot, tool viết nội dung, tool phân tích, automation bot. Không cần kinh nghiệm lập trình sâu.",
    price: 1290000,
    originalPrice: 3000000,
    badge: "BESTSELLER",
    badgeColor: "from-emerald-500 to-teal-500",
    emoji: "⚙️",
    gradient: "from-emerald-600 via-teal-600 to-cyan-600",
    tag: "Code & SaaS",
    level: "Intermediate",
    totalLessons: 56,
    totalHours: 24,
    instructor: "Nguyễn Hải Long",
    instructorBio: "Full-stack developer 7 năm kinh nghiệm, founder 3 SaaS tool AI, MRR $8,000+.",
    highlights: [
      "Xây chatbot AI tùy chỉnh trong 2 giờ",
      "Tích hợp GPT-4, Claude, Gemini API",
      "Deploy lên Cloudflare Workers miễn phí",
      "Tạo landing page & payment gateway",
      "Subscription model với Stripe",
      "Marketing & growth hacking cho SaaS",
    ],
    curriculum: [
      {
        section: "Module 1: Nền tảng lập trình AI",
        lessons: [
          { title: "JavaScript/Python căn bản cho AI dev", duration: "45 phút" },
          { title: "Tổng quan OpenAI & LLM APIs", duration: "35 phút" },
          { title: "Prompt engineering cho developer", duration: "40 phút" },
          { title: "Xây tool đầu tiên: AI text summarizer", duration: "60 phút" },
        ],
      },
      {
        section: "Module 2: Xây dựng tool thực chiến",
        lessons: [
          { title: "Chatbot AI với memory", duration: "55 phút" },
          { title: "Tool viết content tự động", duration: "50 phút" },
          { title: "Image analysis tool với Vision API", duration: "45 phút" },
          { title: "Automation bot với n8n & Make", duration: "60 phút" },
        ],
      },
      {
        section: "Module 3: Monetize & Scale",
        lessons: [
          { title: "Setup Stripe subscription", duration: "40 phút" },
          { title: "Landing page convert cao", duration: "35 phút" },
          { title: "SEO & organic marketing", duration: "30 phút" },
          { title: "Scale từ $0 lên $5,000 MRR", duration: "55 phút" },
        ],
      },
    ],
  },
  {
    id: "3",
    slug: "freelance-ai-content",
    title: "Freelance AI Content",
    subtitle: "Kiếm $500–2,000/tháng nhận việc content từ khách Tây bằng AI",
    description:
      "Khoá học giúp bạn trở thành freelancer AI content chuyên nghiệp: sử dụng AI để viết bài, tạo ảnh, làm video theo đơn hàng từ khách hàng quốc tế trên Upwork, Fiverr.",
    price: 690000,
    originalPrice: 1500000,
    badge: "NEW",
    badgeColor: "from-blue-500 to-indigo-500",
    emoji: "✍️",
    gradient: "from-blue-600 via-indigo-600 to-purple-600",
    tag: "Freelance",
    level: "Beginner",
    totalLessons: 35,
    totalHours: 14,
    instructor: "Phạm Thu Hà",
    instructorBio: "Freelancer 4 năm, top-rated seller Fiverr, kiếm $2,500+/tháng từ AI content.",
    highlights: [
      "Profile Upwork & Fiverr hút khách",
      "Giá dịch vụ & negotiate với khách Tây",
      "AI workflow viết bài chuẩn SEO",
      "Tạo ảnh thương mại với Midjourney",
      "Video ngắn với AI cho social media",
      "Quản lý đơn hàng & review 5 sao",
    ],
    curriculum: [
      {
        section: "Module 1: Setup freelance profile",
        lessons: [
          { title: "Chọn ngách freelance phù hợp", duration: "20 phút" },
          { title: "Tạo profile Fiverr & Upwork", duration: "30 phút" },
          { title: "Viết gig description hút khách", duration: "25 phút" },
          { title: "Định giá dịch vụ AI content", duration: "22 phút" },
        ],
      },
      {
        section: "Module 2: Kỹ năng AI content",
        lessons: [
          { title: "Viết blog SEO với ChatGPT & Claude", duration: "40 phút" },
          { title: "Social media content hàng loạt", duration: "35 phút" },
          { title: "Email marketing copy bằng AI", duration: "30 phút" },
          { title: "Tạo ảnh thương mại Midjourney", duration: "45 phút" },
        ],
      },
    ],
  },
  {
    id: "4",
    slug: "dropshipping-ai",
    title: "Dropshipping với AI",
    subtitle: "Xây store Shopify tự động với AI, bán hàng mà không cần kho",
    description:
      "Học cách tạo store dropshipping hiện đại: dùng AI để chọn sản phẩm hot, viết description, tạo quảng cáo, và tự động hóa toàn bộ quy trình bán hàng.",
    price: 890000,
    originalPrice: 2000000,
    emoji: "🛒",
    gradient: "from-orange-600 via-amber-600 to-yellow-600",
    tag: "E-commerce",
    level: "Beginner → Pro",
    totalLessons: 38,
    totalHours: 16,
    instructor: "Lê Đức Anh",
    instructorBio: "E-commerce expert, vận hành 5 store dropshipping, doanh thu $50,000+/tháng.",
    highlights: [
      "Tìm sản phẩm hot với AI research tool",
      "Setup Shopify store trong 1 ngày",
      "Viết product description bằng AI",
      "Chạy quảng cáo Meta & TikTok Ads",
      "Tự động hóa order với AI agent",
      "Customer service chatbot 24/7",
    ],
    curriculum: [
      {
        section: "Module 1: Nền tảng Dropshipping",
        lessons: [
          { title: "Mô hình dropshipping 2024", duration: "25 phút" },
          { title: "Tìm sản phẩm winning với AI", duration: "40 phút" },
          { title: "Setup Shopify & AliExpress", duration: "35 phút" },
          { title: "Xây brand & visual identity", duration: "30 phút" },
        ],
      },
      {
        section: "Module 2: Marketing với AI",
        lessons: [
          { title: "Tạo ad creative bằng AI", duration: "45 phút" },
          { title: "Facebook & TikTok Ads cơ bản", duration: "50 phút" },
          { title: "Email funnel tự động", duration: "40 phút" },
          { title: "Scale profitable campaign", duration: "55 phút" },
        ],
      },
    ],
  },
];

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(price);
}

export function formatDiscount(original: number, current: number): number {
  return Math.round(((original - current) / original) * 100);
}
