const AP_SOURCE_ROOT = 'https://www.catalogoap.com.br';
const AP_DEFAULT_CATEGORY_GROUPS = [
  { key: 'insumos', title: 'INSUMOS', path: '/insumos', terms: ['insumo', 'insumos'] },
  {
    key: 'ofertas-da-semana',
    title: 'OFERTAS DA SEMANA',
    path: '/ofertas-da-semana',
    terms: ['ofertas da semana'],
  },
  {
    key: 'lancamentos',
    title: 'LANÇAMENTOS',
    path: '/lancamentos',
    terms: ['lancamento', 'lancamentos'],
  },
  {
    key: 'titanio-polido',
    title: 'TITÂNIO POLIDO',
    path: '/titanio-polido',
    terms: ['titanio polido'],
  },
  {
    key: 'titanio-pvd-gold',
    title: 'TITANIO PVD GOLD',
    path: '/titanio-pvd-gold',
    terms: ['titanio pvd gold'],
  },
  { key: 'titanio-mill', title: 'TITÂNIO MILL®', path: '/titanio-mill', terms: ['titanio mill'] },
  {
    key: 'titanio-pvd-black',
    title: 'TITÂNIO PVD BLACK',
    path: '/titanio-pvd-black',
    terms: ['titanio pvd black'],
  },
  { key: 'aco-316l', title: 'AÇO 316L', path: '/aco-316l', terms: ['aco 316l'] },
  { key: 'aco-pvd', title: 'AÇO PVD', path: '/aco-pvd', terms: ['aco pvd'] },
  {
    key: 'kits-promocionais',
    title: 'KITS PROMOCIONAIS',
    path: '/kits-promocionais-24362210',
    terms: ['kit', 'kits promocionais'],
  },
  {
    key: 'bioflex-silicone',
    title: 'BIOFLEX SILICONE',
    path: '/bioflex-silicone',
    terms: ['bioflex', 'silicone'],
  },
  {
    key: 'instrumentais',
    title: 'INSTRUMENTAIS',
    path: '/instrumentais',
    terms: ['instrumental', 'instrumentais'],
  },
  { key: 'ouro', title: 'OURO', path: '/ouro', terms: ['ouro'] },
  { key: 'prata-925', title: 'PRATA 925', path: '/prata-925', terms: ['prata 925'] },
  { key: 'banhados', title: 'BANHADOS', path: '/banhados', terms: ['banhado', 'banhados'] },
];

