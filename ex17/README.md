# Bài 17 - Đăng ký tài khoản

## Description (Mô tả)

Biểu mẫu **Đăng ký tài khoản** kiểm tra dữ liệu ngay trên trình duyệt. Bốn trường Họ và tên, Email, Mật khẩu, Xác nhận mật khẩu được kiểm tra khi người dùng gõ (`input`) và khi bấm **Đăng ký** (`submit`). Ô nhập đổi viền đỏ/nền hồng khi sai, viền xanh khi đúng, kèm dòng thông báo `✗ [Lý do lỗi cụ thể]` hoặc `✓ Hợp lệ`.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 17 - Đăng ký tài khoản](preview.png)

## Structure (Cấu trúc)

```text
ex17/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── .gitignore
├── package.json
├── preview.png
└── README.md
```

## Techniques (Kỹ thuật chính)

- HTML ngữ nghĩa: `<header>`, `<main>`, `<form>`, `<footer>`; mỗi input có `<label>` và `aria-describedby`.
- Bắt sự kiện `input` để kiểm tra ngay khi gõ và sự kiện `submit` để kiểm tra toàn bộ biểu mẫu (`novalidate` để dùng thông báo tùy biến).
- Quy tắc kiểm tra:
  - Họ và tên: không để trống, tối thiểu 2 ký tự.
  - Email: kiểm tra theo lý do cụ thể (rỗng, khoảng trắng, thiếu `@`, nhiều `@`, thiếu tên người dùng, thiếu tên miền, tên miền thiếu dấu chấm/sai). Ví dụ `an.vn@` → `✗ Email không hợp lệ (thiếu tên miền)`.
  - Mật khẩu: tối thiểu 6 ký tự.
  - Xác nhận mật khẩu: không rỗng và trùng khớp với ô Mật khẩu.
- Trạng thái sai: viền `2px solid #dc2626`, nền `#fef2f2`, thông báo đỏ `#dc2626`.
- Trạng thái đúng: viền `2px solid #16a34a`, nền `#ffffff`, thông báo xanh `#16a34a`.
- Khi submit lỗi: dùng `filter()` thu thập danh sách lỗi, hiển thị tổng hợp trong `#thong-bao` với `role="alert"` và focus ô lỗi đầu tiên.
- Đổi mật khẩu sẽ kiểm tra lại ô xác nhận; `preventDefault()` chặn gửi form khi chưa hợp lệ.
- Input email dùng `type="email"` + `inputmode="email"` để tối ưu bàn phím di động.
- Biểu mẫu `.thedk` rộng `560px`, nền trắng, viền `#fed7aa`, bo góc `12px`, đặt trên nền kem cam `#fff7ed`; nút Đăng ký nền `#c2410c`, chữ trắng, rộng 100%, bo góc `8px`.
- Dùng Flexbox căn bố cục, biến CSS `:root`, dark mode (`prefers-color-scheme: dark`) và `prefers-reduced-motion`.
- JS dùng arrow function, `map()`/`filter()`/`find()`/`every()`; script tải với `defer`.

## Installation (Cài đặt)

Không cần cài đặt thư viện. Chỉ cần trình duyệt hiện đại.

Nếu muốn chạy bằng server tĩnh (tùy chọn), cần Node.js và chạy:

```bash
npx serve ex17
```

## Usage (Cách chạy)

Mở trực tiếp file `index.html` bằng trình duyệt hiện đại. Nhập dữ liệu để xem phản hồi trực tiếp, sau đó bấm **Đăng ký**.

Nếu đang ở trong thư mục `ex17/`:

```bash
npm run start
```

## Đối chiếu với yêu cầu

| Yêu cầu | Trạng thái |
| --- | --- |
| 4 trường: Họ tên, Email, Mật khẩu, Xác nhận mật khẩu | Đạt |
| Họ tên: không rỗng, tối thiểu 2 ký tự | Đạt |
| Email: đúng định dạng (có `@` và tên miền) | Đạt |
| Mật khẩu: tối thiểu 6 ký tự | Đạt |
| Xác nhận: không rỗng, khớp mật khẩu | Đạt |
| Sai: viền đỏ `#dc2626`, nền `#fef2f2`, thông báo `✗ [lý do]` đỏ | Đạt |
| Đúng: viền xanh `#16a34a`, thông báo `✓ Hợp lệ` xanh | Đạt |
| Kiểm tra khi bấm Đăng ký và khi gõ (`input`) | Đạt |
| `.thedk` 560px, viền `#fed7aa`, bo 12px, nền trắng; trang `#fff7ed` | Đạt |
| Nút submit nền `#c2410c`, trắng, rộng 100%, bo 8px | Đạt |

## Author / Contact (Tác giả / Liên hệ)

- **Full name**: Đặng Phương Trang
- **Student ID**: 2551261090
- **Email**: 146441701+Chan082@users.noreply.github.com
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Course**: CSE122 - Lập trình Web
