// Bài 17 - Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)
const formDangKy = document.getElementById("formDangKy");
const thanhCong = document.getElementById("thanhCong");

const truong = {
    hoTen: {
        input: document.getElementById("hoTen"),
        tb: document.getElementById("tbHoTen")
    },
    email: {
        input: document.getElementById("email"),
        tb: document.getElementById("tbEmail")
    },
    matKhau: {
        input: document.getElementById("matKhau"),
        tb: document.getElementById("tbMatKhau")
    },
    xacNhan: {
        input: document.getElementById("xacNhan"),
        tb: document.getElementById("tbXacNhan")
    }
};

function kiemTraHoTen(giaTri) {
    const ten = giaTri.trim();
    if (ten === "") {
        return { hopLe: false, thongBao: "Họ tên không được để trống" };
    }
    if (ten.length < 2) {
        return { hopLe: false, thongBao: "Họ tên phải có ít nhất 2 ký tự" };
    }
    return { hopLe: true, thongBao: "Hợp lệ" };
}

function kiemTraEmail(giaTri) {
    const email = giaTri.trim();
    if (email === "") {
        return { hopLe: false, thongBao: "Email không được để trống" };
    }
    if (!email.includes("@")) {
        return { hopLe: false, thongBao: "Email không hợp lệ (thiếu @)" };
    }

    const phanMien = email.split("@")[1];
    if (!phanMien || !phanMien.includes(".")) {
        return { hopLe: false, thongBao: "Email không hợp lệ (thiếu tên miền)" };
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return { hopLe: false, thongBao: "Email không hợp lệ" };
    }
    return { hopLe: true, thongBao: "Hợp lệ" };
}

function kiemTraMatKhau(giaTri) {
    if (giaTri === "") {
        return { hopLe: false, thongBao: "Mật khẩu không được để trống" };
    }
    if (giaTri.length < 6) {
        return { hopLe: false, thongBao: "Mật khẩu phải có ít nhất 6 ký tự" };
    }
    return { hopLe: true, thongBao: "Hợp lệ" };
}

function kiemTraXacNhan(giaTri) {
    if (giaTri === "") {
        return { hopLe: false, thongBao: "Vui lòng xác nhận mật khẩu" };
    }
    if (giaTri !== truong.matKhau.input.value) {
        return { hopLe: false, thongBao: "Mật khẩu xác nhận không khớp" };
    }
    return { hopLe: true, thongBao: "Hợp lệ" };
}

const hamKiemTra = {
    hoTen: kiemTraHoTen,
    email: kiemTraEmail,
    matKhau: kiemTraMatKhau,
    xacNhan: kiemTraXacNhan
};

// Hiển thị viền, nền và dòng thông báo theo kết quả kiểm tra
function capNhatTruong(tenTruong) {
    const doiTuong = truong[tenTruong];
    const ketQua = hamKiemTra[tenTruong](doiTuong.input.value);

    doiTuong.input.classList.remove("loi", "ok");
    doiTuong.tb.classList.remove("loi", "ok");

    if (ketQua.hopLe) {
        doiTuong.input.classList.add("ok");
        doiTuong.tb.classList.add("ok");
        doiTuong.tb.textContent = "✓ " + ketQua.thongBao;
        doiTuong.input.setAttribute("aria-invalid", "false");
    } else {
        doiTuong.input.classList.add("loi");
        doiTuong.tb.classList.add("loi");
        doiTuong.tb.textContent = "✗ " + ketQua.thongBao;
        doiTuong.input.setAttribute("aria-invalid", "true");
    }
}

// Kiểm tra ngay khi người dùng nhập (input event)
Object.keys(truong).forEach(function (tenTruong) {
    truong[tenTruong].input.addEventListener("input", function () {
        capNhatTruong(tenTruong);

        // Đổi mật khẩu thì kiểm tra lại luôn ô xác nhận
        if (tenTruong === "matKhau" && truong.xacNhan.input.value !== "") {
            capNhatTruong("xacNhan");
        }
        thanhCong.classList.remove("hien");
    });
});

// Kiểm tra toàn bộ khi bấm nút Đăng ký
formDangKy.addEventListener("submit", function (suKien) {
    suKien.preventDefault();

    let hopLeTatCa = true;
    let oLoiDauTien = null;

    Object.keys(truong).forEach(function (tenTruong) {
        capNhatTruong(tenTruong);
        if (!hamKiemTra[tenTruong](truong[tenTruong].input.value).hopLe) {
            hopLeTatCa = false;
            if (oLoiDauTien === null) {
                oLoiDauTien = truong[tenTruong].input;
            }
        }
    });

    if (hopLeTatCa) {
        thanhCong.textContent = "✓ Đăng ký thành công!";
        thanhCong.classList.add("hien");
    } else {
        thanhCong.classList.remove("hien");
        oLoiDauTien.focus();
    }
});