const AP_FALLBACK_CATEGORIES = [
  {
    title: 'INSUMOS',
    path: '/insumos',
    pageTitle: 'INSUMOS',
    pageKey: 'insumos',
    order: 1000,
    isPageRoot: true,
  },
  {
    title: 'OFERTAS DA SEMANA',
    path: '/ofertas-da-semana',
    pageTitle: 'OFERTAS DA SEMANA',
    pageKey: 'ofertas-da-semana',
    order: 2000,
    isPageRoot: true,
  },
  {
    title: 'OFERTAS DA SEMANA 20%',
    path: '/ofertas-da-semana-20',
    pageTitle: 'OFERTAS DA SEMANA',
    pageKey: 'ofertas-da-semana',
    order: 2001,
    isPageRoot: false,
  },
  {
    title: 'OFERTAS DA SEMANA 25%',
    path: '/ofertas-da-semana-25',
    pageTitle: 'OFERTAS DA SEMANA',
    pageKey: 'ofertas-da-semana',
    order: 2002,
    isPageRoot: false,
  },
  {
    title: 'OFERTAS DA SEMANA 30%',
    path: '/ofertas-da-semana-30',
    pageTitle: 'OFERTAS DA SEMANA',
    pageKey: 'ofertas-da-semana',
    order: 2003,
    isPageRoot: false,
  },
  {
    title: 'OFERTAS DA SEMANA 40%',
    path: '/ofertas-da-semana-40',
    pageTitle: 'OFERTAS DA SEMANA',
    pageKey: 'ofertas-da-semana',
    order: 2004,
    isPageRoot: false,
  },
  {
    title: 'OFERTAS DA SEMANA 50%',
    path: '/ofertas-da-semana-50',
    pageTitle: 'OFERTAS DA SEMANA',
    pageKey: 'ofertas-da-semana',
    order: 2005,
    isPageRoot: false,
  },
  {
    title: 'LANÇAMENTOS',
    path: '/lancamentos',
    pageTitle: 'LANÇAMENTOS',
    pageKey: 'lancamentos',
    order: 3000,
    isPageRoot: true,
  },
  {
    title: 'TITÂNIO POLIDO',
    path: '/titanio-polido',
    pageTitle: 'TITÂNIO POLIDO',
    pageKey: 'titanio-polido',
    order: 4000,
    isPageRoot: true,
  },
  {
    title: 'ALARGADORES TITÂNIO',
    path: '/alargadores-titanio',
    pageTitle: 'TITÂNIO POLIDO',
    pageKey: 'titanio-polido',
    order: 4001,
    isPageRoot: false,
  },
  {
    title: 'ANEIS TITÂNIO G2',
    path: '/aneis-titanio-g2',
    pageTitle: 'TITÂNIO POLIDO',
    pageKey: 'titanio-polido',
    order: 4002,
    isPageRoot: false,
  },
  {
    title: 'ARGOLAS TITÂNIO',
    path: '/argolas-titanio',
    pageTitle: 'TITÂNIO POLIDO',
    pageKey: 'titanio-polido',
    order: 4003,
    isPageRoot: false,
  },
  {
    title: 'BASICOS E HASTES PUSH PIN TITANIO',
    path: '/basicos-e-hastes-push-pin-titanio',
    pageTitle: 'TITÂNIO POLIDO',
    pageKey: 'titanio-polido',
    order: 4004,
    isPageRoot: false,
  },
  {
    title: 'BRINCOS TITÂNIO',
    path: '/brincos-titanio',
    pageTitle: 'TITÂNIO POLIDO',
    pageKey: 'titanio-polido',
    order: 4005,
    isPageRoot: false,
  },
  {
    title: 'CONECTORES TITÂNIO',
    path: '/conectores-titanio',
    pageTitle: 'TITÂNIO POLIDO',
    pageKey: 'titanio-polido',
    order: 4006,
    isPageRoot: false,
  },
  {
    title: 'CORRENTES / PINGENTES TITÂNIO',
    path: '/correntes-pingentes-titanio',
    pageTitle: 'TITÂNIO POLIDO',
    pageKey: 'titanio-polido',
    order: 4007,
    isPageRoot: false,
  },
  {
    title: 'INTIMOS TITÂNIO',
    path: '/intimos-titanio',
    pageTitle: 'TITÂNIO POLIDO',
    pageKey: 'titanio-polido',
    order: 4008,
    isPageRoot: false,
  },
  {
    title: 'LABRET MONTADO TITÂNIO',
    path: '/labret-montado-titanio',
    pageTitle: 'TITÂNIO POLIDO',
    pageKey: 'titanio-polido',
    order: 4009,
    isPageRoot: false,
  },
  {
    title: 'NAVEL TITÂNIO',
    path: '/navel-titanio',
    pageTitle: 'TITÂNIO POLIDO',
    pageKey: 'titanio-polido',
    order: 4010,
    isPageRoot: false,
  },
  {
    title: 'SWAROVSKI',
    path: '/swarovski',
    pageTitle: 'TITÂNIO POLIDO',
    pageKey: 'titanio-polido',
    order: 4011,
    isPageRoot: false,
  },
  {
    title: 'TOPO PUSH PIN TITÂNIO',
    path: '/topo-push-pin-titanio',
    pageTitle: 'TITÂNIO POLIDO',
    pageKey: 'titanio-polido',
    order: 4012,
    isPageRoot: false,
  },
  {
    title: 'TOPOS 1.6 / MICRODERMAL',
    path: '/microdermal-surface',
    pageTitle: 'TITÂNIO POLIDO',
    pageKey: 'titanio-polido',
    order: 4013,
    isPageRoot: false,
  },
  {
    title: 'TOPOS ROSCA TITÂNIO',
    path: '/topos-rosca-titanio',
    pageTitle: 'TITÂNIO POLIDO',
    pageKey: 'titanio-polido',
    order: 4014,
    isPageRoot: false,
  },
  {
    title: 'TRADICIONAIS TITÂNIO',
    path: '/tradicionais-titanio',
    pageTitle: 'TITÂNIO POLIDO',
    pageKey: 'titanio-polido',
    order: 4015,
    isPageRoot: false,
  },
  {
    title: 'TRANSVERSAL TITÂNIO',
    path: '/transversal-titanio',
    pageTitle: 'TITÂNIO POLIDO',
    pageKey: 'titanio-polido',
    order: 4016,
    isPageRoot: false,
  },
  {
    title: 'TITANIO PVD GOLD',
    path: '/titanio-pvd-gold',
    pageTitle: 'TITANIO PVD GOLD',
    pageKey: 'titanio-pvd-gold',
    order: 5000,
    isPageRoot: true,
  },
  {
    title: 'ALARGADORES TITÂNIO PVD GOLD',
    path: '/alargadores-titanio-pvd-gold',
    pageTitle: 'TITANIO PVD GOLD',
    pageKey: 'titanio-pvd-gold',
    order: 5001,
    isPageRoot: false,
  },
  {
    title: 'ARGOLAS TITANIO PVD GOLD',
    path: '/argolas-titanio-pvd-gold',
    pageTitle: 'TITANIO PVD GOLD',
    pageKey: 'titanio-pvd-gold',
    order: 5002,
    isPageRoot: false,
  },
  {
    title: 'BRINCOS TITÂNIO PVD GOLD',
    path: '/brincos-titanio-pvd-gold',
    pageTitle: 'TITANIO PVD GOLD',
    pageKey: 'titanio-pvd-gold',
    order: 5003,
    isPageRoot: false,
  },
  {
    title: 'CONECTORES TITÂNIO PVD GOLD',
    path: '/conectores-titanio-pvd-gold',
    pageTitle: 'TITANIO PVD GOLD',
    pageKey: 'titanio-pvd-gold',
    order: 5004,
    isPageRoot: false,
  },
  {
    title: 'LABRET MONTADO TITANIO PVD GOLD',
    path: '/labret-montado-titanio-pvd-gold',
    pageTitle: 'TITANIO PVD GOLD',
    pageKey: 'titanio-pvd-gold',
    order: 5005,
    isPageRoot: false,
  },
  {
    title: 'NAVEL TITANIO PVD GOLD',
    path: '/navel-titanio-pvd-gold',
    pageTitle: 'TITANIO PVD GOLD',
    pageKey: 'titanio-pvd-gold',
    order: 5006,
    isPageRoot: false,
  },
  {
    title: 'PIERCING INTIMO TITANIO PVD GOLD',
    path: '/piercing-intimo-titanio-pvd-gold',
    pageTitle: 'TITANIO PVD GOLD',
    pageKey: 'titanio-pvd-gold',
    order: 5007,
    isPageRoot: false,
  },
  {
    title: 'PINGENTES TITÂNIO PVD GOLD',
    path: '/pingentes-titanio-pvd-gold',
    pageTitle: 'TITANIO PVD GOLD',
    pageKey: 'titanio-pvd-gold',
    order: 5008,
    isPageRoot: false,
  },
  {
    title: 'TOPO / HASTE TITANIO PVD GOLD',
    path: '/topo-haste-titanio-pvd-gold',
    pageTitle: 'TITANIO PVD GOLD',
    pageKey: 'titanio-pvd-gold',
    order: 5009,
    isPageRoot: false,
  },
  {
    title: 'TOPO PUSH PIN TITANIO PVD GOLD',
    path: '/topo-push-pin-titanio-pvd-gold',
    pageTitle: 'TITANIO PVD GOLD',
    pageKey: 'titanio-pvd-gold',
    order: 5010,
    isPageRoot: false,
  },
  {
    title: 'TOPOS 1.6mm TITANIO PVD GOLD',
    path: '/topos-16mm-titanio-pvd-gold',
    pageTitle: 'TITANIO PVD GOLD',
    pageKey: 'titanio-pvd-gold',
    order: 5011,
    isPageRoot: false,
  },
  {
    title: 'TRADICIONAIS PUSH PIN TITANIO PVD',
    path: '/tradicionais-push-pin-titanio-pvd',
    pageTitle: 'TITANIO PVD GOLD',
    pageKey: 'titanio-pvd-gold',
    order: 5012,
    isPageRoot: false,
  },
  {
    title: 'TRADICIONAIS TITANIO PVD GOLD',
    path: '/tradicionais-titanio-pvd-gold',
    pageTitle: 'TITANIO PVD GOLD',
    pageKey: 'titanio-pvd-gold',
    order: 5013,
    isPageRoot: false,
  },
  {
    title: 'TRANSVERSAL TITANIO PVD',
    path: '/transversal-titanio-pvd',
    pageTitle: 'TITANIO PVD GOLD',
    pageKey: 'titanio-pvd-gold',
    order: 5014,
    isPageRoot: false,
  },
  {
    title: 'TITÂNIO MILL®',
    path: '/titanio-mill',
    pageTitle: 'TITÂNIO MILL®',
    pageKey: 'titanio-mill',
    order: 6000,
    isPageRoot: true,
  },
  {
    title: 'CALIBROSOS',
    path: '/calibrosos',
    pageTitle: 'TITÂNIO MILL®',
    pageKey: 'titanio-mill',
    order: 6001,
    isPageRoot: false,
  },
  {
    title: 'TOPOS PUSH PIN',
    path: '/topos-push-pin',
    pageTitle: 'TITÂNIO MILL®',
    pageKey: 'titanio-mill',
    order: 6002,
    isPageRoot: false,
  },
  {
    title: 'TOPOS ROSCA',
    path: '/topos-rosca',
    pageTitle: 'TITÂNIO MILL®',
    pageKey: 'titanio-mill',
    order: 6003,
    isPageRoot: false,
  },
  {
    title: 'TRADICIONAIS PUSH PIN',
    path: '/tradicionais-push-pin',
    pageTitle: 'TITÂNIO MILL®',
    pageKey: 'titanio-mill',
    order: 6004,
    isPageRoot: false,
  },
  {
    title: 'TRADICIONAIS ROSCA INTERNA',
    path: '/tradicionais-rosca-interna',
    pageTitle: 'TITÂNIO MILL®',
    pageKey: 'titanio-mill',
    order: 6005,
    isPageRoot: false,
  },
  {
    title: 'TITÂNIO PVD BLACK',
    path: '/titanio-pvd-black',
    pageTitle: 'TITÂNIO PVD BLACK',
    pageKey: 'titanio-pvd-black',
    order: 7000,
    isPageRoot: true,
  },
  {
    title: 'ALARGADOR TITÂNIO PVD BLACK',
    path: '/alargador-titanio-pvd-black',
    pageTitle: 'TITÂNIO PVD BLACK',
    pageKey: 'titanio-pvd-black',
    order: 7001,
    isPageRoot: false,
  },
  {
    title: 'NAVEL TITÂNIO PVD BLACK',
    path: '/navel-titanio-pvd-black',
    pageTitle: 'TITÂNIO PVD BLACK',
    pageKey: 'titanio-pvd-black',
    order: 7002,
    isPageRoot: false,
  },
  {
    title: 'TRADICIONAIS TITÂNIO PVD BLACK',
    path: '/tradicionais-titanio-pvd-black',
    pageTitle: 'TITÂNIO PVD BLACK',
    pageKey: 'titanio-pvd-black',
    order: 7003,
    isPageRoot: false,
  },
  {
    title: 'AÇO 316L',
    path: '/aco-316l',
    pageTitle: 'AÇO 316L',
    pageKey: 'aco-316l',
    order: 8000,
    isPageRoot: true,
  },
  {
    title: 'ALARGADORES AÇO 316L',
    path: '/alargadores-aco-316-l',
    pageTitle: 'AÇO 316L',
    pageKey: 'aco-316l',
    order: 8001,
    isPageRoot: false,
  },
  {
    title: 'ARGOLAS AÇO 316L',
    path: '/argolas-aco-316l',
    pageTitle: 'AÇO 316L',
    pageKey: 'aco-316l',
    order: 8002,
    isPageRoot: false,
  },
  {
    title: 'BRINCOS AÇO 316L',
    path: '/brincos-aco-316l',
    pageTitle: 'AÇO 316L',
    pageKey: 'aco-316l',
    order: 8003,
    isPageRoot: false,
  },
  {
    title: 'LABRET MONTADO AÇO 316L',
    path: '/labret-montado-aco-316-l',
    pageTitle: 'AÇO 316L',
    pageKey: 'aco-316l',
    order: 8004,
    isPageRoot: false,
  },
  {
    title: 'MICROBELL AÇO 316L',
    path: '/microbell-aco-316l',
    pageTitle: 'AÇO 316L',
    pageKey: 'aco-316l',
    order: 8005,
    isPageRoot: false,
  },
  {
    title: 'NAVEL AÇO 316L',
    path: '/navel-aco-316l',
    pageTitle: 'AÇO 316L',
    pageKey: 'aco-316l',
    order: 8006,
    isPageRoot: false,
  },
  {
    title: 'PIERCINGS INTIMOS AÇO 316L',
    path: '/piercings-intimos-aco-316l',
    pageTitle: 'AÇO 316L',
    pageKey: 'aco-316l',
    order: 8007,
    isPageRoot: false,
  },
  {
    title: 'TRADICIONAIS AÇO 316L',
    path: '/tradicionais-aco-316l',
    pageTitle: 'AÇO 316L',
    pageKey: 'aco-316l',
    order: 8008,
    isPageRoot: false,
  },
  {
    title: 'TRANSVERSAL AÇO 316L',
    path: '/transversal-aco-316l',
    pageTitle: 'AÇO 316L',
    pageKey: 'aco-316l',
    order: 8009,
    isPageRoot: false,
  },
  {
    title: 'AÇO PVD',
    path: '/aco-pvd',
    pageTitle: 'AÇO PVD',
    pageKey: 'aco-pvd',
    order: 9000,
    isPageRoot: true,
  },
  {
    title: 'ALARGADOR PVD BLACK',
    path: '/alargador-pvd-black',
    pageTitle: 'AÇO PVD',
    pageKey: 'aco-pvd',
    order: 9001,
    isPageRoot: false,
  },
  {
    title: 'ARGOLAS PVD GOLD',
    path: '/argolas-pvd-gold',
    pageTitle: 'AÇO PVD',
    pageKey: 'aco-pvd',
    order: 9002,
    isPageRoot: false,
  },
  {
    title: 'BRINCOS PVD GOLD',
    path: '/brincos-pvd-gold',
    pageTitle: 'AÇO PVD',
    pageKey: 'aco-pvd',
    order: 9003,
    isPageRoot: false,
  },
  {
    title: 'LABRET MONTADO PVD GOLD',
    path: '/labret-montado-pvd-gold',
    pageTitle: 'AÇO PVD',
    pageKey: 'aco-pvd',
    order: 9004,
    isPageRoot: false,
  },
  {
    title: 'MICROBELL PVD GOLD',
    path: '/microbell-pvd-gold',
    pageTitle: 'AÇO PVD',
    pageKey: 'aco-pvd',
    order: 9005,
    isPageRoot: false,
  },
  {
    title: 'NAVEL PVD GOLD',
    path: '/navel-pvd-gold',
    pageTitle: 'AÇO PVD',
    pageKey: 'aco-pvd',
    order: 9006,
    isPageRoot: false,
  },
  {
    title: 'PIERCINGS INTIMOS PVD GOLD',
    path: '/piercings-intimos-pvd-gold',
    pageTitle: 'AÇO PVD',
    pageKey: 'aco-pvd',
    order: 9007,
    isPageRoot: false,
  },
  {
    title: 'PINGENTES PVD GOLD',
    path: '/pingentes-pvd-gold',
    pageTitle: 'AÇO PVD',
    pageKey: 'aco-pvd',
    order: 9008,
    isPageRoot: false,
  },
  {
    title: 'TRADICIONAIS PVD BLACK',
    path: '/tradicionais-pvd-black',
    pageTitle: 'AÇO PVD',
    pageKey: 'aco-pvd',
    order: 9009,
    isPageRoot: false,
  },
  {
    title: 'TRADICIONAIS PVD GOLD',
    path: '/tradicionais-pvd-gold',
    pageTitle: 'AÇO PVD',
    pageKey: 'aco-pvd',
    order: 9010,
    isPageRoot: false,
  },
  {
    title: 'TRANSVERSAL PVD GOLD',
    path: '/transversal-pvd-gold',
    pageTitle: 'AÇO PVD',
    pageKey: 'aco-pvd',
    order: 9011,
    isPageRoot: false,
  },
  {
    title: 'KITS PROMOCIONAIS',
    path: '/kits-promocionais-24362210',
    pageTitle: 'KITS PROMOCIONAIS',
    pageKey: 'kits-promocionais',
    order: 10000,
    isPageRoot: true,
  },
  {
    title: 'BIOFLEX SILICONE',
    path: '/bioflex-silicone',
    pageTitle: 'BIOFLEX SILICONE',
    pageKey: 'bioflex-silicone',
    order: 11000,
    isPageRoot: true,
  },
  {
    title: 'INSTRUMENTAIS',
    path: '/instrumentais',
    pageTitle: 'INSTRUMENTAIS',
    pageKey: 'instrumentais',
    order: 12000,
    isPageRoot: true,
  },
  {
    title: 'ANODIZADORA',
    path: '/anodizadora',
    pageTitle: 'INSTRUMENTAIS',
    pageKey: 'instrumentais',
    order: 12001,
    isPageRoot: false,
  },
  {
    title: 'CATETER E AGULHAS E PUNCH',
    path: '/cateter-e-agulhas-e-punch',
    pageTitle: 'INSTRUMENTAIS',
    pageKey: 'instrumentais',
    order: 12002,
    isPageRoot: false,
  },
  {
    title: 'CONDUTORES',
    path: '/condutores',
    pageTitle: 'INSTRUMENTAIS',
    pageKey: 'instrumentais',
    order: 12003,
    isPageRoot: false,
  },
  {
    title: 'DESCARTÁVEIS',
    path: '/descartaveis',
    pageTitle: 'INSTRUMENTAIS',
    pageKey: 'instrumentais',
    order: 12004,
    isPageRoot: false,
  },
  {
    title: 'EXPOSITORES E ACESSÓRIOS',
    path: '/expositores-e-acessorios',
    pageTitle: 'INSTRUMENTAIS',
    pageKey: 'instrumentais',
    order: 12005,
    isPageRoot: false,
  },
  {
    title: 'PINÇAS, ALICATES',
    path: '/pincas-alicates',
    pageTitle: 'INSTRUMENTAIS',
    pageKey: 'instrumentais',
    order: 12006,
    isPageRoot: false,
  },
  {
    title: 'TAPERS',
    path: '/tapers',
    pageTitle: 'INSTRUMENTAIS',
    pageKey: 'instrumentais',
    order: 12007,
    isPageRoot: false,
  },
  {
    title: 'OURO',
    path: '/ouro',
    pageTitle: 'OURO',
    pageKey: 'ouro',
    order: 13000,
    isPageRoot: true,
  },
  {
    title: 'ARGOLAS',
    path: '/argolas',
    pageTitle: 'OURO',
    pageKey: 'ouro',
    order: 13001,
    isPageRoot: false,
  },
  {
    title: 'BRINCOS',
    path: '/brincos',
    pageTitle: 'OURO',
    pageKey: 'ouro',
    order: 13002,
    isPageRoot: false,
  },
  {
    title: 'DAITH',
    path: '/daith',
    pageTitle: 'OURO',
    pageKey: 'ouro',
    order: 13003,
    isPageRoot: false,
  },
  {
    title: 'MICROBELL',
    path: '/microbell',
    pageTitle: 'OURO',
    pageKey: 'ouro',
    order: 13004,
    isPageRoot: false,
  },
  {
    title: 'NAVEL',
    path: '/navel',
    pageTitle: 'OURO',
    pageKey: 'ouro',
    order: 13005,
    isPageRoot: false,
  },
  {
    title: 'NOSTRIL',
    path: '/nostril',
    pageTitle: 'OURO',
    pageKey: 'ouro',
    order: 13006,
    isPageRoot: false,
  },
  {
    title: 'OURO BRANCO',
    path: '/ouro-branco',
    pageTitle: 'OURO',
    pageKey: 'ouro',
    order: 13007,
    isPageRoot: false,
  },
  {
    title: 'TOPOS',
    path: '/topos',
    pageTitle: 'OURO',
    pageKey: 'ouro',
    order: 13008,
    isPageRoot: false,
  },
  {
    title: 'TRADICIONAIS',
    path: '/tradicionais',
    pageTitle: 'OURO',
    pageKey: 'ouro',
    order: 13009,
    isPageRoot: false,
  },
  {
    title: 'PRATA 925',
    path: '/prata-925',
    pageTitle: 'PRATA 925',
    pageKey: 'prata-925',
    order: 14000,
    isPageRoot: true,
  },
  {
    title: 'ARGOLAS PRATA 925',
    path: '/argolas-prata-925',
    pageTitle: 'PRATA 925',
    pageKey: 'prata-925',
    order: 14001,
    isPageRoot: false,
  },
  {
    title: 'BRINCOS PRATA 925',
    path: '/brincos-prata-925',
    pageTitle: 'PRATA 925',
    pageKey: 'prata-925',
    order: 14002,
    isPageRoot: false,
  },
  {
    title: 'LABRET MONTADO PRATA 925',
    path: '/labret-montado-prata-925',
    pageTitle: 'PRATA 925',
    pageKey: 'prata-925',
    order: 14003,
    isPageRoot: false,
  },
  {
    title: 'MICROBELL PRATA 925',
    path: '/microbell-prata-925',
    pageTitle: 'PRATA 925',
    pageKey: 'prata-925',
    order: 14004,
    isPageRoot: false,
  },
  {
    title: 'NAVEL PRATA 925',
    path: '/navel-prata-925',
    pageTitle: 'PRATA 925',
    pageKey: 'prata-925',
    order: 14005,
    isPageRoot: false,
  },
  {
    title: 'NOSTRIL PRATA 925',
    path: '/nostril-prata-925',
    pageTitle: 'PRATA 925',
    pageKey: 'prata-925',
    order: 14006,
    isPageRoot: false,
  },
  {
    title: 'BANHADOS',
    path: '/banhados',
    pageTitle: 'BANHADOS',
    pageKey: 'banhados',
    order: 15000,
    isPageRoot: true,
  },
  {
    title: 'ARGOLA BANHO RÓDIO',
    path: '/argola-semi-joia-banho-rodio',
    pageTitle: 'BANHADOS',
    pageKey: 'banhados',
    order: 15001,
    isPageRoot: false,
  },
  {
    title: 'ARGOLAS BANHO OURO 18K',
    path: '/argolas-banho-ouro-18k',
    pageTitle: 'BANHADOS',
    pageKey: 'banhados',
    order: 15002,
    isPageRoot: false,
  },
  {
    title: 'ÍNTIMO BANHO OURO 18K',
    path: '/intimo-banho-ouro-18k',
    pageTitle: 'BANHADOS',
    pageKey: 'banhados',
    order: 15003,
    isPageRoot: false,
  },
  {
    title: 'INTIMO BANHO RÓDIO',
    path: '/intimo-banho-rodio',
    pageTitle: 'BANHADOS',
    pageKey: 'banhados',
    order: 15004,
    isPageRoot: false,
  },
  {
    title: 'MICROBELL BANHO RÓDIO',
    path: '/microbell-banho-rodio',
    pageTitle: 'BANHADOS',
    pageKey: 'banhados',
    order: 15005,
    isPageRoot: false,
  },
  {
    title: 'MICROBELL DECORADOS BANHO OURO 18K',
    path: '/microbell-decorados-banho-ouro-18k',
    pageTitle: 'BANHADOS',
    pageKey: 'banhados',
    order: 15006,
    isPageRoot: false,
  },
  {
    title: 'NAVEL BANHO OURO 18K',
    path: '/navel-banho-ouro-18k',
    pageTitle: 'BANHADOS',
    pageKey: 'banhados',
    order: 15007,
    isPageRoot: false,
  },
  {
    title: 'NAVEL BANHO RÓDIO',
    path: '/navel-banho-rodio',
    pageTitle: 'BANHADOS',
    pageKey: 'banhados',
    order: 15008,
    isPageRoot: false,
  },
  {
    title: 'TRADICIONAIS BANHO OURO 18K',
    path: '/tradicionais-banho-ouro-18k',
    pageTitle: 'BANHADOS',
    pageKey: 'banhados',
    order: 15009,
    isPageRoot: false,
  },
];
function buildCategorySettings_(sourceCategories, savedSettings) {
  const savedById = Object.create(null);
  const used = Object.create(null);
  const settings = [];

  (savedSettings || []).forEach(function (item, index) {
    const clean = sanitizeCategorySetting_(item, index * 10);
    if (clean) {
      savedById[clean.id] = clean;
    }
  });

  (sourceCategories || []).forEach(function (category, index) {
    const normalizedPath = normalizePath(category.path);
    const id = categorySettingId_(normalizedPath || category.title || 'categoria-' + index);
    const pageTitle = cleanCategoryText_(category.pageTitle);
    const pageKey = category.pageKey
      ? categorySettingId_(category.pageKey)
      : pageTitle
        ? categorySettingId_(pageTitle)
        : '';
    const groupDef = pageTitle
      ? {
          key: pageKey || categorySettingId_(pageTitle),
          title: pageTitle,
          path: '',
          terms: [],
        }
      : defaultCategoryDefinition_(category);
    const saved = savedById[id] || null;
    const defaultOrder =
      isFiniteNumber_(category.order) && Number(category.order) > 0
        ? Number(category.order)
        : (defaultCategoryGroupIndex_(groupDef.key) + 1) * 1000 + index;
    const base = {
      id: id,
      sourceTitle: category.title,
      sourcePath: normalizedPath,
      title: category.title,
      path: normalizedPath,
      pageTitle: groupDef.title,
      pageKey: groupDef.key,
      active: true,
      order: defaultOrder,
      custom: false,
      isPageRoot: category.isPageRoot === true || isDefaultRootCategory_(category, groupDef),
    };

    used[id] = true;
    settings.push(mergeCategorySetting_(base, saved, index));
  });

  (savedSettings || []).forEach(function (item, index) {
    const clean = sanitizeCategorySetting_(item, (settings.length + index + 1) * 10);
    if (!clean || used[clean.id] || clean.custom !== true) {
      return;
    }

    clean.custom = true;
    clean.sourceTitle = '';
    clean.sourcePath = '';
    settings.push(clean);
  });

  return sanitizeCategorySettings_(settings);
}

