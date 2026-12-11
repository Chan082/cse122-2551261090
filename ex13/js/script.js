// Bài 13 - Đồng hồ số điện tử cập nhật mỗi giây bằng setInterval
const cacSo = {
    gio1: document.getElementById("gio1"),
    gio2: document.getElementById("gio2"),
    phut1: document.getElementById("phut1"),
    phut2: document.getElementById("phut2"),
    giay1: document.getElementById("giay1"),
    giay2: document.getElementById("giay2")
};

const oLoiChao = document.getElementById("loiChao");

// Thêm số 0 ở đầu cho đủ 2 chữ số (0 -> "00", 9 -> "09")
function haiChuSo(n) {
    return String(n).padStart(2, "0");
}

// Đổi một chữ số thành ảnh LED tương ứng: 0 -> images/00.gif ... 9 -> images/09.gif
function datAnhSo(phanTu, chuSo) {
    phanTu.src = "images/0" + chuSo + ".gif";
    phanTu.alt = chuSo;
}

function layLoiChao(gio) {
    if (gio < 12) {
        return "Chào buổi sáng!";
    }
    if (gio < 18) {
        return "Chào buổi chiều!";
    }
    return "Chào buổi tối!";
}

function capNhat() {
    const bayGio = new Date();
    const gio = haiChuSo(bayGio.getHours());
    const phut = haiChuSo(bayGio.getMinutes());
    const giay = haiChuSo(bayGio.getSeconds());

    // Tách hàng chục (Math.floor(n / 10)) và hàng đơn vị (n % 10)
    datAnhSo(cacSo.gio1, Math.floor(bayGio.getHours() / 10));
    datAnhSo(cacSo.gio2, bayGio.getHours() % 10);
    datAnhSo(cacSo.phut1, Math.floor(bayGio.getMinutes() / 10));
    datAnhSo(cacSo.phut2, bayGio.getMinutes() % 10);
    datAnhSo(cacSo.giay1, Math.floor(bayGio.getSeconds() / 10));
    datAnhSo(cacSo.giay2, bayGio.getSeconds() % 10);

    oLoiChao.textContent = layLoiChao(bayGio.getHours());
    oLoiChao.setAttribute("title", gio + ":" + phut + ":" + giay);
}

capNhat();
setInterval(capNhat, 1000);
