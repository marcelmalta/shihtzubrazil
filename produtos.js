/**
 * ============================================================================
 * CATÁLOGO DE PRODUTOS — SHIHTZUZ 🐾
 * ============================================================================
 * Edite ou adicione novos achadinhos e comparativos diretamente nesta lista.
 *
 * COMO ADICIONAR UM NOVO PRODUTO:
 * 1. Copie um bloco { ... } abaixo e cole no final da lista (separado por vírgula).
 * 2. Escolha um "id" único, curto, em minúsculas e sem espaços ou acentos
 *    (ex: "tapete-gelado"). Ele cria o link direto: seusite.com/?p=tapete-gelado
 * 3. Em "pet", use exatamente uma destas opções:
 *    - "caes"  -> exibe o selo 🐶 Cães
 *    - "gatos" -> exibe o selo 🐱 Gatos
 *    - "geral" -> exibe o selo 🐶🐱 Uso Geral
 * 4. Em "categoria", use exatamente uma destas opções:
 *    - "Brinquedos"
 *    - "Higiene & Pelos"
 *    - "Alimentação"
 *    - "Conforto"
 *    - "Acessórios"
 * 5. Em "imagens", coloque uma lista ["link1", "link2", ...] com uma ou mais fotos
 *    do produto. A primeira foto é a principal; produtos com 2+ fotos ganham
 *    carrossel automático nos cards e galeria com miniaturas no modal.
 *    (Produtos antigos com apenas "imagem: 'link'" continuam funcionando.)
 * 6. LOJAS E COMPARATIVO DE PREÇOS:
 *    - Modo simples (só Shopee): use "precoAtual" e "linkShopee".
 *    - Modo comparativo (Shopee, Mercado Livre e Amazon): adicione o campo
 *      opcional "ofertas" no produto:
 *        ofertas: [
 *          { loja: "shopee", preco: 13.89, link: "https://s.shopee.com.br/..." },
 *          { loja: "mercadolivre", preco: 19.90, link: "https://mercadolivre.com/sec/...", selo: "Envio Full" },
 *          { loja: "amazon", preco: 24.50, link: "https://amzn.to/...", selo: "Prime" }
 *        ]
 *      * Em "loja", use "shopee", "mercadolivre" ou "amazon".
 *      * Se preferir não fixar valor (ex: na Amazon), use preco: null para exibir
 *        "Ver preço na loja".
 *      * O site ordena automaticamente do menor para o maior preço e destaca a
 *        melhor oferta no card e no quadro comparativo do modal!
 * 7. A porcentagem de desconto (-XX% OFF) é calculada automaticamente!
 * ============================================================================
 */

