import React from 'react';
import styled from 'styled-components';

interface DisplayProps {
  value: string;
  secondaryValue?: string;
}

const Wrapper = styled.div`
  background: #161627;
  border-radius: 16px;
  padding: 16px;
  text-align: right;
  min-height: 96px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 8px;
`;

const Secondary = styled.div`
  font-size: 14px;
  color: #9ca3af;
  min-height: 18px;
`;

const Primary = styled.div`
  font-size: 32px;
  font-weight: 700;
  letter-spacing: 1px;
  word-break: break-all;
`;

function Display({ value, secondaryValue }: DisplayProps) {
  return (
    <Wrapper>
      <Secondary>{secondaryValue ?? ''}</Secondary>
      <Primary>{value}</Primary>
    </Wrapper>
  );
}

export default Display;
