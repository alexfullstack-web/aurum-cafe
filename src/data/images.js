// Catálogo único de imagens.
// - Locais: fotos enviadas, otimizadas em WebP (sempre carregam).
// - Remotas: fotos gratuitas (WordPress Photo Directory, CC0, e Pexels),
//   cada uma com "fallback" local. Se o domínio externo falhar, o componente
//   SmartImage troca automaticamente: nenhuma imagem aparece quebrada.

import espressoBokeh from '../assets/images/espresso-bokeh-1400.webp';
import espressoBokehSm from '../assets/images/espresso-bokeh-700.webp';
import splashBege from '../assets/images/splash-bege-1400.webp';
import splashBegeSm from '../assets/images/splash-bege-700.webp';
import xicaraEscura from '../assets/images/xicara-escura-1400.webp';
import xicaraEscuraSm from '../assets/images/xicara-escura-700.webp';
import graosFlutuando from '../assets/images/graos-flutuando-1400.webp';
import graosFlutuandoSm from '../assets/images/graos-flutuando-700.webp';
import espressoGraos from '../assets/images/espresso-graos-700.webp';
import splashRedemoinho from '../assets/images/splash-redemoinho-1400.webp';
import splashRedemoinhoSm from '../assets/images/splash-redemoinho-700.webp';
import fumacaGraos from '../assets/images/fumaca-graos-700.webp';
import mochaSplash from '../assets/images/mocha-splash-1400.webp';
import mochaSplashSm from '../assets/images/mocha-splash-700.webp';
import cappuccino from '../assets/images/cappuccino-700.webp';
import latte from '../assets/images/latte-1400.webp';
import latteSm from '../assets/images/latte-700.webp';
import extracao from '../assets/images/extracao-700.webp';
import croissantArt from '../assets/illustrations/croissant.svg';
import cakeArt from '../assets/illustrations/cake.svg';
import icedArt from '../assets/illustrations/iced.svg';

const local = (src, srcSm, alt) => ({ src, srcSm: srcSm || src, alt });
const wp = (path, size) => `https://pd.w.org/${path}-${size}`;
const pexels = (id, w) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const IMG = {
  espressoBokeh: local(espressoBokeh, espressoBokehSm, 'Xícara de café fumegante sobre mesa de madeira, com luzes desfocadas ao fundo'),
  splashBege: local(splashBege, splashBegeSm, 'Grãos de café e respingo de café sobre fundo bege'),
  xicaraEscura: local(xicaraEscura, xicaraEscuraSm, 'Xícara escura com café quente e vapor denso contra luzes alaranjadas'),
  graosFlutuando: local(graosFlutuando, graosFlutuandoSm, 'Grãos de café torrados flutuando sobre fundo marrom'),
  espressoGraos: local(espressoGraos, espressoGraos, 'Espresso em xícara cinza sobre pires cercado de grãos de café'),
  splashRedemoinho: local(splashRedemoinho, splashRedemoinhoSm, 'Redemoinho de café com grãos torrados em movimento'),
  fumacaGraos: local(fumacaGraos, fumacaGraos, 'Xícara escura de café com vapor em espiral e grãos no pires'),
  mochaSplash: local(mochaSplash, mochaSplashSm, 'Respingo cremoso de chocolate com leite e grãos de café'),
  cappuccino: local(cappuccino, cappuccino, 'Cappuccino com latte art em xícara branca'),
  latte: local(latte, latteSm, 'Latte com desenho de folha em xícara marrom'),
  extracao: local(extracao, extracao, 'Espresso sendo extraído direto na xícara de cerâmica'),

  croissant: {
    src: wp('2025/08/28068b0a113bdccd2.84088170', '1536x1536.jpg'),
    srcSm: wp('2025/08/28068b0a113bdccd2.84088170', '768x768.jpg'),
    fallback: croissantArt,
    alt: 'Croissant dourado e café preto em bandeja de madeira',
  },
  icedLatte: {
    src: wp('2025/12/9116952a9f53e60f7.24362796', '1152x1536.jpg'),
    srcSm: wp('2025/12/9116952a9f53e60f7.24362796', '768x1024.jpg'),
    fallback: icedArt,
    alt: 'Café gelado com espuma de leite e canudo de metal',
  },
  coldBrew: {
    src: wp('2026/03/69769aac4fdf20316.95494010', '780x1536.jpeg'),
    srcSm: wp('2026/03/69769aac4fdf20316.95494010', '768x1512.jpeg'),
    fallback: icedArt,
    alt: 'Copo com camadas de café gelado e leite',
  },
  cheesecake: {
    src: wp('2026/06/1846a3cebb16ce1b1.55257259', '1536x1531.jpg'),
    srcSm: wp('2026/06/1846a3cebb16ce1b1.55257259', '768x765.jpg'),
    fallback: cakeArt,
    alt: 'Fatia de cheesecake ao lado de um café gelado em camadas',
  },
  chocolateCake: {
    src: wp('2026/03/68269c69b8d07f593.22123900', '972x1536.jpeg'),
    srcSm: wp('2026/03/68269c69b8d07f593.22123900', '768x1213.jpeg'),
    fallback: cakeArt,
    alt: 'Fatia de bolo de chocolate com cobertura cremosa',
  },
  fudgeCake: {
    src: wp('2024/02/42065bde310971e20.84713582', '1536x1152.jpeg'),
    srcSm: wp('2024/02/42065bde310971e20.84713582', '768x576.jpeg'),
    fallback: cakeArt,
    alt: 'Bolo fudge de chocolate com chantilly e morangos',
  },
  baristaMilk: {
    src: pexels(4349798, 1400),
    srcSm: pexels(4349798, 700),
    fallback: latte,
    alt: 'Barista vaporizando leite para preparar um café com leite',
  },
  coado: {
    src: pexels(2159095, 1400),
    srcSm: pexels(2159095, 700),
    fallback: xicaraEscura,
    alt: 'Café coado sendo servido em copo de vidro',
  },
  interior: {
    src: pexels(4450334, 1400),
    srcSm: pexels(4450334, 700),
    fallback: espressoBokeh,
    alt: 'Interior aconchegante de cafeteria com plantas e luz natural',
  },
};
