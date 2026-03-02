export type Operator = '+' | '-' | 'x' | '/';

export interface CalculatorMemory {
  displayValue: string;
  previousValue: number | null;
  operator: Operator | null;
  waitingForSecondValue: boolean;
}
