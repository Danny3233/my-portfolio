# Portfolio Đặng Hoàng Quân

Portfolio cá nhân được xây dựng với Astro và TailwindCSS, giới thiệu về bản thân, kỹ năng, dự án và blog.

## 🚀 Tính năng

- ✨ Responsive design hiện đại
- 🌙 Hỗ trợ dark mode
- 📝 Blog với MDX
- 💼 Trang dự án với chi tiết
- 📧 Trang liên hệ
- ⚡ Tối ưu hiệu suất với Astro

## 🛠️ Công nghệ

- **Framework**: [Astro](https://astro.build/)
- **Styling**: [TailwindCSS v4](https://tailwindcss.com/)
- **Content**: MDX với Content Collections
- **Icons**: Emoji native
- **Deploy**: Có thể deploy lên Vercel, Netlify, hoặc AWS

## 📦 Cài đặt

```bash
# Clone repository
git clone <your-repo-url>

# Di chuyển vào thư mục
cd my-portfolio

# Cài đặt dependencies
npm install

# Chạy development server
npm run dev
```

## 🏗️ Build

```bash
# Build production
npm run build

# Preview production build
npm run preview
```

## 📁 Cấu trúc dự án

```
├── public/              # Static files (images, PDFs, favicon)
├── src/
│   ├── content/         # Content collections
│   │   ├── blog/        # Blog posts (MDX)
│   │   └── projects/    # Projects (MDX)
│   ├── layouts/         # Layout components
│   │   └── BaseLayout.astro
│   ├── pages/           # Route pages
│   │   ├── index.astro       # Trang chủ
│   │   ├── about.astro       # Về tôi
│   │   ├── projects.astro    # Danh sách dự án
│   │   ├── blog.astro        # Danh sách blog
│   │   ├── blog/[slug].astro # Chi tiết blog
│   │   └── contact.astro     # Liên hệ
│   └── styles/          # Global styles
├── astro.config.mjs     # Astro configuration
├── tailwind.config.js   # TailwindCSS configuration
└── tsconfig.json        # TypeScript configuration
```

## ✍️ Thêm nội dung

### Thêm bài viết blog mới

Tạo file `.mdx` trong `src/content/blog/`:

```mdx
---
title: "Tiêu đề bài viết"
description: "Mô tả ngắn gọn"
pubDate: 2026-12-08
tags: ["Tag1", "Tag2"]
---

Nội dung bài viết ở đây...
```

### Thêm dự án mới

Tạo file `.mdx` trong `src/content/projects/`:

```mdx
---
title: "Tên dự án"
summary: "Mô tả ngắn"
techStack: ["Tech1", "Tech2"]
githubUrl: "https://github.com/username/repo"
liveUrl: "https://demo-url.com"
featured: false
order: 5
---

Chi tiết dự án...
```

## 🎨 Tùy chỉnh

### Thay đổi màu sắc

Chỉnh sửa file `src/styles/global.css` để thay đổi theme colors.

### Cập nhật thông tin cá nhân

1. **Trang chủ**: `src/pages/index.astro`
2. **Về tôi**: `src/pages/about.astro`
3. **Liên hệ**: `src/pages/contact.astro`
4. **Footer**: `src/layouts/BaseLayout.astro`

## 🌐 Deploy

### Vercel

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm install -g netlify-cli
netlify deploy
```

### AWS Amplify

1. Push code lên GitHub
2. Kết nối repository với AWS Amplify
3. Chọn build settings cho Astro
4. Deploy tự động

## 📱 Responsive

Portfolio được thiết kế responsive cho tất cả các kích thước màn hình:

- 📱 Mobile (< 768px)
- 💻 Tablet (768px - 1024px)
- 🖥️ Desktop (> 1024px)

## 📄 License

MIT License - Tự do sử dụng cho dự án cá nhân và thương mại.

## 👤 Tác giả

**Đặng Hoàng Quân**

- GitHub: [@Danny3233](https://github.com/Danny3233)
- Email: danghoangquan3201@gmail.com

---

Được xây dựng với ❤️ sử dụng Astro và TailwindCSS
