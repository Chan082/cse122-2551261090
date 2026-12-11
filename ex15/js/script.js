// Bài 15 - Máy tính bỏ túi: lắng nghe sự kiện bấm phím và tính biểu thức an toàn
const oPhepTinh = document.getElementById("phepTinh");
const oKetQua = document.getElementById("ketQua");
const banPhim = document.getElementById("banPhim");

let bieuThuc = "";
let vuaTinh = false;

function hienThiBieuThuc() {
    oPhepTinh.textContent = bieuThuc === "" ? "0" : bieuThuc;
}

function themKyTu(kyTu) {
    if (kyTu === "C") {
        bieuThuc = "";
        vuaTinh = false;
        oKetQua.textContent = "0";
        hienThiBieuThuc();
        return;
    }

    if (kyTu === "=") {
        tinhKetQua();
        return;
    }

    // Nếu vừa tính xong mà bấm số/ dấu mở ngoặc thì bắt đầu biểu thức mới
    if (vuaTinh) {
        if (/[0-9(.]/.test(kyTu)) {
            bieuThuc = "";
        }
        vuaTinh = false;
    }

    bieuThuc += kyTu;
    hienThiBieuThuc();
}

function tinhKetQua() {
    if (bieuThuc === "") {
        return;
    }

    // Chỉ cho phép chữ số, toán tử và dấu ngoặc để tránh chèn mã độc
    if (!/^[0-9+\-*/().×÷−\s]+$/.test(bieuThuc)) {
        oKetQua.textContent = "Lỗi";
        return;
    }

    const bieuThucAnToan = bieuThuc
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/−/g, "-");

    try {
        const giaTri = Function('"use strict"; return (' + bieuThucAnToan + ");")();

        if (typeof giaTri !== "number" || !isFinite(giaTri)) {
            oKetQua.textContent = "Lỗi";
            return;
        }

        oKetQua.textContent = Number(giaTri.toFixed(10)).toString();
        vuaTinh = true;
    } catch (loi) {
        oKetQua.textContent = "Lỗi";
    }
}

banPhim.addEventListener("click", function (suKien) {
    const nut = suKien.target.closest("button[data-value]");
    if (nut) {
        themKyTu(nut.dataset.value);
    }
});

// Hỗ trợ gõ phím trên bàn phím máy tính
document.addEventListener("keydown", function (suKien) {
    const phim = suKien.key;

    if (/^[0-9()+\-*/.=]$/.test(phim)) {
        suKien.preventDefault();
        themKyTu(phim === "*" ? "×" : phim === "/" ? "÷" : phim);
    } else if (phim === "Enter") {
        suKien.preventDefault();
        themKyTu("=");
    } else if (phim === "Backspace") {
        suKien.preventDefault();
        bieuThuc = bieuThuc.slice(0, -1);
        hienThiBieuThuc();
    } else if (phim === "Escape") {
        themKyTu("C");
    }
});