function mergeCategorySetting_(base, saved, fallbackIndex) {
  if (!saved) {
    return sanitizeCategorySetting_(base, fallbackIndex * 10);
  }

  return sanitizeCategorySetting_(
    {
      id: base.id,
      sourceTitle: base.sourceTitle,
      sourcePath: base.sourcePath,
      title: saved.title || base.title,
      path: saved.path || base.path,
      pageTitle: saved.pageTitle || base.pageTitle,
      pageKey: saved.pageKey || base.pageKey,
      active: saved.active !== false,
      order: isFiniteNumber_(saved.order) ? Number(saved.order) : base.order,
      custom: false,
      isPageRoot: saved.isPageRoot === true || base.isPageRoot === true,
    },
    fallbackIndex * 10,
  );
}

function sanitizeCategorySettings_(settings) {
  const seen = Object.create(null);

  return (Array.isArray(settings) ? settings : [])
    .map(function (item, index) {
      return sanitizeCategorySetting_(item, index * 10);
    })
    .filter(function (item) {
      if (!item) {
        return false;
      }

      const base = item.id;
      let suffix = 1;
      while (seen[item.id]) item.id = base + '-' + ++suffix;
      seen[item.id] = true;
      return true;
    })
    .sort(categorySettingsSort_)
    .map(function (item, index) {
      item.order = (index + 1) * 10;
      return item;
    });
}

