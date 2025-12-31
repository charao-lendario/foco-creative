# Social Creatives Generator

Gerador de criativos para redes sociais usando IA - Powered by Gemini 2.5 Flash Image

## Sobre

Esta aplicação permite criar criativos visuais profissionais para Instagram, LinkedIn e Twitter/X usando o modelo Gemini 2.5 Flash Image da Google. A aplicação gera imagens completas com texto integrado, otimizadas para cada rede social.

## Tecnologias

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Gemini 2.5 Flash Image API
- Lucide React (ícones)

## Funcionalidades

- Geração de criativos visuais com IA
- Suporte para múltiplas redes sociais (Instagram, LinkedIn, Twitter/X)
- Múltiplos tipos de conteúdo (Promocional, Educacional, Inspiracional, Anúncio, Engajamento)
- Aspect ratios otimizados para cada rede social
- Galeria de histórico de criativos gerados
- Download de imagens
- Armazenamento local (LocalStorage)
- Interface responsiva e intuitiva

## Pré-requisitos

- Node.js (versão 16 ou superior)
- Chave de API do Gemini (obtenha em: https://aistudio.google.com/apikey)

## Instalação

1. Clone ou navegue até o diretório do projeto:
```bash
cd social-creatives-app
```

2. Instale as dependências:
```bash
npm install --cache /tmp/.npm-cache
```

## Como Usar

1. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

2. Acesse http://localhost:3000 no seu navegador

3. Insira sua chave de API do Gemini na primeira vez

4. Selecione:
   - Rede social (Instagram, LinkedIn ou Twitter/X)
   - Tipo de conteúdo
   - Descreva o criativo que deseja gerar

5. Clique em "Gerar Criativo"

6. Visualize o resultado, faça download ou gere novos criativos

## Estrutura do Projeto

```
social-creatives-app/
├── src/
│   ├── components/         # Componentes React
│   │   ├── api/           # ApiKeyInput
│   │   ├── form/          # Formulários e seletores
│   │   ├── preview/       # Preview e download de imagens
│   │   ├── gallery/       # Galeria de criativos
│   │   └── common/        # Componentes reutilizáveis
│   ├── context/           # React Contexts (Auth, Gallery)
│   ├── hooks/             # Custom Hooks
│   ├── services/          # Serviços (Gemini, LocalStorage, PromptEngineering)
│   ├── types/             # Definições TypeScript
│   ├── utils/             # Constantes e utilitários
│   ├── App.tsx            # Componente principal
│   ├── main.tsx           # Entry point
│   └── index.css          # Estilos globais
├── public/                # Assets públicos
├── package.json
├── vite.config.ts
├── tsconfig.json
└── tailwind.config.js
```

## Custos

- Cada imagem gerada custa aproximadamente $0.039 USD
- Você usa sua própria chave de API do Gemini
- Limite de 30 imagens no histórico local

## Aspect Ratios Suportados

### Instagram
- Feed Post: 1:1 (quadrado)
- Story/Reels: 9:16 (vertical)

### LinkedIn
- Post: 1.91:1 ou 1:1
- Banner: 4:1

### Twitter/X
- Post: 16:9 ou 3:2
- Header: 3:1

## Build para Produção

```bash
npm run build
```

Os arquivos otimizados estarão na pasta `dist/`.

## Licença

Este projeto foi criado para fins educacionais e de demonstração.

## Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues ou pull requests.

## Suporte

Para obter sua chave de API do Gemini, acesse: https://aistudio.google.com/apikey

## Créditos

Desenvolvido com React, Vite, TypeScript e Gemini AI
