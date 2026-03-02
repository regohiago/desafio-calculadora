import React, { useState } from 'react';
import styled from 'styled-components';

import Display from './Display';
import Keypad from './Keypad';
import { CalculatorMemory, Operator } from '../types/calculator';

const Container = styled.main`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
`;

const Card = styled.section`
  width: 340px;
  background: #1b1b2b;
  border-radius: 24px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
`;

const formatResult = (value: number) => {
  if (Number.isNaN(value) || !Number.isFinite(value)) {
    return 'Erro';
  }

  const text = value.toString();
  if (text.length <= 12) {
    return text;
  }

  return value
    .toPrecision(10)
    .replace(/\.0+$/, '')
    .replace(/(\.\d*?)0+$/, '$1');
};

const calculate = (first: number, second: number, operator: Operator) => {
  switch (operator) {
    case '+':
      return first + second;
    case '-':
      return first - second;
    case 'x':
      return first * second;
    case '/':
      return second === 0 ? Number.NaN : first / second;
    default:
      return second;
  }
};

const initialMemory: CalculatorMemory = {
  displayValue: '0',
  previousValue: null,
  operator: null,
  waitingForSecondValue: false,
};

function Calculator() {
  const [memory, setMemory] = useState<CalculatorMemory>(initialMemory);

  const handleClear = () => {
    setMemory(initialMemory);
  };

  const handleNumberPress = (digit: string) => {
    if (memory.displayValue === 'Erro') {
      setMemory({ ...initialMemory, displayValue: digit });
      return;
    }

    if (memory.waitingForSecondValue) {
      setMemory({
        ...memory,
        displayValue: digit,
        waitingForSecondValue: false,
      });
      return;
    }

    setMemory({
      ...memory,
      displayValue: memory.displayValue === '0' ? digit : `${memory.displayValue}${digit}`,
    });
  };

  const handleOperatorPress = (nextOperator: Operator) => {
    if (memory.displayValue === 'Erro') {
      return;
    }

    if (memory.operator && memory.waitingForSecondValue) {
      setMemory({ ...memory, operator: nextOperator });
      return;
    }

    const currentValue = Number.parseFloat(memory.displayValue);
    if (Number.isNaN(currentValue)) {
      return;
    }

    if (memory.previousValue === null) {
      setMemory({
        ...memory,
        previousValue: currentValue,
        operator: nextOperator,
        waitingForSecondValue: true,
      });
      return;
    }

    if (memory.operator) {
      const result = calculate(memory.previousValue, currentValue, memory.operator);
      const formatted = formatResult(result);

      setMemory({
        displayValue: formatted,
        previousValue: formatted === 'Erro' ? null : result,
        operator: formatted === 'Erro' ? null : nextOperator,
        waitingForSecondValue: formatted !== 'Erro',
      });
    }
  };

  const handleBackspace = () => {
    if (memory.displayValue === 'Erro') {
      setMemory(initialMemory);
      return;
    }

    if (memory.waitingForSecondValue) {
      return;
    }

    if (memory.displayValue.length <= 1) {
      setMemory({ ...memory, displayValue: '0' });
      return;
    }

    setMemory({
      ...memory,
      displayValue: memory.displayValue.slice(0, -1),
    });
  };

  const handleEqual = () => {
    if (
      memory.displayValue === 'Erro' ||
      memory.operator === null ||
      memory.previousValue === null ||
      memory.waitingForSecondValue
    ) {
      return;
    }

    const currentValue = Number.parseFloat(memory.displayValue);
    const result = calculate(memory.previousValue, currentValue, memory.operator);
    const formatted = formatResult(result);

    setMemory({
      displayValue: formatted,
      previousValue: null,
      operator: null,
      waitingForSecondValue: false,
    });
  };

  const secondaryValue =
    memory.previousValue !== null && memory.operator
      ? `${formatResult(memory.previousValue)} ${memory.operator}`
      : undefined;

  return (
    <Container>
      <Card>
        <Display value={memory.displayValue} secondaryValue={secondaryValue} />
        <Keypad
          onNumberPress={handleNumberPress}
          onOperatorPress={handleOperatorPress}
          onClear={handleClear}
          onBackspace={handleBackspace}
          onEqual={handleEqual}
        />
      </Card>
    </Container>
  );
}

export default Calculator;
