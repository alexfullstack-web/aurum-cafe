import { IMG } from './images';

// Todos os produtos e preços são FICTÍCIOS, usados apenas para demonstração.

export const CATEGORIES = [
  { id: 'classicos', label: 'Cafés clássicos' },
  { id: 'leite', label: 'Com leite' },
  { id: 'gelados', label: 'Gelados' },
  { id: 'especiais', label: 'Especiais da casa' },
  { id: 'confeitaria', label: 'Confeitaria' },
];

export const PRODUCTS = [
  // Cafés clássicos
  {
    id: 'espresso', category: 'classicos', name: 'Espresso Aroma', tag: 'Assinatura',
    short: 'Blend da casa, crema densa e final de chocolate amargo.',
    description: 'Nosso espresso de assinatura: um blend de grãos do Cerrado Mineiro e da Mogiana, torrado em ponto médio para revelar doçura natural e corpo aveludado.',
    notes: ['Chocolate amargo', 'Caramelo', 'Castanhas'], ingredients: ['Blend Aroma (100% arábica)'],
    size: '40 ml', price: 7.9, image: IMG.espressoGraos,
  },
  {
    id: 'espresso-duplo', category: 'classicos', name: 'Espresso Duplo',
    short: 'Dose dupla extraída na hora, intensa e equilibrada.',
    description: 'Duas doses do nosso blend extraídas juntas por 28 segundos. Mais corpo, mais presença e a mesma doçura do espresso de assinatura.',
    notes: ['Cacau', 'Melaço', 'Frutas secas'], ingredients: ['Blend Aroma (dose dupla)'],
    size: '70 ml', price: 11.5, image: IMG.extracao,
  },
  {
    id: 'coado', category: 'classicos', name: 'Coado V60 do Dia',
    short: 'Microlote especial preparado no método V60.',
    description: 'Um grão diferente a cada semana, preparado manualmente na V60 para destacar acidez delicada e aromas florais. Pergunte ao barista sobre a fazenda de origem.',
    notes: ['Floral', 'Frutas amarelas', 'Mel'], ingredients: ['Microlote da semana', 'Água filtrada a 93 °C'],
    size: '200 ml', price: 13.9, image: IMG.coado,
  },
  {
    id: 'americano', category: 'classicos', name: 'Americano',
    short: 'Espresso alongado com água quente, leve e aromático.',
    description: 'Espresso duplo alongado com água quente na medida certa: mais leve que o espresso, mas sem perder corpo e aroma.',
    notes: ['Cacau', 'Nozes'], ingredients: ['Espresso duplo', 'Água quente'],
    size: '180 ml', price: 10.9, image: IMG.fumacaGraos,
  },

  // Com leite
  {
    id: 'cappuccino', category: 'leite', name: 'Cappuccino', tag: 'Favorito',
    short: 'Espresso, leite vaporizado e microespuma com latte art.',
    description: 'Proporção clássica de espresso, leite vaporizado e microespuma aveludada, finalizada com latte art feita à mão.',
    notes: ['Cremoso', 'Doce natural', 'Chocolate ao leite'], ingredients: ['Espresso', 'Leite integral vaporizado', 'Microespuma'],
    size: '180 ml', price: 14.9, image: IMG.cappuccino,
  },
  {
    id: 'latte', category: 'leite', name: 'Latte',
    short: 'Mais leite e mais suavidade, com desenho de folha.',
    description: 'Um espresso envolvido por bastante leite vaporizado, resultando em uma bebida suave e reconfortante.',
    notes: ['Suave', 'Lácteo', 'Caramelo leve'], ingredients: ['Espresso', 'Leite vaporizado', 'Fina camada de espuma'],
    size: '300 ml', price: 15.9, image: IMG.latte,
  },
  {
    id: 'cafe-leite', category: 'leite', name: 'Café com Leite Cremoso',
    short: 'O clássico brasileiro, com leite vaporizado na hora.',
    description: 'Café coado da casa com leite vaporizado na temperatura ideal. Simples, honesto e cremoso.',
    notes: ['Afetivo', 'Equilibrado'], ingredients: ['Café coado', 'Leite vaporizado'],
    size: '240 ml', price: 11.9, image: IMG.baristaMilk,
  },
  {
    id: 'mocha', category: 'leite', name: 'Mocha',
    short: 'Espresso, chocolate meio amargo e leite cremoso.',
    description: 'Ganache de chocolate meio amargo derretida no espresso, completada com leite vaporizado e um toque de cacau em pó.',
    notes: ['Chocolate', 'Cremoso', 'Intenso'], ingredients: ['Espresso', 'Ganache 54%', 'Leite vaporizado', 'Cacau em pó'],
    size: '300 ml', price: 18.9, image: IMG.mochaSplash, imagePosition: '50% 60%',
  },

  // Gelados
  {
    id: 'iced-latte', category: 'gelados', name: 'Iced Latte',
    short: 'Espresso duplo e leite gelado sobre gelo cristalino.',
    description: 'Espresso duplo despejado sobre leite gelado e gelo cristalino. Refrescante, cremoso e com o sabor do café em destaque.',
    notes: ['Refrescante', 'Lácteo'], ingredients: ['Espresso duplo', 'Leite gelado', 'Gelo'],
    size: '350 ml', price: 17.9, image: IMG.icedLatte,
  },
  {
    id: 'cold-brew', category: 'gelados', name: 'Cold Brew Caramelo', tag: 'Novidade',
    short: 'Extração a frio por 18 horas com caramelo da casa.',
    description: 'Café extraído lentamente em água fria por 18 horas, resultando em uma bebida doce e pouco ácida, finalizada com caramelo artesanal.',
    notes: ['Caramelo', 'Baixa acidez', 'Doce'], ingredients: ['Cold brew', 'Calda de caramelo da casa', 'Creme de leite fresco'],
    size: '350 ml', price: 19.5, image: IMG.coldBrew,
  },
  {
    id: 'iced-mocha', category: 'gelados', name: 'Iced Mocha',
    short: 'Chocolate, espresso e leite gelado em camadas.',
    description: 'Camadas de ganache, leite gelado e espresso, servido com gelo e cacau por cima. Uma sobremesa em forma de café.',
    notes: ['Chocolate', 'Refrescante'], ingredients: ['Espresso', 'Ganache', 'Leite gelado', 'Gelo'],
    size: '350 ml', price: 20.5, image: IMG.cheesecake, imagePosition: '78% 50%',
  },

  // Especiais da casa
  {
    id: 'signature', category: 'especiais', name: 'Aroma Signature', tag: 'Da casa',
    short: 'Espresso, caramelo salgado e espuma de baunilha.',
    description: 'A bebida que dá nome à casa: espresso com caramelo salgado artesanal, leite vaporizado e espuma leve de baunilha do Taiti.',
    notes: ['Caramelo salgado', 'Baunilha', 'Aveludado'], ingredients: ['Espresso', 'Caramelo com flor de sal', 'Leite', 'Baunilha'],
    size: '250 ml', price: 21.9, image: IMG.espressoBokeh,
  },
  {
    id: 'affogato', category: 'especiais', name: 'Affogato',
    short: 'Sorvete de baunilha “afogado” em espresso quente.',
    description: 'Uma bola de sorvete de baunilha artesanal recebe uma dose quente de espresso na mesa. O contraste de temperaturas é o espetáculo.',
    notes: ['Quente e gelado', 'Baunilha'], ingredients: ['Sorvete de baunilha', 'Espresso'],
    size: '120 ml', price: 18.5, image: IMG.xicaraEscura,
  },
  {
    id: 'canela', category: 'especiais', name: 'Café Canela & Cardamomo',
    short: 'Coado com especiarias tostadas na hora.',
    description: 'Café coado infusionado com canela do Ceilão e cardamomo tostados no momento do preparo. Aromático e acolhedor.',
    notes: ['Especiarias', 'Amadeirado'], ingredients: ['Café coado', 'Canela', 'Cardamomo'],
    size: '220 ml', price: 15.5, image: IMG.splashRedemoinho,
  },

  // Confeitaria
  {
    id: 'croissant', category: 'confeitaria', name: 'Croissant Amanteigado',
    short: 'Massa folhada na manteiga, assado ao longo do dia.',
    description: 'Laminado com manteiga francesa e fermentado por 24 horas. Crocante por fora, leve e aerado por dentro.',
    notes: ['Amanteigado', 'Crocante'], ingredients: ['Farinha', 'Manteiga francesa', 'Fermento natural'],
    size: '1 unidade', price: 12.9, image: IMG.croissant, imagePosition: '60% 60%',
  },
  {
    id: 'bolo-chocolate', category: 'confeitaria', name: 'Bolo de Chocolate', tag: 'Mais pedido',
    short: 'Massa úmida de cacau e ganache meio amarga.',
    description: 'Massa úmida de cacau, recheio e cobertura de ganache meio amarga. Combina perfeitamente com um espresso.',
    notes: ['Chocolate intenso', 'Úmido'], ingredients: ['Cacau', 'Chocolate 54%', 'Creme de leite'],
    size: '1 fatia', price: 19.9, image: IMG.chocolateCake,
  },
  {
    id: 'cheesecake', category: 'confeitaria', name: 'Cheesecake de Frutas Vermelhas',
    short: 'Creme assado lentamente e calda de frutas vermelhas.',
    description: 'Base amanteigada de biscoito, creme de queijo assado em banho-maria e calda artesanal de frutas vermelhas.',
    notes: ['Cremoso', 'Frutado'], ingredients: ['Cream cheese', 'Biscoito', 'Frutas vermelhas'],
    size: '1 fatia', price: 21.9, image: IMG.cheesecake, imagePosition: '30% 60%',
  },
  {
    id: 'brownie', category: 'confeitaria', name: 'Brownie com Chantilly',
    short: 'Casquinha crocante, interior macio e morangos.',
    description: 'Brownie de chocolate com casquinha crocante e interior macio, servido com chantilly fresco e morangos.',
    notes: ['Chocolate', 'Fudge'], ingredients: ['Chocolate', 'Manteiga', 'Chantilly', 'Morangos'],
    size: '1 unidade', price: 16.9, image: IMG.fudgeCake, imagePosition: '40% 40%',
  },
];

export const formatPrice = (value) =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
