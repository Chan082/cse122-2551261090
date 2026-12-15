# Bài 05 - Công ty Hoa tươi Nhân Ái

## Description (Mô tả)

Trang tĩnh giới thiệu **Công ty Hoa tươi Nhân Ái** với bố cục hai cột: cột trái là hình hoa hồng minh họa, cột phải gồm mục **Giới thiệu** (danh sách dấu vuông), mục **Liên hệ** (danh sách dấu tròn) và dòng bản quyền ở cuối. Trang dùng thẻ HTML ngữ nghĩa (`header`, `main`, `section`, `footer`) và có bố cục responsive cho màn hình nhỏ.

## Demo (Ảnh chụp giao diện)

![Giao diện trang Công ty Hoa tươi Nhân Ái](preview.png)

## Structure (Cấu trúc)

```text
ex05/
├── index.html
├── css/
│   └── style.css
├── images/
│   └── Rose.gif
├── preview.png
└── README.md
```

## Techniques (Kỹ thuật chính)

- **HTML ngữ nghĩa**: `header` cho tiêu đề trang, `main` cho nội dung chính, `section` cho từng mục Giới thiệu/Liên hệ, `footer` cho dòng bản quyền.
- **Bố cục hai cột**: `.layout` dùng CSS Grid `grid-template-columns: 220px minmax(0, 1fr)`.
- **Danh sách**: `.list-square` dùng `list-style-type: square`; `.list-circle` dùng `list-style-type: circle`.
- **Nhãn mục**: `.section-label` có nền hồng nhạt `var(--pink-light)`, chữ đậm, hiển thị dạng nhãn nổi.
- **Ảnh**: thẻ `<img>` có `src="images/Rose.gif"`, `alt` mô tả rõ nội dung, kèm `width="205"` và `height="259"` để hạn chế layout shift.
- **CSS variables**: khai báo trong `:root` (`--pink-dark`, `--pink-light`, `--blue-link`, `--text`, `--white`).
- **Responsive**: `@media (max-width: 600px)` chuyển bố cục về 1 cột và căn giữa ảnh.

## Usage (Cách chạy)

1. Mở thư mục `ex05/`.
2. Mở file `index.html` bằng trình duyệt hiện đại (Chrome, Edge, Firefox).
3. Không cần cài đặt thư viện hay chạy server.

## Author / Contact (Tác giả / Liên hệ)

- **Họ tên**: Đặng Phương Trang
- **MSSV**: 2551261090
- **Email**: 146441701+Chan082@users.noreply.github.com
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Môn học**: CSE122 - Lập trình Web
