// Variables

let firstNumber = '';
let secondNumber = 0;
let operation = '';
let isFirstNumber = true;
let isSecondNumber = false;
let isOperatorSelected = false;

const btns = document.querySelector('#buttons');
const screen = document.querySelector('#screen');



// Maths Operation functions 

function add(num1 , num2) {
    return num1 + num2;
}


function subtract(num1, num2) {
    return num1 - num2;
}


function multiply(num1, num2) {
    return num1 * num2;
}

function divide(num1, num2) {
    if (num2 == 0) return "Error"
    return num1 / num2;
}


function operate(firstNumber, secondNumber, operation) {

    switch (operation) {

        case '+':
            return add(firstNumber , secondNumber);
            break;
        case '-':
            return subtract(firstNumber, secondNumber);
            break;
        case 'x':
            return multiply(firstNumber, secondNumber);
            break;
        case '/':
            return divide(firstNumber, secondNumber);
            break;
    }

}


btns.addEventListener('click', (e) => {
    
    if(e.target.classList.contains('number')) {

        if(isSecondNumber) {
            screen.textContent = screen.textContent + e.target.textContent;
        }
        
       
        if (isFirstNumber && isOperatorSelected) {
            isFirstNumber = false;
            isSecondNumber = true;
            screen.textContent = e.target.textContent;
        }
        
        
        if(isFirstNumber) {
            if (screen.textContent == 0) {
                 
                screen.textContent = e.target.textContent;
            }
            else {
                
                screen.textContent = screen.textContent + e.target.textContent;
            }
        } 
        
    }

    if(e.target.classList.contains('operator')) {

        if(!isOperatorSelected) {
            
            isOperatorSelected = true;

            if(isFirstNumber) {
                firstNumber = Number(screen.textContent);
            }
        } 
        else if (isSecondNumber && isOperatorSelected) {

            secondNumber = Number(screen.textContent);
            screen.textContent = operate(firstNumber, secondNumber, operation)
            firstNumber = operate(firstNumber, secondNumber, operation);

            isSecondNumber = false;
            isFirstNumber = true
        }

        switch (e.target.textContent) {
            case '+':
                operation = '+';
                break;
            case '-':
                operation = '-';
                break;
            case 'x':
                operation = 'x';
                break;
            case '/':
                operation = '/';
                break;
        }
    }

   
})