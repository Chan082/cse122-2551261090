# Bài 08 - Công thông tin chuyên mục “Ai? Cái gì? Ở đâu?”

## Description (Mô tả)

Trang tin nhiều chuyên mục với menu dọc bên trái và nội dung chính bên phải. Menu gồm 5 liên kết neo: Tình yêu và gia đình, Sức khỏe, Du lịch, Ẩm thực, Âm nhạc. Mỗi chuyên mục có thanh tiêu đề nền xanh, danh sách bài viết ngắn kèm ảnh minh họa 140px và liên kết “Về đầu trang”.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 08](preview.png)

## Structure (Cấu trúc)

```text
ex08/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── Am_thuc.jpg
│   ├── Nhac_dan_ca.jpg
│   ├── Nhac_thieu_nhi.jpg
│   ├── Suc_khoe_03.jpg
│   ├── comtrua.jpg
│   ├── nosmoke.jpg
│   └── traucau.jpg
├── preview.png
└── README.md
```

## Techniques (Kỹ thuật chính)

- CSS Grid chia bố cục `210px 1fr` cho sidebar và nội dung.
- Liên kết neo nội bộ kết hợp `scroll-behavior: smooth`.
- Thanh tiêu đề chuyên mục nền xanh `#1668C1`, chữ trắng.
- Mỗi bài viết là Grid hai cột: nội dung bên trái, ảnh 140px bên phải.
- Responsive: sidebar chuyển lên trên, menu xếp ngang trên màn hình nhỏ.

## Usage (Cách chạy)

Mở file `index.html` bằng trình duyệt hiện đại. Không cần cài thêm thư viện.