function sanitizeCategorySetting_(item, fallbackOrder) {
  if (!item) {
    return null;
  }

  const rawTitle = cleanCategoryText_(item.title || item.sourceTitle);
  const rawPath = item.path || item.sourcePath || slugPathFromTitle_(rawTitle || 'categoria');
  const path = normalizePath(rawPath);
  const title = rawTitle || path.replace(/^\/+/, '').replace(/-/g, ' ').toUpperCase();
  const pageTitle = cleanCategoryText_(
    item.pageTitle || item.groupTitle || title || 'OUTRAS CATEGORIAS',
  );
  const id = categorySettingId_(item.id || item.sourcePath || path || title);
  const order = isFiniteNumber_(item.order) ? Number(item.order) : Number(fallbackOrder || 0);

  return {
    id: id,
    sourceTitle: cleanCategoryText_(item.sourceTitle),
    sourcePath: item.sourcePath ? normalizePath(item.sourcePath) : '',
    title: title.slice(0, 80),
    path: path.slice(0, 180),
    pageTitle: pageTitle.slice(0, 80),
    pageKey: categorySettingId_(item.pageKey || pageTitle),
    active: item.active !== false,
    order: order,
    custom: item.custom === true,
    isPageRoot: item.isPageRoot === true,
  };
}

