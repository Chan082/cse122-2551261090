# Bài 06 - Bảng danh sách Các món ngon Hà Nội

## Description (Mô tả)

Trang tĩnh trình bày danh sách 8 món ngon Hà Nội dưới dạng bảng gồm cột **STT** và **Tên món ăn**, kèm hình bát đựng món ăn đặt bên trái. Tiêu đề trang dùng màu cam nổi bật trên nền kem.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 06 - Các món ngon Hà Nội](preview.png)

## Structure (Cấu trúc)

`	ext
ex06/
├── index.html
├── css/
│   └── style.css
├── images/
│   └── Bat.gif
├── preview.png
└── README.md
`

## Techniques (Kỹ thuật chính)

- Bảng dữ liệu ngữ nghĩa với caption, 	head, 	body, 	h scope=col.
- Kẻ sọc xen kẽ (zebra striping) bằng 	body tr:nth-child(odd/even).
- Bố cục ảnh + bảng bằng CSS Grid: cột ảnh 220px, cột bảng minmax(0, 1fr).
- Biến CSS trong :root để quản lý màu (--orange, --cream, --white, --row-alt, --line, --text).
- Ảnh có width/height trong HTML và height: auto trong CSS để giữ tỉ lệ.
- Responsive: @media (max-width: 700px) chuyển bố cục về 1 cột và giảm padding.

## Usage (Cách chạy)

1. Mở thư mục ex06/.
2. Mở file index.html bằng trình duyệt hiện đại (Chrome, Edge, Firefox).
3. Không cần cài đặt thư viện hay chạy server.

## Author / Contact (Tác giả / Liên hệ)

- **Họ tên**: Đặng Phương Trang
- **MSSV**: 2551261090
- **Email**: 146441701+Chan082@users.noreply.github.com
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Môn học**: CSE122 - Lập trình Web
