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
  },
  {
    id: "pente-metalico-tira-nos-pet",
    nome: "Escova Pente Metálico Desembolador Tira Nós para Cães e Gatos",
    pet: "geral",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820l4-mtxph6j8qy9v8f.webp"
    ],
    precoAntigo: 56.10,
    precoAtual: 17.39,
    nota: 4.9,
    vendas: "799 vendas",
    linkShopee: "https://s.shopee.com.br/4Vet9dyMNa",
    ofertas: [
      { loja: "shopee", preco: 17.39, link: "https://s.shopee.com.br/4Vet9dyMNa" },
      { loja: "mercadolivre", preco: 21.84, link: "https://meli.la/23k8bBt", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Pente manual prático para pelos médios e longos",
      material: "Dentes metálicos resistentes para desembaraço",
      beneficio: "Remove nós e subpelos com suavidade sem machucar a pele do pet."
    }
  },
  {
    id: "limpa-lagrimas-pet-olhos",
    nome: "Loção Limpa Lágrimas 100 ml para Cães e Gatos Pet Clean",
    pet: "geral",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820lf-mt6tfbd9yio6ec.webp"
    ],
    precoAntigo: 19.83,
    precoAtual: 13.88,
    nota: 4.9,
    vendas: "1mil+ vendas",
    linkShopee: "https://s.shopee.com.br/80ElK529b0",
    ofertas: [
      { loja: "shopee", preco: 13.88, link: "https://s.shopee.com.br/80ElK529b0" },
      { loja: "mercadolivre", preco: 20.05, link: "https://meli.la/1QCqiKe", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Frasco 100 ml",
      materialLabel: "Indicação",
      material: "Higienização suave ao redor dos olhos para cães e gatos",
      beneficio: "Auxilia na limpeza diária da região ocular e ajuda a suavizar manchas de lágrima."
    }
  },
  {
    id: "perfume-colonia-pet-cheirinho",
    nome: "Perfume Colônia Pet 120 ml Cheirinho de Banho",
    pet: "geral",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134201-7reon-m90jetxns97568.webp"
    ],
    precoAntigo: 21.65,
    precoAtual: 12.99,
    nota: 4.9,
    vendas: "4mil+ vendas",
    linkShopee: "https://s.shopee.com.br/5fqqXnXRnz",
    ofertas: [
      { loja: "shopee", preco: 12.99, link: "https://s.shopee.com.br/5fqqXnXRnz" },
      { loja: "mercadolivre", preco: 44.60, link: "https://meli.la/1z7QxLP", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Frasco spray 120 ml",
      materialLabel: "Indicação",
      material: "Colônia formulada para uso em cães e gatos",
      beneficio: "Prolonga a sensação de banho tomado com fragrância agradável e delicada."
    }
  },
  {
    id: "eliminador-odores-pet-xixi",
    nome: "Eliminador de Odores Pet Concentrado Tira Cheiro de Xixi",
    pet: "geral",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820lm-mo9w59wup1xj7a.webp"
    ],
    precoAntigo: 40.16,
    precoAtual: 28.11,
    nota: 4.9,
    vendas: "40mil+ vendas",
    linkShopee: "https://s.shopee.com.br/9fMzJ9ZPEU",
    ofertas: [
      { loja: "shopee", preco: 28.11, link: "https://s.shopee.com.br/9fMzJ9ZPEU" },
      { loja: "mercadolivre", preco: 45.26, link: "https://meli.la/1sXCTzY", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "500 ml a 1 L (conforme opção escolhida no anúncio)",
      materialLabel: "Ação",
      material: "Neutralizador de odores orgânicos e higienizador de ambientes pet",
      beneficio: "Elimina o odor forte de urina e ajuda a evitar que o pet volte a demarcar o local."
    }
  },
  {
    id: "toalha-magica-superabsorvente-pet",
    nome: "Toalha Mágica PVA Superabsorvente Secagem Rápida para Pets",
    pet: "geral",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820lw-mooo08d0iiv71f.webp"
    ],
    precoAntigo: 49.98,
    precoAtual: 26.99,
    nota: 4.9,
    vendas: "469 vendas",
    linkShopee: "https://s.shopee.com.br/5VXQLX63ip",
    ofertas: [
      { loja: "shopee", preco: 26.99, link: "https://s.shopee.com.br/5VXQLX63ip" },
      { loja: "mercadolivre", preco: 41.33, link: "https://meli.la/2nhiP6o" }
    ],
    detalhes: {
      tamanho: "Formato amplo dobrável reutilizável",
      material: "Material sintético PVA de altíssima absorção",
      beneficio: "Retira o excesso de água dos pelos rapidamente após o banho ou passeio na chuva."
    }
  },
  {
    id: "limpador-patas-copo-silicone-caes",
    nome: "Copo Limpador Lava Patas Portátil de Silicone para Cães",
    pet: "caes",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://http2.mlstatic.com/D_Q_NP_2X_709073-MLB119058903291_102026-E.webp"
    ],
    precoAntigo: null,
    precoAtual: 19.69,
    nota: 4.8,
    vendas: "+1000 vendidos",
    linkShopee: "https://s.shopee.com.br/4fyJM0ZyQS",
    ofertas: [
      { loja: "mercadolivre", preco: 19.69, link: "https://meli.la/1bZCyFD", selo: "Envio Full" },
      { loja: "shopee", preco: 23.88, link: "https://s.shopee.com.br/4fyJM0ZyQS" }
    ],
    detalhes: {
      tamanho: "Copo portátil fácil de levar na bolsa ou deixar na porta",
      material: "Corpo rígido com escova interna removível de cerdas de silicone macias",
      beneficio: "Lava rapidamente lama e sujeira das patinhas após o passeio antes de entrar em casa."
    }
  },
  {
    id: "educador-sanitario-xixi-pode-nao-pode",
    nome: "Kit Educador Sanitário Pet Xixi Pode e Não Pode",
    pet: "caes",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://http2.mlstatic.com/D_Q_NP_2X_922306-MLB110351299138_052026-E.webp"
    ],
    precoAntigo: null,
    precoAtual: 19.90,
    nota: 4.0,
    vendas: "+1000 vendidos",
    linkShopee: "https://s.shopee.com.br/2BGyNQ1E8e",
    ofertas: [
      { loja: "mercadolivre", preco: 19.90, link: "https://meli.la/1ujvuG1", selo: "Envio Full" },
      { loja: "shopee", preco: 21.90, link: "https://s.shopee.com.br/2BGyNQ1E8e" }
    ],
    detalhes: {
      tamanho: "Kit com frasco atrativo + frasco repelente olfativo",
      materialLabel: "Uso",
      material: "Auxiliar de adestramento sanitário para cães",
      beneficio: "Ajuda a orientar onde o cachorro deve e onde não deve fazer xixi no dia a dia."
    }
  },
  {
    id: "fralda-higienica-descartavel-caes",
    nome: "Fralda Higiênica Descartável para Cães (Pacote 12 Unidades)",
    pet: "caes",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820mb-mszspy8cgt8n88.webp"
    ],
    precoAntigo: null,
    precoAtual: 36.90,
    nota: 4.9,
    vendas: "5mil+ vendas",
    linkShopee: "https://s.shopee.com.br/8pnsJfouSj",
    ofertas: [
      { loja: "shopee", preco: 36.90, link: "https://s.shopee.com.br/8pnsJfouSj" },
      { loja: "mercadolivre", preco: 51.20, link: "https://meli.la/1qNUjbd", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Opções para macho/fêmea e portes P, M, G e GG (consulte o anúncio)",
      material: "Camada absorvente com fita ajustável",
      beneficio: "Proteção prática para cães idosos, em recuperação, cio ou viagens."
    }
  },
  {
    id: "coleira-antipulgas-caes-gatos",
    nome: "Coleira Antipulgas e Anticarrapatos para Cães e Gatos",
    pet: "geral",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134201-7rbkx-lq22tpnq1js601.webp"
    ],
    precoAntigo: 45.10,
    precoAtual: 22.10,
    nota: 4.9,
    vendas: "20mil+ vendas",
    linkShopee: "https://s.shopee.com.br/1BORBchp8G",
    ofertas: [
      { loja: "shopee", preco: 22.10, link: "https://s.shopee.com.br/1BORBchp8G" },
      { loja: "mercadolivre", preco: 27.99, link: "https://meli.la/1PA3smT", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Ajustável (recorte o excesso conforme o pescoço do pet)",
      materialLabel: "Indicação",
      material: "Uso tópico veterinário antiparasitário",
      beneficio: "Ajuda na proteção contínua contra pulgas e carrapatos no dia a dia."
    }
  },
  {
    id: "areia-higienica-gatos",
    nome: "Areia Higiênica Biodegradável para Gatos 4 kg Controle de Odor",
    pet: "gatos",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-7r98o-may91d9hzth519.webp"
    ],
    precoAntigo: 59.55,
    precoAtual: 39.90,
    nota: 4.9,
    vendas: "80mil+ vendas",
    linkShopee: "https://s.shopee.com.br/5VXQLaivSM",
    ofertas: [
      { loja: "shopee", preco: 39.90, link: "https://s.shopee.com.br/5VXQLaivSM" },
      { loja: "mercadolivre", preco: 49.89, link: "https://meli.la/2i221Y7", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Pacote de 4 kg",
      material: "Fórmula biodegradável formadora de torrão firme",
      beneficio: "Facilita a remoção diária da caixa e reduz odores sem levantar poeira."
    }
  },
  {
    id: "comedouro-automatico-dispenser-pet",
    nome: "Comedouro e Bebedouro Automático Dispenser por Gravidade Pet",
    pet: "geral",
    categoria: "Alimentação",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820m9-mplnmfxw4ni979.webp"
    ],
    precoAntigo: 199.97,
    precoAtual: 59.99,
    nota: 4.8,
    vendas: "4mil+ vendas",
    linkShopee: "https://s.shopee.com.br/4B22l913zD",
    ofertas: [
      { loja: "shopee", preco: 59.99, link: "https://s.shopee.com.br/4B22l913zD" },
      { loja: "mercadolivre", preco: 71.90, link: "https://meli.la/1FzjDh4", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Reservatório de grande capacidade (consulte litros no anúncio)",
      material: "Plástico resistente lavável com reposição por gravidade",
      beneficio: "Mantém água e ração disponíveis automaticamente ao longo do dia sem energia elétrica."
    }
  },
  {
    id: "tigela-dobravel-silicone-passeio-pet",
    nome: "Tigela Pote Comedouro Dobrável de Silicone para Passeio",
    pet: "caes",
    categoria: "Alimentação",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820m0-mtad5pymvq4g7f.webp"
    ],
    precoAntigo: 21.50,
    precoAtual: 12.90,
    nota: 5.0,
    vendas: "236 vendas",
    linkShopee: "https://s.shopee.com.br/7fbuvc4fRu",
    ofertas: [
      { loja: "shopee", preco: 12.90, link: "https://s.shopee.com.br/7fbuvc4fRu" },
      { loja: "mercadolivre", preco: 19.00, link: "https://meli.la/1nGL3bE", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Compacta retrátil quando fechada para levar no bolso ou mochila",
      material: "Silicone flexível lavável",
      beneficio: "Prática para oferecer água e ração durante caminhadas, parques e viagens."
    }
  },
  {
    id: "petisco-bifinho-biscoito-caes",
    nome: "Petisco Bifinho Sabor Carne para Cães (Pote 1 kg)",
    pet: "caes",
    categoria: "Alimentação",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820m0-mmrxikf2ae4n22.webp"
    ],
    precoAntigo: 39.99,
    precoAtual: 27.99,
    nota: 4.9,
    vendas: "1mil+ vendas",
    linkShopee: "https://s.shopee.com.br/AKcg6WC2uA",
    ofertas: [
      { loja: "shopee", preco: 27.99, link: "https://s.shopee.com.br/AKcg6WC2uA" },
      { loja: "mercadolivre", preco: 49.90, link: "https://meli.la/1rLndVv", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Embalagem econômica 1 kg",
      materialLabel: "Sabor",
      material: "Bifinho macio sabor carne para cães",
      beneficio: "Ideal como recompensa em treinos de adestramento e agrado diário."
    }
  },
  {
    id: "petisco-cremoso-gatos",
    nome: "Petisco Snack Cremoso Tipo Sachê para Gatos",
    pet: "gatos",
    categoria: "Alimentação",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820mb-mmaqdsi36ghwa5.webp"
    ],
    precoAntigo: 35.40,
    precoAtual: 12.39,
    nota: 5.0,
    vendas: "10mil+ vendas",
    linkShopee: "https://s.shopee.com.br/8KrbiqWvah",
    ofertas: [
      { loja: "shopee", preco: 12.39, link: "https://s.shopee.com.br/8KrbiqWvah" },
      { loja: "mercadolivre", preco: 127.00, link: "https://meli.la/2Qbmfwq", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Consulte quantidade de sachês e sabores disponíveis em cada anúncio",
      materialLabel: "Textura",
      material: "Creme úmido altamente palatável para gatos",
      beneficio: "Ajuda na hidratação extra, interação direta e administração de medicamentos."
    }
  },
  {
    id: "tapete-silicone-comedouro-pet",
    nome: "Tapete de Silicone Impermeável para Comedouro Pet",
    pet: "geral",
    categoria: "Alimentação",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134201-7rav2-mayhlzyivlur61.webp"
    ],
    precoAntigo: null,
    precoAtual: 24.99,
    nota: 4.9,
    vendas: "1mil+ vendas",
    linkShopee: "https://s.shopee.com.br/2gDEyR5dA4",
    ofertas: [
      { loja: "shopee", preco: 24.99, link: "https://s.shopee.com.br/2gDEyR5dA4" },
      { loja: "mercadolivre", preco: 39.90, link: "https://meli.la/15uE5Yo", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Espaço para duas tigelas (consulte medidas no anúncio)",
      material: "Silicone flexível antiderrapante e impermeável",
      beneficio: "Protege o piso contra respingos de água e grãos de ração espalhados."
    }
  },
  {
    id: "cama-toca-iglu-pet",
    nome: "Cama Toca Iglu 2 em 1 Quentinha para Cães Pequenos e Gatos",
    pet: "geral",
    categoria: "Conforto",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820ll-mw3o7upgy5fm3e.webp"
    ],
    precoAntigo: 59.52,
    precoAtual: 36.90,
    nota: 4.9,
    vendas: "20mil+ vendas",
    linkShopee: "https://s.shopee.com.br/5AuZx4Q6TN",
    ofertas: [
      { loja: "shopee", preco: 36.90, link: "https://s.shopee.com.br/5AuZx4Q6TN" },
      { loja: "mercadolivre", preco: 71.99, link: "https://meli.la/2TidiHG", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Disponível nos tamanhos P, M e G (conforme anúncio)",
      material: "Tecido macio acolchoado estilo toca fechada",
      beneficio: "Oferece sensação de abrigo, privacidade e aquecimento para cães pequenos e gatos."
    }
  },
  {
    id: "colchonete-impermeavel-caes",
    nome: "Colchonete Cama Pet Impermeável Lavável para Cães",
    pet: "caes",
    categoria: "Conforto",
    imagens: [
      "https://http2.mlstatic.com/D_Q_NP_2X_676813-MLA115729986199_082026-E.webp"
    ],
    precoAntigo: 59.90,
    precoAtual: 37.90,
    nota: 4.7,
    vendas: "+100 vendidos",
    linkShopee: "https://s.shopee.com.br/3VmLy0o7GG",
    ofertas: [
      { loja: "mercadolivre", preco: 37.90, link: "https://meli.la/1ZXeLnf", selo: "Envio Full" },
      { loja: "shopee", preco: 49.99, link: "https://s.shopee.com.br/3VmLy0o7GG" }
    ],
    detalhes: {
      tamanho: "Colchonete plano para cães (consulte medidas no anúncio)",
      material: "Revestimento impermeável de fácil limpeza",
      beneficio: "Mais resistência contra umidade e praticidade na higienização diária."
    }
  },
  {
    id: "casinha-plastica-caes",
    nome: "Casinha Plástica Desmontável Resistente para Cães",
    pet: "caes",
    categoria: "Conforto",
    imagens: [
      "https://http2.mlstatic.com/D_Q_NP_2X_784205-MLA111119146607_052026-E.webp"
    ],
    precoAntigo: null,
    precoAtual: 78.00,
    nota: 4.7,
    vendas: "+1000 vendidos",
    linkShopee: "https://s.shopee.com.br/5fqqXzszwR",
    ofertas: [
      { loja: "mercadolivre", preco: 78.00, link: "https://meli.la/1KNrsur", selo: "Envio Full" },
      { loja: "shopee", preco: 94.10, link: "https://s.shopee.com.br/5fqqXzszwR" }
    ],
    detalhes: {
      tamanho: "Consulte numeração/porte (N2 a N6 conforme loja)",
      material: "Polipropileno rígido desmontável e lavável",
      beneficio: "Protege contra sol, vento e chuva leve em áreas internas ou externas cobertas."
    }
  },
  {
    id: "caixa-transporte-pet-rigida",
    nome: "Caixa de Transporte Rígida Ventilada para Cães Pequenos e Gatos",
    pet: "geral",
    categoria: "Acessórios",
    imagens: [
      "https://http2.mlstatic.com/D_Q_NP_2X_605359-MLA111881312828_062026-E.webp"
    ],
    precoAntigo: null,
    precoAtual: 36.90,
    nota: 4.8,
    vendas: "+1000 vendidos",
    linkShopee: "https://s.shopee.com.br/5qAGkLhwK8",
    ofertas: [
      { loja: "mercadolivre", preco: 36.90, link: "https://meli.la/1MTYY1o", selo: "Envio Full" },
      { loja: "shopee", preco: 39.98, link: "https://s.shopee.com.br/5qAGkLhwK8" }
    ],
    detalhes: {
      tamanho: "Para cães pequenos e gatos (consulte numeração no anúncio)",
      material: "Estrutura rígida com grade de ventilação e trava frontal",
      beneficio: "Transporte seguro e estável em idas ao veterinário, banho e tosa ou viagens."
    }
  },
  {
    id: "bolsa-transporte-pet-ombro",
    nome: "Bolsa de Ombro Transversal para Transporte de Cães Pequenos e Gatos",
    pet: "geral",
    categoria: "Acessórios",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134201-7rd42-m6tw8w4qtmzea1.webp"
    ],
    precoAntigo: 99.38,
    precoAtual: 33.79,
    nota: 4.9,
    vendas: "2mil+ vendas",
    linkShopee: "https://s.shopee.com.br/9Kk9MzsoAt",
    ofertas: [
      { loja: "shopee", preco: 33.79, link: "https://s.shopee.com.br/9Kk9MzsoAt" },
      { loja: "mercadolivre", preco: 99.00, link: "https://meli.la/22aXHWj", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Modelo transversal ajustável para cães pequenos e gatos",
      material: "Tecido leve respirável com alça de ombro confortável",
      beneficio: "Permite carregar o pet junto ao corpo em passeios e deslocamentos com as mãos livres."
    }
  },
  {
    id: "cinto-seguranca-carro-caes",
    nome: "Cinto de Segurança Veicular Ajustável para Cães",
    pet: "caes",
    categoria: "Acessórios",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820mf-mtc5btnqr7cza6.webp"
    ],
    precoAntigo: 19.96,
    precoAtual: 9.98,
    nota: 4.8,
    vendas: "309 vendas",
    linkShopee: "https://s.shopee.com.br/1gKiEuYqlV",
    ofertas: [
      { loja: "shopee", preco: 9.98, link: "https://s.shopee.com.br/1gKiEuYqlV" },
      { loja: "mercadolivre", preco: 19.99, link: "https://meli.la/23FYuwy", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Comprimento ajustável compatível com encaixe padrão de cinto automotivo",
      material: "Fita de nylon resistente com mosquetão metálico para peitoral",
      beneficio: "Mantém o cachorro preso ao peitoral com segurança durante viagens de carro."
    }
  },
  {
    id: "coleira-identificacao-plaquinha-pet",
    nome: "Coleira Ajustável com Plaquinha de Identificação Pet",
    pet: "geral",
    categoria: "Acessórios",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-7r98o-m1jeillccxqp82.webp"
    ],
    precoAntigo: 25.07,
    precoAtual: 15.29,
    nota: 5.0,
    vendas: "70mil+ vendas",
    linkShopee: "https://s.shopee.com.br/1151RgkBgj",
    ofertas: [
      { loja: "shopee", preco: 15.29, link: "https://s.shopee.com.br/1151RgkBgj" },
      { loja: "mercadolivre", preco: 35.21, link: "https://meli.la/1YmGCPg" }
    ],
    detalhes: {
      tamanho: "Regulável para pescoço de cães pequenos e gatos",
      material: "Cordão/fita leve com plaquinha de identificação",
      beneficio: "Facilita a identificação rápida do pet em caso de fuga ou passeio."
    }
  },
  {
    id: "peitoral-h-antifuga-gatos",
    nome: "Peitoral H Antifuga Ajustável com Guia para Passeio de Gatos",
    pet: "gatos",
    categoria: "Acessórios",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820le-mth696663w8x9a.webp"
    ],
    precoAntigo: null,
    precoAtual: 14.90,
    nota: 4.9,
    vendas: "1mil+ vendas",
    linkShopee: "https://s.shopee.com.br/70MEaifME2",
    ofertas: [
      { loja: "shopee", preco: 14.90, link: "https://s.shopee.com.br/70MEaifME2" },
      { loja: "mercadolivre", preco: 25.90, link: "https://meli.la/1qHF8M8", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Regulagem dupla no pescoço e tórax com guia inclusa",
      material: "Fita leve ajustável própria para anatomia felina",
      beneficio: "Dá firmeza sem apertar o pescoço para passeios seguros com gatos."
    }
  },
  {
    id: "meia-antiderrapante-caes",
    nome: "Kit 4 Meias Pet Antiderrapantes para Cães e Gatos",
    pet: "caes",
    categoria: "Acessórios",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820m6-mv95c6mnz7k388.webp"
    ],
    precoAntigo: 59.60,
    precoAtual: 14.90,
    nota: 4.8,
    vendas: "379 vendas",
    linkShopee: "https://s.shopee.com.br/2LaP2AaJh1",
    ofertas: [
      { loja: "shopee", preco: 14.90, link: "https://s.shopee.com.br/2LaP2AaJh1" },
      { loja: "mercadolivre", preco: 19.99, link: "https://meli.la/2skRGTW", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Kit com 4 unidades (2 pares) em portes variados (consulte medidas no anúncio)",
      material: "Malha confortável com solado emborrachado antiderrapante",
      beneficio: "Evita escorregões em pisos lisos e protege patinhas e móveis."
    }
  },
  {
    id: "capa-chuva-impermeavel-caes",
    nome: "Capa de Chuva Pet Impermeável com Capuz para Cães",
    pet: "caes",
    categoria: "Acessórios",
    imagens: [
      "https://down-bs-br.img.susercontent.com/cn-11134207-7ras8-mdebdtw6ngrg4f.webp"
    ],
    precoAntigo: null,
    precoAtual: 15.90,
    nota: 4.9,
    vendas: "4mil+ vendas",
    linkShopee: "https://s.shopee.com.br/1151RisakF",
    ofertas: [
      { loja: "shopee", preco: 15.90, link: "https://s.shopee.com.br/1151RisakF" },
      { loja: "mercadolivre", preco: 78.00, link: "https://meli.la/24QB487", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Tamanhos para portes pequeno, médio e grande (consulte tabela no anúncio)",
      material: "Tecido impermeável leve com capuz protetor",
      beneficio: "Mantém o pelo do cachorro seco nos passeios em dias chuvosos."
    }
  },
  {
    id: "roupinha-moletom-inverno-pet",
    nome: "Roupinha Moletom Pet Quentinha de Inverno para Cães e Gatos",
    pet: "geral",
    categoria: "Conforto",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-7r98o-mdn8vnsy95tlad.webp"
    ],
    precoAntigo: 29.90,
    precoAtual: 26.91,
    nota: 4.9,
    vendas: "6mil+ vendas",
    linkShopee: "https://s.shopee.com.br/2gDFQmz27t",
    ofertas: [
      { loja: "shopee", preco: 26.91, link: "https://s.shopee.com.br/2gDFQmz27t" },
      { loja: "mercadolivre", preco: 49.90, link: "https://meli.la/1W2wF6A" }
    ],
    detalhes: {
      tamanho: "Numerações variadas para porte pequeno e médio (consulte medidas no anúncio)",
      material: "Tecido moletom macio e térmico",
      beneficio: "Protege do frio com caimento confortável para passeios e sonecas em casa."
    }
  },
  {
    id: "portao-grade-protecao-caes",
    nome: "Portão Grade de Proteção Ajustável para Cães",
    pet: "caes",
    categoria: "Acessórios",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-81zu5-mkm9xwuasge941.webp"
    ],
    precoAntigo: 85.32,
    precoAtual: 52.90,
    nota: 4.7,
    vendas: "30mil+ vendas",
    linkShopee: "https://s.shopee.com.br/3VmMQK9TMB",
    ofertas: [
      { loja: "shopee", preco: 52.90, link: "https://s.shopee.com.br/3VmMQK9TMB" },
      { loja: "mercadolivre", preco: 68.89, link: "https://meli.la/23VvAnL" }
    ],
    detalhes: {
      tamanho: "Largura ajustável para portas e passagens (consulte vão compatível no anúncio)",
      material: "Estrutura resistente de fácil instalação",
      beneficio: "Delimita cômodos e escadas com segurança para evitar acessos indesejados."
    }
  },
  {
    id: "kit-lacinhos-gravatas-pet",
    nome: "Kit Lacinhos Pet Shop Banho e Tosa Sortidos",
    pet: "caes",
    categoria: "Acessórios",
    imagens: [
      "https://http2.mlstatic.com/D_Q_NP_2X_706936-MLA107603982733_022026-E.webp"
    ],
    precoAntigo: null,
    precoAtual: 27.90,
    nota: 4.9,
    vendas: "+500 vendidos",
    linkShopee: "https://s.shopee.com.br/4B23DZoWn8",
    ofertas: [
      { loja: "mercadolivre", preco: 27.90, link: "https://meli.la/2JGvsjY", selo: "Envio Full" },
      { loja: "shopee", preco: 34.90, link: "https://s.shopee.com.br/4B23DZoWn8" }
    ],
    detalhes: {
      tamanho: "Kit econômico com múltiplas unidades sortidas (50 ou mais)",
      material: "Fita de cetim com elástico macio próprio para pelos",
      beneficio: "Deixa o pet arrumado após o banho em casa ou no atendimento de pet shop."
    }
  },
  {
    id: "tapete-olfativo-caes",
    nome: "Tapete Olfativo Interativo de Enriquecimento Ambiental para Pets",
    pet: "caes",
    categoria: "Brinquedos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820l4-msbx30ggs0zrbf.webp"
    ],
    precoAntigo: 60.00,
    precoAtual: 54.00,
    nota: 5.0,
    vendas: "957 vendas",
    linkShopee: "https://s.shopee.com.br/6fjOCAsD4c",
    ofertas: [
      { loja: "shopee", preco: 54.00, link: "https://s.shopee.com.br/6fjOCAsD4c" },
      { loja: "mercadolivre", preco: 68.37, link: "https://meli.la/1jdirEu", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Tapete flexível com bolsos e tiras para esconder grãos de ração ou petiscos",
      material: "Tecido macio lavável",
      beneficio: "Estimula o faro natural, desacelera a alimentação e reduz o estresse e ansiedade."
    }
  },
  {
    id: "mordedor-osso-resistente-caes",
    nome: "Brinquedo Mordedor Osso Resistente Saúde Dental para Cães",
    pet: "caes",
    categoria: "Brinquedos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-7r98o-m6tfqzgswz7462.webp"
    ],
    precoAntigo: 49.95,
    precoAtual: 19.98,
    nota: 4.8,
    vendas: "20mil+ vendas",
    linkShopee: "https://s.shopee.com.br/3qPCoyFmbB",
    ofertas: [
      { loja: "shopee", preco: 19.98, link: "https://s.shopee.com.br/3qPCoyFmbB" },
      { loja: "mercadolivre", preco: 73.29, link: "https://meli.la/1j9qab9", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Formato anatômico para mastigação segura (consulte porte no anúncio)",
      material: "Material resistente atóxico de alta durabilidade",
      beneficio: "Satisfaz a necessidade natural de roer e ajuda a poupar móveis e sapatos."
    }
  },
  {
    id: "frisbee-disco-silicone-caes",
    nome: "Disco Frisbee Flexível de Silicone/Borracha para Cães",
    pet: "caes",
    categoria: "Brinquedos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-7r98o-lzcd06b4idd126.webp"
    ],
    precoAntigo: null,
    precoAtual: 13.59,
    nota: 4.7,
    vendas: "1mil+ vendas",
    linkShopee: "https://s.shopee.com.br/9AQjAm95h5",
    ofertas: [
      { loja: "shopee", preco: 13.59, link: "https://s.shopee.com.br/9AQjAm95h5" },
      { loja: "mercadolivre", preco: 50.89, link: "https://meli.la/2Qve958", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Disco leve para arremesso ao ar livre",
      material: "Material flexível que não machuca a boca ao apanhar no ar",
      beneficio: "Promove exercício físico intenso e diversão em parques, quintais e praias."
    }
  },
  {
    id: "galinha-gritona-latex-caes",
    nome: "Brinquedo Galinha Frango Gritão com Som para Cães",
    pet: "caes",
    categoria: "Brinquedos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820m2-mtvltl6w4w75a3.webp"
    ],
    precoAntigo: 13.92,
    precoAtual: 10.58,
    nota: 4.9,
    vendas: "3mil+ vendas",
    linkShopee: "https://s.shopee.com.br/4qHk0qG35g",
    ofertas: [
      { loja: "shopee", preco: 10.58, link: "https://s.shopee.com.br/4qHk0qG35g" },
      { loja: "mercadolivre", preco: 19.00, link: "https://meli.la/17yP6dq", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Clássico brinquedo sonoro para filhotes e adultos",
      material: "Borracha/látex flexível com berrador interno",
      beneficio: "Emite som divertido ao apertar, estimulando a brincadeira e interação."
    }
  },
  {
    id: "torre-trilho-bolinhas-gatos",
    nome: "Torre Circuito Trilho Interativo com Bolinhas Giratórias para Gatos",
    pet: "gatos",
    categoria: "Brinquedos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/cn-11134207-7ras8-mcixd4gt00lcca.webp"
    ],
    precoAntigo: 59.29,
    precoAtual: 24.90,
    nota: 4.9,
    vendas: "9mil+ vendas",
    linkShopee: "https://s.shopee.com.br/7VIVBkJ1m9",
    ofertas: [
      { loja: "shopee", preco: 24.90, link: "https://s.shopee.com.br/7VIVBkJ1m9" },
      { loja: "mercadolivre", preco: 32.99, link: "https://meli.la/2B99LRy", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Torre em andares empilháveis com bolinhas presas no trilho",
      material: "Plástico resistente leve",
      beneficio: "Desperta a curiosidade dos gatos mesmo quando brincam sozinhos em casa."
    }
  },
  {
    id: "ponteiro-laser-usb-gatos",
    nome: "Ponteiro Laser USB Recarregável Interativo para Gatos",
    pet: "gatos",
    categoria: "Brinquedos",
    imagens: [
      "https://http2.mlstatic.com/D_Q_NP_2X_997648-MLM116462133700_092026-E.webp"
    ],
    precoAntigo: 43.55,
    precoAtual: 20.86,
    nota: 4.7,
    vendas: "+25 vendidos",
    linkShopee: "https://s.shopee.com.br/1BORe6uKxF",
    ofertas: [
      { loja: "mercadolivre", preco: 20.86, link: "https://meli.la/28gGJdf" },
      { loja: "shopee", preco: 32.99, link: "https://s.shopee.com.br/1BORe6uKxF" }
    ],
    detalhes: {
      tamanho: "Caneta compacta portátil recarregável via USB",
      material: "Corpo metálico leve com bateria interna recarregável",
      beneficio: "Estimula corridas rápidas e gasto de energia diário dos gatos sem gastar pilhas."
    }
  },
  {
    id: "peixe-eletrico-catnip-gatos",
    nome: "Brinquedo Peixe Elétrico Recarregável Interativo para Gatos",
    pet: "gatos",
    categoria: "Brinquedos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-825ba-mgbemqnmaayz3e.webp"
    ],
    precoAntigo: 79.92,
    precoAtual: 19.98,
    nota: 4.8,
    vendas: "2mil+ vendas",
    linkShopee: "https://s.shopee.com.br/2VtpEqdWOh",
    ofertas: [
      { loja: "shopee", preco: 19.98, link: "https://s.shopee.com.br/2VtpEqdWOh" },
      { loja: "mercadolivre", preco: 23.45, link: "https://meli.la/1PHHK8u", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Formato realista de peixe para abraçar e morder",
      material: "Tecido macio com mecanismo elétrico recarregável via USB",
      beneficio: "Simula movimento natural ao toque para divertir gatos e estimular o gasto de energia."
    }
  },
  {
    id: "kit-ratinhos-pelucia-gatos",
    nome: "Kit Ratinhos de Pelúcia Interativos para Gatos",
    pet: "gatos",
    categoria: "Brinquedos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-7rd57-lvm93pza9t6x76.webp"
    ],
    precoAntigo: 28.10,
    precoAtual: 16.30,
    nota: 5.0,
    vendas: "49 vendas",
    linkShopee: "https://s.shopee.com.br/9Kk9NPe2kh",
    ofertas: [
      { loja: "shopee", preco: 16.30, link: "https://s.shopee.com.br/9Kk9NPe2kh" },
      { loja: "mercadolivre", preco: 35.99, link: "https://meli.la/1JA7AqV" }
    ],
    detalhes: {
      tamanho: "Kit com múltiplos ratinhos leves para arremesso",
      material: "Pelúcia leve com textura atrativa para mordidas e caçadas",
      beneficio: "Desperta o instinto natural de perseguição e mantém o gato entretido dentro de casa."
    }
  },
  {
    id: "tesoura-tosa-ponta-arredondada-pet",
    nome: "Tesoura de Tosa Pet Ponta Arredondada em Aço Inox para Cães e Gatos",
    pet: "geral",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/cn-11134207-820l4-mv8s1a0d2qkhd8.webp"
    ],
    precoAntigo: 70.37,
    precoAtual: 38.00,
    nota: 5.0,
    vendas: "90 vendas",
    linkShopee: "https://s.shopee.com.br/W8krBOjWT",
    ofertas: [
      { loja: "shopee", preco: 38.00, link: "https://s.shopee.com.br/W8krBOjWT" },
      { loja: "mercadolivre", preco: 80.01, link: "https://meli.la/2gkmDSJ" }
    ],
    detalhes: {
      tamanho: "Ponta arredondada segura para áreas sensíveis (rosto, orelhas e patinhas)",
      material: "Lâminas em aço inoxidável",
      beneficio: "Permite aparar pelos ao redor dos olhos e patas em casa com muito mais segurança."
    }
  },
  {
    id: "desembaracador-pelos-pet",
    nome: "Fluido Desembaraçador de Pelos Hydra Pet Society para Cães e Gatos",
    pet: "geral",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://http2.mlstatic.com/D_Q_NP_2X_764329-MLA79452056010_102024-E.webp"
    ],
    precoAntigo: 69.95,
    precoAtual: 54.31,
    nota: 4.8,
    vendas: "+10mil vendidos",
    linkShopee: "https://s.shopee.com.br/5VXQoPvpBk",
    ofertas: [
      { loja: "mercadolivre", preco: 54.31, link: "https://meli.la/1gPPK7d", selo: "Envio Full" },
      { loja: "shopee", preco: 55.77, link: "https://s.shopee.com.br/5VXQoPvpBk" }
    ],
    detalhes: {
      tamanho: "Frasco spray 240 ml",
      materialLabel: "Linha",
      material: "Hydra Pet Society com fragrância suave profissional",
      beneficio: "Facilita a escovação diária, ajuda a desfazer nós sem quebrar os fios e dá brilho à pelagem."
    }
  },
  {
    id: "hidratante-patinhas-focinho-pet",
    nome: "Hidratante Protetor para Patinhas e Focinho de Cães e Gatos",
    pet: "geral",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134201-820lq-mqxhxdrftsed09.webp"
    ],
    precoAntigo: 23.87,
    precoAtual: 15.99,
    nota: 4.9,
    vendas: "10mil+ vendas",
    linkShopee: "https://s.shopee.com.br/9zzqAgwIAy",
    ofertas: [
      { loja: "shopee", preco: 15.99, link: "https://s.shopee.com.br/9zzqAgwIAy" },
      { loja: "mercadolivre", preco: 17.95, link: "https://meli.la/1a5XZz8", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Embalagem prática portátil para uso diário",
      materialLabel: "Indicação",
      material: "Creme/bálsamo hidratante de rápida absorção para uso veterinário",
      beneficio: "Hidrata coxins ressecados e protege contra rachaduras causadas por piso quente ou frio."
    }
  },
  {
    id: "escova-secadora-pet-2em1",
    nome: "Escova Secadora Pet 2 em 1 Silenciosa para Cães e Gatos",
    pet: "geral",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-824h7-mprsov15ob9nb3.webp"
    ],
    precoAntigo: 109.78,
    precoAtual: 55.99,
    nota: 4.8,
    vendas: "10mil+ vendas",
    linkShopee: "https://s.shopee.com.br/60ThPLT7QO",
    ofertas: [
      { loja: "shopee", preco: 55.99, link: "https://s.shopee.com.br/60ThPLT7QO" },
      { loja: "mercadolivre", preco: 65.20, link: "https://meli.la/2K3sJBe", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Escova elétrica portátil (consulte voltagem 110V/220V no anúncio)",
      material: "Pinos flexíveis combinados com fluxo de ar quente controlado e baixo ruído",
      beneficio: "Seca e desembaraça os pelos ao mesmo tempo após o banho com mais agilidade."
    }
  },
  {
    id: "tapete-higienico-biosec-60x55-50un",
    nome: "Tapete Higiênico Biosec para Cachorro 50 Unidades 60×55 cm com Gel Absorvente",
    pet: "caes",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://http2.mlstatic.com/D_Q_NP_971200-MLA114202177794_082026-F.webp"
    ],
    precoAntigo: 78.90,
    precoAtual: 44.69,
    nota: 4.5,
    vendas: "+100mil vendidos",
    ofertas: [
      { loja: "mercadolivre", preco: 44.69, link: "https://meli.la/2pGmG6n", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Pacote com 50 unidades — 60 × 55 cm",
      material: "Gel absorvente com fitas adesivas, atrativo canino e borda absorvente (Biosec)",
      beneficio: "Retém xixi com controle antiodor e evita vazamentos com ótima relação custo-benefício."
    }
  },
  {
    id: "bravecto-antipulgas-4-5-10kg",
    nome: "Bravecto Antipulgas e Carrapatos MSD para Cães de 4,5 a 10 kg",
    pet: "caes",
    categoria: "Higiene & Pelos",
    imagens: [
      "img/bravecto-antipulgas-4-5-10kg.png"
    ],
    precoAntigo: 238.40,
    precoAtual: 136.42,
    nota: 4.9,
    vendas: "+100mil vendidos",
    ofertas: [
      { loja: "mercadolivre", preco: 136.42, link: "https://meli.la/2fpdCMQ", selo: "Envio Full" }
    ],
    detalhes: {
      tamanhoLabel: "Indicação",
      tamanho: "Para cães de 4,5 a 10 kg (1 comprimido mastigável de 250 mg — dose única)",
      materialLabel: "Proteção",
      material: "Fluralaner 250 mg (MSD Saúde Animal) — até 12 semanas de proteção",
      beneficio: "Elimina e previne pulgas e carrapatos por até 3 meses com administração oral prática."
    }
  },
  {
    id: "kit-20-whiskas-carne-molho-gatos",
    nome: "Kit 20 Sachês Whiskas Premium Carne ao Molho para Gato Adulto (85g)",
    pet: "gatos",
    categoria: "Alimentação",
    imagens: [
      "https://http2.mlstatic.com/D_Q_NP_684780-MLA118487055202_102026-F.webp"
    ],
    precoAntigo: 78.90,
    precoAtual: 55.90,
    nota: 4.9,
    vendas: "+50mil vendidos",
    ofertas: [
      { loja: "mercadolivre", preco: 55.90, link: "https://meli.la/1zxYYUN", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Caixa com 20 sachês de 85g cada (Leve 20, Pague 16)",
      materialLabel: "Sabor",
      material: "Ração úmida Premium Carne ao Molho para gatos adultos (1+ anos)",
      beneficio: "Refeição completa e suculenta que ajuda na hidratação diária dos gatos."
    }
  },
  {
    id: "kit-10-cobertor-manta-pet-microfibra-90x110",
    nome: "Cobertor Manta Pet de Microfibra 90 × 110 cm (Kit 10 Unidades)",
    pet: "geral",
    categoria: "Conforto",
    imagens: [
      "https://http2.mlstatic.com/D_Q_NP_889217-MLB82994081898_032025-F-cobertor-manta-pet-de-microfibra-90-x-110cm--kit-10un.webp"
    ],
    precoAntigo: null,
    precoAtual: 219.00,
    nota: 4.6,
    vendas: "+1000 vendidos",
    ofertas: [
      { loja: "mercadolivre", preco: 219.00, link: "https://meli.la/197Pwcc", selo: "Frete Grátis" }
    ],
    detalhes: {
      tamanho: "Kit com 10 mantas de 90 × 110 cm cada",
      material: "Microfibra macia e quentinha para cães e gatos",
      beneficio: "Kit econômico com 10 unidades ideais para forrar camas, sofás, casinhas ou uso em pet shop."
    }
  },
  {
    id: "suplemento-colageno-procart-flex-40caps",
    nome: "Suplemento Colágeno Cães e Gatos Procart Flex UC-II (40 Cápsulas)",
    pet: "geral",
    categoria: "Alimentação",
    imagens: [
      "https://http2.mlstatic.com/D_Q_NP_644955-MLA99926994421_112025-F.webp"
    ],
    precoAntigo: null,
    precoAtual: 195.50,
    nota: 4.9,
    vendas: "+10mil vendidos",
    ofertas: [
      { loja: "mercadolivre", preco: 195.50, link: "https://meli.la/2fhjbsR", selo: "Envio Full" }
    ],
    detalhes: {
      tamanho: "Caixa com 40 cápsulas moles saborosas",
      materialLabel: "Fórmula",
      material: "Suplemento alimentar com colágeno UC-II (Agener União Saúde Animal)",
      beneficio: "Auxilia na saúde das articulações e mobilidade de cães e gatos."
    }
  },
  {
    id: "cama-pet-grande-ortopedica-91x68",
    nome: "Cama Pet Grande Ortopédica Impermeável Lavável para Cães (91 × 68 cm)",
    pet: "caes",
    categoria: "Conforto",
    imagens: [
      "https://http2.mlstatic.com/D_Q_NP_791446-MLB119416365508_112026-F-cama-pet-grande-ortopedica-impermeavel-lavavel-p-cao-91x68.webp"
    ],
    precoAntigo: 409.00,
    precoAtual: 249.00,
    nota: null,
    vendas: "+100 vendidos",
    ofertas: [
      { loja: "mercadolivre", preco: 249.00, link: "https://meli.la/2W4vrw6", selo: "Frete Grátis" }
    ],
    detalhes: {
      tamanho: "Tamanho grande — 91 × 68 cm com bordas laterais de apoio",
      material: "Espuma ortopédica com revestimento impermeável e capa lavável",
      beneficio: "Oferece apoio confortável para as articulações de cães médios e grandes com fácil limpeza."
    }
  },
  {
    id: "escova-banho-silicone-dispenser-pet",
    nome: "Escova de Banho Pet Silicone com Dispenser de Shampoo",
    pet: "geral",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820m7-mt9wzjus0cn75f.webp"
    ],
    precoAntigo: 30.22,
    precoAtual: 13.90,
    nota: 4.9,
    vendas: "2mil+ vendas",
    linkShopee: "https://s.shopee.com.br/4LLUGQ5Q7F",
    ofertas: [
      { loja: "shopee", preco: 13.90, link: "https://s.shopee.com.br/4LLUGQ5Q7F" }
    ],
    detalhes: {
      tamanho: "Compacta ergonômica",
      material: "Silicone macio",
      beneficio: "Dispenser integrado de shampoo com cerdas que massageiam durante o banho."
    }
  },
  {
    id: "kit-2-tapetes-higienicos-lavaveis-pet",
    nome: "Kit 2 Tapetes Higiênicos Laváveis Super Absorção (200 Lavagens)",
    pet: "caes",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820lr-mofdi8nk2e4g1d.webp"
    ],
    precoAntigo: 79.95,
    precoAtual: 15.99,
    nota: 4.8,
    vendas: "20mil+ vendas",
    linkShopee: "https://s.shopee.com.br/3VmNHC0qiA",
    ofertas: [
      { loja: "shopee", preco: 15.99, link: "https://s.shopee.com.br/3VmNHC0qiA" }
    ],
    detalhes: {
      tamanho: "Kit com 2 unidades",
      material: "Tecido absorvente lavável",
      beneficio: "Reutilizável por até 200 lavagens com alta absorção e economia."
    }
  },
  {
    id: "pente-fino-antipulgas-aco-inox-pet",
    nome: "Pente Fino Antipulgas, Carrapatos e Remoção de Pelos Mortos",
    pet: "geral",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-81z1k-mg70rmwhatc703.webp"
    ],
    precoAntigo: 20.00,
    precoAtual: 10.00,
    nota: 4.9,
    vendas: "6mil+ vendas",
    linkShopee: "https://s.shopee.com.br/50bB3w00hv",
    ofertas: [
      { loja: "shopee", preco: 10.00, link: "https://s.shopee.com.br/50bB3w00hv" }
    ],
    detalhes: {
      tamanho: "Compacto (modelo GA-298)",
      material: "Aço inox e plástico",
      beneficio: "Dentes finos que removem pulgas, carrapatos, remelas e pelos mortos."
    }
  },
  {
    id: "solucao-limpa-ouvidos-oto-farmos-100ml",
    nome: "Solução Otológica Limpa Orelhas e Ouvidos Oto Farmos 100 ml",
    pet: "geral",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134201-820m1-mng3no7ai9s23a.webp"
    ],
    precoAntigo: 29.90,
    precoAtual: 26.91,
    nota: 4.9,
    vendas: "201 vendas",
    linkShopee: "https://s.shopee.com.br/2LaPt73k8n",
    ofertas: [
      { loja: "shopee", preco: 26.91, link: "https://s.shopee.com.br/2LaPt73k8n" }
    ],
    detalhes: {
      tamanho: "Frasco 100 ml",
      material: "Solução otológica veterinária",
      beneficio: "Higieniza o canal auditivo removendo cera, sujeira e mau odor."
    }
  },
  {
    id: "kit-2-sabonetes-matacura-antipulgas-80g",
    nome: "Kit 2 Sabonetes Matacura Sarnicida e Antipulgas 80 g",
    pet: "caes",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820mf-mujw0d7pnvgi67.webp"
    ],
    precoAntigo: 22.90,
    precoAtual: 18.09,
    nota: 4.9,
    vendas: "2mil+ vendas",
    linkShopee: "https://s.shopee.com.br/8VB3EWIFSw",
    ofertas: [
      { loja: "shopee", preco: 18.09, link: "https://s.shopee.com.br/8VB3EWIFSw" }
    ],
    detalhes: {
      tamanho: "2 unidades de 80 g",
      material: "Sabonete sarnicida e antipulgas",
      beneficio: "Auxilia no combate a pulgas, carrapatos e sarna em cães adultos."
    }
  },
  {
    id: "pa-cata-caca-dobravel-dispenser-pet",
    nome: "Pá Cata Caca Dobrável Coletor de Fezes com Dispenser",
    pet: "geral",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820lw-ms9b24n6cava94.webp"
    ],
    precoAntigo: 60.33,
    precoAtual: 34.99,
    nota: 4.9,
    vendas: "354 vendas",
    linkShopee: "https://s.shopee.com.br/9pgQp2tPsT",
    ofertas: [
      { loja: "shopee", preco: 34.99, link: "https://s.shopee.com.br/9pgQp2tPsT" }
    ],
    detalhes: {
      tamanho: "Cabo longo dobrável",
      material: "Plástico resistente",
      beneficio: "Coleta higiênica sem contato manual com dispenser de saquinho acoplado."
    }
  },
  {
    id: "kit-filtros-carvao-fonte-bebedouro-gatos",
    nome: "Kit Filtros Refil Carvão Ativado para Fonte Bebedouro Newpet",
    pet: "gatos",
    categoria: "Alimentação",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134201-7rdw5-lxjkf13xkehy02.webp"
    ],
    precoAntigo: 58.45,
    precoAtual: 30.98,
    nota: 5.0,
    vendas: "7mil+ vendas",
    linkShopee: "https://s.shopee.com.br/BVvJLB8iS",
    ofertas: [
      { loja: "shopee", preco: 30.98, link: "https://s.shopee.com.br/BVvJLB8iS" }
    ],
    detalhes: {
      tamanho: "Opções de kit com 6, 12 ou 18 unidades",
      material: "Carvão ativado e resina filtrante",
      beneficio: "Mantém a água da fonte limpa, livre de pelos e impurezas."
    }
  },
  {
    id: "comedouro-elevado-aluminio-antiformiga-pet",
    nome: "Comedouro Elevado Alumínio Antiformiga Tigela Suspensa",
    pet: "geral",
    categoria: "Alimentação",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820l6-mqw1v9hrru2t39.webp"
    ],
    precoAntigo: 57.90,
    precoAtual: 23.16,
    nota: 4.8,
    vendas: "1mil+ vendas",
    linkShopee: "https://s.shopee.com.br/5LE1SxJRNo",
    ofertas: [
      { loja: "shopee", preco: 23.16, link: "https://s.shopee.com.br/5LE1SxJRNo" }
    ],
    detalhes: {
      tamanho: "Tamanhos Pequeno, Médio e Grande",
      material: "Alumínio e plástico resistente",
      beneficio: "Borda antiformiga e altura elevada para melhor postura ao comer."
    }
  },
  {
    id: "balanca-colher-digital-dosadora-racao-pet",
    nome: "Balança Colher Digital Dosadora de Ração com Visor LCD",
    pet: "geral",
    categoria: "Alimentação",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820lq-mvn098mnovepa2.webp"
    ],
    precoAntigo: 91.09,
    precoAtual: 40.99,
    nota: 4.8,
    vendas: "1mil+ vendas",
    linkShopee: "https://s.shopee.com.br/2BGzhAmHr9",
    ofertas: [
      { loja: "shopee", preco: 40.99, link: "https://s.shopee.com.br/2BGzhAmHr9" }
    ],
    detalhes: {
      tamanho: "Colher dosadora portátil",
      material: "Plástico ABS com visor LCD",
      beneficio: "Mede porções exatas de ração em gramas para controle alimentar."
    }
  },
  {
    id: "petisco-palito-dental-snacks-caes-50g",
    nome: "Petisco Palito Flexível Dental Snacks para Cães 50 g",
    pet: "caes",
    categoria: "Alimentação",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-7r98o-m83f1rmotd6951.webp"
    ],
    precoAntigo: 11.87,
    precoAtual: 8.90,
    nota: 4.8,
    vendas: "1mil+ vendas",
    linkShopee: "https://s.shopee.com.br/9V3aQh14tc",
    ofertas: [
      { loja: "shopee", preco: 8.90, link: "https://s.shopee.com.br/9V3aQh14tc" }
    ],
    detalhes: {
      tamanho: "Pacote 50 g",
      material: "Petisco mastigável dental",
      beneficio: "Auxilia na higiene bucal e redução do tártaro enquanto recompensa o cão."
    }
  },
  {
    id: "graminha-natural-gatos-kit-3",
    nome: "Graminha para Gatos Mister Grama Natural (Kit c/ 3)",
    pet: "gatos",
    categoria: "Alimentação",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820l9-mrivyywgrtvqef.webp"
    ],
    precoAntigo: 75.60,
    precoAtual: 30.24,
    nota: 4.9,
    vendas: "1mil+ vendas",
    linkShopee: "https://s.shopee.com.br/8Krd2bQmt5",
    ofertas: [
      { loja: "shopee", preco: 30.24, link: "https://s.shopee.com.br/8Krd2bQmt5" }
    ],
    detalhes: {
      tamanho: "Kit com 3 potes",
      material: "Sementes e substrato 100% natural",
      beneficio: "Auxilia na digestão e ajuda a eliminar bolas de pelo naturalmente."
    }
  },
  {
    id: "racao-kin-premium-gatos-castrados-10kg",
    nome: "Ração Kin Premium Gatos Castrados 10,1 kg Ômega 3 e 6",
    pet: "gatos",
    categoria: "Alimentação",
    imagens: [
      "https://down-zl-br.img.susercontent.com/br-11134207-820lq-msfwupz1jj0k3e.webp"
    ],
    precoAntigo: 138.76,
    precoAtual: 67.99,
    nota: 4.9,
    vendas: "992 vendas",
    linkShopee: "https://s.shopee.com.br/3qPDgNghqv",
    ofertas: [
      { loja: "shopee", preco: 67.99, link: "https://s.shopee.com.br/3qPDgNghqv" }
    ],
    detalhes: {
      tamanho: "Saco 10,1 kg",
      material: "Ração seca Premium (28% proteína)",
      beneficio: "Nutrição balanceada para gatos castrados com ômega 3 e 6."
    }
  },
  {
    id: "tabuleiro-quebra-cabeca-interativo-caes",
    nome: "Tabuleiro Quebra-Cabeça Interativo Porta Petisco para Cães",
    pet: "caes",
    categoria: "Brinquedos",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134201-7rd5w-lva9cd6dqxf6b1.webp"
    ],
    precoAntigo: 49.85,
    precoAtual: 47.36,
    nota: 4.9,
    vendas: "282 vendas",
    linkShopee: "https://s.shopee.com.br/7AffeYSK74",
    ofertas: [
      { loja: "shopee", preco: 47.36, link: "https://s.shopee.com.br/7AffeYSK74" }
    ],
    detalhes: {
      tamanho: "Tabuleiro com compartimentos",
      material: "Plástico resistente atóxico",
      beneficio: "Estimula o raciocínio, reduz ansiedade e desacelera a alimentação."
    }
  },
  {
    id: "mordedor-recheavel-corujinha-pet-games",
    nome: "Mordedor Recheável Corujinha Pet Games Ultra Resistente",
    pet: "caes",
    categoria: "Brinquedos",
    imagens: [
      "https://down-zl-br.img.susercontent.com/sg-11134201-8261m-mkcoe6rqx0qoe5.webp"
    ],
    precoAntigo: 31.10,
    precoAtual: 27.99,
    nota: 4.9,
    vendas: "1mil+ vendas",
    linkShopee: "https://s.shopee.com.br/5VXRfXcCSA",
    ofertas: [
      { loja: "shopee", preco: 27.99, link: "https://s.shopee.com.br/5VXRfXcCSA" }
    ],
    detalhes: {
      tamanho: "Mordedor recheável",
      material: "Borracha termoplástica ultra resistente",
      beneficio: "Permite rechear com petiscos ou pastas para enriquecimento ambiental."
    }
  },
  {
    id: "bola-interativa-luz-led-apito-pet",
    nome: "Bola Interativa com Luz LED e Apito 7,5 cm para Cães e Gatos",
    pet: "geral",
    categoria: "Brinquedos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/97175afd358cda788074326f7b5d9b42.webp"
    ],
    precoAntigo: 13.33,
    precoAtual: 12.00,
    nota: 4.9,
    vendas: "7mil+ vendas",
    linkShopee: "https://s.shopee.com.br/8Krd2nZ09V",
    ofertas: [
      { loja: "shopee", preco: 12.00, link: "https://s.shopee.com.br/8Krd2nZ09V" }
    ],
    detalhes: {
      tamanho: "7,5 cm de diâmetro",
      material: "TPR flexível com módulo LED",
      beneficio: "Acende luzes ao quicar e emite apito para brincadeiras diurnas e noturnas."
    }
  },
  {
    id: "catnip-liquido-spray-mypetone-120ml",
    nome: "Catnip Líquido Spray Erva-do-Gato Mypetone 120 ml",
    pet: "gatos",
    categoria: "Brinquedos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-7ra2z-mbibpnzes9i41e.webp"
    ],
    precoAntigo: 19.74,
    precoAtual: 15.99,
    nota: 4.6,
    vendas: "1mil+ vendas",
    linkShopee: "https://s.shopee.com.br/30q6h39lDf",
    ofertas: [
      { loja: "shopee", preco: 15.99, link: "https://s.shopee.com.br/30q6h39lDf" }
    ],
    detalhes: {
      tamanho: "Frasco spray 120 ml",
      material: "Extrato natural líquido de erva-do-gato",
      beneficio: "Atrai o gato para arranhadores, caminhas e brinquedos sem fazer sujeira."
    }
  },
  {
    id: "arranhador-sisal-bolinha-interativo-gatos",
    nome: "Arranhador Brinquedo Interativo com Bolinha e Sisal Reforçado",
    pet: "gatos",
    categoria: "Brinquedos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820lv-mriqkuh0r1fq30.webp"
    ],
    precoAntigo: 40.00,
    precoAtual: 19.60,
    nota: 4.9,
    vendas: "1mil+ vendas",
    linkShopee: "https://s.shopee.com.br/7AffelNU7m",
    ofertas: [
      { loja: "shopee", preco: 19.60, link: "https://s.shopee.com.br/7AffelNU7m" }
    ],
    detalhes: {
      tamanho: "Base compacta com esfera",
      material: "Corda de sisal natural e base firme",
      beneficio: "Combina superfície de arranhar com bolinha giratória interativa."
    }
  },
  {
    id: "lancador-bolinhas-pompons-gatos",
    nome: "Lançador de Bolinhas Pistola com Pompons para Gatos",
    pet: "gatos",
    categoria: "Brinquedos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-82266-mhgs18bqdvr46e.webp"
    ],
    precoAntigo: 30.00,
    precoAtual: 15.90,
    nota: 4.8,
    vendas: "5mil+ vendas",
    linkShopee: "https://s.shopee.com.br/1gKj6iKjuf",
    ofertas: [
      { loja: "shopee", preco: 15.90, link: "https://s.shopee.com.br/1gKj6iKjuf" }
    ],
    detalhes: {
      tamanho: "Lançador portátil com pompons macios",
      material: "Plástico ABS e pompons de pelúcia",
      beneficio: "Estimula o instinto de caça e exercício físico com disparos seguros."
    }
  },
  {
    id: "rede-suspensa-cadeira-almofada-gatos",
    nome: "Rede Suspensa de Cadeira para Gatos com Almofada",
    pet: "gatos",
    categoria: "Conforto",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820lw-mrhljlxy0lqf69.webp"
    ],
    precoAntigo: 27.68,
    precoAtual: 17.99,
    nota: 4.9,
    vendas: "273 vendas",
    linkShopee: "https://s.shopee.com.br/3VmNI8qDNe",
    ofertas: [
      { loja: "shopee", preco: 17.99, link: "https://s.shopee.com.br/3VmNI8qDNe" }
    ],
    detalhes: {
      tamanho: "Encaixe ajustável em cadeiras",
      material: "Tecido macio com tiras de fixação",
      beneficio: "Cria um refúgio suspenso aconchegante aproveitando cadeiras da casa."
    }
  },
  {
    id: "protetor-impermeavel-sofa-cama-pet",
    nome: "Protetor Impermeável de Assento Sofá e Cama Pet Matelado",
    pet: "geral",
    categoria: "Conforto",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820lz-mndbs2yuk075f4.webp"
    ],
    precoAntigo: 69.86,
    precoAtual: 48.90,
    nota: 4.7,
    vendas: "2mil+ vendas",
    linkShopee: "https://s.shopee.com.br/7Afff85KGY",
    ofertas: [
      { loja: "shopee", preco: 48.90, link: "https://s.shopee.com.br/7Afff85KGY" }
    ],
    detalhes: {
      tamanho: "Peseira protetora para sofá ou cama",
      material: "Tecido matelado impermeável",
      beneficio: "Protege sofás e camas contra pelos, arranhões e líquidos."
    }
  },
  {
    id: "cercado-dobravel-portatil-pet",
    nome: "Cercado Pet Dobrável Portátil para Cães e Gatos",
    pet: "geral",
    categoria: "Conforto",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820l5-mud5smeqobur9f.webp"
    ],
    precoAntigo: 192.29,
    precoAtual: 99.99,
    nota: 5.0,
    vendas: "736 vendas",
    linkShopee: "https://s.shopee.com.br/6fjP4B3IGA",
    ofertas: [
      { loja: "shopee", preco: 99.99, link: "https://s.shopee.com.br/6fjP4B3IGA" }
    ],
    detalhes: {
      tamanho: "Vários tamanhos (dobrável)",
      material: "Tecido Oxford e tela respirável",
      beneficio: "Espaço seguro portátil para descanso, filhotes, pós-operatório e viagens."
    }
  },
  {
    id: "cama-suspensa-elevada-aco-tela-pet",
    nome: "Cama Pet Suspensa Elevada Antiumidade Aço e Tela Respirável",
    pet: "geral",
    categoria: "Conforto",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-8257y-mr0duo4q8jrg62.webp"
    ],
    precoAntigo: 258.48,
    precoAtual: 69.79,
    nota: 4.9,
    vendas: "2mil+ vendas",
    linkShopee: "https://s.shopee.com.br/7VIW3n6tvv",
    ofertas: [
      { loja: "shopee", preco: 69.79, link: "https://s.shopee.com.br/7VIW3n6tvv" }
    ],
    detalhes: {
      tamanho: "Tamanho Grande",
      material: "Estrutura em aço e tela respirável lavável",
      beneficio: "Isola o pet da umidade e do piso frio ou quente com ventilação contínua."
    }
  },
  {
    id: "cadeirinha-assento-carro-pet",
    nome: "Cadeirinha Assento de Carro Transporte Seguro Pet",
    pet: "geral",
    categoria: "Conforto",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-7r98o-lucm7jpmsf4kc6.webp"
    ],
    precoAntigo: 99.78,
    precoAtual: 44.90,
    nota: 5.0,
    vendas: "10mil+ vendas",
    linkShopee: "https://s.shopee.com.br/4fyKge3Lzz",
    ofertas: [
      { loja: "shopee", preco: 44.90, link: "https://s.shopee.com.br/4fyKge3Lzz" }
    ],
    detalhes: {
      tamanho: "Assento individual para banco automotivo",
      material: "Tecido estruturado com alças de fixação",
      beneficio: "Proporciona passeios de carro mais confortáveis, estáveis e seguros."
    }
  },
  {
    id: "cabana-barraca-tenda-toca-pet",
    nome: "Cabana Barraca Tenda Toca Pet para Cães e Gatos",
    pet: "geral",
    categoria: "Conforto",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-81z1k-mhceudzbbqx301.webp"
    ],
    precoAntigo: 64.50,
    precoAtual: 39.99,
    nota: 4.9,
    vendas: "10mil+ vendas",
    linkShopee: "https://s.shopee.com.br/qlc7f38Ej",
    ofertas: [
      { loja: "shopee", preco: 39.99, link: "https://s.shopee.com.br/qlc7f38Ej" }
    ],
    detalhes: {
      tamanho: "Cabana aconchegante para pequeno e médio porte",
      material: "Tecido macio com estrutura leve",
      beneficio: "Oferece privacidade, conforto térmico e sensação de proteção ao pet."
    }
  },
  {
    id: "coleira-luminosa-led-usb-pet",
    nome: "Coleira Luminosa LED USB Recarregável para Passeio Noturno",
    pet: "geral",
    categoria: "Acessórios",
    imagens: [
      "https://down-bs-br.img.susercontent.com/84441cf81aa513114cf68bf37911bced.webp"
    ],
    precoAntigo: 42.00,
    precoAtual: 23.10,
    nota: 5.0,
    vendas: "478 vendas",
    linkShopee: "https://s.shopee.com.br/7Kz5rfTu2z",
    ofertas: [
      { loja: "shopee", preco: 23.10, link: "https://s.shopee.com.br/7Kz5rfTu2z" }
    ],
    detalhes: {
      tamanho: "Ajustável",
      material: "Nylon com fita LED recarregável via USB",
      beneficio: "Aumenta a visibilidade e segurança do pet em passeios noturnos."
    }
  },
  {
    id: "peitoral-antipuxao-refletivo-guia-caes",
    nome: "Peitoral Antipuxão Refletivo Ajustável com Guia para Cães",
    pet: "caes",
    categoria: "Acessórios",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820ld-mnkeo5mna1a874.webp"
    ],
    precoAntigo: 159.07,
    precoAtual: 69.99,
    nota: 5.0,
    vendas: "852 vendas",
    linkShopee: "https://s.shopee.com.br/W8ljAN5gl",
    ofertas: [
      { loja: "shopee", preco: 69.99, link: "https://s.shopee.com.br/W8ljAN5gl" }
    ],
    detalhes: {
      tamanho: "Ajustável com guia inclusa",
      material: "Tecido respirável com faixas refletivas",
      beneficio: "Distribui a tração sem sufocar o pescoço e melhora o controle no passeio."
    }
  },
  {
    id: "protetor-orelha-calmante-antirruido-caes",
    nome: "Protetor de Orelha Calmante Antirruído para Cães",
    pet: "caes",
    categoria: "Acessórios",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-824gm-mdzqzv4b6txgcd.webp"
    ],
    precoAntigo: 54.27,
    precoAtual: 37.99,
    nota: 4.8,
    vendas: "10mil+ vendas",
    linkShopee: "https://s.shopee.com.br/20xZVyu6r9",
    ofertas: [
      { loja: "shopee", preco: 37.99, link: "https://s.shopee.com.br/20xZVyu6r9" }
    ],
    detalhes: {
      tamanho: "Ajustável",
      material: "Tecido elástico macio acústico",
      beneficio: "Ajuda a acalmar cães durante fogos, tempestades, banho e secador."
    }
  },
  {
    id: "kit-5-bandanas-lenco-moda-pet",
    nome: "Kit 5 Bandanas Lenço Moda Pet Premium",
    pet: "caes",
    categoria: "Acessórios",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-8257z-mqypzw9e80sse9.webp"
    ],
    precoAntigo: 24.10,
    precoAtual: 21.69,
    nota: 4.9,
    vendas: "686 vendas",
    linkShopee: "https://s.shopee.com.br/4B2465ZpYG",
    ofertas: [
      { loja: "shopee", preco: 21.69, link: "https://s.shopee.com.br/4B2465ZpYG" }
    ],
    detalhes: {
      tamanho: "Kit com 5 unidades",
      material: "Tecido leve estampado",
      beneficio: "Visual estiloso e confortável para o dia a dia e pós-banho."
    }
  },
  {
    id: "kit-4-botinhas-silicone-patas-caes",
    nome: "Kit 4 Botinhas de Silicone Protetoras de Patas à Prova d'Água",
    pet: "caes",
    categoria: "Acessórios",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-7rbk0-lkxz3cyspg4wc3.webp"
    ],
    precoAntigo: 26.13,
    precoAtual: 22.99,
    nota: 4.8,
    vendas: "7mil+ vendas",
    linkShopee: "https://s.shopee.com.br/5qAI5DNTB1",
    ofertas: [
      { loja: "shopee", preco: 22.99, link: "https://s.shopee.com.br/5qAI5DNTB1" }
    ],
    detalhes: {
      tamanho: "Kit com 4 botinhas",
      material: "Borracha de silicone impermeável com velcro",
      beneficio: "Protege as patinhas contra asfalto quente, chuva, lama e sujeira."
    }
  },
  {
    id: "colete-salva-vidas-reflexivo-caes",
    nome: "Colete Salva-Vidas Reflexivo para Cães Natação Segura",
    pet: "caes",
    categoria: "Acessórios",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-824jl-me05xkoofhtz5e.webp"
    ],
    precoAntigo: 195.75,
    precoAtual: 46.98,
    nota: 4.9,
    vendas: "1mil+ vendas",
    linkShopee: "https://s.shopee.com.br/2gDGJTBA9Q",
    ofertas: [
      { loja: "shopee", preco: 46.98, link: "https://s.shopee.com.br/2gDGJTBA9Q" }
    ],
    detalhes: {
      tamanho: "Tamanhos para cães pequenos a grandes",
      material: "Tecido flutuante impermeável com alça de resgate e faixa refletiva",
      beneficio: "Garante flutuação e segurança em piscina, praia ou passeios de barco."
    }
  },
  {
    id: "kit-banho-seco-spray-colonia-pet-clean",
    nome: "Kit Banho a Seco Spray 500ml + Colônia 120ml Pet Clean",
    pet: "geral",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820lr-mt58y9kv6ivb7d.webp"
    ],
    precoAntigo: 22.65,
    precoAtual: 16.99,
    nota: null,
    vendas: "1mil+ vendas/mês",
    linkShopee: "https://s.shopee.com.br/3B9gYOdwL2",
    ofertas: [
      { loja: "shopee", preco: 16.99, link: "https://s.shopee.com.br/3B9gYOdwL2" }
    ],
    detalhes: {
      tamanho: "Banho a seco 500ml + colônia 120ml",
      material: "Fórmula higienizante suave sem enxágue",
      beneficio: "Limpa, neutraliza odores e perfuma cães e gatos entre os banhos."
    }
  },
  {
    id: "shampoo-condicionador-cia-do-pet-5l",
    nome: "Shampoo e Condicionador 2 em 1 Cia do Pet Galão 5 Litros",
    pet: "geral",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-81zup-mksigtspalfm58.webp"
    ],
    precoAntigo: 59.55,
    precoAtual: 39.90,
    nota: null,
    vendas: "414 vendas",
    linkShopee: "https://s.shopee.com.br/5VXbL3MFPu",
    ofertas: [
      { loja: "shopee", preco: 39.90, link: "https://s.shopee.com.br/5VXbL3MFPu" }
    ],
    detalhes: {
      tamanho: "Galão econômico de 5 litros",
      material: "Fórmula neutra hidratante para pelagem pet",
      beneficio: "Alto rendimento para banhos frequentes deixando os pelos macios e brilhantes."
    }
  },
  {
    id: "pa-peneira-coletora-areia-inox-gatos",
    nome: "Pá Peneira Coletora de Areia Higiênica em Aço Inox para Gatos",
    pet: "gatos",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820mf-mrq7nm1hdfd146.webp"
    ],
    precoAntigo: 34.77,
    precoAtual: 14.95,
    nota: null,
    vendas: "2mil+ vendas/mês",
    linkShopee: "https://s.shopee.com.br/1Li2NL8WWI",
    ofertas: [
      { loja: "shopee", preco: 14.95, link: "https://s.shopee.com.br/1Li2NL8WWI" }
    ],
    detalhes: {
      tamanho: "Pá ergonômica com malha peneiradora",
      material: "Aço inox resistente e anticorrosivo com cabo anatômico",
      beneficio: "Separa torrões rapidamente sem desperdiçar areia limpa e dura muito mais que pás plásticas."
    }
  },
  {
    id: "fralda-calca-fisiologica-lavavel-caes",
    nome: "Fralda Calça Fisiológica Lavável Impermeável e Respirável para Cães",
    pet: "caes",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/cn-11134207-7r98o-lo5fnms4d8sne9.webp"
    ],
    precoAntigo: 28.71,
    precoAtual: 15.79,
    nota: null,
    vendas: "828 vendas/mês",
    linkShopee: "https://s.shopee.com.br/40inYGFUw5",
    ofertas: [
      { loja: "shopee", preco: 15.79, link: "https://s.shopee.com.br/40inYGFUw5" }
    ],
    detalhes: {
      tamanho: "Consulte medidas no anúncio",
      material: "Tecido respirável com camada interna impermeável lavável",
      beneficio: "Evita escapes dentro de casa com economia e conforto reutilizável."
    }
  },
  {
    id: "talco-antipulgas-carrapatos-pulfim-80g",
    nome: "Talco Antipulgas e Carrapatos Pulfim 80g para Cães e Gatos",
    pet: "geral",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820ln-mr262r1tnt3acb.webp"
    ],
    precoAntigo: null,
    precoAtual: 23.50,
    nota: null,
    vendas: "615 vendas",
    linkShopee: "https://s.shopee.com.br/BW4zFy9Nj",
    ofertas: [
      { loja: "shopee", preco: 23.50, link: "https://s.shopee.com.br/BW4zFy9Nj" }
    ],
    detalhes: {
      tamanho: "Frasco talqueira com 80g",
      material: "Pó antiparasitário de aplicação a seco",
      beneficio: "Auxilia no combate a pulgas, carrapatos e piolhos com aplicação prática a seco."
    }
  },
  {
    id: "lixa-eletrica-unha-silenciosa-pet",
    nome: "Lixa Elétrica de Unhas Silenciosa Indolor + 3 Lixas para Cães e Gatos",
    pet: "geral",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134201-820m4-mqxaz4x0xiitb9.webp"
    ],
    precoAntigo: 71.25,
    precoAtual: 37.05,
    nota: null,
    vendas: "496 vendas",
    linkShopee: "https://s.shopee.com.br/4B2Dkc0WPC",
    ofertas: [
      { loja: "shopee", preco: 37.05, link: "https://s.shopee.com.br/4B2Dkc0WPC" }
    ],
    detalhes: {
      tamanho: "Aparelho portátil + 3 ponteiras de lixa",
      material: "Corpo em ABS resistente e pedra abrasiva de baixa vibração",
      beneficio: "Apara e arredonda as garras sem dor, lascas ou estresse sonoro para o pet."
    }
  },
  {
    id: "fonte-bebedouro-inox-sensor-newpet-3-2l",
    nome: "Fonte Bebedouro Aço Inox 3,2L com Sensor Automático Newpet Bivolt",
    pet: "gatos",
    categoria: "Alimentação",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-81ztc-mjjokhhgnvnlfb.webp"
    ],
    precoAntigo: 555.33,
    precoAtual: 199.92,
    nota: null,
    vendas: "1mil+ vendas",
    linkShopee: "https://s.shopee.com.br/1W1SZkIb0C",
    ofertas: [
      { loja: "shopee", preco: 199.92, link: "https://s.shopee.com.br/1W1SZkIb0C" }
    ],
    detalhes: {
      tamanho: "Capacidade de 3,2 litros (bivolt)",
      material: "Aço inox higiênico com filtragem e sensor de presença",
      beneficio: "Estimula gatos a beberem mais água fresca e corrente, ajudando na saúde renal."
    }
  },
  {
    id: "kit-mamadeira-filhotes-pet-120ml",
    nome: "Kit Mamadeira Pet 120ml com Bicos para Filhotes de Cães e Gatos",
    pet: "geral",
    categoria: "Alimentação",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-7ra3c-m57jvx6c5dqi53.webp"
    ],
    precoAntigo: 47.92,
    precoAtual: 46.00,
    nota: null,
    vendas: "3 vendas",
    linkShopee: "https://s.shopee.com.br/A000hN3QKr",
    ofertas: [
      { loja: "shopee", preco: 46.00, link: "https://s.shopee.com.br/A000hN3QKr" }
    ],
    detalhes: {
      tamanho: "Mamadeira graduada de 120ml com acessórios",
      material: "Plástico atóxico e bicos de silicone macio",
      beneficio: "Amamentação segura e controlada para filhotes recém-nascidos ou animais em recuperação."
    }
  },
  {
    id: "bolsa-porta-petiscos-adestramento-caes",
    nome: "Bolsa Pochete Porta-Petiscos e Acessórios para Adestramento de Cães",
    pet: "caes",
    categoria: "Alimentação",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-825a5-mtl4ci3gfapu8f.webp"
    ],
    precoAntigo: 29.99,
    precoAtual: 20.99,
    nota: null,
    vendas: "276 vendas",
    linkShopee: "https://s.shopee.com.br/1CemzxZa0",
    ofertas: [
      { loja: "shopee", preco: 20.99, link: "https://s.shopee.com.br/1CemzxZa0" }
    ],
    detalhes: {
      tamanho: "Bolsa compacta de cintura com fechamento rápido",
      material: "Tecido impermeável lavável com clipe de fixação",
      beneficio: "Mantém petiscos e saquinhos sempre à mão para recompensar o cão no treino e passeio."
    }
  },
  {
    id: "comedouro-elevado-inox-inclinado-15-graus",
    nome: "Comedouro Elevado Ergonômico Inclinado 15° com Tigela Inox 450ml",
    pet: "gatos",
    categoria: "Alimentação",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820m7-muwvsc1rlz4348.webp"
    ],
    precoAntigo: 92.39,
    precoAtual: 37.88,
    nota: null,
    vendas: "1mil+ vendas",
    linkShopee: "https://s.shopee.com.br/AKcr61jLMq",
    ofertas: [
      { loja: "shopee", preco: 37.88, link: "https://s.shopee.com.br/AKcr61jLMq" }
    ],
    detalhes: {
      tamanho: "Tigela removível de 450ml com inclinação de 15°",
      material: "Tigela em aço inox e suporte elevado antiderrapante",
      beneficio: "Reduz a pressão cervical, evita fadiga dos bigodes e ajuda a prevenir refluxo."
    }
  },
  {
    id: "mordedor-natural-orelha-bovina-zoe-pet",
    nome: "Mordedor Natural Orelha Bovina Desidratada Zoe Pet para Cães",
    pet: "caes",
    categoria: "Alimentação",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-7rd6x-lty3vnc0o1zna7.webp"
    ],
    precoAntigo: 17.84,
    precoAtual: 12.49,
    nota: null,
    vendas: "3mil+ vendas",
    linkShopee: "https://s.shopee.com.br/4LLdx0O805",
    ofertas: [
      { loja: "shopee", preco: 12.49, link: "https://s.shopee.com.br/4LLdx0O805" }
    ],
    detalhes: {
      tamanho: "Unidade natural desidratada",
      material: "100% orelha bovina natural sem conservantes artificiais",
      beneficio: "Alivia o estresse da mastigação de forma saudável e auxilia na limpeza dos dentes."
    }
  },
  {
    id: "kit-5-aplicadores-comprimido-seringa-pet",
    nome: "Kit 5 Seringas Aplicadoras de Comprimidos e Remédios para Cães e Gatos",
    pet: "geral",
    categoria: "Alimentação",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-7r98o-m2sl5r6a5k3p80.webp"
    ],
    precoAntigo: 37.07,
    precoAtual: 32.99,
    nota: null,
    vendas: "1mil+ vendas",
    linkShopee: "https://s.shopee.com.br/1Cen30lEZ",
    ofertas: [
      { loja: "shopee", preco: 32.99, link: "https://s.shopee.com.br/1Cen30lEZ" }
    ],
    detalhes: {
      tamanho: "Kit com 5 aplicadores",
      material: "Polímero atóxico com ponteira macia de silicone",
      beneficio: "Facilita dar comprimidos e medicamentos líquidos com rapidez e sem risco de mordidas."
    }
  },
  {
    id: "borboleta-giratoria-automatica-interativa-gatos",
    nome: "Brinquedo Interativo Borboleta Giratória Automática 360° para Gatos",
    pet: "gatos",
    categoria: "Brinquedos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820lf-mteb8c7rjd361c.webp"
    ],
    precoAntigo: 34.83,
    precoAtual: 20.90,
    nota: null,
    vendas: "4mil+ vendas",
    linkShopee: "https://s.shopee.com.br/60Trw6z2d3",
    ofertas: [
      { loja: "shopee", preco: 20.90, link: "https://s.shopee.com.br/60Trw6z2d3" }
    ],
    detalhes: {
      tamanho: "Base estável com haste flexível giratória 360°",
      material: "Plástico ABS leve com arame flexível",
      beneficio: "Simula o voo real de uma borboleta para despertar o instinto de caça e gastar energia."
    }
  },
  {
    id: "kit-mordedores-borracha-macica-resistente-caes",
    nome: "Kit Mordedores de Borracha Maciça Super Resistente para Cães (Bola, Pneu e Osso)",
    pet: "caes",
    categoria: "Brinquedos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-7rd67-m79rvezecvdv3a.webp"
    ],
    precoAntigo: 41.89,
    precoAtual: 23.88,
    nota: null,
    vendas: "6mil+ vendas",
    linkShopee: "https://s.shopee.com.br/6L6iKjAu1G",
    ofertas: [
      { loja: "shopee", preco: 23.88, link: "https://s.shopee.com.br/6L6iKjAu1G" }
    ],
    detalhes: {
      tamanho: "Kit variado (anêmona, pneu, bola e osso)",
      material: "Borracha maciça atóxica de alta durabilidade",
      beneficio: "Suporta mordidas intensas, protege móveis e massageia a gengiva durante a brincadeira."
    }
  },
  {
    id: "pelucia-polvo-8-tentaculos-apito-caes",
    nome: "Brinquedo Pelúcia Polvo 8 Tentáculos com Som e Apito para Cães",
    pet: "caes",
    categoria: "Brinquedos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-7rdyi-lxo1f81ym3dr4a.webp"
    ],
    precoAntigo: 47.17,
    precoAtual: 25.00,
    nota: null,
    vendas: "2mil+ vendas",
    linkShopee: "https://s.shopee.com.br/LpVBhkbDe",
    ofertas: [
      { loja: "shopee", preco: 25.00, link: "https://s.shopee.com.br/LpVBhkbDe" }
    ],
    detalhes: {
      tamanho: "Polvo de pelúcia com 8 tentáculos sensoriais",
      material: "Pelúcia macia reforçada com apito e textura crocante",
      beneficio: "Entretém cães curiosos com estímulo sonoro e tátil sem espalhar enchimento."
    }
  },
  {
    id: "kit-2-escovas-canto-parede-catnip-gatos",
    nome: "Kit 2 Escovas Massageadoras de Canto e Parede com Catnip para Gatos",
    pet: "gatos",
    categoria: "Brinquedos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-7rd3w-luwox4t1a989c7.webp"
    ],
    precoAntigo: null,
    precoAtual: 24.99,
    nota: null,
    vendas: "568 vendas",
    linkShopee: "https://s.shopee.com.br/40inYU5NH8",
    ofertas: [
      { loja: "shopee", preco: 24.99, link: "https://s.shopee.com.br/40inYU5NH8" }
    ],
    detalhes: {
      tamanho: "Kit com 2 unidades para quinas de paredes e móveis",
      material: "Cerdas flexíveis com compartimento lateral para catnip",
      beneficio: "Permite que o gato se coce e remova pelos soltos sozinho com efeito relaxante."
    }
  },
  {
    id: "maquina-lancadora-bola-dispenser-petisco-caes",
    nome: "Máquina Lançadora de Bolinhas Interativa com Dispenser de Petiscos para Cães",
    pet: "caes",
    categoria: "Brinquedos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-7rdy7-mcdc9t6rwh9tec.webp"
    ],
    precoAntigo: 431.44,
    precoAtual: 194.15,
    nota: null,
    vendas: "36 vendas",
    linkShopee: "https://s.shopee.com.br/2LaZZQTO2T",
    ofertas: [
      { loja: "shopee", preco: 194.15, link: "https://s.shopee.com.br/2LaZZQTO2T" }
    ],
    detalhes: {
      tamanho: "Estação interativa com entrada superior para bolinha",
      material: "ABS resistente com mecanismo automático de recompensa",
      beneficio: "Estimula a inteligência do cão a devolver a bolinha em troca de petiscos."
    }
  },
  {
    id: "kit-molas-espirais-coloridas-interativas-gatos",
    nome: "Kit Molas Espirais Coloridas Interativas de Caça para Gatos",
    pet: "gatos",
    categoria: "Brinquedos",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-8258p-muacttjiixhgfc.webp"
    ],
    precoAntigo: 37.84,
    precoAtual: 25.35,
    nota: null,
    vendas: "3mil+ vendas",
    linkShopee: "https://s.shopee.com.br/1BOcBHtpJc",
    ofertas: [
      { loja: "shopee", preco: 25.35, link: "https://s.shopee.com.br/1BOcBHtpJc" }
    ],
    detalhes: {
      tamanho: "Kit de molas leves em cores vibrantes",
      material: "Plástico flexível atóxico e durável",
      beneficio: "Salta de forma imprevisível no piso, mantendo gatos ativos e entretidos por horas."
    }
  },
  {
    id: "travesseiro-almofada-pet-personalizado-bordado",
    nome: "Travesseiro Almofada Macia para Pet com Nome Bordado Personalizado",
    pet: "geral",
    categoria: "Conforto",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-7r98o-lv0namd0cecp76.webp"
    ],
    precoAntigo: null,
    precoAtual: 28.90,
    nota: null,
    vendas: "636 vendas",
    linkShopee: "https://s.shopee.com.br/A000hYuB09",
    ofertas: [
      { loja: "shopee", preco: 28.90, link: "https://s.shopee.com.br/A000hYuB09" }
    ],
    detalhes: {
      tamanho: "Travesseiro anatômico de apoio para caminha",
      material: "Tecido macio com enchimento fofo e bordado personalizado",
      beneficio: "Oferece apoio confortável para o pescoço do pet com toque exclusivo do nome bordado."
    }
  },
  {
    id: "playground-parede-4-pecas-carpete-gatos",
    nome: "Playground de Parede Reforçado 4 Peças com Carpete Antiderrapante para Gatos",
    pet: "gatos",
    categoria: "Conforto",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-81z1k-mfibcai4tzbb02.webp"
    ],
    precoAntigo: 112.63,
    precoAtual: 97.99,
    nota: null,
    vendas: "3mil+ vendas",
    linkShopee: "https://s.shopee.com.br/3g5x9velcM",
    ofertas: [
      { loja: "shopee", preco: 97.99, link: "https://s.shopee.com.br/3g5x9velcM" }
    ],
    detalhes: {
      tamanho: "Kit 4 peças já montadas para instalação em parede",
      material: "MDF reforçado revestido com carpete antiderrapante",
      beneficio: "Enriquece o ambiente vertical dos gatos sem ocupar espaço no chão."
    }
  },
  {
    id: "pufe-rampa-pet-2em1-sofa-cama",
    nome: "Pufe Rampa Pet 2 em 1 Antiderrapante para Subir no Sofá e Cama",
    pet: "caes",
    categoria: "Conforto",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820ln-mt5uaz9rx3pi65.webp"
    ],
    precoAntigo: 299.78,
    precoAtual: 218.84,
    nota: null,
    vendas: "1mil+ vendas",
    linkShopee: "https://s.shopee.com.br/3g5x9w0hF2",
    ofertas: [
      { loja: "shopee", preco: 218.84, link: "https://s.shopee.com.br/3g5x9w0hF2" }
    ],
    detalhes: {
      tamanho: "Pufe conversível 2 em 1 em rampa de acesso",
      material: "Estrutura firme estofada com revestimento antiderrapante",
      beneficio: "Protege a coluna e articulações de cães pequenos ou idosos ao subir em sofás e camas."
    }
  },
  {
    id: "kit-2-roupas-pos-cirurgica-castracao-pet",
    nome: "Kit 2 Roupas Pós-Cirúrgicas Castração Unissex Anti-Lambedura Pet",
    pet: "geral",
    categoria: "Conforto",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820ma-mnkfeac22qdcfe.webp"
    ],
    precoAntigo: 40.89,
    precoAtual: 38.85,
    nota: null,
    vendas: "551 vendas",
    linkShopee: "https://s.shopee.com.br/1qeIybxFgt",
    ofertas: [
      { loja: "shopee", preco: 38.85, link: "https://s.shopee.com.br/1qeIybxFgt" }
    ],
    detalhes: {
      tamanho: "Kit com 2 unidades (consulte tabela de numeração)",
      material: "Malha respirável elástica e confortável",
      beneficio: "Protege os pontos da cirurgia sem o incômodo do cone rígido tradicional."
    }
  },
  {
    id: "saco-dormir-toca-sherpa-50x45-gatos",
    nome: "Caminha Saco de Dormir Toca Sherpa Quentinha 50x45cm para Gatos",
    pet: "gatos",
    categoria: "Conforto",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820m2-mqndt6ytpszm5d.webp"
    ],
    precoAntigo: null,
    precoAtual: 32.90,
    nota: null,
    vendas: "4mil+ vendas",
    linkShopee: "https://s.shopee.com.br/9fNAJ0lVlb",
    ofertas: [
      { loja: "shopee", preco: 32.90, link: "https://s.shopee.com.br/9fNAJ0lVlb" }
    ],
    detalhes: {
      tamanho: "50 x 45 cm",
      material: "Forro interno tipo lã de carneiro sherpa ultramacia",
      beneficio: "Cria uma toca aconchegante e aquecida para gatos e pets pequenos dormirem protegidos."
    }
  },
  {
    id: "cama-futon-colchonete-impermeavel-pet",
    nome: "Cama Almofada Futon Super Luxo Impermeável para Cães e Gatos",
    pet: "geral",
    categoria: "Conforto",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-7r98o-m99km3b6g6k905.webp"
    ],
    precoAntigo: null,
    precoAtual: 136.50,
    nota: null,
    vendas: "836 vendas",
    linkShopee: "https://s.shopee.com.br/4Vf49WINbb",
    ofertas: [
      { loja: "shopee", preco: 136.50, link: "https://s.shopee.com.br/4Vf49WINbb" }
    ],
    detalhes: {
      tamanho: "Consulte tamanhos disponíveis no anúncio",
      material: "Tecido impermeável reforçado com enchimento alto macio",
      beneficio: "Une alto conforto ortopédico com proteção contra líquidos e limpeza descomplicada."
    }
  },
  {
    id: "focinheira-ajustavel-respiravel-reforcada-caes",
    nome: "Focinheira Ajustável Respirável Reforçada com Fivelas de Metal para Cães",
    pet: "caes",
    categoria: "Acessórios",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-7r98o-lzt3a5oiby9137.webp"
    ],
    precoAntigo: 29.71,
    precoAtual: 20.50,
    nota: null,
    vendas: "909 vendas",
    linkShopee: "https://s.shopee.com.br/1CenP9P6b",
    ofertas: [
      { loja: "shopee", preco: 20.50, link: "https://s.shopee.com.br/1CenP9P6b" }
    ],
    detalhes: {
      tamanho: "Ajustável para cães de médio e grande porte",
      material: "Corino reforçado ventilado com fivelas metálicas",
      beneficio: "Garante passeios e consultas veterinárias seguras permitindo respiração confortável."
    }
  },
  {
    id: "carrinho-passeio-dobravel-pet-ate-30kg",
    nome: "Carrinho de Passeio Dobrável para Cães e Gatos Suporta Até 30kg",
    pet: "geral",
    categoria: "Acessórios",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-7rd6k-lvbika8kc6oyb7.webp"
    ],
    precoAntigo: 1099.00,
    precoAtual: 879.20,
    nota: null,
    vendas: "6 vendas/mês",
    linkShopee: "https://s.shopee.com.br/9pgaVT3AgE",
    ofertas: [
      { loja: "shopee", preco: 879.20, link: "https://s.shopee.com.br/9pgaVT3AgE" }
    ],
    detalhes: {
      tamanho: "Suporta pets de até 30 kg",
      material: "Estrutura metálica dobrável com cabine ventilada em tela",
      beneficio: "Passeios tranquilos e sem esforço para múltiplos pets, animais idosos ou em recuperação."
    }
  },
  {
    id: "oculos-sol-protecao-passeio-pet-caes",
    nome: "Óculos de Sol Estiloso para Passeio e Fotos de Cães e Gatos",
    pet: "caes",
    categoria: "Acessórios",
    imagens: [
      "https://down-bs-br.img.susercontent.com/cn-11134207-820l4-mh65n9o04nii82.webp"
    ],
    precoAntigo: 9.20,
    precoAtual: 5.89,
    nota: null,
    vendas: "4mil+ vendas",
    linkShopee: "https://s.shopee.com.br/3qPNMTxzS4",
    ofertas: [
      { loja: "shopee", preco: 5.89, link: "https://s.shopee.com.br/3qPNMTxzS4" }
    ],
    detalhes: {
      tamanho: "Modelo leve para pets de pequeno porte",
      material: "Armação leve e lentes escuras estilosas",
      beneficio: "Visual divertido e charmoso para fotos, eventos e passeios ao ar livre."
    }
  },
  {
    id: "colar-elizabetano-macio-ajustavel-pet",
    nome: "Colar Elizabetano Macio Almofadado Ajustável para Cães e Gatos",
    pet: "geral",
    categoria: "Acessórios",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-820mb-mta7g9upyfi9b4.webp"
    ],
    precoAntigo: 59.65,
    precoAtual: 34.00,
    nota: null,
    vendas: "8mil+ vendas",
    linkShopee: "https://s.shopee.com.br/AAJQu7rtIQ",
    ofertas: [
      { loja: "shopee", preco: 34.00, link: "https://s.shopee.com.br/AAJQu7rtIQ" }
    ],
    detalhes: {
      tamanho: "Cordão ajustável ao pescoço do pet",
      material: "Almofada macia acolchoada tipo rosquinha",
      beneficio: "Impede lambeduras em feridas permitindo que o pet durma, coma e beba água com conforto."
    }
  },
  {
    id: "clicker-apito-ultrassonico-2em1-adestramento-caes",
    nome: "Clicker e Apito Ultrassônico 2 em 1 com Pulseira para Adestramento de Cães",
    pet: "caes",
    categoria: "Acessórios",
    imagens: [
      "https://down-bs-br.img.susercontent.com/br-11134207-81zu7-mkvba2tbp4w23a.webp"
    ],
    precoAntigo: 24.04,
    precoAtual: 23.08,
    nota: null,
    vendas: "2mil+ vendas",
    linkShopee: "https://s.shopee.com.br/3B9gZIHf90",
    ofertas: [
      { loja: "shopee", preco: 23.08, link: "https://s.shopee.com.br/3B9gZIHf90" }
    ],
    detalhes: {
      tamanho: "Portátil com alça elástica de pulso",
      material: "ABS ergonômico com lâmina sonora e apito integrado",
      beneficio: "Reforço positivo preciso para ensinar comandos a filhotes e cães adultos rapidamente."
    }
  },
  {
    id: "sino-campainha-adestramento-treinamento-pet",
    nome: "Sino Campainha Interativa de Adestramento e Petiscos para Cães e Gatos",
    pet: "geral",
    categoria: "Acessórios",
    imagens: [
      "https://down-bs-br.img.susercontent.com/sg-11134201-7rdyl-mc7c5irgbm6me9.webp"
    ],
    precoAntigo: null,
    precoAtual: 26.90,
    nota: null,
    vendas: "30 vendas",
    linkShopee: "https://s.shopee.com.br/gSLallhTh",
    ofertas: [
      { loja: "shopee", preco: 26.90, link: "https://s.shopee.com.br/gSLallhTh" }
    ],
    detalhes: {
      tamanho: "Campainha de mesa/piso com botão largo para patinha",
      material: "Cúpula metálica sonora com base antiderrapante",
      beneficio: "Ensina o pet a tocar o sino para pedir petiscos, passeio ou avisar hora do xixi."
    }
  }
];