function visibleCategoriesFromSettings_(settings) {
  return (settings || [])
    .filter(function (item) {
      return item && item.active !== false;
    })
    .sort(categorySettingsSort_)
    .map(function (item) {
      return {
        id: item.id,
        title: item.title,
        path: item.path,
        pageTitle: item.pageTitle,
        pageKey: item.pageKey,
        order: item.order,
        isPageRoot: item.isPageRoot === true,
      };
    });
}

function defaultCategoryDefinition_(category) {
  const title = normalizeCategorySearchText_(category && category.title);
  const path = normalizeCategorySearchText_(
    String((category && category.path) || '')
      .replace(/^\/+/, '')
      .replace(/-/g, ' '),
  );
  const value = title + ' ' + path;

  const exact = AP_DEFAULT_CATEGORY_GROUPS.find(function (def) {
    return (
      normalizeCategorySearchText_(def.title) === title ||
      normalizeCategorySearchText_(
        String(def.path || '')
          .replace(/^\/+/, '')
          .replace(/-/g, ' '),
      ) === path
    );
  });

  if (exact) {
    return exact;
  }

  const match = AP_DEFAULT_CATEGORY_GROUPS.find(function (def) {
    return (def.terms || []).some(function (term) {
      return value.indexOf(normalizeCategorySearchText_(term)) !== -1;
    });
  });

  return match || { key: 'outras-categorias', title: 'OUTRAS CATEGORIAS', path: '', terms: [] };
}

