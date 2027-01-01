# Angular Produtos

Aplicacao Angular para listar produtos e demonstrar recursos basicos de templates, data binding e componentes.

## Tecnologias

- Angular 22
- TypeScript 6
- RxJS
- Vitest
- Angular CLI

## Requisitos

- Node.js 22
- npm 11

## Executando localmente

```bash
npm ci
npm start
```

A aplicacao sera disponibilizada em `http://localhost:4200/`.

## Qualidade

```bash
npm test
npm run build
```

O build de producao gera os arquivos otimizados no diretorio `dist/`.

## Estrutura

```text
src/
  app/
    produtos/       # Componente de listagem de produtos
    app.ts          # Componente raiz
    app.html        # Template raiz
  main.ts           # Entrada da aplicacao
  styles.css        # Estilos globais
```

## Contribuicoes

Contribuicoes sao bem-vindas. Antes de enviar uma alteracao:

1. Crie uma branch a partir de `main`.
2. Execute testes e build.
3. Abra um pull request com uma descricao clara.
