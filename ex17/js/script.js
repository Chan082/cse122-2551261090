// Bài 17 - Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)
const signupForm = document.getElementById("signup-form");
const successMessage = document.getElementById("success-message");

const fields = {
    fullName: {
        input: document.getElementById("full-name"),
        message: document.getElementById("full-name-message")
    },
    email: {
        input: document.getElementById("email"),
        message: document.getElementById("email-message")
    },
    password: {
        input: document.getElementById("password"),
        message: document.getElementById("password-message")
    },
    confirmPassword: {
        input: document.getElementById("confirm-password"),
        message: document.getElementById("confirm-password-message")
    }
};

function validateFullName(value) {
    const name = value.trim();
    if (name === "") {
        return { valid: false, message: "Họ tên không được để trống" };
    }
    if (name.length < 2) {
        return { valid: false, message: "Họ tên phải có ít nhất 2 ký tự" };
    }
    return { valid: true, message: "Hợp lệ" };
}

function validateEmail(value) {
    const email = value.trim();
    if (email === "") {
        return { valid: false, message: "Email không được để trống" };
    }
    if (!email.includes("@")) {
        return { valid: false, message: "Email không hợp lệ (thiếu @)" };
    }

    const domain = email.split("@")[1];
    if (!domain || !domain.includes(".")) {
        return { valid: false, message: "Email không hợp lệ (thiếu tên miền)" };
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return { valid: false, message: "Email không hợp lệ" };
    }
    return { valid: true, message: "Hợp lệ" };
}

function validatePassword(value) {
    if (value === "") {
        return { valid: false, message: "Mật khẩu không được để trống" };
    }
    if (value.length < 6) {
        return { valid: false, message: "Mật khẩu phải có ít nhất 6 ký tự" };
    }
    return { valid: true, message: "Hợp lệ" };
}

function validateConfirmPassword(value) {
    if (value === "") {
        return { valid: false, message: "Vui lòng xác nhận mật khẩu" };
    }
    if (value !== fields.password.input.value) {
        return { valid: false, message: "Mật khẩu xác nhận không khớp" };
    }
    return { valid: true, message: "Hợp lệ" };
}

const validators = {
    fullName: validateFullName,
    email: validateEmail,
    password: validatePassword,
    confirmPassword: validateConfirmPassword
};

// Hiển thị viền, nền và dòng thông báo theo kết quả kiểm tra
function updateField(name) {
    const field = fields[name];
    const result = validators[name](field.input.value);

    field.input.classList.remove("is-invalid", "is-valid");
    field.message.classList.remove("is-invalid", "is-valid");

    if (result.valid) {
        field.input.classList.add("is-valid");
        field.message.classList.add("is-valid");
        field.message.textContent = "✓ " + result.message;
        field.input.setAttribute("aria-invalid", "false");
    } else {
        field.input.classList.add("is-invalid");
        field.message.classList.add("is-invalid");
        field.message.textContent = "✗ " + result.message;
        field.input.setAttribute("aria-invalid", "true");
    }
}

// Kiểm tra ngay khi người dùng nhập (input event)
Object.keys(fields).forEach(function (name) {
    fields[name].input.addEventListener("input", function () {
        updateField(name);

        // Đổi mật khẩu thì kiểm tra lại luôn ô xác nhận
        if (name === "password" && fields.confirmPassword.input.value !== "") {
            updateField("confirmPassword");
        }
        successMessage.classList.remove("is-visible");
    });
});

// Kiểm tra toàn bộ khi bấm nút Đăng ký
signupForm.addEventListener("submit", function (event) {
    event.preventDefault();

    let allValid = true;
    let firstInvalidInput = null;

    Object.keys(fields).forEach(function (name) {
        updateField(name);
        if (!validators[name](fields[name].input.value).valid) {
            allValid = false;
            if (firstInvalidInput === null) {
                firstInvalidInput = fields[name].input;
            }
        }
    });

    if (allValid) {
        successMessage.textContent = "✓ Đăng ký thành công!";
        successMessage.classList.add("is-visible");
    } else {
        successMessage.classList.remove("is-visible");
        firstInvalidInput.focus();
    }
});
