# QuoteVerse ✨

O **QuoteVerse** é uma aplicação web desenvolvida com React que combina,
de forma aleatória, um personagem da Disney com uma frase inspiradora. A
frase é exibida originalmente em inglês e acompanhada de sua tradução
para o português.

O objetivo do projeto é praticar o desenvolvimento de interfaces com
React, consumo de APIs externas, organização de componentes e
gerenciamento de estados.

## Funcionalidades

-   **Frase aleatória:** busca uma frase inspiradora em inglês.
-   **Personagem aleatório:** apresenta um personagem da Disney com
    imagem.
-   **Tradução automática:** exibe a tradução da frase para português
    (Brasil).
-   **Nova combinação:** permite gerar outra frase e outro personagem.
-   **Estados de carregamento e erro:** apresenta mensagens durante as
    consultas e permite tentar novamente.

> A página de sugestões está apenas como estrutura inicial. O envio e o
> gerenciamento de frases ainda não estão implementados.

## Tecnologias utilizadas

-   [React](https://react.dev/) 19
-   [Vite](https://vite.dev/) 8
-   [React Router](https://reactrouter.com/) 7
-   [Lucide React](https://lucide.dev/) --- ícones
-   JavaScript (ES Modules)
-   HTML e CSS

## APIs utilizadas

O projeto consulta serviços externos para obter os dados:

  ----------------------------------------------------------------------------------------
  Serviço                                              Utilização
  ---------------------------------------------------- -----------------------------------
  [DummyJSON                                           Fornece frases aleatórias em
  Quotes](https://dummyjson.com/docs/quotes)           inglês.

  [Disney API](https://disneyapi.dev/)                 Fornece personagens e imagens.

  [MyMemory Translation                                Traduz as frases de inglês para
  API](https://mymemory.translated.net/doc/spec.php)   português do Brasil.
  ----------------------------------------------------------------------------------------

A aplicação depende de conexão com a internet e da disponibilidade
dessas APIs. Caso algum serviço esteja indisponível, a interface
apresenta uma mensagem de erro ou de tradução indisponível.

## Pré-requisitos

Antes de executar o projeto, instale:

-   [Node.js](https://nodejs.org/) --- versão compatível com o Vite
    utilizado no projeto.
-   npm, que é instalado junto com o Node.js.

Confira as instalações:

``` bash
node -v
npm -v
```

## Como executar o projeto

1.  Clone o repositório ou baixe os arquivos do projeto.
2.  Abra o terminal na pasta raiz `quote-verse`.
3.  Instale as dependências:

``` bash
npm install
```

4.  Inicie o servidor de desenvolvimento:

``` bash
npm run dev
```

5.  Acesse no navegador o endereço informado pelo Vite (normalmente
    `http://localhost:5173`).

## Scripts disponíveis

  Comando             Descrição
  ------------------- -------------------------------------------------
  `npm run dev`       Inicia o servidor de desenvolvimento.
  `npm run build`     Gera a versão de produção na pasta `dist`.
  `npm run preview`   Executa uma prévia local da versão de produção.
  `npm run lint`      Analisa o código com ESLint.

Para testar a compilação de produção:

``` bash
npm run build
npm run preview
```

## Estrutura do projeto

``` text
quote-verse/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── CharacterDisplay.jsx
│   │   ├── Header.jsx
│   │   └── QuoteDisplay.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   └── Suggestions.jsx
│   ├── services/
│   │   ├── characterService.js
│   │   ├── quoteService.js
│   │   ├── suggestionService.js
│   │   └── translationService.js
│   ├── styles/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

### Organização principal

-   `components/`: componentes reutilizáveis da interface.
-   `pages/`: páginas da aplicação.
-   `services/`: funções responsáveis pela comunicação com as APIs.
-   `assets/`: imagens e outros recursos estáticos.
-   `App.jsx`: configuração das rotas da aplicação.
-   `main.jsx`: ponto de entrada do React.

## Fluxo de funcionamento

1.  Ao abrir a página inicial, a aplicação solicita uma frase e um
    personagem aleatórios.
2.  As duas consultas principais são realizadas em paralelo.
3.  Depois que a frase é recebida, o serviço de tradução solicita sua
    versão em português.
4.  A interface apresenta o personagem, a frase em inglês e a tradução.
5.  Ao clicar em **Gerar outra combinação**, o processo é executado
    novamente.

## Possíveis melhorias futuras

-   Implementar o envio e o gerenciamento de sugestões de frases.
-   Criar testes automatizados para componentes e serviços.
-   Adicionar favoritos e histórico de combinações.
-   Melhorar o tratamento de limites e indisponibilidade das APIs.
-   Disponibilizar uma versão publicada na internet.

## Observação

As frases, os personagens, as imagens e as traduções são obtidos de APIs
de terceiros. O QuoteVerse não é afiliado nem representa oficialmente a
Disney ou os provedores dos serviços utilizados.

------------------------------------------------------------------------

Desenvolvido como projeto de estudo e prática de desenvolvimento
front-end.
