# Bài 16 - Danh sách việc cần làm

## Description (Mô tả)

Ứng dụng To-do List quản lý công việc bằng một mảng trạng thái trong JavaScript. Người dùng thêm việc mới bằng nút **Thêm** hoặc phím `Enter`, bấm vào dòng hoặc ô vuông để đánh dấu hoàn thành, bấm **Xoá** để xóa. Dòng chân trang tự động cập nhật “Còn X việc chưa hoàn thành” sau mỗi thao tác.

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
├── preview.png
└── README.md
```

## Techniques (Kỹ thuật chính)

- Mảng trạng thái `danhSachViec` gồm các đối tượng `{ ten, xong }`; mọi thao tác đều cập nhật mảng rồi vẽ lại danh sách.
- Hàm `veDanhSach()` xóa và dựng lại các thẻ `<li>` bằng `document.createElement` + `appendChild`.
- `<form class="thanh-nhap">` xử lý sự kiện `submit`, nên vừa bấm nút **Thêm** vừa nhấn `Enter` đều thêm việc; `preventDefault()` chặn tải lại trang và ô nhập được xóa trắng.
- Ủy quyền sự kiện trên `<ul>`: bấm dòng để đổi trạng thái, bấm `.nut-xoa` để xóa, ô `.o-kiem` đồng bộ qua sự kiện `change`.
- Đếm việc chưa xong bằng `filter()` trên mảng và cập nhật `.chan-trang`.
- Khung `.ung-dung` rộng `600px`, nền trắng, bo góc `12px`, `overflow: hidden`, đổ bóng `0 14px 34px rgba(0, 0, 0, 0.1)`.
- `header` nền `#6d28d9`, chữ trắng, `padding: 18px 24px`; mỗi `li` có viền dưới `1px dashed #ede9fe`.
- Việc đã xong: `.o-kiem` tô `#6d28d9`, `.ten-viec` gạch ngang và chuyển xám `#9ca3af`.
- Nút `.nut-xoa` nền `#fde2e2`, chữ `#b91c1c`, bo góc `6px`, `padding: 5px 12px`.
- Responsive bằng `@media (max-width: 600px)`.

## Usage (Cách chạy)

Mở file `index.html` bằng trình duyệt hiện đại. Nhập tên việc rồi bấm **Thêm** hoặc nhấn `Enter`. Không cần cài thêm thư viện.

## Author / Contact (Tác giả / Liên hệ)

- **Full name**: Đặng Phương Trang
- **Student ID**: 2551261090
- **Email**: 146441701+Chan082@users.noreply.github.com
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Course**: CSE122 - Lập trình Web
