/**
 * ============================================================================
 * CATÁLOGO DE PRODUTOS — SHIHTZUZ 🐾
 * ============================================================================
 * Edite ou adicione novos achadinhos da Shopee diretamente nesta lista.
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
 * 6. Troque "linkShopee" pelo seu link de afiliado da Shopee.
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
    detalhes: {
      tamanhoLabel: "Tamanho e peso",
      tamanho: "Ultra compacto e leve (3,7 cm x 3,7 cm e apenas 15g), não incomoda na coleira de cães ou gatos.",
      materialLabel: "Compatibilidade",
      material: "Funciona exclusivamente com iPhone / Apple iOS (app Buscar / Find My) — não funciona em Android.",
      beneficio: "Alcance sem limite de distância pela rede Apple, com aviso antiperda, cordão de fixação e bateria inclusa."
    }
  },
  {
    id: "fonte-gatos",
    nome: "Fonte Bebedouro Automática Silenciosa 2,5L com Filtro de Carvão",
    pet: "gatos",
    categoria: "Alimentação",
    imagens: [
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1533743983669-94fa5c4338ec?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517816161814-6014e365ce18?auto=format&fit=crop&w=800&q=80"
    ],
    precoAntigo: 159.90,
    precoAtual: 87.90,
    nota: 4.9,
    vendas: "+3,2 mil vendidos",
    linkShopee: "https://shopee.com.br/search?keyword=fonte+bebedouro+gatos",
    detalhes: {
      tamanho: "Capacidade de 2,5L (19 × 19 × 15 cm) — abastece até 2 gatos por vários dias",
      material: "Plástico ABS atóxico livre de BPA com filtro triplo de carvão ativado",
      beneficio: "Água sempre corrente e fresquinha que incentiva o gato a beber mais e ajuda na saúde renal"
    }
  },
  {
    id: "escova-vapor-pelos",
    nome: "Escova a Vapor 3 em 1 Removedora de Pelos e Nós Recarregável",
    pet: "geral",
    categoria: "Higiene & Pelos",
    imagens: [
      "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517816161814-6014e365ce18?auto=format&fit=crop&w=800&q=80"
    ],
    precoAntigo: 69.90,
    precoAtual: 34.90,
    nota: 4.8,
    vendas: "+5,8 mil vendidos",
    linkShopee: "https://shopee.com.br/search?keyword=escova+a+vapor+pet",
    detalhes: {
      tamanho: "Compacta (12 × 6,5 cm) com reservatório de 30 ml e cabo USB incluso",
      material: "Cerdas macias de silicone hipoalergênico e corpo ergonômico em ABS",
      beneficio: "Névoa suave que solta pelos mortos sem puxar, reduz nós e deixa a pelagem macia e brilhante"
    }
  },
  {
    id: "cama-nuvem-pelucia",
    nome: "Cama Nuvem Antiestresse Pelúcia Soft Ultra Macia Lavável",
    pet: "geral",
    categoria: "Conforto",
    imagens: [
      "https://images.unsplash.com/photo-1643980294156-7486a1bd7c63?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80"
    ],
    precoAntigo: 149.90,
    precoAtual: 84.90,
    nota: 4.9,
    vendas: "+4,1 mil vendidos",
    linkShopee: "https://shopee.com.br/search?keyword=cama+nuvem+pet+pelucia",
    detalhes: {
      tamanho: "60 cm de diâmetro (tamanho M) — perfeita para Shih Tzu, Lhasa, Spitz e gatos",
      material: "Pelúcia longa premium, enchimento de fibra siliconada e base impermeável antiderrapante",
      beneficio: "Bordas elevadas que abraçam o pet, aliviam a ansiedade e garantem um sono mais quentinho"
    }
  },
  {
    id: "comedouro-lento-caes",
    nome: "Comedouro Lento Interativo Labirinto Antiderrapante para Cães",
    pet: "caes",
    categoria: "Alimentação",
    imagens: [
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80"
    ],
    precoAntigo: 54.90,
    precoAtual: 29.90,
    nota: 4.9,
    vendas: "+2,7 mil vendidos",
    linkShopee: "https://shopee.com.br/search?keyword=comedouro+lento+caes",
    detalhes: {
      tamanho: "20 × 20 × 4,5 cm (capacidade aproximada de 350g de ração)",
      material: "Polipropileno alimentício super resistente, fácil de lavar e livre de BPA",
      beneficio: "Aumenta o tempo da refeição em até 5x, evita engasgos, gases e estimula o cérebro do cão"
    }
  },
  {
    id: "mordedor-pelucia-caes",
    nome: "Brinquedo Mordedor Pelúcia Polvo com Apito e Tentáculos Crocantes",
    pet: "caes",
    categoria: "Brinquedos",
    imagens: [
      "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1643980294156-7486a1bd7c63?auto=format&fit=crop&w=800&q=80"
    ],
    precoAntigo: 49.90,
    precoAtual: 26.90,
    nota: 4.8,
    vendas: "+1,9 mil vendidos",
    linkShopee: "https://shopee.com.br/search?keyword=brinquedo+polvo+pelucia+caes",
    detalhes: {
      tamanho: "32 cm de comprimento — leve e fácil de abocanhar por cães pequenos e médios",
      material: "Pelúcia reforçada sem enchimento nos tentáculos com apito interno e papel crocante",
      beneficio: "Gasta energia dentro de casa, combate o tédio e ajuda a preservar móveis e chinelos"
    }
  },
  {
    id: "bolinha-interativa-gatos",
    nome: "Bolinha Inteligente Automática com LED Recarregável USB",
    pet: "gatos",
    categoria: "Brinquedos",
    imagens: [
      "https://images.unsplash.com/photo-1533743983669-94fa5c4338ec?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517816161814-6014e365ce18?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80"
    ],
    precoAntigo: 79.90,
    precoAtual: 39.90,
    nota: 4.7,
    vendas: "+2,3 mil vendidos",
    linkShopee: "https://shopee.com.br/search?keyword=bolinha+inteligente+automatica+gatos",
    detalhes: {
      tamanho: "4,3 cm de diâmetro — rola sozinha em pisos frios, madeira e tapetes baixos",
      material: "Silicone macio silencioso que protege móveis e patinhas, com bateria recarregável USB-C",
      beneficio: "Desvia de obstáculos automaticamente e ativa o instinto caçador mesmo quando você está ocupado"
    }
  }
];
