# Bài 12 - Ứng dụng In lịch theo Ngày - Tháng - Năm

## Description (Mô tả)

Trang mô phỏng một tờ lịch bloc kết hợp biểu mẫu tra cứu. Tờ lịch hiển thị 4 dòng căn giữa: Năm, Tháng, Số ngày và Thứ trong tuần. Bên dưới là dòng chào tự đổi theo giờ thực tế của máy tính và biểu mẫu gồm 3 ô Ngày, Tháng, Năm cùng nút **In lịch**. Bấm nút, tờ lịch cập nhật ngay mà không tải lại trang.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 12 - Ứng dụng In lịch theo Ngày - Tháng - Năm](preview.png)

## Structure (Cấu trúc)

```text
ex12/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── preview.png
└── README.md
```

Cấu trúc nộp bài chỉ gồm `index.html`, `css/style.css`, `js/script.js` nên bài không dùng thư mục `images`. Nền ngoài khung là màu trắng trơn (`#FFFFFF`) thay cho ảnh lặp `Nen.gif` trong đề.

## Techniques (Kỹ thuật chính)

- `new Date(year, monthIndex, day)` để dựng ngày từ dữ liệu nhập; tháng phải trừ 1.
- Kiểm tra ngày có thật bằng cách so lại `getFullYear()`, `getMonth()`, `getDate()`; chặn ngày không tồn tại như 31/2.
- `Intl.DateTimeFormat("vi-VN", { weekday: "long" })` để lấy thứ trong tuần chính xác.
- `new Date().getHours()` và `setInterval` để đổi lời chào sáng/chiều/tối theo giờ máy.
- `event.preventDefault()` trong sự kiện `submit` để cập nhật lịch mà không tải lại trang.
- Phông chữ: `Cambria, "Times New Roman", serif`. Cambria có đủ dấu tiếng Việt nên cả trang dùng một phông thống nhất, không còn hiện tượng mỗi chữ một kiểu do thiếu glyph.
- Bố cục theo đặc tả: khung ngoài rộng `420px`, nền trắng `#FFFFFF`, bo góc `10px`, đổ bóng xám mềm (không viền ngoài); tờ lịch viền `1px solid #ccc`, bo góc `8px`, nền trắng.
- Màu và cỡ chữ đúng đề: Năm `14px` đỏ `#C62828`; Tháng `18px` xanh `#1565C0`; Số ngày `52px` đậm đỏ `#C62828`; Thứ `18px` xanh `#1565C0`; lời chào `17px` in nghiêng đỏ.
- Biểu mẫu viền `2px solid #1565C0`, bo góc `8px`, `display: flex`, `gap: 10px`, căn giữa.
- Nền trang và khung chính đều trắng trơn `#FFFFFF`; khung chính chỉ đổ bóng xám mềm, không viền; tờ lịch có viền xám mỏng `1px solid #ccc`.
- Responsive bằng `@media`; class/ID đặt tên tiếng Anh, `header` và `footer` là con trực tiếp của `body`.
- Hỗ trợ trình đọc màn hình: tờ lịch có `aria-live`, lỗi có `role="alert"`, các ô nhập đều có `label`.

## Đối chiếu với đề bài

Theo góp ý của giảng viên, class/ID được đặt tên tiếng Anh nhưng giữ đúng vai trò và cấu trúc của đề:

| Đề bài | Trong bài |
| --- | --- |
| `.khung-bai` | `.calendar-card` (thẻ `<main>`) |
| `div.tolich#ketqua` | `.calendar-sheet#calendar` |
| `.nam`, `.thang`, `.ngay`, `.thu` | `.year`, `.month`, `.day`, `.weekday` |
| `p.chao#loi-chao` | `p.greeting#greeting` |
| `form#formlich` | `form.calendar-form#calendar-form` |

## Usage (Cách chạy)

Mở file `index.html` bằng trình duyệt hiện đại, nhập Ngày/Tháng/Năm rồi bấm **In lịch**. Không cần cài thêm thư viện.

## Author / Contact (Tác giả / Liên hệ)

- **Full name**: Đặng Phương Trang
- **Student ID**: 2551261090
- **Email**: 146441701+Chan082@users.noreply.github.com
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Course**: CSE122 - Lập trình Web
