import './App.css';
import React from 'react';
import { useState } from 'react';

function App() {
  const [display, setDisplay] = useState('0');
  const [operator, setOperator] = useState(null);
  const [firstOperand, setFirstOperand] = useState(null);

  const handleNumberClick = (number) => {
    if (display === '0') {
      if (number === '.') {
        setDisplay('0.');
      } else {
        setDisplay(number);
      }
      return;
    }

    if (number === '.') {
      if (!display.includes('.')) {
        setDisplay(display + number);
      }
      return;
    }

    setDisplay(display + number);
  }

  const handleOperatorClick = (operator) => {

    setFirstOperand(display);
    setOperator(operator);
    setDisplay('0');
  }

  const handleEqualsClick = () => {
    if (firstOperand !== null && operator !== null) {
      const secondOperand = display;

      let result;

      switch (operator) {
        case '+':
          result = parseFloat(firstOperand) + parseFloat(secondOperand);
          break;
        case '-':
          result = parseFloat(firstOperand) - parseFloat(secondOperand);
          break;
        case '*':
          result = parseFloat(firstOperand) * parseFloat(secondOperand);
          break;
        case '/':
          result = parseFloat(firstOperand) / parseFloat(secondOperand);
          break;
        default:
          return;
      }

      setDisplay(result.toString());
      setFirstOperand(null);
      setOperator(null);
    }
  };

  return (
    <div className='App'>
      <div className="calculator">
        <div className="calculator-display">
          <h2 className="input">{display}</h2>
        </div>
        <div className="calculator-body">
          <div className="rows">
            <button className='button' onClick={() => handleNumberClick('7')}>7</button>
            <button className='button' onClick={() => handleNumberClick('8')}>8</button>
            <button className='button' onClick={() => handleNumberClick('9')}>9</button>
            <button className='button' onClick={() => handleOperatorClick('/')}>/</button>
          </div>
          <div className="rows">
            <button className='button' onClick={() => handleNumberClick('4')}>4</button>
            <button className='button' onClick={() => handleNumberClick('5')}>5</button>
            <button className='button' onClick={() => handleNumberClick('6')}>6</button>
            <button className='button' onClick={() => handleOperatorClick('*')}>x</button>
          </div>
          <div className="rows">
            <button className='button' onClick={() => handleNumberClick('1')}>1</button>
            <button className='button' onClick={() => handleNumberClick('2')}>2</button>
            <button className='button' onClick={() => handleNumberClick('3')}>3</button>
            <button className='button' onClick={() => handleOperatorClick('-')}>-</button>
          </div>
          <div className="rows">
            <button className='button' onClick={() => handleNumberClick('0')}>0</button>
            <button className='button' onClick={() => handleNumberClick('.')}>.</button>
            <button className='button' onClick={() => handleEqualsClick()}>=</button>
            <button className='button' onClick={() => handleOperatorClick('+')}>+</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
