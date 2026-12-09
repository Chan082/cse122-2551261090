# CSE122 - Bài tập Lập trình Web

## Description (Mô tả)

Repository tổng hợp các bài tập thực hành môn **CSE122 - Lập trình Web**, sử dụng HTML5, CSS3 và JavaScript thuần. Mỗi bài được tổ chức trong một thư mục riêng, có giao diện responsive và tuân theo cấu trúc `index.html`, `css/style.css`, `js/script.js` (nếu có).

- Xây dựng giao diện bằng HTML ngữ nghĩa: `header`, `nav`, `main`, `article`, `section`, `footer`.
- Áp dụng Flexbox, CSS Grid, biến CSS (`:root`), `transform`, `transition`.
- Thiết kế responsive bằng `@media` cho máy tính bảng và điện thoại.
- Sử dụng JavaScript cho các bài có xử lý tương tác.
- Không dùng framework CSS/JS bên ngoài.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 01 - Trang thơ Bốn mùa](docs/ex01.png)

## Cấu trúc repository

```text
cse122-2551261090/
├── ex01/                 # Trang thơ Bốn mùa
├── ex02/                 # Quảng cáo tour du lịch Hành trình Trung Hoa
├── ex03/                 # Giới thiệu Di sản Vịnh Hạ Long
├── ex04/                 # Đà Nẵng - Thành phố đáng sống
├── ex05/                 # Công ty Hoa tươi Nhân Ái
├── ex06/                 # Bảng danh sách Các món ngon Hà Nội
├── ex07/                 # Chương trình khuyến mãi dầu gội Double Rich
├── ex08/                 # Tạp chí Ai? Cái gì? Ở đâu?
├── ex09/                 # Hồ sơ cá nhân
├── ex10/                 # Biểu mẫu liên hệ khách hàng
├── ex11/                 # Thư viện ảnh danh thắng Việt Nam
├── ex12/                 # Ứng dụng In lịch theo Ngày - Tháng - Năm
├── ex18/                 # Tư liệu hình ảnh
├── docs/                 # Ảnh chụp giao diện
├── .gitignore
├── package.json
└── README.md
```

Mỗi thư mục bài tập có dạng:

```text
exXX/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js         # Chỉ các bài có xử lý JavaScript
└── images/               # Hình ảnh của bài (nếu có)
```

## Installation (Cài đặt)

1. Clone repository:

   ```bash
   git clone https://github.com/Chan082/cse122-2551261090.git
   cd cse122-2551261090
   ```

2. Không cần cài thêm thư viện CSS/JS. Chỉ cần một trình duyệt hiện đại (Chrome, Edge, Firefox).
3. Nếu muốn chạy bằng static server, cài **Node.js** rồi chạy:

   ```bash
   npm start
   ```

## Usage (Cách sử dụng)

1. Mở trực tiếp file `index.html` của từng bài, ví dụ:

   ```text
   ex01/index.html
   ex12/index.html
   ```

2. Hoặc chạy static server và truy cập:

   ```text
   http://localhost:3000/ex01/
   ```

3. Với VS Code, có thể dùng extension **Live Server** và chọn *Open with Live Server*.
4. Bài 12: nhập Ngày/Tháng/Năm rồi bấm **In lịch** để cập nhật lịch ngay, không tải lại trang.

## Danh sách bài tập

| Bài | Nội dung | Kỹ thuật chính |
| --- | --- | --- |
| 01 | Trang thơ Bốn mùa | HTML ngữ nghĩa, biến CSS, responsive |
| 02 | Quảng cáo tour Trung Hoa | Ảnh float, gradient, media query |
| 03 | Vịnh Hạ Long | Drop cap, ảnh float, responsive |
| 04 | Đà Nẵng | `transform`, banner, drop cap |
| 05 | Hoa tươi Nhân Ái | CSS Grid hai cột, danh sách |
| 06 | Món ngon Hà Nội | Bảng dữ liệu, zebra striping |
| 07 | Double Rich | Grid nhiều cột, khuyến mãi |
| 08 | Tạp chí | Grid, nav, bài viết, ảnh |
| 09 | Hồ sơ cá nhân | Grid, flex, responsive, in ấn |
| 10 | Biểu mẫu liên hệ | Form, grid, trạng thái focus |
| 11 | Thư viện ảnh | Grid ảnh, hover zoom, responsive |
| 12 | In lịch | JavaScript, `Intl.DateTimeFormat`, validate |

## Author / Contact (Tác giả / Liên hệ)

- **MSSV**: 2551261090
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Môn học**: CSE122 - Lập trình Web
- **Liên hệ**: tạo issue trên GitHub repository

## Ghi chú

- Các bài tập ưu tiên HTML/CSS thuần, không phụ thuộc thư viện ngoài.
- Hình ảnh trong thư mục `images/` chỉ dùng cho mục đích học tập.
- Bài 12 sử dụng JavaScript để tính thứ trong tuần và cập nhật lịch ngay khi gửi form.
