# Radix-Playground

> Um playground moderno e interativo para experimentar ideias de UI, componentes e estilos — construído com TypeScript, CSS e um toque de JavaScript/HTML.  
> Perfeito para prototipar, testar padrões de acessibilidade e brincar com interações.

[Radix-Playground](https://github.com/mrsMatheusRocha/Radix-Playground) • Feito por mrsMatheusRocha

---

✨ Por que este repositório?
- É um espaço seguro para experimentar componentes, animações, layouts e variações visuais sem medo de quebrar uma aplicação principal.
- Ideal para aprender padrões de design, testar bibliotecas (como Radix UI, se quiser integrar), e validar ideias UX rapidamente.
- Código em TypeScript com foco em mantenibilidade e boas práticas CSS para prototipagem limpa.

Principais linguagens do projeto:
- TypeScript — 57.6%
- CSS — 38.4%
- JavaScript — 2.5%
- HTML — 1.5%

---

Demonstração rápida
- Abra o projeto localmente e explore a pasta de componentes para ver exemplos, playgrounds e variações.
- Screenshot / GIFs: adicione aqui imagens que ilustrem componentes em ação (ex.: modal, dropdown, tooltip, formulário reactivo).

---

Recursos e ideias incluídas
- Componentes reutilizáveis (botões, inputs, modals, tooltips) escritos em TypeScript
- Padrões de acessibilidade (foco visível, aria-attributes, navegação por teclado)
- Playground interativo para testar estados, temas e animações
- Estrutura simples para adicionar novos experimentos sem overhead

---

Instalação (rápida)
1. Clone o repositório:
   ```bash
   git clone https://github.com/mrsMatheusRocha/Radix-Playground.git
   cd Radix-Playground
   ```
2. Instale dependências (npm / yarn / pnpm):
   ```bash
   npm install
   # ou
   yarn install
   # ou
   pnpm install
   ```
3. Rode em modo desenvolvimento:
   ```bash
   npm run dev
   # ou
   yarn dev
   # ou
   pnpm dev
   ```

Comandos úteis
- `npm run dev` — inicia servidor de desenvolvimento
- `npm run build` — gera build de produção
- `npm run preview` — serve o build (útil para revisar produção localmente)
- `npm run lint` — verifica estilo de código (se configurado)
- `npm test` — executa testes (se houver)

---

Estrutura sugerida do projeto
- src/
  - components/ — componentes reutilizáveis e pequenos experimentos
  - pages/ ou examples/ — páginas de demonstração / playgrounds
  - styles/ — arquivos CSS globais e tokens de design
  - utils/ — helpers e utilitários
- public/ — assets públicos
- README.md — (você está aqui)

Dica: mantenha cada experimento isolado em sua própria pasta com README pequeno explicando propósito, props e limitações.

---

Boas práticas ao usar o playground
- Crie uma branch para cada experimento: `feature/experiment-nome`
- Documente o objetivo do experimento em comentários e um README na pasta do componente
- Se algo for promissor, extraia para um pacote ou componente compartilhado com testes e documentação

---

Contribuindo
Contribuições são bem-vindas! Algumas formas de ajudar:
- Abrir issues com ideias de novos componentes ou bugs
- Submeter PRs com melhorias, correções e documentação
- Adicionar exemplos claros e screenshots/GIFs para facilitar a avaliação

Sugestão de fluxo:
1. Abra uma issue descrevendo o que pretende adicionar ou melhorar
2. Faça uma branch a partir de `main`: `git checkout -b feature/nome-do-experimento`
3. Abra um PR detalhando o que mudou e por quê

---

Licença
Escolha uma licença apropriada (MIT, Apache-2.0, etc.) e adicione um arquivo LICENSE na raiz do repositório. Exemplo mínimo:
```
MIT License
Copyright (c) 2025 mrsMatheusRocha
```

---

Contato
- Autor: mrsMatheusRocha  
- Repositório: [Radix-Playground](https://github.com/mrsMatheusRocha/Radix-Playground)

---

Inspiração e próximos passos
- Integrar uma biblioteca de componentes (ex.: Radix UI) para comparar padrões nativos vs. feitos à mão
- Adicionar um playground de temas (dark/light e scales de cor)
- Cobertura de testes para componentes críticos e exemplos com Storybook ou similar

Divirta-se prototipando — a criatividade é o limite! 🚀
