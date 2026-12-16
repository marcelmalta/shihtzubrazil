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

## 🏆 Fase 3 (Anotada — Login Anti-Robô, Perfil do Tutor & Barra de Energia / Cooldown)
- **Blindagem Anti-Robô no Banco de Dados (Firebase Auth + Firestore Rules)**:
  - Exigir `request.auth != null && request.auth.token.email_verified == true` no `allow create` de `live_pets` barra **100% dos bots e scripts automatizados** direto na borda do Google Cloud antes de gravar qualquer dado no Firestore (gratuito até 50.000 usuários ativos/mês no plano Spark).
  - Limite por `tutorUid` autenticado (ex: máximo de 2 ou 3 pets cadastrados na garagem do tutor, reutilizando os mesmos pets já aprovados nas próximas batalhas sem reenviar foto repetida pro banco!).
- **Painel "Meu Perfil & Meus Lutadores" (`shihtzuz.com.br/live`)**:
  - Ao entrar com Google em 1 toque, o tutor vê a própria garagem de pets cadastrados, histórico de duelos disputados, **vitórias acumuladas**, votos recebidos e posição atual no Ranking.
- **⚡ Barra de Energia / Tempo de Descanso (Cooldown RPG para Duelar de Novo)**:
  - Após um duelo na arena, o pet entra em **tempo de recuperação de energia** (ex: barra visual de Stamina/Descanso de 15 a 30 minutos recarregando no perfil do tutor antes de poder puxar novo desafio manual, mantendo a fila justa para todos os inscritos e estimulando o tutor a continuar assistindo à live!).
- **Temporadas Semanais / Mensais (100% dentro das Regras do YouTube)**:
  - Premiação por mérito/votação gratuita com regulamento público no site e aviso oficial de isenção do YouTube.
