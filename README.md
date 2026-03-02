# Desafio Calculadora

Calculadora em React com componentes e interfaces em TypeScript, usando
`styled-components` para o layout.

## Funcionalidades

- Botões de 0 a 9
- Operações de adição (soma), subtração, multiplicação e divisão
- Botão de apagar (`C`), backspace (`DEL`) e de igual (`=`)
- Interação completa nos botões, com encadeamento de operações

## Tecnologias

- React
- TypeScript
- styled-components

## Como rodar

```bash
yarn start
```

## Scripts úteis

```bash
yarn test
yarn build
```

## Estrutura principal

- `src/components/Calculator.tsx`: lógica principal da calculadora
- `src/components/Keypad.tsx`: teclado de botões
- `src/components/Display.tsx`: visor do resultado
- `src/components/Button.tsx`: botão reutilizável com interface
- `src/types/calculator.ts`: tipos e interfaces
