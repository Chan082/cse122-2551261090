# Bài 01 - Trang thơ Bốn mùa

## Description (Mô tả)

Trang web hiển thị bài thơ **“Bốn mùa”** với ba khổ thơ, tiêu đề nổi bật và các đường kẻ phân cách. Giao diện được trình bày trong một khung thơ rộng khoảng **640px**, nền vàng nhạt, chữ xanh/đỏ theo bố cục của đề bài.

- Trang nền trắng, khung thơ nền vàng nhạt, viền xám mảnh, căn giữa trang.
- Tiêu đề in hoa, nền hồng phấn, chữ đỏ đậm, tạo thành dải băng ngang.
- Ba khổ thơ in nghiêng, căn giữa; khổ 1 và khổ 3 màu xanh dương, khổ 2 màu đỏ.
- Giữa các khổ thơ có đường kẻ ngang màu xanh dương.
- Giao diện responsive trên máy tính bảng và điện thoại.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 01 - Trang thơ Bốn mùa](preview.png)

## Structure (Cấu trúc)

```text
ex01/
├── index.html
├── css/
│   └── style.css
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
   cd cse122-2551261090/ex01
   ```

3. Không cần cài thêm thư viện. Chỉ cần mở file `index.html` bằng trình duyệt hiện đại.

## Usage (Cách sử dụng)

- Mở trực tiếp `ex01/index.html` trong trình duyệt.
- Hoặc dùng **Live Server** trong VS Code và chọn *Open with Live Server*.
- Nội dung bài thơ có thể chỉnh sửa trực tiếp trong `index.html`.
- Màu sắc, kích thước và giao diện responsive được quản lý trong `css/style.css`.

## Technical highlights (Điểm kỹ thuật)

- Sử dụng HTML5 ngữ nghĩa: `main`, `article`, `header`.
- Dùng biến CSS trong `:root` với tên tiếng Anh:
  `--page-bg`, `--frame-bg`, `--frame-border`, `--title-bg`, `--title-color`, `--text-blue`.
- Áp dụng `box-sizing: border-box` để chiều rộng thực tế của khung thơ đúng khoảng **640px**.
- Responsive bằng `@media (max-width: 700px)` và `@media (max-width: 480px)`.
- Căn giữa an toàn bằng Flexbox kết hợp `margin: auto`, tránh bị cắt khi nội dung cao hơn màn hình.

## Author / Contact (Tác giả / Liên hệ)

- **MSSV**: 2551261090
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Môn học**: CSE122 - Lập trình Web
