document.addEventListener("DOMContentLoaded", () => {
  const display = document.getElementById("result");
  const buttons = document.querySelectorAll(".buttons button");

  let firstOperand = null;
  let operator = null;
  let shouldResetScreen = false;

  function resetCalculator() {
    display.value = "0";
    firstOperand = null;
    operator = null;
    shouldResetScreen = false;
  }

  function appendNumber(number) {
    if (display.value === "0" || shouldResetScreen) {
      display.value = number;
      shouldResetScreen = false;
    } else {
      display.value += number;
    }
  }

  function appendDecimal() {
    if (shouldResetScreen) {
      display.value = "0.";
      shouldResetScreen = false;
      return;
    }
    if (!display.value.includes(".")) {
      display.value += ".";
    }
  }

  function setOperator(nextOperator) {
    if (operator !== null) {
      calculate();
    }
    firstOperand = parseFloat(display.value);
    operator = nextOperator;
    shouldResetScreen = true;
  }

  function calculate() {
    if (operator === null || shouldResetScreen) return;
    const secondOperand = parseFloat(display.value);

    let result;
    switch (operator) {
      case "+":
        result = firstOperand + secondOperand;
        break;
      case "-":
        result = firstOperand - secondOperand;
        break;
      case "*":
        result = firstOperand * secondOperand;
        break;
      case "/":
        result = secondOperand !== 0 ? firstOperand / secondOperand : "Error";
        break;
      default:
        return;
    }

    display.value = result;
    firstOperand = result;
    operator = null;
    shouldResetScreen = true;
  }

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const value = button.dataset.value;

      if (!isNaN(value)) {
        // number
        appendNumber(value);
      } else if (value === ".") {
        appendDecimal();
      } else if (value === "C") {
        resetCalculator();
      } else if (value === "=") {
        calculate();
      } else {
        // operator
        setOperator(value);
      }
    });
  });
});

