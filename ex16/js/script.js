// Bài 16 - Danh sách việc cần làm: quản lý mảng trạng thái và cập nhật DOM
const formViec = document.getElementById("form-viec");
const oNhap = document.getElementById("o-nhap");
const danhSach = document.getElementById("danh-sach");
const chanTrang = document.getElementById("chan-trang");

// Mảng trạng thái công việc: mỗi phần tử gồm tên và trạng thái hoàn thành
const danhSachViec = [
    { ten: "Hoàn thành bài tập Lập trình Web", xong: true },
    { ten: "Đọc chương HTML5 cơ bản", xong: true },
    { ten: "Làm bài tập CSS Grid", xong: false },
    { ten: "Quay video OBS nộp bài", xong: false }
];

// Đếm và hiển thị số việc chưa hoàn thành
function capNhatChanTrang() {
    const chuaXong = danhSachViec.filter(function (viec) {
        return !viec.xong;
    }).length;
    chanTrang.textContent = "Còn " + chuaXong + " việc chưa hoàn thành";
}

// Tạo một dòng <li> từ dữ liệu công việc
function taoDongViec(viec, viTri) {
    const dong = document.createElement("li");
    dong.dataset.viTri = viTri;
    if (viec.xong) {
        dong.classList.add("done");
    }

    const oKiem = document.createElement("input");
    oKiem.type = "checkbox";
    oKiem.className = "o-kiem";
    oKiem.checked = viec.xong;
    oKiem.setAttribute("aria-label", "Đánh dấu hoàn thành: " + viec.ten);

    const tenViec = document.createElement("span");
    tenViec.className = "ten-viec";
    tenViec.textContent = viec.ten;

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";
    nutXoa.setAttribute("aria-label", "Xoá việc: " + viec.ten);

    dong.appendChild(oKiem);
    dong.appendChild(tenViec);
    dong.appendChild(nutXoa);
    return dong;
}

// Vẽ lại toàn bộ danh sách từ mảng trạng thái
function veDanhSach() {
    danhSach.innerHTML = "";
    danhSachViec.forEach(function (viec, viTri) {
        danhSach.appendChild(taoDongViec(viec, viTri));
    });
    capNhatChanTrang();
}

// Đổi trạng thái hoàn thành của một việc
function doiTrangThai(viTri) {
    const viec = danhSachViec[viTri];
    viec.xong = !viec.xong;

    const dong = danhSach.querySelector('li[data-vi-tri="' + viTri + '"]');
    if (dong) {
        dong.classList.toggle("done", viec.xong);
        dong.querySelector(".o-kiem").checked = viec.xong;
    }
    capNhatChanTrang();
}

// Thêm việc mới khi gửi form (bấm nút Thêm hoặc nhấn Enter)
formViec.addEventListener("submit", function (event) {
    event.preventDefault();

    const ten = oNhap.value.trim();
    if (ten === "") {
        oNhap.focus();
        return;
    }

    danhSachViec.push({ ten: ten, xong: false });
    veDanhSach();
    oNhap.value = "";
    oNhap.focus();
});

// Ủy quyền sự kiện: bấm vào dòng để đổi trạng thái, bấm Xoá để xóa
danhSach.addEventListener("click", function (event) {
    const dong = event.target.closest("li");
    if (!dong) {
        return;
    }

    const viTri = Number(dong.dataset.viTri);

    if (event.target.closest(".nut-xoa")) {
        danhSachViec.splice(viTri, 1);
        veDanhSach();
        return;
    }

    // Ô vuông tự đổi trạng thái qua sự kiện change, tránh đổi hai lần
    if (event.target.classList.contains("o-kiem")) {
        return;
    }

    doiTrangThai(viTri);
});

// Đồng bộ trạng thái khi người dùng bấm trực tiếp vào ô vuông
danhSach.addEventListener("change", function (event) {
    if (!event.target.classList.contains("o-kiem")) {
        return;
    }

    const dong = event.target.closest("li");
    const viTri = Number(dong.dataset.viTri);
    const viec = danhSachViec[viTri];

    viec.xong = event.target.checked;
    dong.classList.toggle("done", viec.xong);
    capNhatChanTrang();
});

veDanhSach();
