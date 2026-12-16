# Bài 16 - Danh sách việc cần làm

## Description (Mô tả)

Ứng dụng To-do List quản lý công việc bằng một mảng trạng thái trong JavaScript. Người dùng thêm việc mới bằng nút **Thêm** hoặc phím `Enter`, bấm vào dòng hoặc ô vuông để đánh dấu hoàn thành, bấm **Xoá** để xóa. Dòng chân trang tự động cập nhật “Còn X việc chưa hoàn thành” sau mỗi thao tác. Không sử dụng ảnh ngoài.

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
- `veDanhSach()` dùng `map()` + `replaceChildren()` để tạo các `<li>` từ mảng; `capNhatChanTrang()` dùng `filter()` để đếm việc chưa xong.
- `<form class="thanh-nhap">` xử lý sự kiện `submit`, nên vừa bấm nút **Thêm** vừa nhấn `Enter` đều thêm việc; `preventDefault()` chặn tải lại trang và ô nhập được xóa trắng.
- Ủy quyền sự kiện trên `<ul>`: bấm dòng để đổi trạng thái, bấm `.nut-xoa` để xóa, ô `.o-kiem` đồng bộ qua sự kiện `change`.
- Dùng arrow function và template literal trong toàn bộ script; script tải với `defer`.
- Khung `.ung-dung` rộng `600px`, nền trắng, bo góc `12px`, `overflow: hidden`, đổ bóng `0 14px 34px rgba(0, 0, 0, 0.1)`.
- `header` nền `#6d28d9`, chữ trắng, `padding: 18px 24px`; mỗi `li` có viền dưới `1px dashed #ede9fe`.
- Việc đã xong: `.o-kiem` / `li.done .o-kiem` tô `#6d28d9`, `.ten-viec` gạch ngang và chuyển xám `#9ca3af`.
- Nút `.nut-xoa` nền `#fde2e2`, chữ `#b91c1c`, bo góc `6px`, `padding: 5px 12px`.
- Responsive bằng `@media (max-width: 600px)`; input, nút và ô vuông có nhãn/focus rõ ràng, chân trang dùng `role="status"`.

## Bảng thao tác

| Thao tác | Kết quả |
| --- | --- |
| Nhập tên việc rồi nhấn `Enter` hoặc bấm **Thêm** | Thêm việc mới, xóa trắng ô nhập |
| Bấm vào dòng công việc | Bật/tắt trạng thái hoàn thành |
| Bấm vào ô vuông `.o-kiem` | Bật/tắt trạng thái hoàn thành |
| Bấm nút **Xoá** | Xóa công việc đó |
| Sau mỗi thao tác | Cập nhật “Còn X việc chưa hoàn thành” |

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

## Author / Contact (Tác giả / Liên hệ)

- **Full name**: Đặng Phương Trang
- **Student ID**: 2551261090
- **Email**: 146441701+Chan082@users.noreply.github.com
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Course**: CSE122 - Lập trình Web
