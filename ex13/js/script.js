// Bài 13 - Đồng hồ số điện tử cập nhật mỗi giây bằng setInterval
const digits = {
    hourTens: document.getElementById("hour-tens"),
    hourOnes: document.getElementById("hour-ones"),
    minuteTens: document.getElementById("minute-tens"),
    minuteOnes: document.getElementById("minute-ones"),
    secondTens: document.getElementById("second-tens"),
    secondOnes: document.getElementById("second-ones")
};

const greetingEl = document.getElementById("greeting");

// Thêm số 0 ở đầu cho đủ 2 chữ số (0 -> "00", 9 -> "09")
function twoDigits(n) {
    return String(n).padStart(2, "0");
}

// Đổi một chữ số thành ảnh LED tương ứng: 0 -> images/00.gif ... 9 -> images/09.gif
function setDigitImage(element, digit) {
    element.src = "images/0" + digit + ".gif";
    element.alt = digit;
}

function getGreeting(hour) {
    if (hour < 12) {
        return "Chào buổi sáng!";
    }
    if (hour < 18) {
        return "Chào buổi chiều!";
    }
    return "Chào buổi tối!";
}

function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    // Tách hàng chục (Math.floor(n / 10)) và hàng đơn vị (n % 10)
    setDigitImage(digits.hourTens, Math.floor(hours / 10));
    setDigitImage(digits.hourOnes, hours % 10);
    setDigitImage(digits.minuteTens, Math.floor(minutes / 10));
    setDigitImage(digits.minuteOnes, minutes % 10);
    setDigitImage(digits.secondTens, Math.floor(seconds / 10));
    setDigitImage(digits.secondOnes, seconds % 10);

    greetingEl.textContent = getGreeting(hours);
    greetingEl.setAttribute("title", twoDigits(hours) + ":" + twoDigits(minutes) + ":" + twoDigits(seconds));
}

updateClock();
setInterval(updateClock, 1000);
