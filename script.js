// Variables

let firstNumber = 0;
let secondNumber = 0;
let operation = '';


let isFirstNumber = true;
let isSecondNumber = false;
let isOperatorSelected = false;
let isfloat = false;
let isResult = false;

const btns = document.querySelector('#buttons');
const screen = document.querySelector('#screen');



// Maths Operation functions 

function add(num1 , num2) {

    if (Number.isInteger(num1) && Number.isInteger(num2)) {
        return num1 + num2;
    } 
    else if (Number.isInteger(num1 + num2)) {
        return num1 + num2;
    }
    else {
        return (num1 + num2).toFixed(6);
    }

        
}


function subtract(num1, num2) {

    if (Number.isInteger(num1) && Number.isInteger(num2)) {
        return num1 - num2;
    } else {
        return (num1 - num2).toFixed(6);
    }
   
}


function multiply(num1, num2) {
    if (Number.isInteger(num1) && Number.isInteger(num2)) {
        return num1 * num2;
    } else {
        return (num1 * num2).toFixed(6);
    }
}

function divide(num1, num2) {
    
    if (Number.isInteger(num1) && Number.isInteger(num2)) {
        return num1 / num2;
    } else {
        return (num1 / num2).toFixed(6);
    }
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

        if(isResult) {
            screen.textContent = ''
            isResult = false;
            console.log("ee")
        }
        // Allows user to enter digits for second number
        if(isSecondNumber) {

            if(screen.textContent == 0 && !isfloat) {
                
                screen.textContent = e.target.textContent;
            }
            else {
                
                screen.textContent = Number(screen.textContent + e.target.textContent);
            }
            
        }
        
        // Allows user to enter first digit for second number
        if (isFirstNumber && isOperatorSelected) {
            isFirstNumber = false;
            isSecondNumber = true;
            isfloat = false;
            screen.textContent = e.target.textContent;
            console.log('error')
        }
        
        // Allows user to enter the first number 
        if(isFirstNumber) {
            if (screen.textContent == 0 && !isfloat) {
                // Allows user to enter the first digit for the first number 
                screen.textContent = e.target.textContent;
            }
            else {
                // Allows user to enter digits for first number
                screen.textContent = screen.textContent + e.target.textContent;
            }
        } 
        
    }

    if(e.target.classList.contains('operator')) {

        // Stores the first number once the operator has been click for the first time 
        if(!isOperatorSelected) {

            isOperatorSelected = true;

            if(isFirstNumber) {
                firstNumber = Number(screen.textContent);
            }

            
        }  
        else if (isSecondNumber && isOperatorSelected) { 
            // Computes and stores the answer as the new first number and allows user to enter new second number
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

    if (e.target.id == 'clear') {

        firstNumber = 0;
        secondNumber = 0;
        operation = '';
        isFirstNumber = true;
        isSecondNumber = false;
        isOperatorSelected = false;
        isfloat = false;
        isResult = false
        screen.textContent = 0;
        

    }

    if(e.target.id == 'float-btn') {

         if (!isfloat) {
            screen.textContent = Number(screen.textContent) + ".";
            isfloat = true;
        }

        if (isResult) {
            screen.textContent ='0.'
            isResult = false;
            isfloat = true;
        }
      
       

        if (!firstNumber == 0) {
            screen.textContent = "0."
            isFirstNumber = false;
            isSecondNumber = true;
            isfloat = true;
            
            
        }
    
        
    }

    if(e.target.id == 'equal') {

        if( isSecondNumber && isOperatorSelected) {
            secondNumber = Number(screen.textContent);
            screen.textContent = operate(firstNumber, secondNumber, operation)
            firstNumber = operate(firstNumber, secondNumber, operation);

            isSecondNumber = false;
            isFirstNumber = true;
            firstNumber = 0;
            secondNumber = 0;
            isOperatorSelected = false;
            isResult = true;
            isfloat = false;
        

        }
    }

   
})