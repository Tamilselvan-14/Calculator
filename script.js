const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "";

// Update display
function updateDisplay() {
  display.value = currentInput || "0";
}

// Handle button clicks
buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (button.classList.contains("clear")) {
      currentInput = "";
    } else if (button.classList.contains("delete")) {
      currentInput = currentInput.slice(0, -1);
    } else if (button.classList.contains("equals")) {
      try {
        currentInput = eval(
          currentInput.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-")
        ).toString();
      } catch {
        currentInput = "Error";
      }
    } else {
      currentInput += value;
    }

    updateDisplay();
  });
});

// Keyboard support
document.addEventListener("keydown", e => {
  if ((e.key >= "0" && e.key <= "9") || ["+", "-", "*", "/", "."].includes(e.key)) {
    currentInput += e.key;
  } else if (e.key === "Enter") {
    try {
      currentInput = eval(currentInput).toString();
    } catch {
      currentInput = "Error";
    }
  } else if (e.key === "Backspace") {
    currentInput = currentInput.slice(0, -1);
  } else if (e.key.toLowerCase() === "c") {
    currentInput = "";
  }
  updateDisplay();
});

// Initial display
updateDisplay();
