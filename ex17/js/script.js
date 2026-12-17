// Bài 17 - Đăng ký tài khoản: kiểm tra dữ liệu phía trình duyệt
const thedk = document.getElementById("thedk");
const thongBao = document.getElementById("thong-bao");

const hoTen = document.getElementById("ho-ten");
const email = document.getElementById("email");
const matKhau = document.getElementById("mat-khau");
const xacNhan = document.getElementById("xac-nhan");

// Email cơ bản: có đúng 1 @, tên miền có dấu chấm và không có dấu chấm liền nhau.
const EMAIL_REGEX = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

const kiemTraHoTen = (value) => {
    const ten = value.trim();
    if (ten === "") {
        return { ok: false, thongDiep: "Họ và tên không được để trống" };
    }
    if (ten.length < 2) {
        return { ok: false, thongDiep: "Họ và tên phải có ít nhất 2 ký tự" };
    }
    return { ok: true, thongDiep: "Hợp lệ" };
};

const kiemTraEmail = (value) => {
    const mail = value.trim();
    if (mail === "") {
        return { ok: false, thongDiep: "Email không hợp lệ (không được để trống)" };
    }
    if (/\s/.test(mail)) {
        return { ok: false, thongDiep: "Email không hợp lệ (không được chứa khoảng trắng)" };
    }
    if (!mail.includes("@")) {
        return { ok: false, thongDiep: "Email không hợp lệ (thiếu ký tự @)" };
    }

    const parts = mail.split("@");
    if (parts.length > 2) {
        return { ok: false, thongDiep: "Email không hợp lệ (chỉ được có một ký tự @)" };
    }

    const [local, domain] = parts;
    if (local === "") {
        return { ok: false, thongDiep: "Email không hợp lệ (thiếu tên người dùng)" };
    }
    if (domain === "") {
        return { ok: false, thongDiep: "Email không hợp lệ (thiếu tên miền)" };
    }
    if (!domain.includes(".")) {
        return { ok: false, thongDiep: "Email không hợp lệ (tên miền thiếu dấu chấm)" };
    }
    if (domain.includes("..") || domain.startsWith(".") || domain.endsWith(".")) {
        return { ok: false, thongDiep: "Email không hợp lệ (tên miền không đúng)" };
    }
    if (!EMAIL_REGEX.test(mail)) {
        return { ok: false, thongDiep: "Email không hợp lệ (sai định dạng)" };
    }
    return { ok: true, thongDiep: "Hợp lệ" };
};

const kiemTraMatKhau = (value) => {
    if (value === "") {
        return { ok: false, thongDiep: "Mật khẩu không được để trống" };
    }
    if (value.length < 6) {
        return { ok: false, thongDiep: "Mật khẩu phải có ít nhất 6 ký tự" };
    }
    return { ok: true, thongDiep: "Hợp lệ" };
};

const kiemTraXacNhan = (value) => {
    if (value === "") {
        return { ok: false, thongDiep: "Vui lòng xác nhận mật khẩu" };
    }
    if (value !== matKhau.value) {
        return { ok: false, thongDiep: "Mật khẩu xác nhận không khớp" };
    }
    return { ok: true, thongDiep: "Hợp lệ" };
};

// Mỗi trường gồm ô nhập, dòng thông báo và hàm kiểm tra riêng.
const cacTruong = [
    { input: hoTen, tb: document.getElementById("tb-ho-ten"), kiemTra: kiemTraHoTen },
    { input: email, tb: document.getElementById("tb-email"), kiemTra: kiemTraEmail },
    { input: matKhau, tb: document.getElementById("tb-mat-khau"), kiemTra: kiemTraMatKhau },
    { input: xacNhan, tb: document.getElementById("tb-xac-nhan"), kiemTra: kiemTraXacNhan }
];

// Cập nhật viền/nền ô nhập và dòng thông báo theo kết quả kiểm tra.
const capNhatTruong = (truong) => {
    const ketQua = truong.kiemTra(truong.input.value);

    truong.input.classList.toggle("loi", !ketQua.ok);
    truong.input.classList.toggle("ok", ketQua.ok);
    truong.input.setAttribute("aria-invalid", ketQua.ok ? "false" : "true");

    truong.tb.classList.toggle("loi", !ketQua.ok);
    truong.tb.classList.toggle("ok", ketQua.ok);
    truong.tb.textContent = `${ketQua.ok ? "✓" : "✗"} ${ketQua.thongDiep}`;

    return ketQua.ok;
};

const kiemTraTatCa = () => cacTruong
    .map((truong) => capNhatTruong(truong))
    .every((ok) => ok);

// Kiểm tra ngay khi người dùng gõ (input event).
cacTruong.forEach((truong) => {
    truong.input.addEventListener("input", () => {
        capNhatTruong(truong);

        // Đổi mật khẩu thì kiểm tra lại ô xác nhận.
        if (truong.input === matKhau && xacNhan.value !== "") {
            capNhatTruong(cacTruong[3]);
        }

        xoaThongBao();
    });
});

const hienThongBaoLoi = (dsLoi) => {
    thongBao.classList.remove("hien");
    thongBao.classList.add("loi");
    thongBao.setAttribute("role", "alert");
    thongBao.textContent = `✗ Vui lòng sửa ${dsLoi.length} lỗi: ${dsLoi.join(" • ")}`;
};

const xoaThongBao = () => {
    thongBao.classList.remove("hien", "loi");
    thongBao.setAttribute("role", "status");
    thongBao.textContent = "";
};

// Kiểm tra toàn bộ khi bấm nút Đăng ký.
thedk.addEventListener("submit", (event) => {
    event.preventDefault();

    const dsLoi = cacTruong
        .map((truong) => ({ truong, ketQua: truong.kiemTra(truong.input.value) }))
        .filter((item) => !item.ketQua.ok);

    // Cập nhật hiển thị cho tất cả trường.
    cacTruong.forEach((truong) => capNhatTruong(truong));

    if (dsLoi.length > 0) {
        hienThongBaoLoi(dsLoi.map((item) => item.ketQua.thongDiep));
        dsLoi[0].truong.input.focus();
        return;
    }

    thongBao.classList.remove("loi");
    thongBao.classList.add("hien");
    thongBao.setAttribute("role", "status");
    thongBao.textContent = "✓ Đăng ký thành công!";
});
