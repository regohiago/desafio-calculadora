import React from 'react';
import { createGlobalStyle } from 'styled-components';

import Calculator from './components/Calculator';

const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    font-family: 'Inter', 'Segoe UI', sans-serif;
    background: #0f0f1a;
    color: #f5f5f7;
  }
`;

function App() {
  return (
    <>
      <GlobalStyle />
      <Calculator />
    </>
  );
}

export default App;
