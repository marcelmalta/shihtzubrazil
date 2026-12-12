# Guia Passo a Passo — Seção LIVE (`shihtzuz.com.br/live`) 🔴🐾

Sistema completo para receber fotos dos inscritos pelo celular, moderar em tempo real e exibir automaticamente no **OBS Studio** durante as lives do canal **ShihTzu Brazil**.

---

## 1. Endereços das 3 Páginas

| Página | URL Limpa (Principal) | URL Alternativa | Uso |
| :--- | :--- | :--- | :--- |
| **Envio dos Inscritos** | `https://shihtzuz.com.br/live` | `/live.html` | Divulgue na live e no QR Code para os inscritos enviarem fotos pelo celular |
| **Painel de Moderação** | `https://shihtzuz.com.br/live/admin` | `/admin-live.html` | Abra no seu PC ou celular para aprovar, recusar, excluir, pausar fila e ajustar tempo (`5s` a `9s`) |
| **Tela Full HD OBS (Fundo Estúdio)** | `https://shihtzuz.com.br/live/tela` | `/tela-obs.html` | Fonte "Navegador" (`1920x1080`) no OBS com fundo Obsidiana & Dourado |
| **Tela Full HD OBS (Fundo Transparente)** | `https://shihtzuz.com.br/live/tela?bg=transparent` | `/tela-obs.html?bg=transparent` | Fonte "Navegador" (`1920x1080`) sobreposta à sua webcam/cena no OBS |

> **Dica de teste imediato:** Antes mesmo de configurar o Firebase, você já pode abrir `/live`, `/live/admin` (senha demo: `shihtzuz-live`) e `/live/tela` em abas do mesmo computador para testar todo o fluxo! No topo do `/live/admin` há o botão **"✨ Carregar 3 pets de teste"** (com fotos vertical, horizontal e quadrada).

---

## 2. Configurando o Banco em Tempo Real Gratuito (Firebase Spark — R$ 0,00 sem cartão)

Usamos **Cloud Firestore + Firebase Authentication**, com compressão WebP/JPEG automática no navegador do inscrito (~90 KB a 170 KB por foto). Assim **não é necessário Firebase Storage nem cartão de crédito** — o plano gratuito Spark comporta mais de 5.000 fotos e sincroniza em milissegundos na Hostinger.

### Passo 2.1 — Criar o projeto no Firebase
1. Acesse https://console.firebase.google.com/ com sua conta Google.
2. Clique em **Criar um projeto** (ou *Add project*), dê o nome `shihtzuz-live`, desmarque o Google Analytics (opcional) e conclua.

### Passo 2.2 — Ativar o banco Firestore e colar as Regras de Segurança
1. No menu lateral esquerdo, clique em **Criação (Build) → Firestore Database → Criar banco de dados**.
2. Escolha a localização `southamerica-east1 (São Paulo)` (ou `nam5`), avance e crie em **Modo de produção**.
3. Abra a aba **Regras (Rules)** no topo do Firestore, apague o texto padrão, copie todo o conteúdo do arquivo [`firestore.rules`](./firestore.rules) deste projeto, cole lá e clique em **Publicar (Publish)**.

### Passo 2.3 — Criar sua Senha de Moderador
1. No menu lateral do Firebase, clique em **Criação (Build) → Authentication → Vamos começar**.
2. Na aba **Sign-in method**, clique em **E-mail/senha**, marque **Ativar** (apenas o primeiro botão) e clique em **Salvar**.
3. Abra a aba **Users (Usuários)** e clique em **Adicionar usuário**:
   - **E-mail:** `admin@shihtzuz.com.br` *(ou seu e-mail preferido)*
   - **Senha:** escolha uma senha forte *(essa será a senha que você digitará em `shihtzuz.com.br/live/admin`)*

### Passo 2.4 — Copiar as Chaves para `live/live-config.js`
1. Clique no ícone de **Engrenagem ⚙️ → Configurações do projeto** no topo esquerdo do Firebase.
2. Role até **Seus aplicativos**, clique no ícone Web **`</>`**, dê o apelido `shihtzuz-web` (sem marcar Firebase Hosting) e clique em **Registrar app**.
3. Copie os campos de `firebaseConfig` mostrados na tela e cole dentro do arquivo [`live/live-config.js`](./live/live-config.js):

```js
  adminEmail: "admin@shihtzuz.com.br", // mesmo e-mail criado no Passo 2.3

  firebaseConfig: {
    apiKey: "AIzaSy...",
    authDomain: "shihtzuz-live.firebaseapp.com",
    projectId: "shihtzuz-live",
    storageBucket: "shihtzuz-live.firebasestorage.app",
    messagingSenderId: "1234567890",
    appId: "1:1234567890:web:abcdef123456"
  }
```

4. Suba a atualização para o GitHub / Hostinger — pronto! O banner de demonstração desaparece sozinho e o sistema passa a operar 100% online em tempo real.

---

## 3. Como Configurar no OBS Studio (Full HD 1920x1080)

1. No **OBS Studio**, na cena da sua live, clique em **`+`** em **Fontes** e escolha **Navegador** (*Browser*).
2. Dê o nome `Mural Pets Live` e configure:
   - **URL (com fundo estúdio escuro/dourado):**
     `https://shihtzuz.com.br/live/tela`
   - **OU URL (com fundo transparente sobre sua câmera/cenário):**
     `https://shihtzuz.com.br/live/tela?bg=transparent`
   - **Largura:** `1920`
   - **Altura:** `1080`
   - *(Mantenha o campo CSS personalizado do OBS vazio para não interferir no layout.)*
3. Clique em **OK**. Não é preciso atualizar a fonte durante a live: sempre que você aprovar ou excluir uma foto em `shihtzuz.com.br/live/admin`, ou mudar o tempo entre **5s e 9s**, a tela do OBS atualiza sozinha e dá prioridade imediata aos novos pets aprovados!
