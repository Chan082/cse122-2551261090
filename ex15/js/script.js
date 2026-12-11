// Bài 15 - Máy tính bỏ túi: lắng nghe sự kiện bấm phím và tính biểu thức an toàn
const expressionEl = document.getElementById("expression");
const resultEl = document.getElementById("result");
const keypad = document.getElementById("keypad");

let expression = "";
let justEvaluated = false;

function renderExpression() {
    expressionEl.textContent = expression === "" ? "0" : expression;
}

function addToken(token) {
    if (token === "C") {
        expression = "";
        justEvaluated = false;
        resultEl.textContent = "0";
        renderExpression();
        return;
    }

    if (token === "=") {
        calculateResult();
        return;
    }

    // Nếu vừa tính xong mà bấm số/dấu mở ngoặc thì bắt đầu biểu thức mới
    if (justEvaluated) {
        if (/[0-9(.]/.test(token)) {
            expression = "";
        }
        justEvaluated = false;
    }

    expression += token;
    renderExpression();
}

function calculateResult() {
    if (expression === "") {
        return;
    }

    // Chỉ cho phép chữ số, toán tử và dấu ngoặc để tránh chèn mã độc
    if (!/^[0-9+\-*/().×÷−\s]+$/.test(expression)) {
        resultEl.textContent = "Lỗi";
        return;
    }

    const safeExpression = expression
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/−/g, "-");

    try {
        const value = Function('"use strict"; return (' + safeExpression + ");")();

        if (typeof value !== "number" || !isFinite(value)) {
            resultEl.textContent = "Lỗi";
            return;
        }

        resultEl.textContent = Number(value.toFixed(10)).toString();
        justEvaluated = true;
    } catch (error) {
        resultEl.textContent = "Lỗi";
    }
}

keypad.addEventListener("click", function (event) {
    const key = event.target.closest("button[data-value]");
    if (key) {
        addToken(key.dataset.value);
    }
});

// Hỗ trợ gõ phím trên bàn phím máy tính
document.addEventListener("keydown", function (event) {
    const key = event.key;

    if (/^[0-9()+\-*/.=]$/.test(key)) {
        event.preventDefault();
        addToken(key === "*" ? "×" : key === "/" ? "÷" : key);
    } else if (key === "Enter") {
        event.preventDefault();
        addToken("=");
    } else if (key === "Backspace") {
        event.preventDefault();
        expression = expression.slice(0, -1);
        renderExpression();
    } else if (key === "Escape") {
        addToken("C");
    }
});
