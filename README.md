# 🌸 LumiLingua

> **Learn languages · Grow every day**  
> Nền tảng học Tiếng Trung, Tiếng Anh và TOEIC giao diện Anime Pastel dễ thương.

![LumiLingua Banner](https://img.shields.io/badge/Status-Completed-ff7fa4?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

---

## 📌 Giới thiệu dự án

**LumiLingua** là một ứng dụng web tĩnh hỗ trợ học ngoại ngữ hàng ngày, kết hợp giữa lộ trình HSK, TOEIC và giao diện lấy cảm hứng từ phong cách Anime Pastel nhẹ nhàng, giúp việc học không bị nhàm chán.

👉 **Trải nghiệm ứng dụng ngay tại:** [LumiLingua trên GitHub Pages](https://lethinhut2004.github.io/LumiLingua/)

---

## ✨ Tính năng nổi bật

* **🔑 Hệ thống Tài khoản Demo:** Đăng ký, đăng nhập và quản lý tiến độ riêng biệt theo từng tài khoản (lưu dữ liệu qua `localStorage`).
* **🔥 Theo dõi Chuỗi Học (Streak) & XP:** Tích lũy điểm kinh nghiệm và duy trì chuỗi học tập đều đặn mỗi ngày.
* **⏰ Bấm giờ 15 phút tập trung:** Đồng hồ đếm ngược hỗ trợ duy trì thói quen học tập ngắn hàng ngày.
* **🗺️ Lộ trình đa dạng:** Học từ vựng, ngữ pháp, luyện nghe, đọc hiểu cho cả tiếng Trung (HSK 1-6) và tiếng Anh (TOEIC).
* **🎨 Giao diện Responsive & Hoạt họa:** Tối ưu hiển thị trên cả máy tính lẫn điện thoại, tích hợp hiệu ứng hoạt họa mượt mà.

---

## 🛠️ Công nghệ sử dụng

* **HTML5**: Dựng cấu trúc trang web semantic và chuẩn SEO.
* **CSS3**: Bố cục Flexbox/Grid, biến CSS (variables), hiệu ứng chuyển cảnh (transitions) và animation.
* **JavaScript (ES6+)**: Xử lý logic đăng nhập/đăng ký, đếm thời gian, lưu trữ `localStorage` và cập nhật DOM động.

---

## 📁 Cấu trúc thư mục

```text
LumiLingua/
├── index.html        # Trang giới thiệu / Trang chủ công khai
├── dashboard.html    # Trang quản lý học tập chính dành cho người dùng
├── login.html        # Trang đăng nhập
├── register.html     # Trang đăng ký
├── style.css         # Toàn bộ định dạng giao diện và hiệu ứng animation
├── auth.js           # Logic xử lý xác thực tài khoản & localStorage
└── dashboard.js      # Logic giao diện bảng điều khiển, bộ đếm giờ & XP
