// Bài 15 - Máy tính bỏ túi: lắng nghe sự kiện bấm phím và tính biểu thức an toàn
const expressionEl = document.getElementById("phepTinh");
const resultEl = document.getElementById("ketQua");
const keypad = document.getElementById("banPhim");

const OPERATORS = "+−×÷%";

let expression = "";
let result = "0";
let lastValue = null;
let justEvaluated = false;
let hasError = false;

function render() {
    expressionEl.textContent = expression;
    resultEl.textContent = result;
}

function lastChar() {
    return expression.slice(-1);
}

function isOperator(char) {
    return OPERATORS.indexOf(char) !== -1;
}

// Số đang nhập ở cuối biểu thức (dùng để chặn dấu chấm thứ hai)
function currentNumber() {
    const found = expression.match(/(\d*\.?\d*)$/);
    return found ? found[1] : "";
}

function countParens(char) {
    return (expression.match(new RegExp("\\" + char, "g")) || []).length;
}

function clearAll() {
    expression = "";
    result = "0";
    lastValue = null;
    justEvaluated = false;
    hasError = false;
    render();
}

function showError() {
    result = "Lỗi";
    lastValue = null;
    justEvaluated = false;
    hasError = true;
    render();
}

// Chọn "(" hoặc ")" phù hợp với biểu thức hiện tại cho phím ( )
function nextParen() {
    if (justEvaluated) {
        return "(";
    }
    if (countParens("(") > countParens(")") && /[0-9.)%]$/.test(lastChar())) {
        return ")";
    }
    return "(";
}

function addOperator(token) {
    if (justEvaluated) {
        expression = String(lastValue);
        result = "0";
        lastValue = null;
        justEvaluated = false;
    }

    if (expression === "") {
        if (token === "−") {
            expression = "−";
        }
        render();
        return;
    }

    if (lastChar() === "(") {
        if (token === "−") {
            expression += token;
            render();
        }
        return;
    }

    if (isOperator(lastChar())) {
        // Cho phép 5×−2 nhưng không cho ++, ××, %...
        if (token === "−" && (lastChar() === "×" || lastChar() === "÷")) {
            expression += token;
        } else {
            expression = expression.slice(0, -1) + token;
        }
        render();
        return;
    }

    expression += token;
    render();
}

function addOpenParen() {
    if (justEvaluated) {
        expression = "";
        result = "0";
        lastValue = null;
        justEvaluated = false;
    }
    // 3(2+1) -> 3×(2+1) cho dễ hiểu
    if (/[0-9.)%]$/.test(lastChar())) {
        expression += "×";
    }
    expression += "(";
    render();
}

function addCloseParen() {
    if (justEvaluated) {
        return;
    }
    if (countParens("(") > countParens(")") && /[0-9.)%]$/.test(lastChar())) {
        expression += ")";
        render();
    }
}

function addNumberToken(token) {
    if (justEvaluated) {
        expression = "";
        result = "0";
        lastValue = null;
        justEvaluated = false;
    }

    if (/[0-9.]$/.test(token) && (lastChar() === ")" || lastChar() === "%")) {
        expression += "×";
    }

    if (token === ".") {
        const number = currentNumber();
        if (number.indexOf(".") !== -1) {
            return;
        }
        if (number === "") {
            expression += "0.";
            render();
            return;
        }
    }

    expression += token;
    render();
}

function evaluate() {
    if (expression === "") {
        return;
    }

    if (countParens("(") !== countParens(")")) {
        showError();
        return;
    }

    let safe = expression
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/−/g, "-");

    // Chỉ cho phép chữ số, toán tử, dấu ngoặc, dấu chấm và % để tránh chèn mã lạ
    if (!/^[0-9+\-*/().%\s]+$/.test(safe)) {
        showError();
        return;
    }

    // % = phần trăm: 50% -> (50/100)
    safe = safe.replace(/(\d+(?:\.\d+)?)%/g, "($1/100)");
    safe = safe.replace(/\)%/g, ")/100");

    try {
        const value = Function('"use strict"; return (' + safe + ");")();

        if (typeof value !== "number" || !Number.isFinite(value)) {
            showError();
            return;
        }

        lastValue = Number(value.toFixed(10));
        result = String(lastValue);
        justEvaluated = true;
        hasError = false;
        render();
    } catch (error) {
        showError();
    }
}

function addToken(token) {
    if (token === "C") {
        clearAll();
        return;
    }

    // Sau khi báo lỗi, phím mới (trừ "=") sẽ bắt đầu biểu thức mới
    if (hasError && token !== "=") {
        expression = "";
        result = "0";
        lastValue = null;
        justEvaluated = false;
        hasError = false;
    }

    if (token === "=") {
        evaluate();
        return;
    }

    if (token === "paren") {
        token = nextParen();
    }

    if (isOperator(token)) {
        addOperator(token);
        return;
    }

    if (token === "(") {
        addOpenParen();
        return;
    }

    if (token === ")") {
        addCloseParen();
        return;
    }

    addNumberToken(token);
}

function backspace() {
    if (justEvaluated || hasError) {
        clearAll();
        return;
    }
    expression = expression.slice(0, -1);
    if (expression === "") {
        result = "0";
    }
    render();
}

keypad.addEventListener("click", function (event) {
    const key = event.target.closest("button[data-value]");
    if (key) {
        addToken(key.dataset.value);
    }
});

// Hỗ trợ gõ phím trên bàn phím máy tính
document.addEventListener("keydown", function (event) {
    if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
    }

    const key = event.key;
    let token = null;

    if (/^[0-9.]$/.test(key)) {
        token = key;
    } else if (key === "+") {
        token = "+";
    } else if (key === "-") {
        token = "−";
    } else if (key === "*" || key.toLowerCase() === "x") {
        token = "×";
    } else if (key === "/") {
        token = "÷";
    } else if (key === "%") {
        token = "%";
    } else if (key === "(" || key === ")") {
        token = key;
    } else if (key === "=" || key === "Enter") {
        token = "=";
    } else if (key === "Backspace") {
        event.preventDefault();
        backspace();
        return;
    } else if (key === "Escape" || key === "Delete") {
        event.preventDefault();
        addToken("C");
        return;
    }

    if (token !== null) {
        event.preventDefault();
        addToken(token);
    }
});

render();
