# Farias Advogados · Site institucional

Site estático do escritório **Farias Advogados** — advocacia empresarial consultiva e preventiva (Curitiba/PR · Balneário Camboriú/SC · Lages/SC).

## Estrutura

```
index.html          → página principal (hero, quem somos, áreas, como funciona, cenário, contato)
equipe.html         → equipe de advogados
blog/index.html     → listagem de artigos (placeholders)
assets/css/style.css → identidade visual (paleta verde, Poppins/Inter, ondas, cards)
assets/js/main.js    → animações (rede do hero, chat ao vivo, fluxo de demanda, painel, reveal)
assets/img/          → fotos de prova social e favicon
```

## Como rodar localmente

É um site 100% estático — basta abrir o `index.html` no navegador, ou servir com:

```bash
python3 -m http.server 8080
```

## Publicação

Compatível com GitHub Pages, Netlify, Vercel ou qualquer hospedagem estática. Para GitHub Pages: Settings → Pages → Deploy from branch.

## Pendências (conteúdo)

- [ ] Fotos e bios dos demais advogados em `equipe.html` (placeholders marcados com `[...]`)
- [ ] Artigos definitivos do blog (`blog/index.html` tem 3 placeholders)
- [ ] Foto do Thales em `equipe.html` (hoje usa avatar genérico)

## Observação de conformidade

O rodapé mantém o aviso de caráter informativo em observância ao Código de Ética e Disciplina da OAB e ao Provimento nº 205/2021.