function defaultCategoryGroupIndex_(key) {
  const index = AP_DEFAULT_CATEGORY_GROUPS.findIndex(function (def) {
    return def.key === key;
  });

  return index === -1 ? AP_DEFAULT_CATEGORY_GROUPS.length : index;
}

function isDefaultRootCategory_(category, groupDef) {
  const categoryTitle = normalizeCategorySearchText_(category && category.title);
  const categoryPath = normalizeCategorySearchText_(
    String((category && category.path) || '')
      .replace(/^\/+/, '')
      .replace(/-/g, ' '),
  );
  const groupTitle = normalizeCategorySearchText_(groupDef && groupDef.title);
  const groupPath = normalizeCategorySearchText_(
    String((groupDef && groupDef.path) || '')
      .replace(/^\/+/, '')
      .replace(/-/g, ' '),
  );

  return categoryTitle === groupTitle || (!!groupPath && categoryPath === groupPath);
}

function categorySettingsSort_(a, b) {
  const orderA = isFiniteNumber_(a && a.order) ? Number(a.order) : 0;
  const orderB = isFiniteNumber_(b && b.order) ? Number(b.order) : 0;

  if (orderA !== orderB) {
    return orderA - orderB;
  }

  return String((a && a.title) || '').localeCompare(String((b && b.title) || ''), 'pt-BR');
}

