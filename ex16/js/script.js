// Bài 16 - Ứng dụng quản lý danh sách việc cần làm (To-do List)
const formThem = document.getElementById("formThem");
const oTenViec = document.getElementById("oTenViec");
const danhSach = document.getElementById("danhSach");
const chanTrang = document.getElementById("chanTrang");

// Cập nhật dòng thống kê "Còn X việc chưa hoàn thành"
function capNhatChanTrang() {
    const cacViec = danhSach.querySelectorAll(".muc-cong-viec");
    let chuaXong = 0;

    cacViec.forEach(function (viec) {
        if (!viec.classList.contains("done")) {
            chuaXong += 1;
        }
    });

    chanTrang.textContent = chuaXong === 0
        ? "Đã hoàn thành tất cả công việc!"
        : "Còn " + chuaXong + " việc chưa hoàn thành";
}

// Tạo một dòng công việc mới
function taoMucCongViec(ten) {
    const muc = document.createElement("li");
    muc.className = "muc-cong-viec";

    const oKiem = document.createElement("input");
    oKiem.type = "checkbox";
    oKiem.className = "o-kiem";

    const tenViec = document.createElement("span");
    tenViec.className = "ten-viec";
    tenViec.textContent = ten;

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xóa";

    muc.appendChild(oKiem);
    muc.appendChild(tenViec);
    muc.appendChild(nutXoa);
    return muc;
}

// Thêm việc mới khi gửi form (bấm nút Thêm hoặc nhấn Enter)
formThem.addEventListener("submit", function (suKien) {
    suKien.preventDefault();

    const ten = oTenViec.value.trim();
    if (ten === "") {
        oTenViec.focus();
        return;
    }

    danhSach.appendChild(taoMucCongViec(ten));
    oTenViec.value = "";
    oTenViec.focus();
    capNhatChanTrang();
});

// Bật / tắt trạng thái hoàn thành và xóa công việc
danhSach.addEventListener("click", function (suKien) {
    const muc = suKien.target.closest(".muc-cong-viec");
    if (!muc) {
        return;
    }

    if (suKien.target.closest(".nut-xoa")) {
        muc.remove();
        capNhatChanTrang();
        return;
    }

    // Bấm vào dòng hoặc vào ô vuông đều đổi trạng thái
    const oKiem = muc.querySelector(".o-kiem");
    if (suKien.target.classList.contains("o-kiem")) {
        muc.classList.toggle("done", oKiem.checked);
    } else {
        oKiem.checked = !oKiem.checked;
        muc.classList.toggle("done", oKiem.checked);
    }
    capNhatChanTrang();
});

capNhatChanTrang();
