import React from 'react';
import styled from 'styled-components';

import Button from './Button';
import { Operator } from '../types/calculator';

interface KeypadProps {
  onNumberPress: (digit: string) => void;
  onOperatorPress: (operator: Operator) => void;
  onClear: () => void;
  onBackspace: () => void;
  onEqual: () => void;
}

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
`;

function Keypad({ onNumberPress, onOperatorPress, onClear, onBackspace, onEqual }: KeypadProps) {
  return (
    <Grid>
      <Button label="7" onPress={onNumberPress} />
      <Button label="8" onPress={onNumberPress} />
      <Button label="9" onPress={onNumberPress} />
      <Button label="/" variant="operator" onPress={(label) => onOperatorPress(label as Operator)} />

      <Button label="4" onPress={onNumberPress} />
      <Button label="5" onPress={onNumberPress} />
      <Button label="6" onPress={onNumberPress} />
      <Button label="x" variant="operator" onPress={(label) => onOperatorPress(label as Operator)} />

      <Button label="1" onPress={onNumberPress} />
      <Button label="2" onPress={onNumberPress} />
      <Button label="3" onPress={onNumberPress} />
      <Button label="-" variant="operator" onPress={(label) => onOperatorPress(label as Operator)} />

      <Button label="0" span={2} onPress={onNumberPress} />
      <Button label="+" variant="operator" onPress={(label) => onOperatorPress(label as Operator)} />
      <Button label="DEL" variant="action" onPress={() => onBackspace()} />

      <Button label="C" variant="action" span={2} onPress={() => onClear()} />
      <Button label="=" variant="equal" span={2} onPress={() => onEqual()} />
    </Grid>
  );
}

export default Keypad;
