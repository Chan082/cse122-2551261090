// Bài 15 - Máy tính bỏ túi: tokenizer + parser tường minh, không thực thi mã động
const expressionEl = document.getElementById("phepTinh");
const resultEl = document.getElementById("ketQua");
const keypad = document.getElementById("banPhim");

const DISPLAY_TO_JS = { "−": "-", "×": "*", "÷": "/" };
const OPERATORS = ["+", "−", "×", "÷", "%"];
const TOKEN_PATTERN = /[0-9.]/;
const NUMBER_PATTERN = /(\d*\.?\d*)$/;

const state = {
    expression: "",
    result: "0",
    lastValue: null,
    justEvaluated: false,
    hasError: false
};

const render = () => {
    expressionEl.textContent = state.expression;
    resultEl.textContent = state.result;
    resultEl.classList.toggle("loi", state.hasError);
};

const lastChar = () => state.expression.slice(-1);
const isOperator = (char) => OPERATORS.includes(char);
const countParens = (char) => state.expression
    .split("")
    .reduce((count, current) => count + (current === char ? 1 : 0), 0);
const currentNumber = () => state.expression.match(NUMBER_PATTERN)?.[1] || "";

const beginNewExpression = () => {
    state.expression = "";
    state.result = "0";
    state.lastValue = null;
    state.justEvaluated = false;
    state.hasError = false;
};

const clearAll = () => {
    beginNewExpression();
    render();
};

const showError = () => {
    state.result = "Lỗi";
    state.lastValue = null;
    state.justEvaluated = false;
    state.hasError = true;
    render();
};

// Sau khi tính xong: toán tử tiếp tục từ kết quả, số/ngoặc bắt đầu biểu thức mới.
const continueFromResult = () => {
    if (state.hasError) {
        beginNewExpression();
        return;
    }
    if (state.justEvaluated) {
        state.expression = String(state.lastValue);
        state.result = "0";
        state.lastValue = null;
        state.justEvaluated = false;
    }
};

const addOperator = (token) => {
    continueFromResult();

    if (state.expression === "" || lastChar() === "(") {
        if (token === "−") {
            state.expression += token;
            render();
        }
        return;
    }

    // % là toán tử hậu tố, không bị thay thế bởi toán tử khác.
    if (lastChar() === "%") {
        state.expression += token;
        render();
        return;
    }

    if (isOperator(lastChar())) {
        // Dấu trừ đứng sau toán tử khác được hiểu là dấu âm: 5−−2 = 7.
        state.expression += token === "−"
            ? token
            : state.expression.slice(0, -1) + token;
        render();
        return;
    }

    state.expression += token;
    render();
};

const addOpenParen = () => {
    if (state.justEvaluated || state.hasError) {
        beginNewExpression();
    }
    // 3(2+1) -> 3×(2+1) để tránh phép nhân ngầm.
    if (/[0-9.)%]$/.test(lastChar())) {
        state.expression += "×";
    }
    state.expression += "(";
    render();
};

const addCloseParen = () => {
    if (state.justEvaluated || state.hasError) {
        return;
    }
    if (countParens("(") > countParens(")") && /[0-9.)%]$/.test(lastChar())) {
        state.expression += ")";
        render();
    }
};

const addNumberToken = (token) => {
    if (state.justEvaluated || state.hasError) {
        beginNewExpression();
    }
    if (/[0-9.]$/.test(token) && (lastChar() === ")" || lastChar() === "%")) {
        state.expression += "×";
    }

    if (token === ".") {
        const number = currentNumber();
        if (number.includes(".")) {
            return;
        }
        if (number === "") {
            state.expression += "0.";
            render();
            return;
        }
    }

    state.expression += token;
    render();
};

