function getValue() {
    return parseFloat(document.getElementById("display").value);
}

function showResult(res) {
    document.getElementById("result").innerText = "Result: " + res;
}

// Basic operations
function add() {
    let x = getValue();
    let y = prompt("Enter second number:");
    showResult(x + parseFloat(y));
}

function subtract() {
    let x = getValue();
    let y = prompt("Enter second number:");
    showResult(x - parseFloat(y));
}

function multiply() {
    let x = getValue();
    let y = prompt("Enter second number:");
    showResult(x * parseFloat(y));
}

function divide() {
    let x = getValue();
    let y = prompt("Enter second number:");
    showResult(x / parseFloat(y));
}

// Square & Cube
function square() {
    let x = getValue();
    showResult(x * x);
}

function cube() {
    let x = getValue();
    showResult(x * x * x);
}

// Clear
function clearDisplay() {
    document.getElementById("display").value = "";
    document.getElementById("result").innerText = "";
}