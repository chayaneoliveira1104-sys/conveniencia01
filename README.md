# Conveniência Lombada — Site Institucional

Site completo para a **Conveniência Lombada**, no bairro Areias, São José – SC.
HTML5, CSS3 e JavaScript puro, sem frameworks. Fontes carregadas do Google Fonts
(Poppins + Inter), conforme pedido.

## Como publicar

1. Copie a pasta inteira para o seu servidor ou hospedagem.
2. Mantenha a estrutura de pastas abaixo — o `index.html` referencia tudo por
   caminho relativo.
3. Abra `index.html` para testar localmente, ou publique em qualquer
   hospedagem estática.

## Estrutura de arquivos

```
/
├── index.html
├── css/
│   ├── style.css        → estilo principal
│   └── responsive.css   → media queries (1440/1024/768/425/375/320)
├── js/
│   └── script.js        → header dinâmico, menu mobile, scroll reveal,
│                           parallax, ripple, formulário -> WhatsApp, voltar ao topo
├── images/
│   ├── hero.jpg, fachada.jpg
│   ├── bebidas.jpg, cervejas.jpg, refrigerantes.jpg, agua.jpg, lanches.jpg,
│   │   chocolates.jpg, biscoitos.jpg, salgadinhos.jpg, sorvetes.jpg,
│   │   doces.jpg, cafe.jpg, padaria.jpg
│   ├── galeria1.jpg … galeria4.jpg
│   ├── logo.svg
│   └── favicon.ico, favicon.png, favicon-32.png, favicon-180.png
└── README.md
```

## Sobre as imagens — leia antes de publicar

Você pediu fotos reais do Unsplash/Pexels/Pixabay, mas minhas ferramentas atuais
não conseguem baixar arquivos de imagem de sites externos — só consigo gerar
imagens localmente. Para não te entregar um site com fotos genéricas de banco
de imagens sem avisar, criei **artes ilustrativas na identidade visual da
marca** (preto, vermelho e amarelo, com um ícone de linha por categoria) para
cada arquivo pedido. O site funciona 100% assim, mas fica melhor com fotos de
verdade.

Troque quando puder — mantendo exatamente o mesmo nome de arquivo, o site
continua funcionando sem tocar em nenhuma linha de código. Alguns pontos de
partida gratuitos (Pexels, sem necessidade de login):

| Arquivo | Sugestão de busca |
|---|---|
| `hero.jpg` / `fachada.jpg` | pexels.com/search/convenience%20store%20facade |
| `bebidas.jpg` | pexels.com/search/beverages%20fridge%20store |
| `cervejas.jpg` | pexels.com/search/beer%20bottles%20store |
| `refrigerantes.jpg` | pexels.com/search/soda%20cans |
| `agua.jpg` | pexels.com/search/water%20bottles |
| `lanches.jpg` | pexels.com/search/sandwich |
| `chocolates.jpg` | pexels.com/search/chocolate%20bars |
| `biscoitos.jpg` | pexels.com/search/cookies |
| `salgadinhos.jpg` | pexels.com/search/potato%20chips |
| `sorvetes.jpg` | pexels.com/search/ice%20cream |
| `doces.jpg` | pexels.com/search/candy |
| `cafe.jpg` | pexels.com/search/coffee%20cup |
| `padaria.jpg` | pexels.com/search/bakery%20bread |
| `galeria1-4.jpg` | pexels.com/search/convenience%20store%20interior |

E melhor ainda: sempre que possível, use **fotos reais da própria loja**
(fachada, geladeiras, produtos, equipe) — isso passa muito mais confiança do
que qualquer banco de imagens.

O `logo.svg` é um emblema simples (garrafas + faixa) na mesma linha visual do
logo circular que a loja já usa no Instagram. Se vocês tiverem o arquivo
vetorial original, é só substituir `images/logo.svg` mantendo o nome.

## Dados usados no site

- **Endereço:** Rua Álvaro Medeiros Santiago, 1075, Areias, São José – SC, CEP 88113-600
- **Telefone / WhatsApp:** (48) 99670-5425
- **Avaliação:** 4,9 · 15 avaliações no Google

## Personalização rápida

| O que mudar | Onde |
|---|---|
| Textos e seções | `index.html` |
| Cores da marca | variáveis `:root` no topo de `css/style.css` |
| Número do WhatsApp | busque por `5548996705425` em `index.html` (aparece no header, hero, formulário, contato e botão flutuante) |
| Mensagem pré-preenchida do WhatsApp | dentro da função do formulário em `js/script.js` |
| Breakpoints responsivos | `css/responsive.css` |

## Formulário de contato

O formulário (Nome, Telefone, Mensagem) não envia e-mail nem grava em banco de
dados — ele monta a mensagem e abre o WhatsApp da loja com o texto
pré-preenchido, pronto para enviar. Não precisa de servidor nem backend.

## Tecnologias

- HTML5 semântico, com metatags de SEO e Open Graph
- CSS3 (Grid, Flexbox, gradientes, variáveis CSS, `prefers-reduced-motion`)
- JavaScript puro (Intersection Observer, sem bibliotecas)
- Google Fonts (Poppins + Inter) — única dependência externa, conforme pedido
