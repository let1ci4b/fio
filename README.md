<div align="center">

<img src="compartilhar.jpg" alt="Card do fio: o logotipo em letra itálica, a frase A linha certa é a sua e a foto de uma sobrancelha natural num quadro com topo em arco." width="720">

# fio — estúdio de sobrancelhas

Site de uma página para um estúdio de sobrancelhas, com uma linha que mede a sobrancelha ao abrir e acessibilidade desde o começo.

[Ver o site](https://fio-d5h.pages.dev/) · [Declaração de acessibilidade](https://fio-d5h.pages.dev/acessibilidade.html) · [Privacidade](https://fio-d5h.pages.dev/privacidade.html)

![Status: exemplo de portfólio](https://img.shields.io/badge/status-exemplo%20de%20portf%C3%B3lio-8A4528)
![WCAG 2.2 AA](https://img.shields.io/badge/WCAG-2.2%20AA-2A1F1A)
![Lighthouse acessibilidade 100](https://img.shields.io/badge/Lighthouse%20acessibilidade-100-5E6B4F)
![Lighthouse desempenho no celular 90](https://img.shields.io/badge/Lighthouse%20desempenho%20(celular)-90-5E6B4F)
![HTML, CSS e JS](https://img.shields.io/badge/HTML%20%C2%B7%20CSS%20%C2%B7%20JS-sem%20montagem-66544A)

</div>

> [!NOTE]
> **Exemplo fictício de portfólio.** O fio, a Joana, o endereço e os preços são inventados para mostrar o serviço. As imagens são ilustrativas, geradas por IA, e estão marcadas assim no site.

## Vitrine

<img src="docs/vitrine.webp" alt="O site no computador e no celular: a foto de uma sobrancelha num cartão arredondado, com linhas tracejadas e três pontos marcados como início, ponto alto e cauda, ligados por um arco. No celular, abaixo da foto, o título A linha certa é a sua e o botão Agendar pelo WhatsApp.">

## Sobre o projeto

| | |
|---|---|
| **Cliente** | fio — estúdio de sobrancelhas (fictício), Palhoça (SC) |
| **Tipo** | Site de uma página, nível 2 de movimento |
| **Público** | Mulheres e homens de 14 a 90 anos que querem sobrancelha natural |
| **Versão** | 1.0 · novembro de 2026 |
| **Feito por** | [Letícia Beatriz](https://portfolio-85x.pages.dev/) |

## Destaques

- **A linha que mede:** ao abrir, três linhas-guia e um arco desenham o mapeamento da sobrancelha em cima da foto, como no atendimento de verdade.
- **Abertura que vira quadro:** ao rolar, a foto encolhe até um quadro com topo em arco e o título entra ao lado; no celular, a foto se abre como uma cortina.
- **Preço à vista:** serviços em lista de cardápio, com tempo e preço de cada um.
- **Acessibilidade do lugar e do site:** "sala térrea, sem degrau" em destaque e agendamento por texto ou áudio.
- **Menu de acessibilidade:** tamanho do texto até 160%, alto contraste, parar animações, fonte mais legível, mais espaço entre linhas e links destacados.
- **Card de compartilhamento e ícone:** o link aparece com imagem e título no WhatsApp e nas redes, e a aba mostra o arco com os três pontos.
- **Rodapé padrão:** contato, onde e quando, links e acessibilidade, igual em todas as páginas.

| | |
|---|---|
| <img src="docs/servicos.webp" alt="Seção Serviços e preços: lista com nome, tempo e preço de cada serviço ligados por pontilhado, e a foto de uma tigela de pó de henna num quadro com topo em arco."> | <img src="docs/chegar.webp" alt="Seção Como chegar: título Sala térrea, sem degrau, horário em lista, três pontos de acessibilidade e a foto da sala num quadro com topo em arco."> |
| Serviços e preços | Como chegar |

## Qualidade

Testes rodados em 26/11/2026, no site servido localmente (sem a compressão da Cloudflare).

| Teste | Resultado |
|---|---|
| axe-core (WCAG 2.2 AA) | 0 violações em 390 e 1440 px, com e sem movimento reduzido, e com texto em 160% |
| html-validate e validador W3C (vnu) | 0 erros nas 4 páginas |
| Lighthouse no celular | Desempenho 90 · Acessibilidade 100 · Boas práticas 100 · SEO 100 |
| Lighthouse no computador | Desempenho 99 · Acessibilidade 100 · Boas práticas 100 |
| Peso da primeira carga (celular) | cerca de 490 KB |
| Texto em 160% | Nada passa da largura da tela em 390 px |
| Teclado | Todos os links e botões com foco visível; "Pular para o conteúdo" funciona |
| Movimento reduzido | Página parada e completa, com o arco já desenhado |

## Tecnologias

| | |
|---|---|
| **Base** | HTML, CSS (Grid) e JavaScript puros, sem montagem |
| **Animações** | GSAP 3.12.5 e ScrollTrigger, como arquivos locais |
| **Fontes** | Instrument Serif e Instrument Sans (licença OFL), hospedadas junto do site |
| **Hospedagem** | Cloudflare Pages |
| **Métricas** | Cloudflare Web Analytics (sem cookies) |

## Rodar no computador

1. Baixe o repositório (botão **Code → Download ZIP**) e descompacte.
2. Abra um terminal na pasta e rode `npx http-server -c-1` (precisa do Node 22).
3. Abra o endereço que aparecer (por exemplo, `http://127.0.0.1:8080`).

## O que muda e onde

| O quê | Arquivo |
|---|---|
| Textos, preços, horário, endereço | `index.html` |
| Número e mensagem do WhatsApp | `index.html` (atributos `data-whats` e `data-msg` do `<body>`) |
| Cores, fontes e espaços | `css/estilo.css` (bloco `:root`) |
| Posição dos três pontos da abertura | `index.html` (o `<svg class="mapa">`, em coordenadas da foto) |
| Fotos | `img/*.webp` (mesmo nome e tamanho) |
| Card de compartilhamento | `compartilhar.jpg` e as tags `og:` e `twitter:` de cada página |
| Ícones | `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `icon-*.png`, `site.webmanifest` |
| Rodapé | o bloco `<footer>` das 4 páginas (padrão de rodapé) |
| Declaração de acessibilidade e privacidade | `acessibilidade.html`, `privacidade.html` (atualizar a data) |

## Estrutura

```
fio/
├── index.html            página principal
├── acessibilidade.html   declaração de acessibilidade
├── privacidade.html      privacidade (sem formulário e sem cookies)
├── 404.html              página não encontrada
├── css/estilo.css        todo o visual
├── js/
│   ├── principal.js      movimento da página e links do WhatsApp
│   ├── pagina.js         páginas internas
│   ├── acessibilidade.js menu de acessibilidade (padrão)
│   └── vendor/           GSAP e ScrollTrigger (versão fixa)
├── fontes/               Instrument Serif e Instrument Sans
├── img/                  fotos em WebP e logotipos em SVG
├── docs/                 imagens deste README
├── compartilhar.jpg      card de compartilhamento (1200 × 630)
├── favicon.*, icon-*.png, apple-touch-icon.png, site.webmanifest
└── robots.txt, sitemap.xml
```

## Publicar

Cloudflare Pages, ligado a este repositório (**Connect to Git**): Framework preset **None**, Build command **vazio**, Build output directory **/**. Cada mudança na branch `main` vai para o ar sozinha. O site está aberto ao Google: `robots.txt` liberado, `sitemap.xml`, dados estruturados (estúdio, serviços com preço e dúvidas frequentes) e o arquivo `_headers` com cache e cabeçalhos de segurança. Como é um exemplo, a descrição e os dados estruturados dizem que o estúdio é fictício.

## Créditos

Design, código e conteúdo: **Letícia Beatriz**. Fontes Instrument Serif e Instrument Sans (SIL Open Font License). Animações com GSAP (licença padrão da GreenSock, gratuita). Imagens geradas por IA (Gemini), ilustrativas.

<div align="center"><sub>Feito com cuidado em Palhoça (SC) · <a href="https://portfolio-85x.pages.dev/">Letícia Beatriz</a></sub></div>
