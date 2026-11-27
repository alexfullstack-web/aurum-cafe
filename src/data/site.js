// Dados da marca fictícia AROMA COFFEE (projeto demonstrativo).
// Todos os contatos são ilustrativos: nenhum link leva a contas reais.

export const SITE = {
  name: 'AROMA COFFEE',
  slogan: 'Mais que café, uma experiência.',
  since: 2016,
  phone: '(11) 4000-0000',
  whatsappDisplay: '(11) 90000-0000',
  instagram: '@aromacoffee.demo',
  email: 'ola@aromacoffee.demo',
  address: {
    street: 'Rua dos Torradores, 210',
    district: 'Vila Aroma',
    city: 'São Paulo — SP',
  },
  hours: [
    { days: 'Segunda a sexta', time: '7h às 20h' },
    { days: 'Sábado', time: '8h às 21h' },
    { days: 'Domingo', time: '9h às 18h' },
  ],
  credit: 'Projeto demonstrativo desenvolvido por Alex Sousa Tech.',
};

export const NAV_LINKS = [
  { id: 'inicio', label: 'Início' },
  { id: 'cardapio', label: 'Cardápio' },
  { id: 'historia', label: 'Nossa história' },
  { id: 'galeria', label: 'Galeria' },
  { id: 'diferenciais', label: 'Diferenciais' },
  { id: 'depoimentos', label: 'Depoimentos' },
  { id: 'contato', label: 'Contato' },
];

export const fullAddress = () =>
  `${SITE.address.street} — ${SITE.address.district}, ${SITE.address.city}`;
