# 🌌 FEATURE SPECIFICATION: INTERACTIVE SKILLS COSMOS

## 1. OVERVIEW & UX CONCEPT
Biến khu vực hiển thị Kỹ năng (Skills Section) từ một danh sách liệt kê logo nhàm chán thành một **Vũ trụ Kỹ năng tương tác (Skill Cosmos)**. Tất cả các công nghệ lõi sẽ hoạt động như các hạt tinh cầu (Interactive Nodes) trôi lơ lửng trong không gian tối và phản hồi động theo thời gian thực dựa trên cử chỉ chuột của người dùng.

* **Chủ đề thiết kế:** Deep Obsidian (#06141d hoặc Black Canvas), Lưới ngầm (Grid), Neon Glow đồng bộ với phong cách High-Tech Portfolio.
* **Mục tiêu UX:** Tạo điểm chạm "Wow!" thúc đẩy người xem (Nhà tuyển dụng) di chuột khám phá để đọc các thành tựu kỹ thuật thực tế ẩn sau mỗi icon.

---

## 2. INTERACTIVE INTERACTION LOGIC (60FPS PERFORMANCE)
Để đảm bảo hiệu ứng mượt mà không gây lag trình duyệt, logic tương tác cần được tối ưu bằng HTML5 Canvas hoặc Framer Motion + React Hooks (`useMemo`, `useCallback`):

1. **Floating Effect (Trôi tự do):** Các Node tự động chuyển động tịnh tiến rất nhẹ ($velocity$ nhỏ) quanh một tâm quỹ đạo để tạo cảm giác sống động.
2. **Magnetic / Gravitational Force (Hút/Đẩy con trỏ):** 
   * Khi chuột di chuyển vào vùng màn hình này, các Node xung quanh sẽ tính toán khoảng cách toán học ($distance$).
   * Các Node sẽ có xu hướng "hút" nhẹ theo hướng con trỏ hoặc "né" nhẹ tạo lực quán tính động lực học (Kinetic Spring).
3. **Hover Focus State:** Khi trỏ chuột chính xác vào một Node công nghệ:
   * Node phóng to (`scale: 1.15`), tăng độ sáng viền (Neon Glow) theo màu thương hiệu của công nghệ đó.
   * Kích hoạt một **Micro-Tooltip** hiển thị ngay phía trên Node để show thành tựu thực tế[cite: 1].

---

## 3. DATA STRUCTURE & VERIFIED TECH STACK
Dữ liệu chuẩn được trích xuất trực tiếp từ kinh nghiệm thực tế trong CV để map vào hệ thống các tinh cầu[cite: 1]:

```typescript
interface SkillNode {
  id: string;
  name: string;
  category: 'language' | 'frontend' | 'backend' | 'tool';
  glowColor: string; // Mã màu neon thương hiệu (Ví dụ: cyan cho Go, blue cho Flutter)
  tooltipText: string; // Thành tựu thực tế lấy từ CV
}

const skillsDataset: SkillNode[] = [
  // --- LANGUAGES ---
  { id: "ts", name: "TypeScript", category: "language", glowColor: "#3178c6", tooltipText: "Xây dựng cấu trúc UI động và Type-safe[cite: 1]" },
  { id: "go", name: "Go (Golang)", category: "language", glowColor: "#00add8", tooltipText: "Phát triển RESTful APIs với Gin, tối ưu 15% tốc độ xử lý dữ liệu[cite: 1]" },
  { id: "python", name: "Python", category: "language", glowColor: "#3776ab", tooltipText: "Phát triển backend hiệu năng cao kết hợp FastAPI[cite: 1]" },
  
  // --- FRONTEND & MOBILE ---
  { id: "react", name: "React.js", category: "frontend", glowColor: "#61dafb", tooltipText: "Tối ưu hiệu năng, giảm 30% bundle size qua Lazy Loading & Code Splitting[cite: 1]" },
  { id: "next", name: "Next.js", category: "frontend", glowColor: "#ffffff", tooltipText: "Tối ưu SEO và kiến trúc UI/UX phía Client mượt mà[cite: 1]" },
  { id: "flutter", name: "Flutter", category: "frontend", glowColor: "#02569b", tooltipText: "Lập trình ứng dụng di động cross-platform với kiến trúc mượt mà[cite: 1]" },
  
  // --- BACKEND & DATABASES ---
  { id: "fastapi", name: "FastAPI", category: "backend", glowColor: "#059669", tooltipText: "Xây dựng hệ thống API kết hợp kiến trúc Repository Pattern[cite: 1]" },
  { id: "postgres", name: "PostgreSQL", category: "backend", glowColor: "#336791", tooltipText: "Quản lý và tối ưu hóa hệ cơ sở dữ liệu quan hệ phức tạp[cite: 1]" },
  
  // --- ENGINEERING TOOLS ---
  { id: "grafana", name: "Grafana", category: "tool", glowColor: "#f46800", tooltipText: "Giám sát chỉ số dịch vụ, giảm 20% thời gian phát hiện sự cố (MTTD)[cite: 1]" },
  { id: "alembic", name: "Alembic", category: "tool", glowColor: "#ce5c00", tooltipText: "Quản lý và đồng bộ hóa các phiên bản cơ sở dữ liệu di trú (Migrations)[cite: 1]" },
  { id: "docker", name: "Docker", category: "tool", glowColor: "#2496ed", tooltipText: "Đóng gói ứng dụng, tối ưu hóa môi trường phát triển nhất quán[cite: 1]" }
];