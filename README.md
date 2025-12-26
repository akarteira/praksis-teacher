# praKsis - School OS

## Status do Projeto
Este projeto foi gerado em **Modo Manual**. Como o ambiente local não possui Node.js instalado, eu criei toda a estrutura de arquivos para você.

O código está completo e segue a arquitetura **Next.js 14 App Router**.

## Como executar este projeto
Para transformar este código em um app funcional, você precisará de um ambiente com Node.js (v18+) no futuro.

### Passos:
1.  **Instale o Node.js**: [https://nodejs.org/](https://nodejs.org/)
2.  **Instale as dependências**:
    ```bash
    npm install
    ```
3.  **Rode o servidor de desenvolvimento**:
    ```bash
    npm run dev
    ```
4.  Acesse `http://localhost:3000`

## Estrutura Criada

-   **`src/app/teacher`**: O módulo do App do Professor (Mobile First).
-   **`src/components/teacher`**:
    -   `ContextFeed.tsx`: A tela "Hoje" com cards inteligentes.
    -   `SwipeCall.tsx`: A interface de chamada estilo "Tinder".
    -   `QuickOccurrence.tsx`: Modal para registro rápido de disciplina.
-   **`src/lib`**:
    -   `types.ts`: Modelagem de dados (Student, ClassSession).
    -   `mock-data.ts`: Dados falsos para demonstração da interface.

## Stack Técnica
-   **Framework**: Next.js 14
-   **Estilo**: Tailwind CSS ("Titanium Theme")
-   **Animações**: Framer Motion (código preparado)
-   **Ícones**: Lucide React