const PRODUTOS = [
  {
    id: "rastreador-gps-pet",
    nome: "Rastreador Smart Tag GPS para Cães e Gatos (Compatível com iPhone)",
    pet: "geral",
    categoria: "Acessórios",
    imagens: [
      "https://down-br.img.susercontent.com/file/br-11134207-7r98o-mavc0e508cft44@resize_w900_nl.webp",
      "https://down-br.img.susercontent.com/file/br-11134207-7r98o-mavc0e50b5kp71.webp",
      "https://down-br.img.susercontent.com/file/br-11134207-7r98o-mavc0e502q6145@resize_w900_nl.webp"
    ],
    precoAntigo: 89.90,
    precoAtual: 16.99,
    nota: 4.7,
    vendas: "+80 mil vendidos",
    linkShopee: "https://s.shopee.com.br/3qP8qnvAcd",
    ofertas: [
      { loja: "shopee", preco: 16.99, link: "https://s.shopee.com.br/3qP8qnvAcd" },
      { loja: "mercadolivre", preco: 32.00, link: "https://meli.la/1rb3auR", selo: "Envio Full" }
    ],
    detalhes: {
      tamanhoLabel: "Tamanho e peso",
      tamanho: "Ultra compacto e leve (3,7 cm x 3,7 cm e apenas 15g), não incomoda na coleira de cães ou gatos.",
      materialLabel: "Compatibilidade",
      material: "Funciona exclusivamente com iPhone / Apple iOS (app Buscar / Find My) — não funciona em Android.",
      beneficio: "Alcance sem limite de distância pela rede Apple, com aviso antiperda, cordão de fixação e bateria inclusa."
    }
  },
  {
    id: "bola-inteligente-gato-interativo",
    nome: "Bola Inteligente Automática com Cauda Interativa Recarregável para Gatos",
    pet: "gatos",
    categoria: "Brinquedos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-81z1k-mio4meb5vj7q60.webp"
    ],
    precoAntigo: 99.93,
    precoAtual: 13.99,
    nota: 4.8,
    vendas: "+30 mil vendidos",
    linkShopee: "https://s.shopee.com.br/7pvKqWH2RF",
    ofertas: [
      { loja: "shopee", preco: 13.99, link: "https://s.shopee.com.br/7pvKqWH2RF" },
      { loja: "mercadolivre", preco: 16.72, link: "https://meli.la/14H2t3L", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Compacta portátil — ideal para gatos filhotes e adultos brincarem em casa",
      materialLabel: "Funcionamento",
      material: "Rolamento automático recarregável com cauda interativa — consulte variações no anúncio",
      beneficio: "Estimula o instinto de caça dos gatos e combate o tédio com movimento autônomo."
    }
  },
  {
    id: "escova-vapor-3em1-pet",
    nome: "Escova a Vapor Elétrica 3 em 1 para Cães e Gatos (Massagem e Pelos)",
    pet: "geral",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820md-mw1ivhxs3f9e0c.webp"
    ],
    precoAntigo: 39.92,
    precoAtual: 9.98,
    nota: 4.9,
    vendas: "+20 mil vendidos",
    linkShopee: "https://s.shopee.com.br/AUw61AZLeU",
    ofertas: [
      { loja: "shopee", preco: 9.98, link: "https://s.shopee.com.br/AUw61AZLeU" },
      { loja: "mercadolivre", preco: 19.00, link: "https://meli.la/33Kcnqi", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Compacta portátil de uso manual (opções verde e amarelo)",
      materialLabel: "Funcionamento",
      material: "Escova elétrica 3 em 1 com névoa de vapor — consulte detalhes no anúncio",
      beneficio: "Remove pelos soltos, limpa e massageia cães e gatos suavemente sem machucar a pele."
    }
  },
  {
    id: "fonte-bebedouro-gato-1-2l",
    nome: "Fonte Bebedouro Automática para Gatos 1,2L Bivolt",
    pet: "gatos",
    categoria: "Alimentação",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134201-820li-mugkc4v1bls39a.webp"
    ],
    precoAntigo: 80.81,
    precoAtual: 29.90,
    nota: 4.8,
    vendas: "+3 mil vendidos",
    linkShopee: "https://s.shopee.com.br/70MDqa4OQ0",
    ofertas: [
      { loja: "shopee", preco: 29.90, link: "https://s.shopee.com.br/70MDqa4OQ0" },
      { loja: "mercadolivre", preco: 42.90, link: "https://meli.la/2aXobUh", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Capacidade de 1,2 Litros — compacta para o cantinho do pet",
      materialLabel: "Voltagem",
      material: "Bivolt (110V/220V) — consulte detalhes e acessórios no anúncio",
      beneficio: "Mantém água sempre fresca e em circulação para estimular a hidratação diária dos gatos."
    }
  },
  {
    id: "comedouro-lento-educativo-caes",
    nome: "Comedouro Educativo Lento para Cães (Pequeno 20 cm e Grande 30 cm)",
    pet: "caes",
    categoria: "Alimentação",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134201-820la-mtu14fbnetj7a6.webp"
    ],
    precoAntigo: 22.66,
    precoAtual: 9.29,
    nota: 4.8,
    vendas: "+1 mil vendidos",
    linkShopee: "https://s.shopee.com.br/40icHVmlaP",
    ofertas: [
      { loja: "shopee", preco: 9.29, link: "https://s.shopee.com.br/40icHVmlaP" },
      { loja: "mercadolivre", preco: 19.00, link: "https://meli.la/1LMvURi", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Opções Pequeno (20 cm) e Grande (30 cm) para diferentes portes",
      material: "Plástico rígido lavável com relevo estilo labirinto",
      beneficio: "Desacelera a mastigação, evita engasgos e reduz a ingestão de ar durante a refeição."
    }
  },
  {
    id: "mordedor-natural-madeira-cafe",
    nome: "Mordedor Natural Rústico Madeira de Café Sabor Coco Helpwood para Cães",
    pet: "caes",
    categoria: "Brinquedos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820lc-mmj6wzrfxukg0c.webp"
    ],
    precoAntigo: 23.11,
    precoAtual: 16.18,
    nota: 4.9,
    vendas: "+30 mil vendidos",
    linkShopee: "https://s.shopee.com.br/LpJujsODd",
    ofertas: [
      { loja: "shopee", preco: 16.18, link: "https://s.shopee.com.br/LpJujsODd" },
      { loja: "mercadolivre", preco: 39.99, link: "https://meli.la/1ctSzxB", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Bastão natural rústico (consulte tamanhos disponíveis no anúncio)",
      material: "Madeira natural de café com sabor coco (Helpwood)",
      beneficio: "Mordedor natural resistente que ajuda no gasto de energia, alívio do estresse e entretenimento."
    }
  },
  {
    id: "cama-pet-nuvem-sherpa",
    nome: "Cama Pet Nuvem Sherpa Redonda Carneirinho (Tamanhos P, M e G)",
    pet: "geral",
    categoria: "Conforto",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820lf-mpxrlmgcyjnkb1.webp"
    ],
    precoAntigo: 42.11,
    precoAtual: 32.00,
    nota: 4.9,
    vendas: "+2 mil vendidos",
    linkShopee: "https://s.shopee.com.br/BVtiHjwRj",
    ofertas: [
      { loja: "shopee", preco: 32.00, link: "https://s.shopee.com.br/BVtiHjwRj" },
      { loja: "mercadolivre", preco: 62.50, link: "https://meli.la/1yZmVAb", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Disponível nos tamanhos P, M e G (formato redondo)",
      material: "Tecido Sherpa tipo carneirinho super macio",
      beneficio: "Caminha estilo nuvem quentinha que oferece conforto térmico e acolhimento para cães e gatos."
    }
  },
  {
    id: "peitoral-guia-pet-colete",
    nome: "Coleira Peitoral Colete Confortável com Guia para Cães Pequenos e Médios",
    pet: "caes",
    categoria: "Acessórios",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-7r98o-m16zhf1ljn7yae.webp"
    ],
    precoAntigo: 53.42,
    precoAtual: 13.89,
    nota: 4.9,
    vendas: "+100 mil vendidos",
    linkShopee: "https://s.shopee.com.br/5LDztAHRyL",
    ofertas: [
      { loja: "shopee", preco: 13.89, link: "https://s.shopee.com.br/5LDztAHRyL" },
      { loja: "mercadolivre", preco: 32.92, link: "https://meli.la/1AfBUKr", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Para cães pequenos e médios (com guia inclusa)",
      material: "Tecido respirável tipo colete confortável",
      beneficio: "Distribui a pressão no peitoral sem machucar o pescoço durante o passeio."
    }
  },
  {
    id: "arranhador-poste-bolinha-gatos",
    nome: "Arranhador Poste para Gatos com Brinquedo Bolinha Interativo",
    pet: "gatos",
    categoria: "Brinquedos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-81z1k-mhro7dplle6b02.webp"
    ],
    precoAntigo: 40.00,
    precoAtual: 31.60,
    nota: 4.9,
    vendas: "+40 mil vendidos",
    linkShopee: "https://s.shopee.com.br/70MDsIIdJ4",
    ofertas: [
      { loja: "shopee", preco: 31.60, link: "https://s.shopee.com.br/70MDsIIdJ4" },
      { loja: "mercadolivre", preco: 51.90, link: "https://meli.la/2dnCdKP" }
    ],
    detalhes: {
      tamanho: "Poste vertical com base firme e bolinha suspensa",
      material: "Poste envolto em corda natural com base revestida e bolinha interativa",
      beneficio: "Estimula o instinto natural de arranhar e brincar, mantendo o gato ativo."
    }
  },
  {
    id: "comedouro-elevado-pet-tampas",
    nome: "Comedouro e Bebedouro Pet Elevado com Tampas para Cães e Gatos",
    pet: "geral",
    categoria: "Alimentação",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820mh-mvhexdhp63gg34.webp"
    ],
    precoAntigo: 22.81,
    precoAtual: 13.00,
    nota: 4.9,
    vendas: "+20 mil vendidos",
    linkShopee: "https://s.shopee.com.br/4B22V4yl6U",
    ofertas: [
      { loja: "shopee", preco: 13.00, link: "https://s.shopee.com.br/4B22V4yl6U" },
      { loja: "mercadolivre", preco: 49.99, link: "https://meli.la/14J7BKD" }
    ],
    detalhes: {
      tamanho: "Tigela elevada para cães e gatos acompanhada de tampas",
      material: "Estrutura elevada resistente com tigela removível e tampas",
      beneficio: "Melhora a postura durante a alimentação e protege o alimento ou água quando tampado."
    }
  },
  {
    id: "tapete-higienico-80x60-pads-prime",
    nome: "Tapete Higiênico para Cães 80×60 cm Pads Prime (50 ou 100 Unidades)",
    pet: "caes",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820l9-munml6491n2828.webp"
    ],
    precoAntigo: 102.58,
    precoAtual: 67.70,
    nota: 4.9,
    vendas: "+10 mil vendidos",
    linkShopee: "https://s.shopee.com.br/60TggOWVls",
    ofertas: [
      { loja: "shopee", preco: 67.70, link: "https://s.shopee.com.br/60TggOWVls" },
      { loja: "mercadolivre", preco: 73.62, link: "https://meli.la/27jux2a", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "80 × 60 cm (opções com 50 ou 100 unidades)",
      material: "Camadas descartáveis absorventes Pads Prime",
      beneficio: "Ampla área de cobertura e alta absorção para manter o ambiente sempre limpo."
    }
  },
  {
    id: "arranhador-adesivo-protetor-moveis",
    nome: "Arranhador Adesivo Protetor de Sofá, Cama e Móveis para Gatos",
    pet: "gatos",
    categoria: "Acessórios",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820me-mtiqd779a39e77.webp"
    ],
    precoAntigo: 20.69,
    precoAtual: 13.86,
    nota: 4.9,
    vendas: "+10 mil vendidos",
    linkShopee: "https://s.shopee.com.br/70MDsDpS0Y",
    ofertas: [
      { loja: "shopee", preco: 13.86, link: "https://s.shopee.com.br/70MDsDpS0Y" },
      { loja: "mercadolivre", preco: 39.90, link: "https://meli.la/2JWfwHK", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Placa adesiva para aplicação em sofás, camas e laterais de móveis",
      material: "Carpete resistente com verso autoadesivo de fixação firme",
      beneficio: "Protege sofás, camas e móveis contra arranhões enquanto oferece superfície própria para o gato."
    }
  },
  {
    id: "abacate-catnip-gatos",
    nome: "Brinquedo Abacate com Catnip Natural (Erva-de-Gato) para Gatos",
    pet: "gatos",
    categoria: "Brinquedos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820l6-mo69xuj0581tc0.webp"
    ],
    precoAntigo: 21.03,
    precoAtual: 7.99,
    nota: 4.9,
    vendas: "+10 mil vendidos",
    linkShopee: "https://s.shopee.com.br/4qHjIJDL1g",
    ofertas: [
      { loja: "shopee", preco: 7.99, link: "https://s.shopee.com.br/4qHjIJDL1g" },
      { loja: "mercadolivre", preco: 19.00, link: "https://meli.la/1MK8Hvo", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Formato compacto de abacate com base adesiva para fixar",
      material: "Suporte plástico leve com esfera de erva-de-gato (catnip) natural",
      beneficio: "Atrai e relaxa o gato, ajudando a combater o estresse e o tédio no dia a dia."
    }
  },
  {
    id: "cortador-unhas-pet-led",
    nome: "Cortador de Unhas Pet com Luz LED e Lixa para Cães e Gatos",
    pet: "geral",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134211-81z1k-melz70gvn7cy6d.webp"
    ],
    precoAntigo: 48.69,
    precoAtual: 18.99,
    nota: 4.9,
    vendas: "+10 mil vendidos",
    linkShopee: "https://s.shopee.com.br/3g5luGKElf",
    ofertas: [
      { loja: "shopee", preco: 18.99, link: "https://s.shopee.com.br/3g5luGKElf" },
      { loja: "mercadolivre", preco: 20.99, link: "https://meli.la/1L6hCaf", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Alicate ergonômico portátil com lixa acoplada",
      material: "Lâmina tipo tesoura em metal com cabo ergonômico e luz LED integrada",
      beneficio: "Ilumina a unha com LED para um corte mais seguro e preciso, com lixa para acabamento."
    }
  },
  {
    id: "lenco-umedecido-pet-50un",
    nome: "Lenço Umedecido Pet para Cães e Gatos (Pacote com 50 Unidades)",
    pet: "geral",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-81zvh-mmqekf0tyww0de.webp"
    ],
    precoAntigo: 24.98,
    precoAtual: 13.91,
    nota: 4.9,
    vendas: "+9 mil vendidos",
    linkShopee: "https://s.shopee.com.br/gSAKrftLK",
    ofertas: [
      { loja: "shopee", preco: 13.99, link: "https://s.shopee.com.br/gSAKrftLK" },
      { loja: "mercadolivre", preco: 13.91, link: "https://meli.la/2NqxkNK", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "1 pacote com 50 unidades e tampa flip-top",
      material: "Toalhas macias umedecidas para higiene pet",
      beneficio: "Limpeza rápida e prática de patinhas, pelos e focinho entre os banhos."
    }
  },
  {
    id: "kit-cata-caca-dispenser-refis",
    nome: "Kit Cata Caca Porta Saquinho com Gancho + 2 Refis para Passeio",
    pet: "caes",
    categoria: "Acessórios",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134201-23010-yzyal7c7dsmv7b.webp"
    ],
    precoAntigo: 19.78,
    precoAtual: 9.89,
    nota: 5.0,
    vendas: "+7 mil vendidos",
    linkShopee: "https://s.shopee.com.br/6An6spkj1E",
    ofertas: [
      { loja: "shopee", preco: 9.89, link: "https://s.shopee.com.br/6An6spkj1E" },
      { loja: "mercadolivre", preco: 15.94, link: "https://meli.la/16JHieR", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Porta saquinho portátil com gancho + 2 rolos refil",
      material: "Dispenser plástico leve com gancho e sacos descartáveis",
      beneficio: "Facilita o recolhimento higiênico durante os passeios com praticidade."
    }
  },
  {
    id: "tapete-gelado-refrescante-pet",
    nome: "Tapete Gelado Refrescante Térmico Impermeável Anticalor (P, M e G)",
    pet: "geral",
    categoria: "Conforto",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820ma-mv151p0wxtkz79.webp"
    ],
    precoAntigo: 70.37,
    precoAtual: 35.89,
    nota: 4.9,
    vendas: "+2 mil vendidos",
    linkShopee: "https://s.shopee.com.br/4fyJ64Ptrn",
    ofertas: [
      { loja: "shopee", preco: 35.89, link: "https://s.shopee.com.br/4fyJ64Ptrn" },
      { loja: "mercadolivre", preco: 45.00, link: "https://meli.la/1M7tsBg", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Disponível nos tamanhos P, M e G",
      material: "Colchonete térmico impermeável anticalor",
      beneficio: "Ajuda a refrescar cães e gatos nos dias quentes com superfície impermeável e prática."
    }
  },
  {
    id: "rolo-tira-pelos-reutilizavel-pet",
    nome: "Rolo Tira Pelos e Fiapos Reutilizável Lavável para Pets e Roupas",
    pet: "geral",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://http2.mlstatic.com/D_Q_NP_2X_995287-MLB118727465285_102026-E--rolo-tira-pelos-fiapos-reutilizavel-lavavel-pets-roupas.webp"
    ],
    precoAntigo: 79.90,
    precoAtual: 19.39,
    nota: 4.7,
    vendas: "+5 mil vendidos",
    ofertas: [
      { loja: "mercadolivre", preco: 19.39, link: "https://meli.la/1pRxkQh", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Compacto portátil",
      material: "Silicone adesivo lavável e corpo em ABS",
      beneficio: "Remove pelos de sofás, camas e roupas sem precisar comprar refil descartável."
    }
  },
  {
    id: "garrafa-bebedouro-portatil-caes",
    nome: "Garrafa Bebedouro Portátil Aquadog de Passeio para Cães",
    pet: "caes",
    categoria: "Acessórios",
    imagens: [
      "https://http2.mlstatic.com/D_Q_NP_2X_944287-MLA116205792285_082026-E.webp"
    ],
    precoAntigo: null,
    precoAtual: 14.87,
    nota: 4.7,
    vendas: "+100 vendidos",
    ofertas: [
      { loja: "mercadolivre", preco: 14.87, link: "https://meli.la/1VKV9CH", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Portátil para levar na mão ou mochila durante passeios",
      material: "Plástico resistente livre de BPA",
      beneficio: "Hidratação prática e sem desperdício de água durante caminhadas e viagens."
    }
  },
  {
    id: "arranhador-papelao-gatos-ondulapel",
    nome: "Arranhador de Papelão Horizontal 42×24 cm Antiestresse Ondulapel para Gatos",
    pet: "gatos",
    categoria: "Brinquedos",
    imagens: [
      "https://http2.mlstatic.com/D_Q_NP_2X_753823-MLA115157674198_082026-E.webp"
    ],
    precoAntigo: 39.90,
    precoAtual: 22.90,
    nota: 4.9,
    vendas: "+10 mil vendidos",
    ofertas: [
      { loja: "mercadolivre", preco: 22.90, link: "https://meli.la/12Q51vt", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "42 × 24 × 5 cm (formato horizontal plano)",
      material: "Papelão ondulado reforçado Ondulapel",
      beneficio: "Alivia o estresse, afia as unhas naturalmente e protege sofás, móveis e cortinas."
    }
  },
  {
    id: "brinquedo-dispenser-petiscos-caes",
    nome: "Brinquedo Interativo Dispenser Porta Petisco Patas Fiéis para Cães",
    pet: "caes",
    categoria: "Brinquedos",
    imagens: [
      "https://http2.mlstatic.com/D_Q_NP_2X_680850-MLB104794379800_012026-E--brinquedo-interativo-dispenser-porta-petisco-patas-fieis.webp"
    ],
    precoAntigo: 49.90,
    precoAtual: 28.50,
    nota: 4.6,
    vendas: "+100 vendidos",
    ofertas: [
      { loja: "mercadolivre", preco: 28.50, link: "https://meli.la/172uSrT", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Ideal para cães de porte pequeno e médio",
      material: "Polímero resistente atóxico",
      beneficio: "Estimula o raciocínio e reduz a ansiedade liberando petiscos durante a brincadeira."
    }
  },
  {
    id: "mochila-transporte-pet-panoramica",
    nome: "Mochila Transporte Pet Visão Panorâmica para Cães e Gatos",
    pet: "geral",
    categoria: "Acessórios",
    imagens: [
      "https://http2.mlstatic.com/D_Q_NP_2X_655248-MLB118561089265_102026-E--mochila-transporte-pet-visao-panoramica-cachorro-gato-animal.webp"
    ],
    precoAntigo: 75.90,
    precoAtual: 70.99,
    nota: 5.0,
    vendas: "+100 vendidos",
    ofertas: [
      { loja: "mercadolivre", preco: 70.99, link: "https://meli.la/2tvpwoY", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Para cães e gatos de pequeno porte",
      material: "Visor panorâmico em acrílico e tecido respirável",
      beneficio: "Transporte seguro, ventilado e confortável com visão panorâmica para passeios."
    }
  },
  {
    id: "maquina-tosa-pet-recarregavel",
    nome: "Máquina de Tosa para Pets Silenciosa Recarregável USB para Cães e Gatos",
    pet: "geral",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820ll-mpuk0tix5i4jc7.webp"
    ],
    precoAntigo: 139.75,
    precoAtual: 55.90,
    nota: 4.8,
    vendas: "2mil+ vendas",
    linkShopee: "https://s.shopee.com.br/2qWf7dU5oT",
    ofertas: [
      { loja: "shopee", preco: 55.90, link: "https://s.shopee.com.br/2qWf7dU5oT" },
      { loja: "mercadolivre", preco: 104.09, link: "https://meli.la/1FfJoxs", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Portátil sem fio ideal para uso doméstico",
      materialLabel: "Alimentação",
      material: "Recarregável via USB com motor silencioso para cães e gatos",
      beneficio: "Permite aparar e manter a tosa do pet em casa com menos estresse pelo baixo ruído."
    }
  },
  {
    id: "escova-removedora-pelos-autolimpante",
    nome: "Rasqueadeira Escova Autolimpante Removedora de Pelos para Cães e Gatos",
    pet: "geral",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-7r98o-lt17z2pusgu3ab.webp"
    ],
    precoAntigo: 30.95,
    precoAtual: 13.00,
    nota: 4.7,
    vendas: "280 vendas",
    linkShopee: "https://s.shopee.com.br/4fyJJ29AuP",
    ofertas: [
      { loja: "shopee", preco: 13.00, link: "https://s.shopee.com.br/4fyJJ29AuP" },
      { loja: "mercadolivre", preco: 26.50, link: "https://meli.la/1zqX4Ck", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Escova manual ergonômica para cães e gatos",
      materialLabel: "Sistema",
      material: "Cerdas finas com mecanismo retrátil autolimpante",
      beneficio: "Remove pelos mortos e soltos com facilidade e libera os pelos acumulados em um clique."
    }
  },
  {
    id: "luva-tira-pelos-silicone-pet",
    nome: "Luva Tira Pelos Silicone Massageadora para Cães e Gatos",
    pet: "geral",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134201-825am-mr4ujsrz09oi40.webp"
    ],
    precoAntigo: 29.52,
    precoAtual: 12.99,
    nota: 4.9,
    vendas: "952 vendas",
    linkShopee: "https://s.shopee.com.br/1BOR8be1sc",
    ofertas: [
      { loja: "shopee", preco: 12.99, link: "https://s.shopee.com.br/1BOR8be1sc" },
      { loja: "mercadolivre", preco: 21.90, link: "https://meli.la/1zNRvMK", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Tamanho único ajustável no punho",
      material: "Tecido respirável com pinos de silicone macio",
      beneficio: "Remove pelos soltos enquanto faz carinho e massageia o pet no banho ou a seco."
    }
  },
  {
    id: "shampoo-pet-neutro-500ml",
    nome: "Shampoo Pet 500 ml para Banho de Cães e Gatos",
    pet: "geral",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134201-8257v-msyqkx7dbmkof9.webp"
    ],
    precoAntigo: 27.00,
    precoAtual: 9.99,
    nota: 4.9,
    vendas: "60mil+ vendas",
    linkShopee: "https://s.shopee.com.br/1CTkSvKHa",
    ofertas: [
      { loja: "shopee", preco: 9.99, link: "https://s.shopee.com.br/1CTkSvKHa" },
      { loja: "mercadolivre", preco: 25.99, link: "https://meli.la/2tXT5De", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Frasco 500 ml (consulte opções no anúncio)",
      materialLabel: "Indicação",
      material: "Uso veterinário para higienização de cães e gatos",
      beneficio: "Limpeza completa dos pelos e da pele durante o banho com ótimo rendimento."
    }
  },
  {
    id: "kit-higiene-bucal-pet",
    nome: "Kit Higiene Bucal Pet Creme Dental + Escova e Dedeiras para Cães e Gatos",
    pet: "geral",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://http2.mlstatic.com/D_Q_NP_2X_638764-MLB113554183191_062026-E--kit-higiene-bucal-pet-2-dedeiras-1-gel-dental-escova-dente.webp"
    ],
    precoAntigo: 26.90,
    precoAtual: 20.29,
    nota: 4.7,
    vendas: "+5mil vendidos",
    linkShopee: "https://s.shopee.com.br/1BOR8duTcW",
    ofertas: [
      { loja: "mercadolivre", preco: 20.29, link: "https://meli.la/1zQgDvf", selo: "Envio Full" },
      { loja: "shopee", preco: 25.90, link: "https://s.shopee.com.br/1BOR8duTcW" }
    ],
    detalhes: {
      tamanho: "Kit completo com creme/gel dental, escova e dedeiras",
      materialLabel: "Indicação",
      material: "Uso bucal seguro para cães e gatos",
      beneficio: "Auxilia no controle do tártaro, placa bacteriana e mau hálito com escovação suave."
    }
  },
  {
    id: "caixa-areia-gatos-pa",
    nome: "Caixa de Areia Higiênica Grande com Borda Alta para Gatos",
    pet: "gatos",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820m0-mutchbae9n9f24.webp"
    ],
    precoAntigo: 119.57,
    precoAtual: 58.59,
    nota: 4.9,
    vendas: "2mil+ vendas",
    linkShopee: "https://s.shopee.com.br/5AuZtzsrQB",
    ofertas: [
      { loja: "shopee", preco: 58.59, link: "https://s.shopee.com.br/5AuZtzsrQB" },
      { loja: "mercadolivre", preco: 69.19, link: "https://meli.la/1ZCLwho", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Tamanho grande com borda elevada anti-respingo",
      material: "Plástico resistente fácil de lavar",
      beneficio: "Contém melhor a areia dentro da bandeja e reduz a bagunça ao redor."
    }
  },
  {
    id: "tapete-coletor-areia-gatos",
    nome: "Tapete Coletor Higiênico Impermeável de Areia para Caixa de Gatos",
    pet: "gatos",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-81z1k-mgf5deizhcefd3.webp"
    ],
    precoAntigo: 37.48,
    precoAtual: 23.99,
    nota: 4.9,
    vendas: "40mil+ vendas",
    linkShopee: "https://s.shopee.com.br/AKcg3UmOH8",
    ofertas: [
      { loja: "shopee", preco: 23.99, link: "https://s.shopee.com.br/AKcg3UmOH8" },
      { loja: "mercadolivre", preco: 27.09, link: "https://meli.la/1FPBtc7", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Tapete para colocar na saída da caixa de areia (consulte medidas no anúncio)",
      material: "EVA impermeável com textura retentora de grãos",
      beneficio: "Retém os grãos de areia das patinhas ao sair da caixa e mantém o piso mais limpo."
    }
  },
  {
    id: "tunel-dobravel-gatos",
    nome: "Túnel Dobrável Interativo para Gatos com Brinquedo",
    pet: "gatos",
    categoria: "Brinquedos",
    imagens: [
      "https://http2.mlstatic.com/D_Q_NP_2X_690125-MLA118919045799_102026-E.webp"
    ],
    precoAntigo: null,
    precoAtual: 28.20,
    nota: 4.9,
    vendas: "+10mil vendidos",
    linkShopee: "https://s.shopee.com.br/7AfeHgBEUR",
    ofertas: [
      { loja: "mercadolivre", preco: 28.20, link: "https://meli.la/1antpHD", selo: "Envio Full" },
      { loja: "shopee", preco: 30.99, link: "https://s.shopee.com.br/7AfeHgBEUR" }
    ],
    detalhes: {
      tamanho: "Estrutura dobrável leve — fácil de guardar quando não estiver em uso",
      material: "Tecido sintético resistente com aro flexível",
      beneficio: "Estimula corridas, esconderijos e o gasto diário de energia dos gatos."
    }
  },
  {
    id: "varinha-penas-guizo-gatos",
    nome: "Brinquedo Varinha Interativa com Penas e Guizo para Gatos",
    pet: "gatos",
    categoria: "Brinquedos",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134201-820mo-mnohvagjk9hge5.webp"
    ],
    precoAntigo: 19.98,
    precoAtual: 11.99,
    nota: 5.0,
    vendas: "723 vendas",
    linkShopee: "https://s.shopee.com.br/9zzpevQWB4",
    ofertas: [
      { loja: "shopee", preco: 11.99, link: "https://s.shopee.com.br/9zzpevQWB4" },
      { loja: "mercadolivre", preco: 19.00, link: "https://meli.la/1ypMRzi", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Bastão longo portátil para brincar junto com o gato",
      material: "Haste flexível com ponteira de penas e guizo",
      beneficio: "Desperta o instinto natural de caça, melhora o vínculo e combate o sedentarismo."
    }
  },
  {
    id: "pelucia-apito-caes",
    nome: "Brinquedo Pelúcia Mordedor com Apito Sonoro para Cães",
    pet: "caes",
    categoria: "Brinquedos",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134201-7rasz-malohn4yvh4346.webp"
    ],
    precoAntigo: 20.08,
    precoAtual: 14.86,
    nota: 4.9,
    vendas: "6mil+ vendas",
    linkShopee: "https://s.shopee.com.br/3B9VWN3FYX",
    ofertas: [
      { loja: "shopee", preco: 14.86, link: "https://s.shopee.com.br/3B9VWN3FYX" },
      { loja: "mercadolivre", preco: 43.55, link: "https://meli.la/2YYjrNJ", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Modelos variados de bichinhos de pelúcia (consulte variações no anúncio)",
      material: "Pelúcia macia com apito sonoro interno",
      beneficio: "Atrai a atenção do cachorro pelo som e diverte sem machucar os dentes."
    }
  },
  {
    id: "corda-mordedor-caes",
    nome: "Kit Brinquedo Mordedor Corda de Algodão para Cães",
    pet: "caes",
    categoria: "Brinquedos",
    imagens: [
      "https://down-zl-br.img.susercontent.com/cn-11134207-7ras8-mab2kgaeuo5ibb.webp"
    ],
    precoAntigo: 35.97,
    precoAtual: 25.90,
    nota: 4.9,
    vendas: "8mil+ vendas",
    linkShopee: "https://s.shopee.com.br/AUw6FqtH7R",
    ofertas: [
      { loja: "shopee", preco: 25.90, link: "https://s.shopee.com.br/AUw6FqtH7R" },
      { loja: "mercadolivre", preco: 36.90, link: "https://meli.la/2qBQfrG", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Kit com múltiplas peças de corda trançada com nós",
      material: "Corda trançada resistente para mordida e cabo de guerra",
      beneficio: "Ajuda a massagear gengivas, gastar energia e entreter cães em brincadeiras interativas."
    }
  },
  {
    id: "bolinha-cravo-interativa-caes",
    nome: "Bolinha Cravo Antiestresse Interativa para Cães",
    pet: "caes",
    categoria: "Brinquedos",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-7r98p-ll5n7z9wv58r16.webp"
    ],
    precoAntigo: null,
    precoAtual: 10.93,
    nota: 4.9,
    vendas: "3mil+ vendas",
    linkShopee: "https://s.shopee.com.br/80ElHGK30d",
    ofertas: [
      { loja: "shopee", preco: 10.93, link: "https://s.shopee.com.br/80ElHGK30d" },
      { loja: "mercadolivre", preco: 31.17, link: "https://meli.la/2tbocsm", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Formato portátil fácil de carregar na boca (consulte kit/tamanho no anúncio)",
      material: "Material flexível com cravos texturizados",
      beneficio: "Estimula a mastigação saudável, massageia a gengiva e alivia o tédio."
    }
  },
  {
    id: "tapete-lambedor-lick-mat-pet",
    nome: "Tapete de Lamber (Lick Mat) Antiestresse para Cães e Gatos",
    pet: "geral",
    categoria: "Alimentação",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-81z1k-mheit8sju13bb9.webp"
    ],
    precoAntigo: 29.83,
    precoAtual: 17.90,
    nota: 5.0,
    vendas: "6mil+ vendas",
    linkShopee: "https://s.shopee.com.br/5qAGhJsIaP",
    ofertas: [
      { loja: "shopee", preco: 17.90, link: "https://s.shopee.com.br/5qAGhJsIaP" },
      { loja: "mercadolivre", preco: 19.15, link: "https://meli.la/1aYDRw5", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Compacto lavável para patês, iogurte ou ração úmida",
      material: "Silicone flexível atóxico com textura de relevo",
      beneficio: "Acalma o pet durante o banho, corte de unhas ou dias agitados através da lambedura."
    }
  },
  {
    id: "comedouro-duplo-inox-pet",
    nome: "Comedouro e Bebedouro Duplo Inox Antiderrapante para Cães e Gatos",
    pet: "geral",
    categoria: "Alimentação",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134201-822zl-mi5luwx42l8n38.webp"
    ],
    precoAntigo: 44.86,
    precoAtual: 22.88,
    nota: 4.9,
    vendas: "3mil+ vendas",
    linkShopee: "https://s.shopee.com.br/2gDEvVLXYQ",
    ofertas: [
      { loja: "shopee", preco: 22.88, link: "https://s.shopee.com.br/2gDEvVLXYQ" },
      { loja: "mercadolivre", preco: 39.00, link: "https://meli.la/1c7oxVr", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Conjunto duplo para água e ração lado a lado",
      material: "Tigelas em aço inox removíveis com base antiderrapante",
      beneficio: "Mais higiênico, fácil de lavar e evita que o pote escorregue pelo piso."
    }
  },
  {
    id: "porta-racao-hermetico-pet",
    nome: "Pote Porta Ração Hermético com Copo Dosador para Cães e Gatos",
    pet: "geral",
    categoria: "Alimentação",
    imagens: [
      "https://http2.mlstatic.com/D_Q_NP_2X_697834-MLA117714233735_092026-E.webp"
    ],
    precoAntigo: 43.58,
    precoAtual: 22.99,
    nota: 4.7,
    vendas: "+10mil vendidos",
    linkShopee: "https://s.shopee.com.br/1BOR8kevnR",
    ofertas: [
      { loja: "mercadolivre", preco: 22.99, link: "https://meli.la/2MsuLGL", selo: "Envio Full" },
      { loja: "shopee", preco: 33.90, link: "https://s.shopee.com.br/1BOR8kevnR" }
    ],
    detalhes: {
      tamanho: "Capacidade aproximada de 2 a 2,5 litros (consulte anúncio)",
      material: "Plástico resistente com vedação hermética e bico dosador",
      beneficio: "Conserva a ração sempre crocante e protegida contra umidade e formigas."
    }
  },
  {
    id: "manta-cobertor-microfibra-pet",
    nome: "Manta Cobertor Microfibra Soft Quentinha para Cães e Gatos",
    pet: "geral",
    categoria: "Conforto",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-81z1k-mg51ru63hs79a8.webp"
    ],
    precoAntigo: 29.94,
    precoAtual: 19.76,
    nota: 4.9,
    vendas: "10mil+ vendas",
    linkShopee: "https://s.shopee.com.br/8AYBTcRTvT",
    ofertas: [
      { loja: "shopee", preco: 19.76, link: "https://s.shopee.com.br/8AYBTcRTvT" },
      { loja: "mercadolivre", preco: 27.35, link: "https://meli.la/1YXXM5W", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Ideal para caminha, sofá ou caixa de transporte (consulte medidas no anúncio)",
      material: "Microfibra soft macia lavável",
      beneficio: "Mantém o pet aquecido nos dias frios e ajuda a proteger sofás e camas de pelos."
    }
  },
  {
    id: "escada-pet-3-degraus",
    nome: "Escada Pet 3 Degraus para Cães e Gatos Subirem na Cama ou Sofá",
    pet: "geral",
    categoria: "Conforto",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820mh-mo8z7ktsazus91.webp"
    ],
    precoAntigo: 139.47,
    precoAtual: 53.00,
    nota: 4.9,
    vendas: "5mil+ vendas",
    linkShopee: "https://s.shopee.com.br/20xY8KIoIl",
    ofertas: [
      { loja: "shopee", preco: 53.00, link: "https://s.shopee.com.br/20xY8KIoIl" },
      { loja: "mercadolivre", preco: 119.90, link: "https://meli.la/1iEL1KX" }
    ],
    detalhes: {
      tamanho: "3 degraus para alcançar sofá ou cama com segurança",
      material: "Estrutura leve com capa removível (consulte detalhes no anúncio)",
      beneficio: "Protege a coluna e as articulações de raças pequenas, filhotes e pets idosos."
    }
  },
  {
    id: "rede-janela-ventosa-gatos",
    nome: "Rede Cama Suspensa de Janela com Ventosas para Gatos",
    pet: "gatos",
    categoria: "Conforto",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134201-820ls-mr47ozv52k909a.webp"
    ],
    precoAntigo: 69.44,
    precoAtual: 29.86,
    nota: 4.7,
    vendas: "7mil+ vendas",
    linkShopee: "https://s.shopee.com.br/4fyJJELrH3",
    ofertas: [
      { loja: "shopee", preco: 29.86, link: "https://s.shopee.com.br/4fyJJELrH3" },
      { loja: "mercadolivre", preco: 39.90, link: "https://meli.la/1rK8ENG", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Instalação prática direta em vidros limpos e lisos",
      material: "Estrutura com ventosas reforçadas e tecido lavável",
      beneficio: "Cria um cantinho elevado ao sol para o gato observar a vista sem ocupar espaço no chão."
    }
  },
  {
    id: "guia-retratil-5m-caes",
    nome: "Guia Retrátil Automática 5 Metros com Trava para Cães e Gatos",
    pet: "caes",
    categoria: "Acessórios",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-7r98o-m8504rpg4kr5e0.webp"
    ],
    precoAntigo: 60.68,
    precoAtual: 16.99,
    nota: 4.9,
    vendas: "1mil+ vendas",
    linkShopee: "https://s.shopee.com.br/50b9hqXrBV",
    ofertas: [
      { loja: "shopee", preco: 16.99, link: "https://s.shopee.com.br/50b9hqXrBV" },
      { loja: "mercadolivre", preco: 29.90, link: "https://meli.la/13vsu51", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Comprimento de até 5 metros com botão de trava rápida",
      material: "Carcaça anatômica com fita retrátil e mosquetão giratório",
      beneficio: "Dá mais liberdade controlada ao pet durante os passeios com frenagem rápida no polegar."
    }
  },
  {
    id: "capa-protetora-banco-carro-pet",
    nome: "Capa Protetora Impermeável para Banco Traseiro de Carro Pet",
    pet: "caes",
    categoria: "Acessórios",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820lq-mr0a9wmervuu83.webp"
    ],
    precoAntigo: 99.93,
    precoAtual: 29.98,
    nota: 4.9,
    vendas: "2mil+ vendas",
    linkShopee: "https://s.shopee.com.br/80ElHMVEeZ",
    ofertas: [
      { loja: "shopee", preco: 29.98, link: "https://s.shopee.com.br/80ElHMVEeZ" },
      { loja: "mercadolivre", preco: 114.93, link: "https://meli.la/2BieDr5", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Universal para banco traseiro com alças nos encostos de cabeça",
      material: "Tecido impermeável lavável com passagem para cinto de segurança",
      beneficio: "Protege o estofado do carro contra pelos, arranhões, barro e líquidos em viagens."
    }
  }
];
