# Bài 22 - Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

## Description (Mô tả)

Trang minh họa kỹ thuật **Dark / Light Theme** hiện đại: toàn bộ bảng màu khai báo bằng biến CSS trong `:root` (chế độ Sáng) và ghi đè trong `body.toi` (chế độ Tối). Thanh đầu trang gồm tiêu đề “Chế độ Tối / Sáng” bên trái và nút gạt viên thuốc 64×32px bên phải; chấm tròn trắng trượt sang phải khi bật chế độ Tối. JavaScript chỉ cần thêm/bớt lớp `.toi` trên `<body>`, mọi thành phần còn lại tự đổi màu nhờ biến CSS. Ba thẻ nội dung giới thiệu biến CSS, cơ chế chuyển đổi và hiệu ứng `transition`, kèm dòng ghi chú trạng thái giao diện hiện tại.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 22 - Chế độ Tối](preview.png)

> Ảnh chụp ở chế độ Tối (mặc định). Nhấn nút gạt để chuyển sang chế độ Sáng.

## Structure (Cấu trúc)

```text
ex22/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── preview.png
└── README.md
```

## Techniques (Kỹ thuật chính)

- **Biến màu CSS** đặt trên `:root` cho chế độ Sáng: `--nen: #ffffff`, `--chu: #0f172a`, `--the: #f1f5f9`, `--vien: #e2e8f0`, `--nhan: #2563eb`.
- **Ghi đè chế độ Tối** bằng `body.toi`: `--nen: #0f172a`, `--chu: #e2e8f0`, `--the: #1e293b`, `--vien: #334155`, `--nhan: #60a5fa`. Nhờ cơ chế kế thừa, chỉ cần đổi lớp trên `<body>` là toàn trang đổi màu.
- **Thanh đầu trang** `.thanh-dau`: `display: flex; justify-content: space-between; align-items: center` — tiêu đề bên trái, nút gạt bên phải.
- **Nút gạt** `.cong-gat` 64×32px, `border-radius: 999px`, nền theo biến `--nhan`; chấm `.cham` 26×26px màu trắng đặt `position: absolute`, trượt bằng `transform: translateX(32px)` khi có `body.toi`, chuyển động `transition: transform 0.32s cubic-bezier(0.4, 0, 0.2, 1)`.
- **Chuyển màu mượt**: `transition: background-color 0.35s ease, color 0.35s ease` trên `body`; thẻ và tiêu đề cũng chuyển màu theo biến.
- **JavaScript** (`js/script.js`): bắt sự kiện `click` trên nút gạt, `classList.toggle('toi')`, đồng bộ `aria-checked`, `aria-label`, dòng ghi chú trạng thái và thẻ `meta[name="theme-color"]`.
- **Ba thẻ nội dung** `.the`: nền `var(--the)`, viền `1px solid var(--vien)`, bo góc 10px, tiêu đề màu `var(--nhan)`; bố cục dọc với `gap: 16px`.
- **Responsive**: dưới `560px` giảm padding, cỡ tiêu đề còn 18px và cỡ chữ thẻ còn 14px; trang không tràn ngang ở 360px.
- **Không dùng ảnh ngoài** hay thư viện/framework — toàn bộ giao diện dựng bằng HTML, CSS và JavaScript thuần.

## Usage (Cách chạy)

Mở `index.html` (tệp `bai22.html` của đề) bằng trình duyệt hiện đại như Chrome, Edge hoặc Firefox. Nhấn nút gạt ở góc phải thanh đầu trang để chuyển đổi Sáng / Tối. Không cần máy chủ hay thư viện ngoài.

## Author / Contact (Tác giả / Liên hệ)

- **Full name**: Đặng Phương Trang
- **Student ID**: 2551261090
- **Email**: 146441701+Chan082@users.noreply.github.com
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Course**: CSE122 - Lập trình Web
