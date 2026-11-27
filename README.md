# AROMA COFFEE — Projeto demonstrativo

Site de uma cafeteria **fictícia**, criado pela **Alex Sousa Tech** para demonstrar a qualidade dos sites que desenvolvemos.
Stack: **React 18 + Vite + JavaScript** (sem TypeScript), CSS3, SVG e Lucide React.
**Sem 3D, sem Three.js, sem WebGL.** Todas as animações são 2D (CSS + SVG).

## Como rodar

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # versão de produção em /dist
npm run preview   # testa o build
```

## Destaques

- **Xícara animada** (`components/effects/CoffeeCup.jsx`): ilustração 100% SVG, sem foto. A chaleira gooseneck inclina e despeja o café, o nível do líquido sobe, surgem ondulações e gotas, e então aparece o vapor contínuo. A superfície balança, a crema gira e um reflexo de luz desliza sobre a bebida. O botão "Servir outra dose" repete a cena. No celular, a animação só começa quando a xícara aparece na tela.
- **Fundo animado** (`AnimatedBackground.jsx`): grãos flutuando em 3 profundidades, grãos caindo, partículas de luz, gradientes em movimento, feixes de luz e anéis decorativos. Só anima `transform` e `opacity`.
- **Loading**: logotipo, xícara enchendo com fio de café, vapor, barra de progresso e "Preparando seu café...". Dura de 1,9 s a 4,5 s e nunca fica preso.
- **Transições entre seções**: ondas SVG em movimento, scroll reveal e revelação do título por máscara.
- **Cardápio** em seção clara, com abas acessíveis, cards e **modal de detalhes** (notas sensoriais, ingredientes e quantidade).
- **Carrinho demonstrativo**: adiciona, altera quantidade, remove e simula a finalização com um número de pedido fictício. Não há pagamento.
- **Carrossel** com 8 fotos: autoplay com barra de progresso, setas, indicadores, swipe, teclado, pausa e transição em cortina com zoom 2D.
- **Depoimentos** claramente identificados como fictícios.
- **Contato**: mapa ilustrado em SVG (a cafeteria não existe) e formulário com validação. O formulário é demonstrativo e não envia dados. Os links sociais mostram um aviso de "link demonstrativo".
- O rodapé traz, de forma discreta: "Projeto demonstrativo desenvolvido por Alex Sousa Tech."

## Onde editar

| Arquivo | Conteúdo |
|---|---|
| `src/data/site.js` | marca, slogan, contatos fictícios, horários, crédito |
| `src/data/menu.js` | categorias e produtos (com detalhes do modal) |
| `src/data/gallery.js` | slides do carrossel |
| `src/data/testimonials.js` | depoimentos demonstrativos |
| `src/data/images.js` | catálogo de imagens |
| `src/styles/variables.css` | paleta, tipografia, espaçamentos |

## Imagens

- As fotos enviadas estão em `src/assets/images/`, otimizadas em WebP.
- Croissant, bolos, cheesecake, café gelado, barista e café coado vêm de bancos gratuitos (WordPress Photo Directory, licença CC0, e Pexels). Todas têm **fallback local**: se não carregarem, entra uma foto ou ilustração local, e nenhuma imagem aparece quebrada.

## Acessibilidade e desempenho

`prefers-reduced-motion` desliga as animações e mostra a xícara já servida. O site também tem navegação por teclado, foco preso no modal e no carrinho, link "pular para o conteúdo", `aria-*`, fontes locais (Fraunces + Jost), lazy loading e menos elementos animados no celular.

## Aviso "Projeto demonstrativo"

Um banner fixo no topo, acima do menu (`src/components/demo/`), avisa que a cafeteria é fictícia e que o site é uma demonstração da Alex Sousa Tech. O botão **Saiba mais** abre um modal explicativo.
- A altura do banner fica em `--banner-h` (`variables.css`), e o menu, a Hero e a rolagem por âncoras já descontam esse espaço.
- No celular aparece um texto curto. O texto completo fica no modal.
- O banner fica fora do `<main>`, então permanece visível em toda a navegação, inclusive em páginas que forem adicionadas depois.
