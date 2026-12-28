# Portfólio Maira Cavalheiro

Portfólio de UX/UI em HTML, CSS e JS puro. Sem build, sem dependências. Publicado pelo GitHub Pages.

## Estrutura

```
index.html                 Home (v2): início com widgets, projetos, sobre mim, contato
cases/
  ecossistema-itau.html    Case completo
  acervo.html              Template a preencher
  consciencia.html         Template a preencher
assets/
  css/skin.css             Paleta clara e escura, fontes, TAG e SELO do site inteiro. Carrega por último em todas as páginas
  css/v2.css               Estilos da home. A última camada do arquivo define a paleta atual
  js/v2.js                 Home: tema claro/escuro, atalhos 1 a 5, data do dia, cor por projeto, animação de entrada
  css/style.css            Estilos das páginas de case (ainda no visual v1)
  js/main.js               Scripts das páginas de case
  img/                     Imagens dos cases (usar .webp, até ~300 KB cada)
  cv/                      CV em PDF
.nojekyll                  Faz o GitHub Pages servir os arquivos como estão
```

## Ver no computador

Abra o `index.html` no navegador, ou rode na pasta:

```
python -m http.server 8000
```

e acesse `http://localhost:8000`.

## Publicar no GitHub Pages

1. Crie um repositório público. Se o nome for `SEU-USUARIO.github.io`, o site fica em `https://SEU-USUARIO.github.io`. Com outro nome, fica em `https://SEU-USUARIO.github.io/NOME-DO-REPO`.
2. Envie os arquivos:
   ```
   git init
   git add .
   git commit -m "Primeira versão do portfólio"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/NOME-DO-REPO.git
   git push -u origin main
   ```
3. No GitHub: **Settings > Pages > Build and deployment > Source: Deploy from a branch**, branch `main`, pasta `/ (root)`. Salve.
4. Em 1 ou 2 minutos o link aparece no topo da mesma página.

Todo `git push` depois disso atualiza o site.

## Regras do projeto (para quem for editar, inclusive agentes de IA)

- **Não inventar conteúdo.** Todo texto de case sai do material do projeto (pesquisa, testes, PDFs). Sem dados, insights ou resultados criados.
- **Sem travessão (—)** em nenhum texto.
- **Voz:** primeira pessoa, frases curtas e diretas, "pra" em vez de "para", sem frases de efeito. Português do Brasil.
- **Pesquisas pequenas:** usar contagem ("4 de 5"), não porcentagem.
- **"Sobre mim"** não fala em transição de carreira.
- **Paleta (tema claro):** fundo bege claro `#FAF6EF` com pontilhado, cards brancos sem sombra, texto `#1A1A1C` e `#4A463F`. **Salmão é a cor de destaque:** `#F58A6B` em botão principal, item ativo, selos e hovers (sempre com texto escuro), `#A8381D` pra texto (nome no topo, e-mail) e `#FFE1D6` pra fundo de bloco. Sálvia `#3B5E22` (texto), `#6F9A47` (só preenchimento) e `#E2EFD3` (fundo de bloco). Areia `#E8C890` só como preenchimento, com texto escuro. Não usar outras cores de destaque. Tema escuro em `[data-theme="dark"]`.
- **Distribuição (60-30-10):** 60% base bege e branco; 30% apoio em sálvia e areia (nome no topo, post-it, blocos do Sobre, cor de cada projeto); 10% destaque em salmão, só em ação (botão principal, item ativo do dock, setas, hover dos links, e-mail).
- **Tag:** pílula com contorno fino, texto mono 11px em caixa alta (tags dos projetos, ano da experiência, abas Mariana/Carlos, etiqueta da capa). Tag ativa fica salmão. Use a classe `.tag` em qualquer tag nova.
- **Selo:** círculo cheio de 44px, levemente girado, texto escuro (número do projeto, número das dores no case, status). Use a classe `.badge`. Avatar "M" é o selo escuro.
- **Componentes:** botão principal salmão, botões secundários e tags com contorno fino, número de projeto em selo salmão, listas com fios finos, blocos de cor sem sombra.
- **Fontes:** Changa One (títulos), DM Sans (texto), DM Mono (datas, etiquetas, metadados) e Caveat (anotações à mão, só em detalhes).
- **Microinterações:** cor de fundo muda conforme o projeto em foco, título do projeto cresce no hover, seta gira dentro do círculo, atalhos 1 a 5 e tema salvo no navegador.
- **Acessibilidade:** manter contraste AA, `alt` em toda imagem, foco visível e navegação por teclado.
- **Estrutura de case:** rótulos em caixa alta, padrão "O que descobri / O que decidi", aprendizados no infinitivo, números em destaque, rodapé "Vamos conversar?".

## Pendências

- [ ] Trocar os `placeholder` por imagens reais (procure por `TODO` no código)
- [ ] Colocar os links dos protótipos do Figma no case do Itaú
- [ ] Preencher os cases Acervo e ConsciêncIA
- [ ] Revisar o texto do "Sobre mim"
- [ ] Criar `assets/img/og.png` (1200x630) pra prévia em redes sociais
- [ ] Opcional: adicionar a foto no "Sobre mim"
