"use strict ";
const buttons = document.querySelectorAll(".btn");
let display = document.getElementById("output");

Array.prototype.forEach.call(buttons, (btn) => {
  const val = btn.textContent;

  btn.addEventListener("click", () => {
    if (!["⌫", "=", "C", "%", "sq", "sqrt", "pi", "sin", "cos"].includes(val)) {
      display.value += btn.textContent;
    } else {
      switch (val) {
        case "=":
          equals();
          break;
        case "⌫":
          display.value = display.value.slice(0, -1);
          break;
        case "C":
          display.value = "";
          break;
        case "%":
          percentage();
          break;
        case "sq":
          square();
          break;
        case "sqrt":
          squareRoot();
          break;
        case "pi":
          pi();
          break;
        case "sin":
          display.value = Math.sin(display.value);
          break;
        case "cos":
          display.value = Math.cos(display.value);
          break;
      }
    }
  });
});

function equals() {
  display.value = eval(display.value);
}

function percentage() {
  display.value = display.value / 100;
}

function square() {
  display.value = Math.pow(display.value, 2);
}

function squareRoot() {
  display.value = Math.sqrt(display.value);
}

function pi() {
  display.value += Math.PI;
}