// Tách chuỗi hiển thị thành token. Mọi ký tự lạ đều bị từ chối.
const tokenize = (input) => {
    const tokens = [];
    let number = "";

    const flushNumber = () => {
        if (number === "") {
            return;
        }
        const dotCount = number.split("").filter((char) => char === ".").length;
        if (number === "." || dotCount > 1) {
            throw new Error("Số không hợp lệ");
        }
        const value = Number(number);
        if (!Number.isFinite(value)) {
            throw new Error("Số không hợp lệ");
        }
        tokens.push({ type: "number", value });
        number = "";
    };

    for (const char of input) {
        if (TOKEN_PATTERN.test(char)) {
            number += char;
            continue;
        }
        flushNumber();

        const token = DISPLAY_TO_JS[char] || char;
        if (!"+-*/%()".includes(token)) {
            throw new Error("Ký tự không hợp lệ");
        }
        tokens.push({ type: token });
    }

    flushNumber();
    if (tokens.length === 0) {
        throw new Error("Biểu thức rỗng");
    }
    return tokens;
};

// Recursive descent: số, dấu âm một ngôi, %, ×/÷, +/−, ngoặc.
const parse = (tokens) => {
    let index = 0;
    const peek = () => tokens[index];
    const consume = () => tokens[index++];

    const parsePrimary = () => {
        const token = peek();
        if (!token) {
            throw new Error("Thiếu toán hạng");
        }
        if (token.type === "number") {
            return consume().value;
        }
        if (token.type === "+" || token.type === "-") {
            const sign = consume().type;
            const value = parsePrimary();
            return sign === "-" ? -value : value;
        }
        if (token.type === "(") {
            consume();
            const value = parseExpression();
            if (peek()?.type !== ")") {
                throw new Error("Thiếu dấu ngoặc đóng");
            }
            consume();
            return value;
        }
        throw new Error("Toán hạng không hợp lệ");
    };

    const parsePostfix = () => {
        let value = parsePrimary();
        while (peek()?.type === "%") {
            consume();
            value /= 100;
        }
        return value;
    };

    const parseTerm = () => {
        let value = parsePostfix();
        while (["*", "/"].includes(peek()?.type)) {
            const operator = consume().type;
            const right = parsePostfix();
            if (operator === "/" && right === 0) {
                throw new Error("Chia cho 0");
            }
            value = operator === "*" ? value * right : value / right;
        }
        return value;
    };

    const parseExpression = () => {
        let value = parseTerm();
        while (["+", "-"].includes(peek()?.type)) {
            const operator = consume().type;
            const right = parseTerm();
            value = operator === "+" ? value + right : value - right;
        }
        return value;
    };

    const value = parseExpression();
    if (index !== tokens.length) {
        throw new Error("Biểu thức không hợp lệ");
    }
    return value;
};

const evaluate = () => {
    if (state.expression === "") {
        return;
    }
    try {
        const value = parse(tokenize(state.expression));
        if (!Number.isFinite(value)) {
            throw new Error("Kết quả không hợp lệ");
        }
        state.lastValue = Number(value.toFixed(10));
        state.result = String(state.lastValue);
        state.justEvaluated = true;
        state.hasError = false;
    } catch (error) {
        showError();
        return;
    }
    render();
};

const addToken = (token) => {
    if (token === "C") {
        clearAll();
        return;
    }
    if (state.hasError && token !== "=") {
        beginNewExpression();
    }
    if (token === "=") {
        evaluate();
        return;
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
};

const backspace = () => {
    if (state.justEvaluated || state.hasError) {
        clearAll();
        return;
    }
    state.expression = state.expression.slice(0, -1);
    if (state.expression === "") {
        state.result = "0";
    }
    render();
};

keypad.addEventListener("click", (event) => {
    const key = event.target.closest("button[data-value]");
    if (key) {
        addToken(key.dataset.value);
    }
});

const KEY_TOKENS = {
    "+": "+",
    "-": "−",
    "*": "×",
    x: "×",
    "/": "÷",
    "%": "%",
    "(": "(",
    ")": ")",
    "=": "=",
    Enter: "=",
    Backspace: "backspace",
    Escape: "C",
    Delete: "C"
};

document.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
    }
    const key = event.key;
    const token = TOKEN_PATTERN.test(key) && key.length === 1
        ? key
        : KEY_TOKENS[key] || KEY_TOKENS[key.toLowerCase()];

    if (token === undefined) {
        return;
    }
    event.preventDefault();
    if (token === "backspace") {
        backspace();
    } else {
        addToken(token);
    }
});

render();
