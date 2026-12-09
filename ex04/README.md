# Bài 04 – Đà Nẵng, thành phố đáng sống

## Description (Mô tả)

Trang giới thiệu Đà Nẵng – thành phố đáng sống bên bờ sông Hàn. Bài gồm tiêu đề hai dòng, ảnh banner toàn chiều rộng, đoạn mở đầu có drop cap và hai đoạn nội dung về Cầu Rồng, Bà Nà Hills, bán đảo Sơn Trà cùng ẩm thực miền Trung.

- Tiêu đề 2 dòng: **ĐÀ NẴNG** / **THÀNH PHỐ ĐÁNG SỐNG**, căn giữa, màu xanh `#1565C0`.
- Ảnh `da-nang.jpg` hiển thị toàn chiều rộng khung bài viết, bo góc và có hiệu ứng phóng to khi rê chuột.
- Đoạn mở đầu có chữ cái đầu phóng to (drop cap) màu đỏ `#C62828`.
- Tiêu đề phụ **“Cầu Rồng – biểu tượng sông Hàn”** nền xanh, chữ trắng, căn phải.
- Các từ **Bà Nà Hills** và **bán đảo Sơn Trà** được in đậm.
- Giao diện responsive, tự thu gọn trên màn hình điện thoại.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 04 – Đà Nẵng, thành phố đáng sống](preview.png)

## Structure (Cấu trúc)

```text
ex04/
├── index.html
├── css/
│   └── style.css
├── images/
│   └── da-nang.jpg
├── preview.png
└── README.md
```

## Installation (Cài đặt)

1. Clone repository:

   ```bash
   git clone https://github.com/Chan082/cse122-2551261090.git
   ```

2. Di chuyển vào thư mục bài tập:

   ```bash
   cd cse122-2551261090/ex04
   ```

3. Không cần cài thêm thư viện. Chỉ cần mở file `index.html` bằng trình duyệt hiện đại.

## Usage (Cách sử dụng)

- Mở trực tiếp `ex04/index.html` trong trình duyệt.
- Hoặc dùng **Live Server** trong VS Code và chọn *Open with Live Server*.
- Nội dung bài viết có thể chỉnh sửa trực tiếp trong `index.html`.
- Màu sắc, kích thước và giao diện responsive được quản lý trong `css/style.css`.

## Technical highlights (Điểm kỹ thuật)

- HTML5 ngữ nghĩa: `main`, `header`.
- Biến CSS trong `:root`: `--primary`, `--accent`, `--text`, `--white`.
- `transform: scale(1.02)` kết hợp `transition` cho ảnh banner khi rê chuột.
- Drop cap bằng `::first-letter`, chỉ áp dụng cho đoạn mở đầu (`.doan-mo-dau`).
- Ảnh có thuộc tính `width`/`height` giúp hạn chế nhảy bố cục khi tải trang.
- Responsive bằng `@media (max-width: 600px)`: giảm margin, cỡ tiêu đề, tiêu đề phụ và drop cap.
- `box-sizing: border-box` và `overflow: hidden` giúp khung bài viết luôn gọn trong trang.

## Author / Contact (Tác giả / Liên hệ)

- **MSSV**: 2551261090
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Môn học**: CSE122 - Lập trình Web
