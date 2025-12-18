let operand1 = "", operator = "", operand2 = "", justGotResults = false;

const operate = (operand1, operator, operand2) => {
    const num1 = parseFloat(operand1), num2 = parseFloat(operand2);
    
    let result;
    if (operator === "+") {
        result = num1 + num2;
    } else if (operator === "-") {
        result = num1 - num2;
    } else if (operator === "×") {
        result = num1 * num2;
    } else if (operator === "÷") {
        if (operand2 === "0") {
            return "NaN";
        }
        result = num1 / num2;
    }

    return String(Math.round(result * 100) / 100);
};

const calculator = document.getElementById("calculator");
const results = document.getElementById("results");
calculator.addEventListener("click", event => {
    if (justGotResults && event.target.id.length === 2 && operand1 !== "NaN") {
        operand1 = "";
    }
    justGotResults = false;

    if (event.target.id === "clear") {
        operand1 = "";
        operator = "";
        operand2 = "";
        justGotResults = false;
    } else if (operand1 === "NaN") {
        return;
    } else if (event.target.id.length === 2) {
        if (operator) {
            if (operand2 === "0") {
                operand2 = "";
            }
            operand2 += event.target.id[1];
        } else {
            if (operand1 === "0") {
                operand1 = "";
            }
            operand1 += event.target.id[1];
        }
    } else if (event.target.id === "equal") {
        if (operand2) {
            operand1 = operate(operand1, operator, operand2);
            operator = "";
            operand2 = "";
            justGotResults = true;
        }
    } else if (event.target.id === "backspace") {
        if (operand2) {
            operand2 = operand2.slice(0, -1);
        } else if (operator) {
            operator = "";
        } else {
            operand1 = operand1.slice(0, -1);
        }
    } else if (event.target.id === "decimal") {
        if (operator && !operand2.includes(".")) {
            operand2 += ".";
        } else if (!operator && !operand1.includes(".")) {
            operand1 += ".";
        }
    } else if (event.target.tagName === "BUTTON") {
        if (!operand1) {
            return;
        } else if (operand2) {
            operand1 = operate(operand1, operator, operand2);
            operand2 = "";
        }
        operator = event.target.textContent;
    }
    
    results.textContent = operand1 + operator + operand2;
});