function cleanCategoryText_(value) {
  return String(value || '')
    .replace(/\s+/g, ' ')
    .replace(/^\s+|\s+$/g, '');
}

function categorySettingId_(value) {
  return slugPathFromTitle_(value || 'categoria').replace(/^\/+/, '') || 'categoria';
}

function slugPathFromTitle_(value) {
  const clean = String(value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  return '/' + (clean || 'categoria');
}

function normalizeCategorySearchText_(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/^\s+|\s+$/g, '');
}

function isFiniteNumber_(value) {
  return value !== '' && value !== null && value !== undefined && isFinite(Number(value));
}

function parseCategories(html) {
  const found = [];
  const seen = Object.create(null);
  const source = String(html || '');
  const re = /<li\s+class="([^"]*\bcategoria-id-[^"]*)"[\s\S]*?<a\s+([^>]*)>([\s\S]*?)<\/a>/gi;
  let match;
  let currentPage = null;
  let pageOrder = 0;
  let childOrder = 0;

  function addParsedCategory(category) {
    const path = normalizePath(category.path);
    const title = cleanCategoryText_(category.title);

    if (!path || !title || seen[path]) {
      return;
    }

    seen[path] = true;
    found.push({
      title: title,
      path: path,
      pageTitle: cleanCategoryText_(category.pageTitle || title),
      pageKey: categorySettingId_(category.pageKey || category.pageTitle || title),
      order: category.order,
      isPageRoot: category.isPageRoot === true,
    });
  }

  while ((match = re.exec(source))) {
    const liClass = cleanText(decodeHtml(match[1] || ''));
    const anchor = '<a ' + (match[2] || '') + '>';
    const href = getAttr(anchor, 'href');
    const title = cleanText(decodeHtml(getAttr(anchor, 'title') || stripTags(match[3])));
    const path = normalizePath(
      String(href || '')
        .replace(AP_SOURCE_ROOT, '')
        .replace(/^https?:\/\/[^/]+/i, ''),
    );

    if (!path || !title) {
      continue;
    }

    if (/\bborda-principal\b/i.test(liClass) || !currentPage) {
      pageOrder += 1000;
      childOrder = 0;
      currentPage = {
        title: title,
        key: categorySettingId_(title),
        order: pageOrder,
      };
      addParsedCategory({
        title: title,
        path: path,
        pageTitle: title,
        pageKey: currentPage.key,
        order: pageOrder,
        isPageRoot: true,
      });
    } else {
      childOrder += 1;
      addParsedCategory({
        title: title,
        path: path,
        pageTitle: currentPage.title,
        pageKey: currentPage.key,
        order: currentPage.order + childOrder,
        isPageRoot: false,
      });
    }
  }

  if (found.length) {
    return found;
  }

  const fallback = [];
  const flatRe =
    /<li\s+class="[^"]*\bcategoria-id-[^"]*"[\s\S]*?<a\s+[^>]*href="(https?:\/\/[^"#?]+|\/[^"#?]+)"[^>]*title="([^"]+)"/gi;

  while ((match = flatRe.exec(source))) {
    const path = normalizePath(
      String(match[1] || '')
        .replace(AP_SOURCE_ROOT, '')
        .replace(/^https?:\/\/[^/]+/i, ''),
    );
    const title = cleanText(decodeHtml(match[2]));

    if (!path || !title || seen[path]) {
      continue;
    }

    seen[path] = true;
    fallback.push({ title: title, path: path });
  }

  return fallback;
}

function getProductImages(card) {
  const tags = String(card || '').match(/<img\b[^>]*>/gi) || [];
  const mainTags = [];
  const otherTags = [];

  tags.forEach(function (tag) {
    if (/\bimagem-principal\b/i.test(getAttr(tag, 'class'))) {
      mainTags.push(tag);
    } else {
      otherTags.push(tag);
    }
  });

  return collectImageUrlsFromTags(mainTags.concat(otherTags));
}

function parseProductDetailImages(html, productName) {
  const tags = String(html || '').match(/<img\b[^>]*>/gi) || [];
  const matchingTags = tags.filter(function (tag) {
    return isLikelyProductImageTag(tag, productName);
  });

  return collectImageUrlsFromTags(matchingTags.length ? matchingTags : tags);
}

function collectImageUrlsFromTags(tags) {
  const images = [];

  (tags || []).forEach(function (tag) {
    addProductImageCandidate(images, getAttr(tag, 'src'));
    addProductImageCandidate(images, getAttr(tag, 'data-src'));
    addProductImageCandidate(images, getAttr(tag, 'data-original'));
    addProductImageCandidate(images, getAttr(tag, 'data-zoom-image'));
    addProductImageCandidate(images, getAttr(tag, 'data-large'));
    addProductImageCandidate(images, getAttr(tag, 'data-imagem-caminho'));
    addProductImageCandidate(images, getFirstSrcsetUrl(getAttr(tag, 'srcset')));
  });

  return normalizeProductImages(images);
}

function addProductImageCandidate(images, value) {
  const image = String(value || '').trim();

  if (image && !isIgnoredImageUrl(image)) {
    images.push(image);
  }
}

