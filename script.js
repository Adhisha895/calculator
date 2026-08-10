const display = document.getElementById("display");
const expressionEl = document.getElementById("expression");

let current = "0";
let expression = "";
let justCalculated = false;
let angleMode = "deg";

function update() {
    display.textContent = current;
    expressionEl.textContent = expression;
}

function press(value) {
    if (justCalculated) {
        current = value;
        expression = "";
        justCalculated = false;
    } else if (current === "0" || current === "Error") {
        current = value;
    } else {
        current += value;
    }
    update();
}

function clearAll() {
    current = "0";
    expression = "";
    justCalculated = false;
    update();
}

function back() {
    if (current === "Error" || justCalculated) {
        clearAll();
        return;
    }
    if (current.length > 1) {
        current = current.slice(0, -1);
    } else {
        current = "0";
    }
    update();
}

function sci(fn) {
    let num = parseFloat(current);
    if (isNaN(num) && fn !== "pi") return;

    try {
        let result;

        switch (fn) {
            case "sin":
                result = angleMode === "deg" ? Math.sin(num * Math.PI / 180) : Math.sin(num);
                break;
            case "cos":
                result = angleMode === "deg" ? Math.cos(num * Math.PI / 180) : Math.cos(num);
                break;
            case "tan":
                result = angleMode === "deg" ? Math.tan(num * Math.PI / 180) : Math.tan(num);
                break;
            case "sqrt":
                if (num < 0) throw new Error();
                result = Math.sqrt(num);
                break;
            case "log":
                if (num <= 0) throw new Error();
                result = Math.log10(num);
                break;
            case "ln":
                if (num <= 0) throw new Error();
                result = Math.log(num);
                break;
            case "square":
                result = num * num;
                break;
            case "pi":
                current = (justCalculated || current === "0") ? String(Math.PI) : current + Math.PI;
                justCalculated = false;
                update();
                return;
        }

        current = Number(result.toFixed(10)).toString();
        justCalculated = true;
        update();
    } catch {
        current = "Error";
        update();
    }
}

function calculate() {
    try {
        let exp = expression + current;

        exp = exp
            .replace(/×/g, "*")
            .replace(/÷/g, "/")
            .replace(/−/g, "-")
            .replace(/%/g, "/100")
            .replace(/π/g, "(" + Math.PI + ")");

        let result = eval(exp);

        if (!Number.isFinite(result)) throw new Error();

        expression = "";
        current = Number(result.toFixed(10)).toString();
        justCalculated = true;
        update();
    } catch {
        current = "Error";
        expression = "";
        update();
    }
}

// Event Listeners
document.querySelectorAll("[data-value]").forEach(btn => {
    btn.addEventListener("click", () => {
        const val = btn.dataset.value;

        if (["+", "-", "*", "/", "%", "(", ")"].includes(val)) {
            const symbols = { "*": "×", "/": "÷", "-": "−" };
            const symbol = symbols[val] || val;

            if (justCalculated) {
                expression = current + symbol;
                current = "0";
                justCalculated = false;
            } else {
                expression += current + symbol;
                current = "0";
            }
            update();
        } else {
            press(val);
        }
    });
});

document.querySelectorAll("[data-fn]").forEach(btn => {
    btn.addEventListener("click", () => sci(btn.dataset.fn));
});

document.getElementById("clear").addEventListener("click", clearAll);
document.getElementById("back").addEventListener("click", back);
document.getElementById("equals").addEventListener("click", calculate);

document.getElementById("deg").addEventListener("click", () => {
    angleMode = "deg";
    document.getElementById("deg").classList.add("active");
    document.getElementById("rad").classList.remove("active");
});

document.getElementById("rad").addEventListener("click", () => {
    angleMode = "rad";
    document.getElementById("rad").classList.add("active");
    document.getElementById("deg").classList.remove("active");
});

update();