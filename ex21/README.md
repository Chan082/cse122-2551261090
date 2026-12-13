# Bài 21 - Cổng thông tin 4 vùng với CSS Grid Areas

## Description (Mô tả)

Trang **cổng thông tin bài tập Lập trình Web** chia giao diện thành 4 vùng rõ rệt bằng `grid-template-areas` thay cho `<frameset>` cũ: banner đỏ chạy ngang trên cùng, menu dọc bên trái rộng 200px, nội dung chính ở giữa và cột quảng cáo bên phải rộng 200px. Banner kết hợp nền đỏ `#c62828` với ảnh `Nen_banner.jpg`, logo `LogoTT.gif` và tiêu đề “Hệ thống bài tập Lập trình Web”. Menu dùng nền chuyển sắc đỏ `#c62828 → #8e0000` với 4 mục liên kết. Vùng nội dung giới thiệu bài tập HTML cơ bản cùng khối ví dụ “Trung Tâm Tin học - ĐH KHTN”, còn cột phải hiển thị hai banner quảng cáo. Trên thiết bị di động, toàn bộ lưới gộp về **một cột** nhờ quy tắc `@media`.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 21 - Cổng thông tin 4 vùng](preview.png)

## Structure (Cấu trúc)

```text
ex21/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── LogoTT.gif
│   ├── Nen_banner.jpg
│   ├── Qcao01.gif
│   └── Qcao02.gif
├── preview.png
└── README.md
```

## Techniques (Kỹ thuật chính)

- **Bố cục 4 vùng** trên `.khung-trang`:
  ```css
  display: grid;
  grid-template-columns: 200px minmax(0, 1fr) 200px;
  grid-template-areas:
      "banner banner banner"
      "menu   main   qc";
  grid-template-rows: auto 1fr;
  ```
  Nhờ đó banner tự động kéo dài suốt 3 cột, menu và quảng cáo giữ đúng bề rộng 200px, vùng giữa co giãn theo cửa sổ.
- **Banner** (`grid-area: banner`): nền `#c62828` kết hợp `url("../images/Nen_banner.jpg") center / cover`, logo `LogoTT.gif` rộng 58px, tiêu đề trắng 26px có `text-shadow`.
- **Menu dọc** (`grid-area: menu`): `linear-gradient(180deg, #c62828, #8e0000)`, 4 liên kết đúng thứ tự, mỗi mục có viền trái trong suốt và đổi sang vàng `#ffd54f` khi hover/focus.
- **Nội dung chính** (`grid-area: main`): tiêu đề đỏ `#b71c1c`, hàng lối tắt “Dạo chơi · Phân tích cấu trúc · Tìm hiểu thẻ”, đoạn mô tả và khối ví dụ căn giữa “Trung Tâm Tin học - ĐH KHTN”.
- **Cột quảng cáo** (`grid-area: qc`): hai ảnh `Qcao01.gif`, `Qcao02.gif` rộng 100%, viền và bo góc nhẹ, có vách ngăn `border-left` với vùng nội dung.
- **Responsive**: `@media (max-width: 900px)` đổi `grid-template-areas` thành bốn hàng `"banner" "menu" "main" "qc"` và `grid-template-columns: 1fr`; dưới `480px` giảm cỡ logo/tiêu đề, xếp hai quảng cáo dọc. Trang không tràn ngang ở 360px.
- **Hình ảnh**: logo GIF 128×128 có nền trong suốt, nền banner JPEG 1600×200 tông đỏ, hai banner quảng cáo GIF 200×160. Tất cả gọi bằng đường dẫn tương đối trong `images/`.

## Usage (Cách chạy)

Mở file `index.html` (tệp `bai21.html` của đề) bằng trình duyệt hiện đại như Chrome, Edge hoặc Firefox. Không cần cài thêm thư viện hay máy chủ.

## Author / Contact (Tác giả / Liên hệ)

- **Full name**: Đặng Phương Trang
- **Student ID**: 2551261090
- **Email**: 146441701+Chan082@users.noreply.github.com
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Course**: CSE122 - Lập trình Web