function normalizeProductImages(values) {
  const seen = Object.create(null);
  const images = [];

  (Array.isArray(values) ? values : [values]).forEach(function (value) {
    const image = safeImage(absoluteUrl(value));

    const identity = image.replace(/\/\d+x\d+\//, '/');
    if (!image || isIgnoredImageUrl(image) || seen[identity]) {
      return;
    }

    seen[identity] = true;
    images.push(image);
  });

  return images.slice(0, 2);
}

function getFirstSrcsetUrl(srcset) {
  const first = String(srcset || '').split(',')[0] || '';
  return first.trim().split(/\s+/)[0] || '';
}

function isIgnoredImageUrl(url) {
  const value = String(url || '')
    .trim()
    .toLowerCase();

  return (
    !value ||
    value.indexOf('data:') === 0 ||
    value.indexOf('javascript:') === 0 ||
    value.indexOf('mailto:') === 0 ||
    /sem-foto|placeholder|loading|blank|transparent|favicon|sprite|banner|payment|pagamento|correios|entrega/.test(
      value,
    ) ||
    !/\.(?:jpe?g|png|webp)(?:[?#].*)?$/i.test(value)
  );
}

function parseProducts(html) {
  const products = [];
  const seen = Object.create(null);
  const cardRe =
    /<div\s+class="listagem-item\b[\s\S]*?(?=<div\s+class="listagem-item\b|<div\s+class="ordenar-listagem\b|<div\s+class="pagination\b|<\/body>)/gi;
  let match;

  while ((match = cardRe.exec(html))) {
    const card = match[0];
    const nameLink = firstMatch(card, /<a\b[^>]*class="[^"]*\bnome-produto\b[^"]*"[^>]*>/i);
    const name = cleanText(
      decodeHtml(
        firstMatch(card, /<a\b[^>]*class="[^"]*\bnome-produto\b[^"]*"[^>]*>([\s\S]*?)<\/a>/i),
      ),
    );
    const sku = cleanText(
      decodeHtml(
        firstMatch(card, /<div\b[^>]*class="[^"]*\bproduto-sku\b[^"]*"[^>]*>([\s\S]*?)<\/div>/i),
      ),
    );
    const images = getProductImages(
      firstMatch(card, /<div\b[^>]*class="[^"]*\bimagem-produto\b[^"]*"[^>]*>([\s\S]*?)<\/div>/i) ||
        card,
    );
    const image = images[0] || '';
    const model = guessModel(name, sku);
    const url = normalizeProductDetailUrl(getAttr(nameLink, 'href'));

    if (!name || !image) {
      continue;
    }

    const identity = (sku || model || name) + '|' + image;
    if (seen[identity]) {
      continue;
    }

    seen[identity] = true;
    products.push({
      code: sku || model || 'SEM CODIGO',
      model: model || sku || 'SEM MODELO',
      name: name,
      image: image,
      images: images,
      url: url,
    });
  }

  return products;
}

function parseTotalPages(html) {
  let max = 1;
  const re = /[?&]pagina=(\d+)/gi;
  let match;

  while ((match = re.exec(html))) {
    max = Math.max(max, parseInt(match[1], 10) || 1);
  }

  return max;
}

function normalizePath(path) {
  let value = String(path || '').trim();

  value = value.replace(AP_SOURCE_ROOT, '');
  value = value.split('#')[0].split('?')[0];

  if (!value || value === '/') {
    return '/lancamentos';
  }

  if (value.indexOf('://') !== -1 || value.indexOf('..') !== -1) {
    return '/lancamentos';
  }

  if (value.charAt(0) !== '/') {
    value = '/' + value;
  }

  return value;
}

function guessModel(name, sku) {
  const byName = cleanText(name).match(/^([A-Z]{1,8}\d{2,6}[A-Z0-9_.-]*)\b/i);

  if (byName) {
    return byName[1].toUpperCase();
  }

  const bySku = cleanText(sku).match(/(?:^|[-_])([A-Z]{1,8}\d{2,6}[A-Z0-9_.-]*)$/i);
  return bySku ? bySku[1].toUpperCase() : '';
}

function firstMatch(text, re) {
  const match = String(text || '').match(re);
  return match ? match[1] || match[0] : '';
}

function getAttr(tag, attr) {
  if (!tag) {
    return '';
  }

  const re = new RegExp('(?:^|\\s)' + attr + '\\s*=\\s*[\'"]([^\'"]+)[\'"]', 'i');
  const match = String(tag).match(re);
  return match ? decodeHtml(match[1]) : '';
}

function absoluteUrl(url) {
  const value = String(url || '').trim();

  if (!value) {
    return '';
  }

  if (/^https?:\/\//i.test(value)) {
    return value;
  }

  if (value.indexOf('//') === 0) {
    return 'https:' + value;
  }

  if (/^[a-z][a-z0-9+.-]*:/i.test(value)) return '';
  return AP_SOURCE_ROOT + (value.charAt(0) === '/' ? value : '/' + value);
}

function cleanText(text) {
  return stripTags(String(text || ''))
    .replace(/\s+/g, ' ')
    .replace(/^\s+|\s+$/g, '');
}

function stripTags(text) {
  return String(text || '').replace(/<[^>]+>/g, ' ');
}

function decodeHtml(text) {
  return String(text || '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#(\d+);/g, function (_, n) {
      return String.fromCharCode(parseInt(n, 10));
    });
}

const IMAGE_HOSTS = new Set(['cdn.awsli.com.br', 'www.catalogoap.com.br']);
export function safeImage(value) {
  try {
    const url = new URL(value);
    if (
      url.protocol !== 'https:' ||
      url.port ||
      url.username ||
      url.password ||
      !IMAGE_HOSTS.has(url.hostname)
    )
      return '';
    return url.href;
  } catch {
    return '';
  }
}

export function normalizeProductDetailUrl(value) {
  try {
    const url = new URL(value, AP_SOURCE_ROOT);
    if (!value || url.origin !== AP_SOURCE_ROOT || !validPath(url.pathname)) return '';
    return url.origin + url.pathname;
  } catch {
    return '';
  }
}

export function validPath(path) {
  return (
    typeof path === 'string' &&
    /^\/[a-z0-9][a-z0-9_-]*(?:\/[a-z0-9][a-z0-9_-]*)*\/?$/i.test(path) &&
    path.length <= 220
  );
}

export function detailPhotos(html) {
  const end = html.search(/class="[^"]*(?:listagem-item|listagem-relacionados)/i);
  const upper = end >= 0 ? html.slice(0, end) : html;
  const gallery =
    upper.match(/<[^>]+(?:id="imagemProduto"|data-imagem-grande=|data-zoom-image=)[^>]*>/gi) || [];
  return normalizeProductImages(
    gallery.map(
      (tag) =>
        getAttr(tag, 'data-imagem-grande') ||
        getAttr(tag, 'data-zoom-image') ||
        getAttr(tag, 'src'),
    ),
  );
}

export {
  AP_SOURCE_ROOT,
  AP_FALLBACK_CATEGORIES,
  parseCategories,
  parseProducts,
  parseTotalPages,
  buildCategorySettings_ as buildSettings,
  visibleCategoriesFromSettings_ as visibleCategories,
  sanitizeCategorySettings_ as sanitizeSettings,
};
