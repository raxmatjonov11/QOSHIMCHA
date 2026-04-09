const display = document.getElementById('result');

function appendValue(value) {
    display.value += value;
}

function clearScreen() {
    display.value = '';
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
        setTimeout(() => clearScreen(), 1500);
    }
}