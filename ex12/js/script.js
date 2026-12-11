(function () {
    "use strict";

    var yearEl = document.getElementById("year-display");
    var monthEl = document.getElementById("month-display");
    var dayEl = document.getElementById("day-display");
    var weekdayEl = document.getElementById("weekday-display");
    var greetingEl = document.getElementById("greeting");
    var errorEl = document.getElementById("form-error");

    var form = document.getElementById("calendar-form");
    var dayInput = document.getElementById("day");
    var monthInput = document.getElementById("month");
    var yearInput = document.getElementById("year");

    // Lời chào thay đổi theo giờ thực tế của máy tính.
    function updateGreeting() {
        var hour = new Date().getHours();
        var greeting = "Chào buổi tối!";

        if (hour < 12) {
            greeting = "Chào buổi sáng!";
        } else if (hour < 18) {
            greeting = "Chào buổi chiều!";
        }

        greetingEl.textContent = greeting;
    }

    // Tính thứ trong tuần bằng Intl.DateTimeFormat.
    function getWeekdayName(date) {
        var weekday = new Intl.DateTimeFormat("vi-VN", { weekday: "long" }).format(date);
        return weekday.charAt(0).toUpperCase() + weekday.slice(1).toLowerCase();
    }

    function showError(message) {
        errorEl.textContent = message;
        errorEl.hidden = false;
    }

    function hideError() {
        errorEl.textContent = "";
        errorEl.hidden = true;
    }

    function updateCalendar(day, month, year) {
        // new Date(year, monthIndex, day): tháng 1 là 0 nên phải trừ 1.
        var date = new Date(year, month - 1, day);
        var isValid = date.getFullYear() === year &&
            date.getMonth() === month - 1 &&
            date.getDate() === day;

        if (!isValid) {
            showError("Ngày " + day + "/" + month + "/" + year + " không tồn tại. Vui lòng kiểm tra lại.");
            return false;
        }

        yearEl.textContent = date.getFullYear();
        monthEl.textContent = "Tháng " + (date.getMonth() + 1);
        dayEl.textContent = date.getDate();
        weekdayEl.textContent = getWeekdayName(date);
        hideError();
        return true;
    }

    function readNumber(input) {
        var value = input.value.trim();
        if (value === "") {
            return NaN;
        }
        return Number(value);
    }

    function validateAndUpdate() {
        var day = readNumber(dayInput);
        var month = readNumber(monthInput);
        var year = readNumber(yearInput);

        if (!Number.isInteger(day) || day < 1 || day > 31) {
            showError("Ngày phải là số nguyên từ 1 đến 31.");
            dayInput.focus();
            return;
        }
        if (!Number.isInteger(month) || month < 1 || month > 12) {
            showError("Tháng phải là số nguyên từ 1 đến 12.");
            monthInput.focus();
            return;
        }
        if (!Number.isInteger(year) || year < 1900 || year > 2100) {
            showError("Năm phải là số nguyên từ 1900 đến 2100.");
            yearInput.focus();
            return;
        }

        updateCalendar(day, month, year);
    }

    // Hiển thị ngày hiện tại khi mới mở trang.
    function init() {
        var today = new Date();
        var day = today.getDate();
        var month = today.getMonth() + 1;
        var year = today.getFullYear();

        dayInput.value = day;
        monthInput.value = month;
        yearInput.value = year;

        updateCalendar(day, month, year);
        updateGreeting();
        setInterval(updateGreeting, 60000);
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        validateAndUpdate();
    });

    init();
})();
