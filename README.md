# Portfólio — Fausto Ramos

Portfólio pessoal de Fausto Ramos, desenvolvedor web júnior. Site de três páginas (Início, Sobre mim e Contato) feito com **HTML, Tailwind CSS e JavaScript puro**, sem frameworks.

🔗 **Site no ar:** _(endereço do Vercel, a preencher depois do primeiro deploy)_

> 🚧 Em construção: textos, links e imagens dos projetos ainda são placeholders.

## Páginas

| Página | Arquivo | Conteúdo |
|---|---|---|
| Início | `index.html` | Hero de apresentação e seção de projetos |
| Sobre mim | `sobre.html` | Apresentação, foto e habilidades |
| Contato | `contato.html` | Cartões de e-mail, GitHub e LinkedIn |

## Tecnologias

- **HTML** e **JavaScript (ES Modules)**: cada parte da página é uma função que devolve HTML.
- **[Tailwind CSS v4](https://tailwindcss.com/)** pelo CDN (`@tailwindcss/browser`), com um tema próprio (escuro, azul-noite com acento âmbar).
- **[Vite](https://vite.dev/)** para o servidor de desenvolvimento e o build.
- Fontes: Space Grotesk e JetBrains Mono.

## Como o projeto funciona

Cada página `.html` carrega o seu script, que monta a tela dentro de `<div id="app">`:

```
index.html   →  src/main.js    →  header + hero + projetos + footer
sobre.html   →  src/sobre.js   →  header + conteúdo + footer
contato.html →  src/contato.js →  header + conteúdo + footer
```

Os blocos reutilizáveis ficam em `src/`:

| Arquivo | Função |
|---|---|
| `header.js` | Barra de navegação. Recebe o caminho da página atual e destaca o link ativo |
| `hero.js` | Seção de apresentação da home |
| `projetos.js` | Seção de projetos. Os cards são gerados a partir de uma lista de dados |
| `footer.js` | Rodapé, com o ano atualizado automaticamente |

### Adicionar um projeto

Em `src/projetos.js`, copie um bloco da lista `projetos` e edite os campos:

```js
{
  titulo: "Nome do projeto",
  descricao: "Descrição curta.",
  link: "https://...",
  repositorio: "https://github.com/...",
  tags: ["HTML", "Tailwind", "JavaScript"],
}
```

O card aparece sozinho na página.

### Tema

As cores e as fontes ficam no bloco `<style type="text/tailwindcss">` dentro do `<head>` de cada `.html`. Para mudar uma cor, edite o valor em `:root` e repita a alteração nos três arquivos.

## Rodando localmente

Requer [Node.js](https://nodejs.org/).

```bash
npm install
npm run dev
```

O site abre em `http://localhost:5173`.

## Build

```bash
npm run build     # gera a pasta dist/
npm run preview   # serve a dist/ localmente para conferir o resultado final
```

- O `vite.config.js` lista as três páginas; uma página nova precisa ser adicionada ali para entrar no build.
- Abra a versão final com `npm run preview`. Abrir o `dist/index.html` com duplo clique não funciona, porque os caminhos e os módulos exigem um servidor.
- A pasta `dist/` é gerada a cada build e não vai para o repositório.

## Publicação (Vercel)

O site é publicado pelo **[Vercel](https://vercel.com/)**, ligado a este repositório: a cada `git push` na branch `main`, ele roda `npm run build` e publica a pasta `dist/`. Branches e pull requests ganham um link de prévia.

Configuração do projeto no Vercel:

- **Framework:** Vite (detectado sozinho).
- **Build command:** `npm run build`.
- **Output directory:** `dist`.

Pontos que fazem isso funcionar:

- **Sem `base` no `vite.config.js`:** o Vercel serve o site na raiz do endereço, então o Vite usa o padrão (`/`). Um `base` com o nome do repositório, como o do GitHub Pages, faria os arquivos darem 404 e a página ficar vazia.
- **Links relativos nos `.js`:** os links do menu e dos botões usam `sobre.html` e `./`, e não `/sobre.html`. Funciona na raiz do Vercel, no computador e também em hospedagens que servem o site numa subpasta.
- **Lista de páginas no `vite.config.js`:** uma página `.html` nova precisa ser adicionada ali para entrar no build.

## Próximos passos

- [ ] Preencher os textos de `sobre.js` e os links de `contato.js`
- [ ] Publicar os três projetos de destaque e atualizar seus links
- [ ] Trocar os placeholders de imagem por capturas de tela
- [ ] Adicionar `description` e tags Open Graph ao `index.html`
