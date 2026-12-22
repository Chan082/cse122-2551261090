# Bài 27 - Danh lam thắng cảnh

## Description (Mô tả)

Trang **Danh lam thắng cảnh** xây dựng bằng **Bootstrap 6 (6.0.0-alpha.2)**, kết hợp 3 thành phần: Card, Dialog (`<dialog>`) và Accordion (`<details>`). Trang có 3 thẻ địa danh mở hộp thoại chi tiết và khối Câu hỏi thường gặp.

## Structure (Cấu trúc)

```text
ex27/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── 2-son-doong.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
├── .gitignore
├── package.json
└── README.md
```

## Techniques (Kỹ thuật chính)

- Nạp Bootstrap 6 CDN (CSS + JS `type="module"`).
- Lưới card: `.row.g-7`, cột `sm:col-6 lg:col-4`, card `.card.h-100.shadow-sm`.
- Ảnh card: `.card-img-top` cao `175px`, `object-fit: cover` (trong `css/style.css`).
- Nút Chi tiết mở dialog bằng `data-bs-toggle="dialog"` `data-bs-target="#md"` và mang `data-title`/`data-info`.
- Dialog Bootstrap 6 dùng `<dialog class="dialog" id="md">`; JS module lắng nghe `show.bs.dialog` và cập nhật `#mdTitle`, `#mdBody`.
- Accordion dùng `<details class="accordion-item" name="ac">` (mục cùng `name` tự đóng/mở độc quyền), mục đầu có `open`.

## Installation (Cài đặt)

Cần kết nối Internet để tải Bootstrap 6 CDN.

Tùy chọn chạy static server (cần Node.js):

```bash
npx serve .
```

## Usage (Cách chạy)

Mở trực tiếp file `index.html` bằng trình duyệt hiện đại (Chrome/Edge/Firefox).
- Bấm **Chi tiết** để mở dialog và xem thông tin địa danh.
- Bấm mục accordion để xem/đóng nội dung.

## Đối chiếu yêu cầu

| Yêu cầu | Trạng thái |
| --- | --- |
| Bootstrap 6 CDN, JS `type="module"` | Đạt |
| 3 card `sm:col-6 lg:col-4`, `h-100 shadow-sm` | Đạt |
| Ảnh đúng tên, `card-img-top` 175px cover | Đạt |
| Nút Chi tiết mở `#md` dialog, có `data-title/data-info` | Đạt |
| Accordion `<details name="ac">`, mục 1 `open` | Đạt |
| Dialog `<dialog>` + nút đóng `data-bs-dismiss="dialog"` | Đạt |
| JS module cập nhật dialog theo `relatedTarget` | Đạt |

## Author / Contact (Tác giả / Liên hệ)

- **Full name**: Đặng Phương Trang
- **Student ID**: 2551261090
- **Email**: 146441701+Chan082@users.noreply.github.com
- **GitHub**: [@Chan082](https://github.com/Chan082)
- **Course**: CSE122 - Lập trình Web
