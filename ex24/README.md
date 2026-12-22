# Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

## Description (Mô tả)

Trang tĩnh **Bảng giá khoá học** hiển thị 3 gói `Starter`, `Pro`, `Team` dạng thẻ giá. Gói **Pro** được làm nổi bật (viền xanh, nhấc lên, bóng đổ mạnh). Bố cục dùng CSS Grid 3 cột, thẻ dùng Flexbox để nút luôn nằm đáy; có responsive 1 cột trên màn hình nhỏ.

## Demo (Ảnh chụp giao diện)

![Giao diện Bài 24 - Bảng giá khoá học](preview.png)

## Structure (Cấu trúc)

```text
ex24/
├── index.html
├── css/
│   └── style.css
├── preview.png
└── README.md
```

## Techniques (Kỹ thuật chính)

- HTML ngữ nghĩa: `main.pricing > h1 + p.sub + .plans > article.plan`.
- Mỗi thẻ gồm badge, tên gói (`h2`), giá (`.price`), danh sách quyền lợi (`ul.features`) và nút hành động (`a.btn`).
- Lưới 3 cột: `.plans { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; align-items: stretch; }`.
- Thẻ dọc bằng Flexbox (`display:flex; flex-direction:column`), `.features { flex: 1; }` để đẩy nút xuống đáy, 3 thẻ cao bằng nhau.
- Gói nổi bật `.plan.hot`: viền `2px solid #4f46e5`, `transform: translateY(-10px)`, `box-shadow` nổi bật.
- Nút có hiệu ứng `transition: filter .2s` và `:hover { filter: brightness(.95); }`.
- Nền trang có gradient nhẹ; khung `.pricing` bo góc, đổ bóng.
- Responsive: `@media (max-width: 768px)` chuyển 1 cột và bỏ nhấc nổi gói Pro.

## Installation (Cài đặt)

Không cần cài đặt thư viện. Chỉ cần trình duyệt hiện đại.

Tùy chọn (cần Node.js): `npx serve ex24`

## Usage (Cách chạy)

Mở trực tiếp file `index.html` bằng trình duyệt hiện đại (Chrome/Edge/Firefox).

## Đối chiếu yêu cầu

| Yêu cầu | Trạng thái |
| --- | --- |
| 3 gói giá: Starter, Pro, Team | Đạt |
| Gói Pro nổi bật (badge “PHỔ BIẾN NHẤT”, viền/bóng/nhấc) | Đạt |
| Bố cục 3 cột, các thẻ cao đều, nút căn đáy | Đạt |
| Hiệu ứng hover/chuyển động nhẹ | Đạt |
| Responsive màn hình nhỏ | Đạt |

## Author / Contact (Tác giả / Liên hệ)

- **Full name**: Đặng Phương Trang
- **Student ID**: 2551261090
- **Email**: 146441701+Chan082@users.noreply.github.com
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Course**: CSE122 - Lập trình Web
