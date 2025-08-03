let valueElement = document.getElementById('value');
let clearElement = document.getElementById('clear');
let equalElement = document.getElementById('equal');
let buttons = document.querySelectorAll('.calculator .buttons span:not(#value)');

let currentInput = '';
let operator = '';
let previousInput = '';
let shouldResetDisplay = false;

// Function to update the display
function updateDisplay(value) {
    valueElement.textContent = value || '0';
}

// Function to update display with operator
function updateDisplayWithOperator() {
    let displayText = previousInput;
    if (operator) {
        displayText += ' ' + operator + ' ';
    }
    if (currentInput) {
        displayText += currentInput;
    }
    valueElement.textContent = displayText;
}

// Function to clear the calculator
function clearCalculator() {
    currentInput = '';
    operator = '';
    previousInput = '';
    shouldResetDisplay = false;
    updateDisplay('0');
}

// Function to handle number and decimal input
function handleNumber(num) {
    if (shouldResetDisplay) {
        currentInput = '';
        shouldResetDisplay = false;
    }
    
    // Prevent multiple decimal points
    if (num === '.' && currentInput.includes('.')) {
        return;
    }
    
    currentInput += num;
    
    // Update display based on current state
    if (operator && previousInput) {
        updateDisplayWithOperator();
    } else {
        updateDisplay(currentInput);
    }
}

// Function to handle operator input
function handleOperator(op) {
    if (currentInput === '' && previousInput === '') {
        return;
    }

    if (previousInput !== '' && currentInput !== '' && operator !== '') {
        calculate();
    }

    operator = op;
    previousInput = currentInput || previousInput;
    currentInput = '';
    shouldResetDisplay = false;
    
    // Show the operator on display
    updateDisplayWithOperator();
}

// Function to perform calculations
function calculate() {
    if (previousInput === '' || currentInput === '' || operator === '') {
        return;
    }

    let prev = parseFloat(previousInput);
    let current = parseFloat(currentInput);
    let result;

    switch (operator) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            if (current === 0) {
                updateDisplay('Error');
                clearCalculator();
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }

    // Round to prevent floating point precision issues
    result = Math.round(result * 100000000) / 100000000;
    
    currentInput = result.toString();
    operator = '';
    previousInput = '';
    shouldResetDisplay = true;
    updateDisplay(currentInput);
}

// Add event listeners to all buttons
buttons.forEach(button => {
    button.addEventListener('click', function() {
        let buttonText = this.textContent;

        if (this.id === 'clear') {
            clearCalculator();
        } else if (this.id === 'equal') {
            calculate();
        } else if (['+', '-', '*', '/'].includes(buttonText)) {
            handleOperator(buttonText);
        } else if (!isNaN(buttonText) || buttonText === '.' || buttonText === '00') {
            handleNumber(buttonText);
        }
    });
});

// Add keyboard support
document.addEventListener('keydown', function(event) {
    const key = event.key;

    if (!isNaN(key) || key === '.') {
        handleNumber(key);
    } else if (['+', '-', '*', '/'].includes(key)) {
        handleOperator(key);
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearCalculator();
    } else if (key === 'Backspace') {
        if (currentInput.length > 0) {
            currentInput = currentInput.slice(0, -1);
            if (operator && previousInput) {
                updateDisplayWithOperator();
            } else {
                updateDisplay(currentInput || '0');
            }
        }
    }
});

// Initialize display when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    updateDisplay('0');
});
