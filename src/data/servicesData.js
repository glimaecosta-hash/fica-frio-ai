// Ajuste os nomes das fotos conforme estão na sua pasta assets
import fotoServico1 from '../assets/foto_2.jpg';
import fotoServico2 from '../assets/foto_3.jpg';
import fotoServico3 from '../assets/foto_4.jpg';

export const servicesData = [
  {
    id: 1,
    tag: 'SERVIÇO 01',
    title: 'Manutenção de Refrigeradores',
    description:
      'Realizamos manutenção corretiva e ajustes técnicos em refrigeradores comerciais, balcões refrigerados, expositores de bebidas e freezers. Nosso foco é restabelecer a temperatura ideal com rapidez e segurança para proteger seus produtos.',
    image: fotoServico1,
    imageAlt: 'Técnico ajustando painel digital de refrigerador comercial',
    reverse: false, // Imagem na esquerda
    highlights: [
      'Troca de compressores, ventiladores e controladores digitais de temperatura',
      'Localização de vazamentos, vácuo e recarga de fluido refrigerante',
      'Revisão de vedação de portas, degelo e componentes elétricos',
    ],
  },
  {
    id: 2,
    tag: 'SERVIÇO 02',
    title: 'Montagem de Câmara Fria',
    description:
      'Executamos a montagem completa de câmaras frias para resfriados e congelados, adaptadas ao espaço disponível em mercados, açougues, padarias, restaurantes e distribuidoras. Cada projeto prioriza estabilidade térmica e eficiência energética.',
    image: fotoServico2,
    imageAlt: 'Interior de câmara fria recém-montada com prateleiras em inox',
    reverse: true, // Imagem na direita!
    highlights: [
      'Instalação de painéis isotérmicos, portas frigoríficas e cortinas de PVC',
      'Dimensionamento e montagem de evaporadores e unidades condensadoras',
      'Quadro de comando elétrico, testes de temperatura e entrega pronta para uso',
    ],
  },
  {
    id: 3,
    tag: 'SERVIÇO 03',
    title: 'Manutenção Preventiva de Sistemas',
    description:
      'Acompanhar os equipamentos periodicamente reduz o consumo de energia e evita paradas inesperadas nos horários de maior movimento. Fazemos revisões programadas para manter compressores e trocadores operando no melhor desempenho.',
    image: fotoServico3,
    imageAlt: 'Técnico medindo pressão com manômetro em sistema de refrigeração',
    reverse: false, // Imagem na esquerda
    highlights: [
      'Limpeza técnica de condensadores, serpentinas e drenos',
      'Medição de pressões, corrente elétrica e calibração de termostatos',
      'Relatório técnico com recomendações para prolongar a vida útil do sistema',
    ],
  },
];