(function () {
    "use strict";

    var oNam = document.getElementById("nam-hien-thi");
    var oThang = document.getElementById("thang-hien-thi");
    var oNgay = document.getElementById("ngay-hien-thi");
    var oThu = document.getElementById("thu-hien-thi");
    var oChao = document.getElementById("loi-chao");
    var oLoi = document.getElementById("loi");

    var form = document.getElementById("form-lich");
    var inputNgay = document.getElementById("ngay");
    var inputThang = document.getElementById("thang");
    var inputNam = document.getElementById("nam");

    // Lời chào thay đổi theo giờ thực tế của máy tính.
    function capNhatLoiChao() {
        var gio = new Date().getHours();
        var loiChao = "Chào buổi tối!";

        if (gio < 12) {
            loiChao = "Chào buổi sáng!";
        } else if (gio < 18) {
            loiChao = "Chào buổi chiều!";
        }

        oChao.textContent = loiChao;
    }

    // Tính thứ trong tuần bằng Intl.DateTimeFormat.
    function layThuTrongTuan(ngayDate) {
        var tenThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" }).format(ngayDate);
        return tenThu.charAt(0).toUpperCase() + tenThu.slice(1).toLowerCase();
    }

    function hienLoi(noiDung) {
        oLoi.textContent = noiDung;
        oLoi.hidden = false;
    }

    function anLoi() {
        oLoi.textContent = "";
        oLoi.hidden = true;
    }

    function capNhatLich(ngay, thang, nam) {
        // new Date(year, monthIndex, day): tháng 1 là 0 nên phải trừ 1.
        var ngayDate = new Date(nam, thang - 1, ngay);
        var hopLe = ngayDate.getFullYear() === nam &&
            ngayDate.getMonth() === thang - 1 &&
            ngayDate.getDate() === ngay;

        if (!hopLe) {
            hienLoi("Ngày " + ngay + "/" + thang + "/" + nam + " không tồn tại. Vui lòng kiểm tra lại.");
            return false;
        }

        oNam.textContent = ngayDate.getFullYear();
        oThang.textContent = "Tháng " + (ngayDate.getMonth() + 1);
        oNgay.textContent = ngayDate.getDate();
        oThu.textContent = layThuTrongTuan(ngayDate);
        anLoi();
        return true;
    }

    function docSo(input) {
        var giaTri = input.value.trim();
        if (giaTri === "") {
            return NaN;
        }
        return Number(giaTri);
    }

    function kiemTraVaCapNhat() {
        var ngay = docSo(inputNgay);
        var thang = docSo(inputThang);
        var nam = docSo(inputNam);

        if (!Number.isInteger(ngay) || ngay < 1 || ngay > 31) {
            hienLoi("Ngày phải là số nguyên từ 1 đến 31.");
            inputNgay.focus();
            return;
        }
        if (!Number.isInteger(thang) || thang < 1 || thang > 12) {
            hienLoi("Tháng phải là số nguyên từ 1 đến 12.");
            inputThang.focus();
            return;
        }
        if (!Number.isInteger(nam) || nam < 1900 || nam > 2100) {
            hienLoi("Năm phải là số nguyên từ 1900 đến 2100.");
            inputNam.focus();
            return;
        }

        capNhatLich(ngay, thang, nam);
    }

    // Hiển thị ngày hiện tại khi mới mở trang.
    function khoiTao() {
        var homNay = new Date();
        var ngay = homNay.getDate();
        var thang = homNay.getMonth() + 1;
        var nam = homNay.getFullYear();

        inputNgay.value = ngay;
        inputThang.value = thang;
        inputNam.value = nam;

        capNhatLich(ngay, thang, nam);
        capNhatLoiChao();
        setInterval(capNhatLoiChao, 60000);
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        kiemTraVaCapNhat();
    });

    khoiTao();
})();
