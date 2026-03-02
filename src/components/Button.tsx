import React from 'react';
import styled, { css } from 'styled-components';

export type ButtonVariant = 'number' | 'operator' | 'action' | 'equal';

interface ButtonProps {
  label: string;
  variant?: ButtonVariant;
  span?: number;
  onPress: (label: string) => void;
}

const StyledButton = styled.button<{ $variant: ButtonVariant; $span: number }>`
  border: none;
  border-radius: 12px;
  padding: 16px;
  font-size: 18px;
  font-weight: 600;
  color: #f5f5f7;
  background: #2b2b3d;
  cursor: pointer;
  transition: transform 0.05s ease, background 0.2s ease;
  grid-column: span ${({ $span }) => $span};

  &:active {
    transform: translateY(1px);
  }

  ${({ $variant }) =>
    $variant === 'operator' &&
    css`
      background: #32324c;
      color: #8bd7ff;
    `}

  ${({ $variant }) =>
    $variant === 'action' &&
    css`
      background: #3b2f3f;
      color: #ffb3c7;
    `}

  ${({ $variant }) =>
    $variant === 'equal' &&
    css`
      background: #3f2f2f;
      color: #ffd07a;
    `}
`;

function Button({ label, variant = 'number', span = 1, onPress }: ButtonProps) {
  return (
    <StyledButton $variant={variant} $span={span} onClick={() => onPress(label)}>
      {label}
    </StyledButton>
  );
}

export default Button;
