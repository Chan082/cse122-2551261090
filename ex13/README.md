# Bài 13 - Đồng hồ số điện tử

## Description (Mô tả)

Đồng hồ số hiển thị giờ, phút, giây theo dạng **hh:mm:ss** bằng các ảnh LED 7 đoạn. Đồng hồ tự cập nhật mỗi giây bằng `setInterval`, hai dấu hai chấm nhấp nháy, và lời chào bên dưới tự đổi theo giờ hiện tại: sáng, chiều hoặc tối.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 13 - Đồng hồ số điện tử](preview.png)

## Structure (Cấu trúc)

```text
ex13/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── 00.gif … 09.gif
│   └── haicham.gif
├── preview.png
└── README.md
```

## Techniques (Kỹ thuật chính)

- `Date` và `getHours()`, `getMinutes()`, `getSeconds()` để lấy giờ hiện tại.
- Tách hàng chục bằng `Math.floor(n / 10)` và hàng đơn vị bằng `n % 10`.
- Đổi chữ số thành ảnh tương ứng: `0` → `images/00.gif`, `9` → `images/09.gif`.
- `setInterval(updateClock, 1000)` cập nhật đồng hồ mỗi giây.
- Lời chào theo giờ: trước 12h sáng, 12–17h chiều, sau 17h tối.
- Hai dấu hai chấm dùng ảnh GIF động `haicham.gif` (2 khung hình, 500ms/khung) nên tự nhấp nháy.
- Bố cục: thẻ xám `#F1F2F5` bọc màn hình đen bo góc, bên dưới là thẻ trắng chứa lời chào màu đỏ.
- Lời chào dùng font serif `Sylfaen`, dự phòng `"Times New Roman"`, `Times`, `serif`.
- Responsive bằng `@media`: ảnh LED thu nhỏ theo chiều rộng màn hình, không tràn ngang ở 360px.
- Class/ID và tên ảnh đặt bằng tiếng Anh; `header` và `footer` là con trực tiếp của `body`.

## Usage (Cách chạy)

Mở file `index.html` bằng trình duyệt hiện đại. Đồng hồ chạy ngay khi tải trang, không cần cài thêm thư viện.

## Author / Contact (Tác giả / Liên hệ)

- **Full name**: Đặng Phương Trang
- **Student ID**: 2551261090
- **Email**: 146441701+Chan082@users.noreply.github.com
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Course**: CSE122 - Lập trình Web
