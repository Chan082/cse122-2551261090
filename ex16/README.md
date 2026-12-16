# Bài 16 - Danh sách việc cần làm

## Description (Mô tả)

Ứng dụng To-do List quản lý công việc bằng một mảng trạng thái trong JavaScript. Người dùng thêm việc mới bằng nút **Thêm** hoặc phím `Enter`, bấm vào dòng hoặc ô vuông để đánh dấu hoàn thành, bấm **Xoá** để xóa. Có lọc **Tất cả / Chưa xong / Đã xong**, thông báo khi nhập rỗng, thông báo khi danh sách trống, và lưu danh sách vào `localStorage` (có `try/catch`). Dòng chân trang tự động cập nhật “Còn X việc chưa hoàn thành” sau mỗi thao tác. Không sử dụng ảnh ngoài.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 16 - Danh sách việc cần làm](preview.png)

## Structure (Cấu trúc)

```text
ex16/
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

- Mảng trạng thái `danhSachViec` gồm các đối tượng `{ ten, xong }`; mọi thao tác đều cập nhật mảng rồi vẽ lại danh sách.
- `veDanhSach()` dùng `map()` + `replaceChildren()` để tạo các `<li>` từ mảng; `filter()` dùng để đếm việc chưa xong và lọc theo trạng thái.
- `<form class="thanh-nhap">` xử lý sự kiện `submit`, nên vừa bấm nút **Thêm** vừa nhấn `Enter` đều thêm việc; `preventDefault()` chặn tải lại trang và ô nhập được xóa trắng.
- Ô nhập rỗng: hiển thị thông báo `Vui lòng nhập tên việc cần làm trước khi thêm.` và đặt focus lại vào input.
- Ủy quyền sự kiện trên `<ul>`: bấm dòng để đổi trạng thái, bấm `.nut-xoa` để xóa, ô `.o-kiem` đồng bộ qua sự kiện `change`.
- Lưu/đọc `localStorage` (`cse122-ex16-viec`) có `try/catch`; khi chưa có dữ liệu lưu sẽ hiển thị dữ liệu mẫu ban đầu.
- Bộ lọc `Tất cả / Chưa xong / Đã xong` dùng `filter()` trên mảng và giữ nguyên cơ chế render.
- Khi danh sách rỗng (hoặc bộ lọc không có kết quả) hiển thị thông điệp rõ ràng (`.trong`).
- Dùng arrow function và template literal trong toàn bộ script; script tải với `defer`.
- Khung `.ung-dung` rộng `600px`, nền trắng, bo góc `12px`, `overflow: hidden`, đổ bóng `0 14px 34px rgba(0, 0, 0, 0.1)`.
- `header` nền `#6d28d9`, chữ trắng, `padding: 18px 24px`; mỗi `li` có viền dưới `1px dashed #ede9fe`.
- Việc đã xong: `.o-kiem` / `li.done .o-kiem` tô `#6d28d9`, `.ten-viec` gạch ngang và chuyển xám `#9ca3af`.
- Nút `.nut-xoa` nền `#fde2e2`, chữ `#b91c1c`, bo góc `6px`, `padding: 5px 12px`.
- Có `<label>` cho ô nhập (ẩn bằng `.sr-only`), `role="status"`/`aria-live` cho thông báo, dark mode (`prefers-color-scheme: dark`) và `prefers-reduced-motion`.
- Responsive bằng `@media (max-width: 600px)`.

## Bảng thao tác

| Thao tác | Kết quả |
| --- | --- |
| Nhập tên việc rồi nhấn `Enter` hoặc bấm **Thêm** | Thêm việc mới, xóa trắng ô nhập |
| Bấm **Thêm** khi ô nhập rỗng | Hiện thông báo lỗi và focus lại ô nhập |
| Bấm vào dòng công việc | Bật/tắt trạng thái hoàn thành |
| Bấm vào ô vuông `.o-kiem` | Bật/tắt trạng thái hoàn thành |
| Bấm nút **Xoá** | Xóa công việc đó |
| Bấm **Tất cả / Chưa xong / Đã xong** | Lọc danh sách theo trạng thái |
| Sau mỗi thao tác | Cập nhật “Còn X việc chưa hoàn thành” và lưu localStorage |

## Usage (Cách chạy)

Mở trực tiếp `ex16/index.html` bằng trình duyệt hiện đại. Không cần cài thêm thư viện.

Hoặc chạy từ thư mục gốc repo bằng server tĩnh:

```bash
npx serve ex16
```

Nếu đang ở trong `ex16/`, có thể dùng:

```bash
npm run start
```

## Đối chiếu với yêu cầu

| Yêu cầu | Trạng thái |
| --- | --- |
| `<header>` nền `#6d28d9`, chữ trắng, tiêu đề + mô tả phụ | Đạt |
| `<form class="thanh-nhap">` có input `flex: 1` và nút **Thêm** `#6d28d9`; Enter hoạt động | Đạt |
| `<ul>` / `<li>` có `.o-kiem`, `.ten-viec`, nút `.nut-xoa`; click dòng hoặc ô vuông đổi `done` | Đạt |
| `li.done`: ô vuông tím, chữ `line-through` + `#9ca3af` | Đạt |
| `.nut-xoa`: nền `#fde2e2`, chữ `#b91c1c`, bo `6px`, padding `5px 12px` | Đạt |
| `.chan-trang` tự đếm số việc chưa xong | Đạt |
| `.ung-dung` 600px, trắng, bo `12px`, `overflow: hidden`, bóng `0 14px 34px rgba(0,0,0,0.1)` | Đạt |
| Viền dưới `1px dashed #ede9fe` mỗi `li` | Đạt |
| Không dùng ảnh ngoài | Đạt |
| `.gitignore`, `package.json`, label, dark mode, reduced-motion, localStorage, lọc | Đạt (cải thiện) |

## Author / Contact (Tác giả / Liên hệ)

- **Full name**: Đặng Phương Trang
- **Student ID**: 2551261090
- **Email**: 146441701+Chan082@users.noreply.github.com
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Course**: CSE122 - Lập trình Web
