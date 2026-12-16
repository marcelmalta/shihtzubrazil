# 🥊 Roadmap: Arena RPG & Bonequinho Personalizado por IA — ShihTzu Brazil

Documento técnico das próximas evoluções planejadas para a **Live Automática 24h (`shihtzuz.com.br/live`)**.

---

## ✅ Fase 1 (Implementada na v39 / v40 — Custo Zero de IA em Tempo Real)
1. **Cenários Mundiais Arcade Street Fighter**:
   - 🇧🇷 Rio de Janeiro (Cristo Redentor)
   - 🇧🇷 Maceió (Orla de Pajuçara e Jangadas)
   - 🇧🇷 São Paulo (Avenida Paulista / MASP)
   - 🇫🇷 Paris (Torre Eiffel)
   - 🇺🇸 Nova York (Estátua da Liberdade)
   - 🇩🇪 Berlim (Portão de Brandemburgo)
2. **Ficha Pré-Fixada Segura (Anti-Troll)**:
   - Raça, Peso e Golpes Especiais cômicos pré-definidos (*Mordida de carinho, Mordida no desconhecido, Late alto, Faz xixi em casa, Faz cocô em casa, Come cocô, Rouba petisco, Dono do sofá, Destruidor de chinelo, Olhar pidão*).
3. **Combate RPG Padrão na Arena**:
   - Bonequinhos estilo RPG/Arcade 2D por categoria de pet (*Shih Tzu, Caramelo/SRD, Gatinho, Cão de Porte Médio/Grande*) se movimentando no chão do cenário e disparando poderes animados um no outro a cada rodada e a cada voto real do chat (`1` ou `2`).

---

## 🚀 Fase 2 (Anotada — Bonequinho Exclusivo Gerado por IA a partir da Foto Real do Pet)
- **Objetivo**: Transformar a foto real enviada pelo tutor em um **Bonequinho Lutador RPG / Chibi 2D exclusivo daquele pet** (respeitando cor exata da pelagem, manchinhas, orelhas, lacinho e porte!).
- **Arquitetura Econômica (Gera 1 Única Vez por Pet)**:
  1. Tutor envia a foto em `shihtzuz.com.br/live` (ou no futuro **Cadastro de Perfil do Tutor**).
  2. O robô local (`bot-video-live`) ou worker de IA lê a foto original **uma única vez**, gera o sprite 2D Chibi/Pixel-Art em fundo sólido para recorte transparente automático (`.webp` de ~35 KB) e salva na Hostinger (`live/fighters_ready/fighter_<petId>.webp`).
  3. Nas dezenas de duelos seguintes na Live 24h, a tela do OBS reutiliza o `.webp` já pronto — **custo zero durante a transmissão**!

---

## 🏆 Fase 3 (Anotada — Cadastro de Tutores, Perfil & Ranking Semanal/Mensal)
- **Login Social no Firebase Auth** (Entrar com Google em 1 toque no celular).
- **Perfil do Pet & Coleção**:
  - Histórico de vitórias, votos recebidos, card colecionável com o Bonequinho IA do pet para compartilhar nos Stories/WhatsApp (trazendo tráfego viral orgânico para a Live!).
- **Temporadas Semanais / Mensais (100% dentro das Regras do YouTube)**:
  - Premiação por mérito/votação gratuita com regulamento público no site e aviso oficial de isenção do YouTube.
