/**
 * ============================================================================
 * SERVIÇO COMPARTILHADO DA SEÇÃO LIVE — SHIHTZUZ / CANAL SHIHTZU BRAZIL
 * ============================================================================
 * - Sincronização em tempo real via Firebase Firestore (plano gratuito Spark)
 * - Autenticação segura do moderador via Firebase Authentication (E-mail/Senha)
 * - Fallback automático para Modo Demonstração Local (BroadcastChannel + localStorage)
 *   enquanto as chaves do Firebase ainda não tiverem sido coladas em live-config.js
 * - Compressão automática de fotos no navegador (Canvas WebP/JPEG ~80-170 KB)
 * - Gerador vetorial nativo de QR Code (ISO/IEC 18004 SVG) sem depender de APIs externas
 * ============================================================================
 */
(function () {
  "use strict";

  const CFG = Object.assign(
    {
      channelName: "ShihTzu Brazil",
      siteDomain: "shihtzuz.com.br",
      livePublicUrl: "https://shihtzuz.com.br/live",
      youtubeLiveUrl: "https://www.youtube.com/@shihtzuz/live",
      storeUrl: "../",
      allowedAdminEmails: ["cacanutricortes@gmail.com"],
      adminEmail: "cacanutricortes@gmail.com",
      demoAdminPassword: "shihtzuz-live",
      cooldownSeconds: 180,
      maxSubmissionsPerDevice: 5,
      defaultIntervalSeconds: 12,
      maxVideoUploadMB: 28,
      maxVideoDurationSec: 30,
      maxImageDimension: 1080,
      targetImageQuality: 0.78,
      maxPhotoDataChars: 420000,
      firebaseConfig: {}
    },
    window.SHIHTZUZ_LIVE_CONFIG || {}
  );

  const STORAGE_KEYS = {
    cooldown: "shihtzuz_live_last_submit_v1",
    deviceHistory: "shihtzuz_live_device_submits_v1",
    demoPets: "shihtzuz_live_demo_pets_v1",
    demoAlerts: "shihtzuz_live_demo_alerts_v1",
    demoSettings: "shihtzuz_live_demo_settings_v1",
    demoAuth: "shihtzuz_live_demo_auth_v1",
    demoGame: "shihtzuz_live_demo_game_v1",
    voterDeviceToken: "shihtzuz_live_voter_tok_v1"
  };

  const CHANNEL_NAME = "shihtzuz_live_sync_v1";
  const FIREBASE_CDN_BASE = "https://www.gstatic.com/firebasejs/10.14.1";

  function clampInterval(val) {
    const n = Math.round(Number(val) || CFG.defaultIntervalSeconds || 7);
    return Math.min(15, Math.max(5, n));
  }

  function isFirebaseConfigured() {
    const fc = CFG.firebaseConfig || {};
    const key = String(fc.apiKey || "").trim();
    const pid = String(fc.projectId || "").trim();
    if (!key || !pid) return false;
    if (key.indexOf("COLE_") === 0 || pid.indexOf("COLE_") === 0) return false;
    return true;
  }

  /* ==========================================================================
     MODO DEMONSTRAÇÃO LOCAL (BroadcastChannel + localStorage)
     ========================================================================== */
  const demoBus = typeof BroadcastChannel !== "undefined" ? new BroadcastChannel(CHANNEL_NAME) : null;
  const demoListeners = {
    pets: new Set(),
    alerts: new Set(),
    settings: new Set(),
    auth: new Set()
  };

  function sanitizeYoutubeUrl(raw) {
    const fallback = CFG.youtubeLiveUrl || "https://www.youtube.com/@shihtzuz/live";
    let s = String(raw || "").trim();
    if (!s) return fallback;
    s = s.replace(/\/@shihtzubrazil(?=\/|$)/i, "/@shihtzuz");
    if (/^https?:\/\/(www\.|m\.)?(youtube\.com|youtu\.be)\//i.test(s)) {
      return s;
    }
    return fallback;
  }

  const DEFAULT_TICKER_TEXT =
    "📸 Envie FOTO ou VÍDEO do seu pet grátis em shihtzuz.com.br/live • 👑 Seja Membro do Canal e ganhe selos exclusivos • 🛍️ Ofertas e achadinhos pet em shihtzuz.com.br/loja";

  const DUEL_COOLDOWN_MS = 15 * 60 * 1000; // 15 minutos de recuperação da Barra de Energia RPG

  function normalizeSettingsObj(d) {
    const src = d || {};
    const rawTarget = Math.round(Number(src.goalTarget));
    const rawManual = Math.round(Number(src.goalManualCurrent));
    return {
      intervalSeconds: clampInterval(src.intervalSeconds),
      acceptingSubmissions: src.acceptingSubmissions !== false,
      requireTutorLogin: src.requireTutorLogin !== false,
      youtubeLiveUrl: sanitizeYoutubeUrl(src.youtubeLiveUrl),
      youtubeOAuthClientId: String(src.youtubeOAuthClientId || CFG.youtubeOAuthClientId || "").trim(),
      ttsEnabled: src.ttsEnabled !== false,
      motionEnabled: src.motionEnabled !== false,
      goalEnabled: src.goalEnabled !== false,
      goalTitle: sanitizeText(src.goalTitle || "🎯 Meta da Live: Pets no Telão", 48) || "🎯 Meta da Live: Pets no Telão",
      goalTarget: rawTarget >= 1 && rawTarget <= 5000 ? rawTarget : 15,
      goalManualCurrent: rawManual >= 0 && rawManual <= 5000 ? rawManual : 0,
      tickerEnabled: src.tickerEnabled !== false,
      tickerCustomText: sanitizeText(
        src.tickerCustomText !== undefined ? src.tickerCustomText : DEFAULT_TICKER_TEXT,
        240
      ),
      duelEnabled: src.duelEnabled !== false,
      duelMediaMode: src.duelMediaMode === "video15" ? "video15" : "static",
      duelWorldStage: sanitizeText(src.duelWorldStage || "auto", 24) || "auto",
      duelThemeTitle:
        sanitizeText(src.duelThemeTitle || "⚔️ Duelo de Fofuras", 56) || "⚔️ Duelo de Fofuras",
      quizEnabled: src.quizEnabled !== false,
      intermissionEveryPets:
        Number(src.intermissionEveryPets) >= 1 && Number(src.intermissionEveryPets) <= 12
          ? Math.round(Number(src.intermissionEveryPets))
          : 2,
      updatedAtMs: Number(src.updatedAtMs) || Date.now()
    };
  }

  function readDemoSettings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.demoSettings);
      if (raw) {
        return normalizeSettingsObj(JSON.parse(raw));
      }
    } catch (e) {
      // ignora erro de leitura
    }
    return normalizeSettingsObj({});
  }

  function writeDemoSettings(next) {
    const current = readDemoSettings();
    const merged = normalizeSettingsObj(Object.assign({}, current, next || {}, { updatedAtMs: Date.now() }));
    localStorage.setItem(STORAGE_KEYS.demoSettings, JSON.stringify(merged));
    notifyDemo("settings");
    if (demoBus) demoBus.postMessage({ type: "settings" });
    return merged;
  }

  function readDemoPets() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.demoPets);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) return arr;
      }
    } catch (e) {
      // ignora erro de leitura
    }
    return [];
  }

  function writeDemoPets(list) {
    localStorage.setItem(STORAGE_KEYS.demoPets, JSON.stringify(list));
    notifyDemo("pets");
    if (demoBus) demoBus.postMessage({ type: "pets" });
  }

  function isDemoAdminLogged() {
    try {
      return sessionStorage.getItem(STORAGE_KEYS.demoAuth) === "1";
    } catch (e) {
      return false;
    }
  }

  function notifyDemo(kind) {
    if (kind === "settings" || kind === "all") {
      const s = readDemoSettings();
      demoListeners.settings.forEach(function (fn) {
        fn(s);
      });
    }
    if (kind === "pets" || kind === "all") {
      const pets = readDemoPets();
      demoListeners.pets.forEach(function (fn) {
        fn(pets);
      });
    }
    if (kind === "alerts") {
      try {
        const rawA = localStorage.getItem(STORAGE_KEYS.demoAlerts);
        if (rawA) {
          const alertObj = JSON.parse(rawA);
          demoListeners.alerts.forEach(function (fn) {
            fn(alertObj);
          });
        }
      } catch (e) {}
    }
    if (kind === "auth" || kind === "all") {
      const authed = isDemoAdminLogged();
      demoListeners.auth.forEach(function (fn) {
        fn(authed ? { email: "demo@shihtzuz.com.br", isDemo: true } : null);
      });
    }
  }

  if (demoBus) {
    demoBus.addEventListener("message", function (ev) {
      const t = ev && ev.data && ev.data.type;
      if (t === "pets" || t === "settings" || t === "alerts") {
        notifyDemo(t);
      }
    });
  }

  window.addEventListener("storage", function (ev) {
    if (ev.key === STORAGE_KEYS.demoPets) notifyDemo("pets");
    if (ev.key === STORAGE_KEYS.demoSettings) notifyDemo("settings");
    if (ev.key === STORAGE_KEYS.demoAlerts) notifyDemo("alerts");
  });

  /* ==========================================================================
     CARREGAMENTO PREGUIÇOSO DO FIREBASE MODULAR (CDN OFICIAL GSTATIC)
     ========================================================================== */
  let fbPromise = null;

  function loadFirebase() {
    if (fbPromise) return fbPromise;
    fbPromise = Promise.all([
      import(FIREBASE_CDN_BASE + "/firebase-app.js"),
      import(FIREBASE_CDN_BASE + "/firebase-firestore.js"),
      import(FIREBASE_CDN_BASE + "/firebase-auth.js")
    ]).then(function (mods) {
      const appMod = mods[0];
      const fsMod = mods[1];
      const authMod = mods[2];

      const app = appMod.getApps().length > 0
        ? appMod.getApp()
        : appMod.initializeApp(CFG.firebaseConfig);
      const db = fsMod.getFirestore(app);
      const auth = authMod.getAuth(app);

      return { app: app, db: db, auth: auth, fs: fsMod, authMod: authMod };
    });
    return fbPromise;
  }

  /* ==========================================================================
     COMPRESSÃO AUTOMÁTICA DE IMAGEM NO NAVEGADOR (CANVAS WEBP / JPEG)
     ========================================================================== */
  function loadImageElement(file) {
    return new Promise(function (resolve, reject) {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = function () {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error("Não foi possível ler este arquivo de imagem. Tente outra foto (JPG, PNG ou WebP)."));
      };
      img.src = url;
    });
  }

  async function compressPetPhoto(file, maxCharsOverride) {
    if (!file || !file.type || file.type.indexOf("image/") !== 0) {
      throw new Error("Selecione um arquivo de imagem válido do seu pet.");
    }
    if (file.size > 25 * 1024 * 1024) {
      throw new Error("A imagem original é muito grande (máx. 25 MB). Escolha outra foto.");
    }

    const charLimit = Math.max(120000, Number(maxCharsOverride) || CFG.maxPhotoDataChars || 420000);
    const img = await loadImageElement(file);
    const srcW = img.naturalWidth || img.width;
    const srcH = img.naturalHeight || img.height;
    if (!srcW || !srcH) {
      throw new Error("Dimensões da foto inválidas.");
    }

    let maxDim = charLimit < 300000 ? 940 : (CFG.maxImageDimension || 1080);
    const qualities = [CFG.targetImageQuality || 0.78, 0.68, 0.58, 0.48, 0.4];
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    for (let pass = 0; pass < 3; pass++) {
      let targetW = srcW;
      let targetH = srcH;
      if (srcW > maxDim || srcH > maxDim) {
        if (srcW >= srcH) {
          targetW = maxDim;
          targetH = Math.max(1, Math.round((srcH * maxDim) / srcW));
        } else {
          targetH = maxDim;
          targetW = Math.max(1, Math.round((srcW * maxDim) / srcH));
        }
      }

      canvas.width = targetW;
      canvas.height = targetH;
      ctx.clearRect(0, 0, targetW, targetH);
      ctx.fillStyle = "#14110e";
      ctx.fillRect(0, 0, targetW, targetH);
      ctx.drawImage(img, 0, 0, targetW, targetH);

      for (let qIdx = 0; qIdx < qualities.length; qIdx++) {
        const q = qualities[qIdx];
        let dataUrl = canvas.toDataURL("image/webp", q);
        let mime = "image/webp";
        if (dataUrl.indexOf("data:image/webp") !== 0) {
          dataUrl = canvas.toDataURL("image/jpeg", q);
          mime = "image/jpeg";
        }

        if (dataUrl.length <= charLimit) {
          const approxBytes = Math.round((dataUrl.length * 3) / 4);
          return {
            dataUrl: dataUrl,
            width: targetW,
            height: targetH,
            sizeKB: Math.max(1, Math.round(approxBytes / 1024)),
            mimeType: mime
          };
        }
      }

      maxDim = pass === 0 ? 780 : 640;
    }

    throw new Error("Não foi possível comprimir a imagem o suficiente. Tente outra foto.");
  }

  async function compressMultiplePetPhotos(fileList) {
    const arr = Array.from(fileList || []).slice(0, 3);
    if (arr.length === 0) {
      throw new Error("Selecione pelo menos 1 foto do seu pet.");
    }
    const perPhotoLimit = arr.length === 1 ? 420000 : arr.length === 2 ? 295000 : 255000;
    const results = [];
    for (let i = 0; i < arr.length; i++) {
      const r = await compressPetPhoto(arr[i], perPhotoLimit);
      results.push(r);
    }
    return results;
  }

  /* ==========================================================================
     PREPARO, CAPA (THUMBNAIL) E UPLOAD EM BLOCOS DE VÍDEOS DO PET (ATÉ 1 MIN)
     ========================================================================== */
  function resolveVideoApiUrl() {
    try {
      const path = window.location.pathname || "/live/";
      if (path.indexOf("/live/admin") >= 0 || path.indexOf("/live/tela") >= 0) {
        return "../video-api.php";
      }
      if (path.indexOf("/live") >= 0) {
        return "./video-api.php";
      }
      return "./live/video-api.php";
    } catch (e) {
      return "./video-api.php";
    }
  }

  function preparePetVideo(file) {
    return new Promise(function (resolve, reject) {
      if (!file) {
        reject(new Error("Selecione um arquivo de vídeo válido."));
        return;
      }
      const maxMB = Number(CFG.maxVideoUploadMB) || 28;
      if (file.size > maxMB * 1024 * 1024) {
        const curMB = (file.size / (1024 * 1024)).toFixed(1);
        reject(
          new Error(
            "Este vídeo tem " +
              curMB +
              " MB (limite máximo de " +
              maxMB +
              " MB). Envie um vídeo de até 1 minuto ou escolha uma foto."
          )
        );
        return;
      }

      const nameLower = String(file.name || "").toLowerCase();
      const mimeLower = String(file.type || "").toLowerCase();
      let ext = "mp4";
      if (nameLower.endsWith(".mov") || mimeLower.indexOf("quicktime") >= 0) ext = "mov";
      else if (nameLower.endsWith(".webm") || mimeLower.indexOf("webm") >= 0) ext = "webm";
      else if (nameLower.endsWith(".m4v")) ext = "m4v";

      const objUrl = URL.createObjectURL(file);
      const vid = document.createElement("video");
      vid.preload = "auto";
      vid.muted = true;
      vid.playsInline = true;
      vid.setAttribute("playsinline", "");

      let settled = false;
      let fallbackShotTimer = null;

      function buildFallbackPosterDataUrl() {
        const canvas = document.createElement("canvas");
        canvas.width = 800;
        canvas.height = 600;
        const ctx = canvas.getContext("2d");
        const grad = ctx.createLinearGradient(0, 0, 800, 600);
        grad.addColorStop(0, "#241b13");
        grad.addColorStop(1, "#120e0a");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 800, 600);
        ctx.strokeStyle = "rgba(240, 193, 75, 0.7)";
        ctx.lineWidth = 6;
        ctx.strokeRect(24, 24, 752, 552);
        ctx.fillStyle = "#ffe27a";
        ctx.font = "bold 42px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("🎬 VÍDEO DO PET", 400, 290);
        ctx.fillStyle = "#cfc5b4";
        ctx.font = "600 24px sans-serif";
        ctx.fillText("ShihTzu Brazil Live", 400, 345);
        return canvas.toDataURL("image/jpeg", 0.78);
      }

      const failTimer = setTimeout(function () {
        if (settled) return;
        settled = true;
        clearTimeout(fallbackShotTimer);
        resolve({
          mediaType: "video",
          file: file,
          ext: ext,
          previewUrl: objUrl,
          dataUrl: buildFallbackPosterDataUrl(),
          width: 720,
          height: 720,
          sizeMB: Number((file.size / (1024 * 1024)).toFixed(1)),
          rawDurationSec: 20,
          durationSec: 20
        });
      }, 4500);

      function capturePoster() {
        if (settled) return;
        clearTimeout(fallbackShotTimer);
        try {
          const vw = vid.videoWidth || 720;
          const vh = vid.videoHeight || 720;
          const rawDur = isFinite(vid.duration) && vid.duration > 0 ? vid.duration : 20;
          if (rawDur > 180) {
            settled = true;
            clearTimeout(failTimer);
            URL.revokeObjectURL(objUrl);
            reject(new Error("Este vídeo tem mais de 3 minutos. Escolha um vídeo mais curto (até 1 minuto)!"));
            return;
          }

          let posterDataUrl = "";
          if (vid.readyState >= 2 && vw > 0 && vh > 0) {
            const maxDim = 920;
            let tw = vw;
            let th = vh;
            if (vw > maxDim || vh > maxDim) {
              if (vw >= vh) {
                tw = maxDim;
                th = Math.max(1, Math.round((vh * maxDim) / vw));
              } else {
                th = maxDim;
                tw = Math.max(1, Math.round((vw * maxDim) / vh));
              }
            }
            const canvas = document.createElement("canvas");
            canvas.width = tw;
            canvas.height = th;
            const ctx = canvas.getContext("2d");
            ctx.fillStyle = "#14110e";
            ctx.fillRect(0, 0, tw, th);
            ctx.drawImage(vid, 0, 0, tw, th);
            posterDataUrl = canvas.toDataURL("image/webp", 0.74);
            if (posterDataUrl.indexOf("data:image/webp") !== 0 || posterDataUrl.length > CFG.maxPhotoDataChars) {
              posterDataUrl = canvas.toDataURL("image/jpeg", 0.7);
            }
          } else {
            posterDataUrl = buildFallbackPosterDataUrl();
          }

          settled = true;
          clearTimeout(failTimer);
          resolve({
            mediaType: "video",
            file: file,
            ext: ext,
            previewUrl: objUrl,
            dataUrl: posterDataUrl,
            width: vw,
            height: vh,
            sizeMB: Number((file.size / (1024 * 1024)).toFixed(1)),
            rawDurationSec: Math.max(1, Math.round(rawDur)),
            durationSec: Math.min(Number(CFG.maxVideoDurationSec) || 60, Math.max(2, Math.round(rawDur)))
          });
        } catch (err) {
          settled = true;
          clearTimeout(failTimer);
          resolve({
            mediaType: "video",
            file: file,
            ext: ext,
            previewUrl: objUrl,
            dataUrl: buildFallbackPosterDataUrl(),
            width: 720,
            height: 720,
            sizeMB: Number((file.size / (1024 * 1024)).toFixed(1)),
            rawDurationSec: 20,
            durationSec: 20
          });
        }
      }

      vid.onerror = function () {
        if (settled) return;
        settled = true;
        clearTimeout(failTimer);
        clearTimeout(fallbackShotTimer);
        URL.revokeObjectURL(objUrl);
        reject(new Error("Formato de vídeo inválido. Escolha um arquivo MP4, MOV ou WebM."));
      };

      vid.onloadedmetadata = function () {
        fallbackShotTimer = setTimeout(capturePoster, 1400);
      };

      vid.onloadeddata = function () {
        const d = isFinite(vid.duration) && vid.duration > 0 ? vid.duration : 2;
        const seekTo = Math.min(0.5, Math.max(0.05, d * 0.12));
        try {
          vid.currentTime = seekTo;
        } catch (e) {
          capturePoster();
        }
      };

      vid.onseeked = function () {
        capturePoster();
      };

      vid.src = objUrl;
      vid.load();
    });
  }

  async function uploadRawVideoChunks(videoPrep, onProgress) {
    const file = videoPrep && videoPrep.file;
    if (!file) throw new Error("Arquivo de vídeo ausente.");

    const apiUrl = resolveVideoApiUrl();
    const chunkSize = 1800000; // ~1.8 MB por bloco
    const totalChunks = Math.max(1, Math.ceil(file.size / chunkSize));

    const initRes = await fetch(apiUrl + "?action=init_upload", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ext: videoPrep.ext || "mp4",
        totalBytes: file.size,
        totalChunks: totalChunks
      })
    });
    const initJson = await initRes.json().catch(function () {
      return null;
    });
    if (!initRes.ok || !initJson || !initJson.ok || !initJson.uploadId) {
      throw new Error(
        (initJson && initJson.error) ||
          "Servidor de vídeos indisponível no momento. Verifique sua conexão ou envie uma foto."
      );
    }

    const uploadId = initJson.uploadId;
    for (let idx = 0; idx < totalChunks; idx++) {
      const start = idx * chunkSize;
      const end = Math.min(file.size, start + chunkSize);
      const slice = file.slice(start, end);

      const q =
        "?action=upload_chunk&upload_id=" +
        encodeURIComponent(uploadId) +
        "&chunk_index=" +
        idx +
        "&total_chunks=" +
        totalChunks;

      const chunkRes = await fetch(apiUrl + q, {
        method: "POST",
        headers: { "Content-Type": "application/octet-stream" },
        body: slice
      });
      const chunkJson = await chunkRes.json().catch(function () {
        return null;
      });
      if (!chunkRes.ok || !chunkJson || !chunkJson.ok) {
        throw new Error((chunkJson && chunkJson.error) || "Falha ao enviar parte do vídeo. Tente novamente.");
      }

      if (typeof onProgress === "function") {
        onProgress(Math.min(100, Math.round(((idx + 1) / totalChunks) * 100)));
      }
    }

    return { uploadId: uploadId };
  }

  async function registerVideoProcessingJob(params) {
    const apiUrl = resolveVideoApiUrl();
    const res = await fetch(apiUrl + "?action=register_job", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        uploadId: params.uploadId,
        petId: params.petId,
        petName: params.petName || "Pet",
        tutorCity: params.tutorCity || "",
        durationHintSec: params.durationHintSec || 15
      })
    });
    const data = await res.json().catch(function () {
      return null;
    });
    if (!res.ok || !data || !data.ok) {
      throw new Error((data && data.error) || "Falha ao registrar vídeo na fila do Bot.");
    }
    return data;
  }

  async function getAdminIdToken(forceRefresh) {
    if (!isFirebaseConfigured()) return "";
    const fb = await loadFirebase();
    const u = fb.auth && fb.auth.currentUser;
    if (!u) return "";
    return u.getIdToken(Boolean(forceRefresh));
  }

  async function deleteServerVideoFiles(uploadIds) {
    const ids = (Array.isArray(uploadIds) ? uploadIds : [uploadIds])
      .map(function (x) {
        return String(x || "").trim();
      })
      .filter(function (x) {
        return /^[a-f0-9]{32}$/.test(x);
      });
    if (ids.length === 0) return;
    try {
      const idToken = await getAdminIdToken(false);
      await fetch(resolveVideoApiUrl() + "?action=delete_video", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: idToken ? "Bearer " + idToken : ""
        },
        body: JSON.stringify({ uploadIds: ids })
      });
    } catch (e) {}
  }

  /* ==========================================================================
     ANTI-SPAM: COOLDOWN + LIMITE MÁXIMO DE 5 ENVIOS POR DISPOSITIVO (JANELA 24H)
     ========================================================================== */
  const DEVICE_WINDOW_MS = 24 * 60 * 60 * 1000;

  function readCookieCount() {
    try {
      const m = document.cookie.match(/(?:^|;\s*)sz_live_cnt=(\d+)/);
      return m ? Math.max(0, Number(m[1]) || 0) : 0;
    } catch (e) {
      return 0;
    }
  }

  function writeCookieCount(cnt) {
    try {
      document.cookie = "sz_live_cnt=" + Math.max(0, Number(cnt) || 0) + "; path=/; max-age=86400; SameSite=Lax";
    } catch (e) {}
  }

  function getDeviceSubmissionsInWindow() {
    const now = Date.now();
    let list = [];
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.deviceHistory);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          list = parsed
            .map(function (t) { return Number(t) || 0; })
            .filter(function (t) { return t > 0 && now - t < DEVICE_WINDOW_MS; });
        }
      }
      localStorage.setItem(STORAGE_KEYS.deviceHistory, JSON.stringify(list));
    } catch (e) {}
    return Math.max(list.length, readCookieCount());
  }

  function getMaxSubmissionsPerDevice() {
    return Math.max(1, Math.round(Number(CFG.maxSubmissionsPerDevice) || 5));
  }

  function getRemainingDeviceSubmissions() {
    const used = getDeviceSubmissionsInWindow();
    return Math.max(0, getMaxSubmissionsPerDevice() - used);
  }

  function resetDeviceSubmissionLimit() {
    try {
      localStorage.removeItem(STORAGE_KEYS.deviceHistory);
      localStorage.removeItem(STORAGE_KEYS.cooldown);
    } catch (e) {}
    writeCookieCount(0);
  }

  function getRemainingCooldownSeconds() {
    try {
      const last = Number(localStorage.getItem(STORAGE_KEYS.cooldown) || 0);
      if (!last) return 0;
      const elapsed = Math.floor((Date.now() - last) / 1000);
      const rem = (CFG.cooldownSeconds || 180) - elapsed;
      return rem > 0 ? rem : 0;
    } catch (e) {
      return 0;
    }
  }

  function recordSubmissionCooldown() {
    const now = Date.now();
    try {
      localStorage.setItem(STORAGE_KEYS.cooldown, String(now));
      let list = [];
      const raw = localStorage.getItem(STORAGE_KEYS.deviceHistory);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          list = parsed
            .map(function (t) { return Number(t) || 0; })
            .filter(function (t) { return t > 0 && now - t < DEVICE_WINDOW_MS; });
        }
      }
      list.push(now);
      localStorage.setItem(STORAGE_KEYS.deviceHistory, JSON.stringify(list));
      writeCookieCount(Math.max(list.length, readCookieCount() + 1));
    } catch (e) {
      writeCookieCount(readCookieCount() + 1);
    }
  }

  /* ==========================================================================
     CONFIGURAÇÕES EM TEMPO REAL (TEMPO 5s-9s E PAUSA DE ENVIOS)
     ========================================================================== */
  function subscribeSettings(callback) {
    if (!isFirebaseConfigured()) {
      const fn = function (s) {
        callback(s, { mode: "demo" });
      };
      demoListeners.settings.add(fn);
      fn(readDemoSettings());
      return function () {
        demoListeners.settings.delete(fn);
      };
    }

    let unsub = null;
    let cancelled = false;

    loadFirebase()
      .then(function (fb) {
        if (cancelled) return;
        const ref = fb.fs.doc(fb.db, "live_config", "settings");
        unsub = fb.fs.onSnapshot(
          ref,
          function (snap) {
            if (snap.exists()) {
              callback(normalizeSettingsObj(snap.data() || {}), { mode: "firebase" });
            } else {
              callback(normalizeSettingsObj({}), { mode: "firebase" });
            }
          },
          function () {
            callback(normalizeSettingsObj({}), { mode: "firebase" });
          }
        );
      })
      .catch(function (err) {
        console.error("Erro ao conectar configurações Firebase:", err);
      });

    return function () {
      cancelled = true;
      if (unsub) unsub();
    };
  }

  async function updateSettings(partial) {
    if (!isFirebaseConfigured()) {
      return writeDemoSettings(partial || {});
    }
    const fb = await loadFirebase();
    const ref = fb.fs.doc(fb.db, "live_config", "settings");
    const payload = { updatedAtMs: Date.now() };
    if (partial.intervalSeconds !== undefined) {
      payload.intervalSeconds = clampInterval(partial.intervalSeconds);
    }
    if (partial.acceptingSubmissions !== undefined) {
      payload.acceptingSubmissions = Boolean(partial.acceptingSubmissions);
    }
    if (partial.youtubeLiveUrl !== undefined) {
      payload.youtubeLiveUrl = sanitizeYoutubeUrl(partial.youtubeLiveUrl);
    }
    if (partial.youtubeOAuthClientId !== undefined) {
      payload.youtubeOAuthClientId = String(partial.youtubeOAuthClientId || "").trim();
    }
    if (partial.ttsEnabled !== undefined) {
      payload.ttsEnabled = Boolean(partial.ttsEnabled);
    }
    if (partial.motionEnabled !== undefined) {
      payload.motionEnabled = Boolean(partial.motionEnabled);
    }
    if (partial.goalEnabled !== undefined) {
      payload.goalEnabled = Boolean(partial.goalEnabled);
    }
    if (partial.goalTitle !== undefined) {
      payload.goalTitle = sanitizeText(partial.goalTitle, 48) || "🎯 Meta da Live: Pets no Telão";
    }
    if (partial.goalTarget !== undefined) {
      const gt = Math.round(Number(partial.goalTarget) || 15);
      payload.goalTarget = Math.min(5000, Math.max(1, gt));
    }
    if (partial.goalManualCurrent !== undefined) {
      const gc = Math.round(Number(partial.goalManualCurrent) || 0);
      payload.goalManualCurrent = Math.min(5000, Math.max(0, gc));
    }
    if (partial.tickerEnabled !== undefined) {
      payload.tickerEnabled = Boolean(partial.tickerEnabled);
    }
    if (partial.tickerCustomText !== undefined) {
      payload.tickerCustomText = sanitizeText(partial.tickerCustomText, 240);
    }
    if (partial.duelEnabled !== undefined) {
      payload.duelEnabled = Boolean(partial.duelEnabled);
    }
    if (partial.duelMediaMode !== undefined) {
      payload.duelMediaMode = partial.duelMediaMode === "video15" ? "video15" : "static";
    }
    if (partial.duelWorldStage !== undefined) {
      payload.duelWorldStage = sanitizeText(partial.duelWorldStage, 24) || "auto";
    }
    if (partial.duelThemeTitle !== undefined) {
      payload.duelThemeTitle = sanitizeText(partial.duelThemeTitle, 56) || "⚔️ Duelo de Fofuras";
    }
    if (partial.quizEnabled !== undefined) {
      payload.quizEnabled = Boolean(partial.quizEnabled);
    }
    if (partial.intermissionEveryPets !== undefined) {
      const iep = Math.round(Number(partial.intermissionEveryPets) || 2);
      payload.intermissionEveryPets = Math.min(12, Math.max(1, iep));
    }
    if (partial.requireTutorLogin !== undefined) {
      payload.requireTutorLogin = Boolean(partial.requireTutorLogin);
    }
    await fb.fs.setDoc(ref, payload, { merge: true });
    return payload;
  }

  /* ==========================================================================
     ENVIO, LISTAGEM EM TEMPO REAL E MODERAÇÃO DE PETS
     ========================================================================== */
  const SOCIAL_NETWORKS = {
    instagram: {
      key: "instagram",
      label: "Instagram",
      placeholder: "Ex: @caramelo.feliz",
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"></rect><circle cx="12" cy="12" r="4.2"></circle><circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none"></circle></svg>'
    },
    tiktok: {
      key: "tiktok",
      label: "TikTok",
      placeholder: "Ex: @meupet.resgatado",
      svg: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 3c.5 2.3 2.1 3.9 4.4 4.3v3.1c-1.6 0-3.1-.5-4.3-1.4v6.2a5.8 5.8 0 1 1-5-5.7v3.2a2.7 2.7 0 1 0 1.9 2.6V3h3z"></path></svg>'
    },
    youtube: {
      key: "youtube",
      label: "YouTube",
      placeholder: "Ex: @DiarioDoMeuPet",
      svg: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.9 4.7 12 4.7 12 4.7s-5.9 0-7.6.5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2 12a29 29 0 0 0 .4 4.8 2.8 2.8 0 0 0 2 2c1.7.5 7.6.5 7.6.5s5.9 0 7.6-.5a2.8 2.8 0 0 0 2-2A29 29 0 0 0 22 12a29 29 0 0 0-.4-4.8zM10 15.3V8.7l5.8 3.3-5.8 3.3z"></path></svg>'
    },
    facebook: {
      key: "facebook",
      label: "Facebook",
      placeholder: "Ex: Amigos dos Animais",
      svg: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.6 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6H17V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.6v3.2h2.8V21h3.2z"></path></svg>'
    },
    outra: {
      key: "outra",
      label: "Outra",
      placeholder: "Ex: Kwai @meupet",
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M16 8v5a2.5 2.5 0 0 0 5 0v-1a9 9 0 1 0-3.9 7.4"></path></svg>'
    }
  };

  function normalizeSocialHandle(networkKey, rawHandle) {
    let val = String(rawHandle || "").replace(/\s+/g, " ").trim();
    if (!val) return { socialNetwork: "", socialHandle: "" };

    const net = SOCIAL_NETWORKS[networkKey] ? networkKey : "instagram";

    // Se o usuário colou o link completo do perfil no celular, extrai apenas o @usuário limpo
    val = val
      .replace(/^https?:\/\/(www\.|m\.)?(instagram\.com|tiktok\.com|youtube\.com|facebook\.com|fb\.com|kwai\.com|x\.com|twitter\.com)\//i, "")
      .replace(/\?.*$/, "")
      .replace(/\/+$/, "")
      .trim();

    if (!val) return { socialNetwork: "", socialHandle: "" };

    // Adiciona @ automaticamente em Instagram/TikTok/YouTube caso não tenha espaços nem @
    if ((net === "instagram" || net === "tiktok" || net === "youtube") && val.charAt(0) !== "@" && val.indexOf(" ") === -1) {
      val = "@" + val.replace(/^@+/, "");
    }

    return {
      socialNetwork: net,
      socialHandle: val.slice(0, 30)
    };
  }

  function getSocialMeta(networkKey) {
    return SOCIAL_NETWORKS[networkKey] || null;
  }

  const PET_CURIOSITIES = [
    {
      field: "curiositySleep",
      icon: "🛏️",
      shortLabel: "Onde dorme",
      question: "🛏️ Onde ele(a) costuma dormir?",
      options: [
        "Dorme junto com o dono",
        "Dorme na cama ou sofá",
        "Dorme na própria caminha",
        "Dorme em qualquer lugar"
      ]
    },
    {
      field: "curiosityLove",
      icon: "🍖",
      shortLabel: "Maior paixão",
      question: "🍖 O que ele(a) mais ama fazer?",
      options: [
        "Pedir petisco o dia todo",
        "Passear e correr na rua",
        "Ganhar carinho na barriga",
        "Brincar e aprontar em casa"
      ]
    },
    {
      field: "curiosityVibe",
      icon: "🎭",
      shortLabel: "Personalidade",
      question: "🎭 Qual é o jeitinho dele(a)?",
      options: [
        "Grudinho e super carinhoso",
        "Espoleta que não para quieto",
        "Calminho e dorminhoco",
        "Rei / Rainha cheio(a) de pose"
      ]
    }
  ];

  const PHOTO_ANIM_STYLES = {
    realeza: {
      key: "realeza",
      icon: "👑",
      label: "👑 Realeza VIP",
      stamp: "👑 Realeza da Live"
    },
    amor: {
      key: "amor",
      icon: "💖",
      label: "💖 Chuva de Amor",
      stamp: "💖 Xodó da Família"
    },
    festa: {
      key: "festa",
      icon: "🎉",
      label: "🎉 Festa & Patinhas",
      stamp: "🎉 Estrela da Festa"
    }
  };

  const FIGHTER_PRESETS = {
    breeds: [
      "Shih Tzu",
      "Shih Tzu • Preto e Branco",
      "Shih Tzu • Dourado/Branco",
      "Shih Tzu • Branquinho",
      "Shih Tzu • Pretinho",
      "Vira-Lata Caramelo",
      "SRD / Pet Resgatado",
      "Gatinho(a)",
      "Pinscher",
      "Yorkshire",
      "Lhasa Apso",
      "Spitz / Lulu",
      "Pug / Bulldog",
      "Salsicha (Dachshund)",
      "Poodle / Maltês",
      "Golden / Labrador",
      "Outra Raça"
    ],
    weights: [
      "Até 3 kg (Peso Pena)",
      "3 a 5 kg",
      "5 a 7 kg",
      "7 a 10 kg",
      "10 a 18 kg",
      "Acima de 18 kg (Peso Pesado)"
    ],
    skills: [
      "🥰 Mordida de carinho",
      "🦷 Mordida no desconhecido",
      "🔊 Late alto pra tudo",
      "💦 Faz xixi dentro de casa",
      "💩 Faz cocô dentro de casa",
      "🙈 Come cocô (clássico!)",
      "🍖 Rouba petisco e corre",
      "🛋️ Dono do sofá e da cama",
      "🧦 Destruidor de chinelo",
      "👀 Olhar pidão no almoço"
    ]
  };

  function sanitizePresetValue(val, allowedList, fallbackVal) {
    const clean = sanitizeText(val, 48);
    if (allowedList.indexOf(clean) >= 0) return clean;
    return fallbackVal || "";
  }

  function sanitizeText(str, maxLen) {
    return String(str || "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, maxLen);
  }

  async function submitPet(input) {
    if (getRemainingDeviceSubmissions() <= 0) {
      throw new Error(
        "Limite atingido: cada dispositivo pode enviar no máximo " +
          getMaxSubmissionsPerDevice() +
          " participações na live de hoje."
      );
    }
    const petName = sanitizeText(input.petName, 25);
    const tutorCity = sanitizeText(input.tutorCity, 35);
    const social = normalizeSocialHandle(input.socialNetwork, input.socialHandle);
    const curiositySleep = sanitizeText(input.curiositySleep, 45);
    const curiosityLove = sanitizeText(input.curiosityLove, 45);
    const curiosityVibe = sanitizeText(input.curiosityVibe, 45);
    const fighterBreed = sanitizePresetValue(input.fighterBreed, FIGHTER_PRESETS.breeds, "Shih Tzu");
    const fighterWeight = sanitizePresetValue(input.fighterWeight, FIGHTER_PRESETS.weights, "5 a 7 kg");
    const fighterSkill1 = sanitizePresetValue(
      input.fighterSkill1,
      FIGHTER_PRESETS.skills,
      "🥰 Mordida de carinho"
    );
    let fighterSkill2 = sanitizePresetValue(input.fighterSkill2, FIGHTER_PRESETS.skills, "");
    if (fighterSkill2 === fighterSkill1) fighterSkill2 = "";
    const message = sanitizeText(input.message, 90);
    const authorized = input.authorized === true;
    const photoData = String(input.photoData || "");
    const mediaType = input.mediaType === "video" ? "video" : "photo";
    const photoData2 = mediaType === "photo" ? String(input.photoData2 || "") : "";
    const photoData3 = mediaType === "photo" ? String(input.photoData3 || "") : "";
    const rawAnim = String(input.photoAnimStyle || "realeza").trim().toLowerCase();
    const photoAnimStyle =
      mediaType === "photo" && PHOTO_ANIM_STYLES[rawAnim] ? rawAnim : (mediaType === "photo" ? "realeza" : "");
    const videoUploadId = mediaType === "video" ? sanitizeText(input.videoUploadId || "", 40) : "";
    const videoDurationSec =
      mediaType === "video"
        ? Math.min(65, Math.max(1, Math.round(Number(input.videoDurationSec) || 15)))
        : 0;

    if (!petName) throw new Error("Informe o nome do pet (máx. 25 caracteres).");
    if (!authorized) throw new Error("Marque a autorização de exibição para participar da Live.");
    if (photoData.indexOf("data:image/") !== 0) throw new Error("Envie uma foto ou vídeo válido do seu pet.");
    if (photoData.length > 450000) throw new Error("A imagem ficou acima do limite permitido. Tente outra foto.");
    if (photoData2 && (photoData2.indexOf("data:image/") !== 0 || photoData2.length > 300000)) {
      throw new Error("A 2ª foto ficou acima do limite permitido. Tente outra imagem.");
    }
    if (photoData3 && (photoData3.indexOf("data:image/") !== 0 || photoData3.length > 300000)) {
      throw new Error("A 3ª foto ficou acima do limite permitido. Tente outra imagem.");
    }
    if (photoData.length + photoData2.length + photoData3.length > 840000) {
      throw new Error("As fotos somadas ficaram grandes demais. Escolha fotos mais leves.");
    }
    if (mediaType === "video" && !videoUploadId && isFirebaseConfigured()) {
      throw new Error("O upload do vídeo ainda não foi concluído.");
    }

    const now = Date.now();

    if (!isFirebaseConfigured()) {
      const settings = readDemoSettings();
      if (!settings.acceptingSubmissions) {
        throw new Error("O envio de novas fotos e vídeos está temporariamente pausado pelo moderador.");
      }
      const list = readDemoPets();
      const newPet = {
        id: "demo-" + now + "-" + Math.random().toString(36).slice(2, 7),
        petName: petName,
        tutorCity: tutorCity,
        socialNetwork: social.socialNetwork,
        socialHandle: social.socialHandle,
        curiositySleep: curiositySleep,
        curiosityLove: curiosityLove,
        curiosityVibe: curiosityVibe,
        fighterBreed: fighterBreed,
        fighterWeight: fighterWeight,
        fighterSkill1: fighterSkill1,
        fighterSkill2: fighterSkill2,
        message: message,
        authorized: true,
        photoData: photoData,
        photoData2: photoData2,
        photoData3: photoData3,
        photoAnimStyle: photoAnimStyle,
        mediaType: mediaType,
        videoStatus: mediaType === "video" ? (input.demoVideoUrl ? "ready" : "processing") : "none",
        videoUploadId: videoUploadId,
        videoUrl: String(input.demoVideoUrl || ""),
        videoDurationSec: videoDurationSec,
        videoMuted: false,
        status: "pending",
        createdAtMs: now,
        approvedAtMs: null
      };
      list.unshift(newPet);
      writeDemoPets(list);
      recordSubmissionCooldown();
      return newPet;
    }

    const fb = await loadFirebase();
    const currentUser = fb.auth && fb.auth.currentUser;
    if (input.requireTutorLogin !== false && !currentUser) {
      throw new Error("Faça login rápido com sua conta Google acima para cadastrar seu pet na Arena e acompanhar suas vitórias!");
    }
    const colRef = fb.fs.collection(fb.db, "live_pets");
    const readyDirectUrl =
      mediaType === "video" &&
      input.videoUrl &&
      /^https:\/\/(www\.)?shihtzuz\.com\.br\/live\/videos_ready\/pet_[a-f0-9]{32}\.(mp4|webm|mov)$/i.test(
        String(input.videoUrl)
      )
        ? String(input.videoUrl)
        : "";
    const docData = {
      petName: petName,
      tutorCity: tutorCity,
      socialNetwork: social.socialNetwork,
      socialHandle: social.socialHandle,
      curiositySleep: curiositySleep,
      curiosityLove: curiosityLove,
      curiosityVibe: curiosityVibe,
      fighterBreed: fighterBreed,
      fighterWeight: fighterWeight,
      fighterSkill1: fighterSkill1,
      fighterSkill2: fighterSkill2,
      message: message,
      authorized: true,
      photoData: photoData,
      photoData2: photoData2,
      photoData3: photoData3,
      photoAnimStyle: photoAnimStyle,
      mediaType: mediaType,
      videoStatus: mediaType === "video" ? (readyDirectUrl ? "ready" : "processing") : "none",
      videoUploadId: videoUploadId,
      videoUrl: readyDirectUrl,
      videoDurationSec: videoDurationSec,
      videoMuted: false,
      status: "pending",
      createdAt: fb.fs.serverTimestamp(),
      createdAtMs: now,
      approvedAtMs: null
    };
    if (currentUser && currentUser.uid) {
      docData.tutorUid = String(currentUser.uid);
      docData.tutorDisplayName = sanitizeText(currentUser.displayName || "Tutor", 40);
      docData.lastDuelBoostAtMs = 0;
    }
    let docRef;
    try {
      docRef = await fb.fs.addDoc(colRef, docData);
    } catch (err) {
      if (err && /permission|insufficient/i.test(String(err.message || ""))) {
        const legacyDoc = Object.assign({}, docData);
        delete legacyDoc.tutorUid;
        delete legacyDoc.tutorDisplayName;
        delete legacyDoc.lastDuelBoostAtMs;
        docRef = await fb.fs.addDoc(colRef, legacyDoc);
      } else {
        throw err;
      }
    }
    recordSubmissionCooldown();
    return Object.assign({ id: docRef.id }, docData);
  }

  function normalizePetDoc(id, d) {
    let createdMs = Number(d.createdAtMs) || 0;
    if (!createdMs && d.createdAt && typeof d.createdAt.toMillis === "function") {
      createdMs = d.createdAt.toMillis();
    }
    const socialNet = SOCIAL_NETWORKS[d.socialNetwork] ? String(d.socialNetwork) : (d.socialHandle ? "outra" : "");
    const mType = d.mediaType === "video" ? "video" : "photo";
    const pAnim = PHOTO_ANIM_STYLES[d.photoAnimStyle] ? String(d.photoAnimStyle) : "";
    const p1 = String(d.photoData || "");
    const p2 = String(d.photoData2 || "");
    const p3 = String(d.photoData3 || "");
    const photosList = [p1, p2, p3].filter(function (x) {
      return x.indexOf("data:image/") === 0;
    });
    let hash = 0;
    const hSeed = String(id || d.petName || "pet");
    for (let hi = 0; hi < hSeed.length; hi++) hash = (hash * 31 + hSeed.charCodeAt(hi)) >>> 0;
    const fBreed =
      FIGHTER_PRESETS.breeds.indexOf(d.fighterBreed) >= 0 ? String(d.fighterBreed) : "Shih Tzu";
    const fWeight =
      FIGHTER_PRESETS.weights.indexOf(d.fighterWeight) >= 0
        ? String(d.fighterWeight)
        : FIGHTER_PRESETS.weights[1 + (hash % 3)];
    const fSkill1 =
      FIGHTER_PRESETS.skills.indexOf(d.fighterSkill1) >= 0
        ? String(d.fighterSkill1)
        : FIGHTER_PRESETS.skills[hash % FIGHTER_PRESETS.skills.length];
    let fSkill2 =
      FIGHTER_PRESETS.skills.indexOf(d.fighterSkill2) >= 0
        ? String(d.fighterSkill2)
        : d.fighterSkill1
        ? ""
        : FIGHTER_PRESETS.skills[(hash + 3) % FIGHTER_PRESETS.skills.length];
    if (fSkill2 === fSkill1) fSkill2 = "";

    return {
      id: id,
      petName: String(d.petName || "Pet"),
      tutorCity: String(d.tutorCity || ""),
      socialNetwork: socialNet,
      socialHandle: String(d.socialHandle || ""),
      curiositySleep: String(d.curiositySleep || ""),
      curiosityLove: String(d.curiosityLove || ""),
      curiosityVibe: String(d.curiosityVibe || ""),
      fighterBreed: fBreed,
      fighterWeight: fWeight,
      fighterSkill1: fSkill1,
      fighterSkill2: fSkill2,
      message: String(d.message || ""),
      authorized: Boolean(d.authorized),
      photoData: p1,
      photoData2: p2,
      photoData3: p3,
      photos: photosList.length > 0 ? photosList : (p1 ? [p1] : []),
      photoAnimStyle: pAnim,
      mediaType: mType,
      videoStatus: mType === "video" ? String(d.videoStatus || (d.videoUrl ? "ready" : "processing")) : "none",
      videoUploadId: String(d.videoUploadId || ""),
      videoUrl: String(d.videoUrl || ""),
      videoDurationSec: Math.min(65, Math.max(0, Number(d.videoDurationSec) || 0)),
      videoMuted: Boolean(d.videoMuted),
      status: String(d.status || "pending"),
      tutorUid: String(d.tutorUid || ""),
      tutorDisplayName: String(d.tutorDisplayName || ""),
      lastDuelBoostAtMs: Number(d.lastDuelBoostAtMs) || 0,
      createdAtMs: createdMs || Date.now(),
      approvedAtMs: Number(d.approvedAtMs) || null
    };
  }

  // Usado pela Tela OBS (/live/tela) — lê apenas aprovados, sem exigir login no OBS
  function subscribeApprovedPets(callback, onError) {
    if (!isFirebaseConfigured()) {
      const fn = function (allPets) {
        const approved = allPets
          .filter(function (p) {
            return p.status === "approved";
          })
          .sort(function (a, b) {
            return (a.approvedAtMs || a.createdAtMs) - (b.approvedAtMs || b.createdAtMs);
          });
        callback(approved, { mode: "demo" });
      };
      demoListeners.pets.add(fn);
      fn(readDemoPets());
      return function () {
        demoListeners.pets.delete(fn);
      };
    }

    let unsub = null;
    let cancelled = false;

    loadFirebase()
      .then(function (fb) {
        if (cancelled) return;
        const q = fb.fs.query(
          fb.fs.collection(fb.db, "live_pets"),
          fb.fs.where("status", "==", "approved")
        );
        unsub = fb.fs.onSnapshot(
          q,
          function (snap) {
            const list = [];
            snap.forEach(function (docSnap) {
              list.push(normalizePetDoc(docSnap.id, docSnap.data() || {}));
            });
            list.sort(function (a, b) {
              return (a.approvedAtMs || a.createdAtMs) - (b.approvedAtMs || b.createdAtMs);
            });
            callback(list, { mode: "firebase" });
          },
          function (err) {
            console.error("Erro ao sincronizar fila aprovada no OBS:", err);
            if (onError) onError(err);
          }
        );
      })
      .catch(function (err) {
        if (onError) onError(err);
      });

    return function () {
      cancelled = true;
      if (unsub) unsub();
    };
  }

  // Usado pelo Painel de Moderação (/live/admin) — lê pendentes, aprovados e recusados
  function subscribeAllPetsAdmin(callback, onError) {
    if (!isFirebaseConfigured()) {
      const fn = function (allPets) {
        const sorted = allPets.slice().sort(function (a, b) {
          return (b.createdAtMs || 0) - (a.createdAtMs || 0);
        });
        callback(sorted, { mode: "demo" });
      };
      demoListeners.pets.add(fn);
      fn(readDemoPets());
      return function () {
        demoListeners.pets.delete(fn);
      };
    }

    let unsub = null;
    let cancelled = false;

    loadFirebase()
      .then(function (fb) {
        if (cancelled) return;
        const colRef = fb.fs.collection(fb.db, "live_pets");
        unsub = fb.fs.onSnapshot(
          colRef,
          function (snap) {
            const list = [];
            snap.forEach(function (docSnap) {
              list.push(normalizePetDoc(docSnap.id, docSnap.data() || {}));
            });
            list.sort(function (a, b) {
              return (b.createdAtMs || 0) - (a.createdAtMs || 0);
            });
            callback(list, { mode: "firebase" });
          },
          function (err) {
            console.error("Erro ao carregar fila completa no painel:", err);
            if (onError) onError(err);
          }
        );
      })
      .catch(function (err) {
        if (onError) onError(err);
      });

    return function () {
      cancelled = true;
      if (unsub) unsub();
    };
  }

  async function setPetStatus(petId, newStatus) {
    const now = Date.now();
    if (!isFirebaseConfigured()) {
      const list = readDemoPets().map(function (p) {
        if (p.id !== petId) return p;
        return Object.assign({}, p, {
          status: newStatus,
          approvedAtMs: newStatus === "approved" ? now : null
        });
      });
      writeDemoPets(list);
      return;
    }

    const fb = await loadFirebase();
    const ref = fb.fs.doc(fb.db, "live_pets", petId);
    await fb.fs.updateDoc(ref, {
      status: newStatus,
      approvedAtMs: newStatus === "approved" ? now : null
    });
  }

  async function updatePetVideoMeta(petId, partial) {
    if (!petId || !partial) return;
    if (!isFirebaseConfigured()) {
      const list = readDemoPets().map(function (p) {
        if (p.id !== petId) return p;
        return Object.assign({}, p, partial);
      });
      writeDemoPets(list);
      return;
    }
    const fb = await loadFirebase();
    const ref = fb.fs.doc(fb.db, "live_pets", petId);
    const payload = {};
    if (partial.videoMuted !== undefined) payload.videoMuted = Boolean(partial.videoMuted);
    if (partial.videoStatus !== undefined) payload.videoStatus = String(partial.videoStatus);
    if (partial.videoUrl !== undefined) payload.videoUrl = String(partial.videoUrl);
    if (partial.videoDurationSec !== undefined) {
      payload.videoDurationSec = Math.min(65, Math.max(1, Number(partial.videoDurationSec) || 15));
    }
    await fb.fs.updateDoc(ref, payload);
  }

  async function deletePet(petId, videoUploadId) {
    if (!isFirebaseConfigured()) {
      const list = readDemoPets().filter(function (p) {
        return p.id !== petId;
      });
      writeDemoPets(list);
      return;
    }

    const fb = await loadFirebase();
    await fb.fs.deleteDoc(fb.fs.doc(fb.db, "live_pets", petId));
    if (videoUploadId) {
      deleteServerVideoFiles([videoUploadId]);
    }
  }

  async function clearPetsByFilter(filterMode) {
    if (!isFirebaseConfigured()) {
      const current = readDemoPets();
      const remaining = filterMode === "all"
        ? []
        : current.filter(function (p) {
            return p.status !== filterMode;
          });
      writeDemoPets(remaining);
      return current.length - remaining.length;
    }

    const fb = await loadFirebase();
    const colRef = fb.fs.collection(fb.db, "live_pets");
    const q = filterMode === "all"
      ? colRef
      : fb.fs.query(colRef, fb.fs.where("status", "==", filterMode));
    const snap = await fb.fs.getDocs(q);
    const docs = [];
    const videoUploadIds = [];
    snap.forEach(function (d) {
      docs.push(d.ref);
      const data = d.data() || {};
      if (data.videoUploadId) {
        videoUploadIds.push(String(data.videoUploadId));
      }
    });

    for (let i = 0; i < docs.length; i += 400) {
      const batch = fb.fs.writeBatch(fb.db);
      docs.slice(i, i + 400).forEach(function (ref) {
        batch.delete(ref);
      });
      await batch.commit();
    }
    if (videoUploadIds.length > 0) {
      deleteServerVideoFiles(videoUploadIds);
    }
    return docs.length;
  }

  /* ==========================================================================
     GERADOR DE PETS DE EXEMPLO (PARA TESTAR O OBS E MODERAÇÃO EM 1 CLIQUE)
     ========================================================================== */
  function createSamplePetIllustration(opts) {
    const c = document.createElement("canvas");
    c.width = opts.w;
    c.height = opts.h;
    const ctx = c.getContext("2d");

    const grad = ctx.createLinearGradient(0, 0, opts.w, opts.h);
    grad.addColorStop(0, opts.bg1);
    grad.addColorStop(1, opts.bg2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, opts.w, opts.h);

    ctx.fillStyle = "rgba(255,255,255,0.16)";
    ctx.beginPath();
    ctx.arc(opts.w * 0.5, opts.h * 0.46, Math.min(opts.w, opts.h) * 0.34, 0, Math.PI * 2);
    ctx.fill();

    // Ilustração estilizada de ShihTzu fofo para teste visual vertical/horizontal
    const cx = opts.w * 0.5;
    const cy = opts.h * 0.48;
    const r = Math.min(opts.w, opts.h) * 0.22;

    // Orelhinhas caídas
    ctx.fillStyle = opts.earColor;
    ctx.beginPath();
    ctx.ellipse(cx - r * 0.95, cy + r * 0.15, r * 0.42, r * 0.85, 0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(cx + r * 0.95, cy + r * 0.15, r * 0.42, r * 0.85, -0.22, 0, Math.PI * 2);
    ctx.fill();

    // Rostinho peludo
    ctx.fillStyle = opts.furColor;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();

    // Topetinho com lacinho dourado
    ctx.beginPath();
    ctx.arc(cx, cy - r * 0.95, r * 0.42, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f0c14b";
    ctx.beginPath();
    ctx.ellipse(cx - r * 0.18, cy - r * 0.72, r * 0.2, r * 0.12, -0.3, 0, Math.PI * 2);
    ctx.ellipse(cx + r * 0.18, cy - r * 0.72, r * 0.2, r * 0.12, 0.3, 0, Math.PI * 2);
    ctx.fill();

    // Olhinhos brilhantes
    ctx.fillStyle = "#1c1510";
    ctx.beginPath();
    ctx.arc(cx - r * 0.36, cy - r * 0.08, r * 0.15, 0, Math.PI * 2);
    ctx.arc(cx + r * 0.36, cy - r * 0.08, r * 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(cx - r * 0.4, cy - r * 0.13, r * 0.05, 0, Math.PI * 2);
    ctx.arc(cx + r * 0.32, cy - r * 0.13, r * 0.05, 0, Math.PI * 2);
    ctx.fill();

    // Focinho e linguinha
    ctx.fillStyle = "#2b2019";
    ctx.beginPath();
    ctx.ellipse(cx, cy + r * 0.14, r * 0.16, r * 0.11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f47280";
    ctx.beginPath();
    ctx.ellipse(cx, cy + r * 0.34, r * 0.11, r * 0.15, 0, 0, Math.PI * 2);
    ctx.fill();

    // Legenda de proporção
    ctx.fillStyle = "rgba(20,17,14,0.68)";
    ctx.fillRect(0, opts.h - 66, opts.w, 66);
    ctx.fillStyle = "#ffe27a";
    ctx.font = "bold 24px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(opts.badge, cx, opts.h - 26);

    return c.toDataURL("image/jpeg", 0.84);
  }

  function seedDemoPets() {
    if (isFirebaseConfigured()) return 0;
    const now = Date.now();
    const samples = [
      {
        id: "demo-sample-1-" + now,
        petName: "Melzinha",
        tutorCity: "Camila • Curitiba/PR",
        message: "Assistindo a live do ShihTzu Brazil de lacinho novo no sofá!",
        authorized: true,
        photoData: createSamplePetIllustration({
          w: 720,
          h: 1080,
          bg1: "#5b3b24",
          bg2: "#241811",
          furColor: "#fbf6ee",
          earColor: "#b8844f",
          badge: "Foto Vertical de Celular (9:16)"
        }),
        status: "approved",
        createdAtMs: now - 120000,
        approvedAtMs: now - 90000
      },
      {
        id: "demo-sample-2-" + now,
        petName: "Theo",
        tutorCity: "Rafael • São Paulo/SP",
        message: "Acabou de tomar banho e já veio acompanhar a live!",
        authorized: true,
        photoData: createSamplePetIllustration({
          w: 1080,
          h: 760,
          bg1: "#2a3f54",
          bg2: "#141d26",
          furColor: "#efe4d2",
          earColor: "#4a3728",
          badge: "Foto Horizontal (16:11)"
        }),
        status: "approved",
        createdAtMs: now - 80000,
        approvedAtMs: now - 45000
      },
      {
        id: "demo-sample-3-" + now,
        petName: "Pipoca",
        tutorCity: "Juliana • Belo Horizonte/MG",
        message: "Manda um beijo pra Pipoca! Ela tem 3 aninhos e ama petisco.",
        authorized: true,
        photoData: createSamplePetIllustration({
          w: 900,
          h: 900,
          bg1: "#4b2c4e",
          bg2: "#1d1320",
          furColor: "#fffaf2",
          earColor: "#8c6239",
          badge: "Foto Quadrada (1:1)"
        }),
        status: "pending",
        createdAtMs: now - 15000,
        approvedAtMs: null
      }
    ];

    const existing = readDemoPets();
    writeDemoPets(samples.concat(existing));
    return samples.length;
  }

  /* ==========================================================================
     AUTENTICAÇÃO & PERFIL PÚBLICO DO TUTOR (GOOGLE LOGIN + BARRA DE ENERGIA RPG)
     ========================================================================== */
  function onTutorAuthChanged(callback) {
    if (!isFirebaseConfigured()) {
      callback({
        uid: "demo-tutor-uid",
        displayName: "Tutor Visitante (Demo)",
        email: "tutor@shihtzuz.com.br",
        photoURL: "",
        isDemo: true
      });
      return function () {};
    }

    let unsub = null;
    let cancelled = false;
    loadFirebase()
      .then(function (fb) {
        if (cancelled) return;
        if (typeof fb.authMod.getRedirectResult === "function") {
          fb.authMod.getRedirectResult(fb.auth).catch(function () {});
        }
        unsub = fb.authMod.onAuthStateChanged(fb.auth, function (user) {
          callback(user || null);
        });
      })
      .catch(function () {
        callback(null);
      });

    return function () {
      cancelled = true;
      if (unsub) unsub();
    };
  }

  async function signInTutorWithGoogle() {
    if (!isFirebaseConfigured()) {
      return { uid: "demo-tutor-uid", displayName: "Tutor Demo", isDemo: true };
    }
    const fb = await loadFirebase();
    const provider = new fb.authMod.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    try {
      const cred = await fb.authMod.signInWithPopup(fb.auth, provider);
      return cred && cred.user;
    } catch (err) {
      const code = (err && err.code) || "";
      if (
        code === "auth/popup-blocked" ||
        code === "auth/operation-not-supported-in-this-environment"
      ) {
        await fb.authMod.signInWithRedirect(fb.auth, provider);
        return null;
      }
      if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") {
        throw new Error("Login cancelado antes de concluir. Toque novamente para entrar.");
      }
      throw new Error(err.message || ("Não foi possível entrar com o Google: " + code));
    }
  }

  async function signOutTutor() {
    if (!isFirebaseConfigured()) return;
    const fb = await loadFirebase();
    await fb.authMod.signOut(fb.auth);
  }

  async function registerTutorWithEmail(nameInput, emailInput, passwordInput) {
    const cleanName = sanitizeText(nameInput, 40);
    const cleanEmail = String(emailInput || "").trim().toLowerCase();
    const pass = String(passwordInput || "");
    if (!cleanName) throw new Error("Informe seu nome ou apelido.");
    if (!cleanEmail || cleanEmail.indexOf("@") < 1) throw new Error("Informe um e-mail válido.");
    if (pass.length < 6) throw new Error("Crie uma senha com pelo menos 6 caracteres.");
    if (!isFirebaseConfigured()) {
      return { uid: "demo-email-uid", displayName: cleanName, email: cleanEmail, isDemo: true };
    }
    const fb = await loadFirebase();
    try {
      const cred = await fb.authMod.createUserWithEmailAndPassword(fb.auth, cleanEmail, pass);
      if (cred && cred.user && typeof fb.authMod.updateProfile === "function") {
        await fb.authMod.updateProfile(cred.user, { displayName: cleanName }).catch(function () {});
      }
      if (cred && cred.user && typeof fb.authMod.sendEmailVerification === "function") {
        fb.authMod
          .sendEmailVerification(cred.user, { url: "https://shihtzuz.com.br/conta/" })
          .catch(function () {
            fb.authMod.sendEmailVerification(cred.user).catch(function () {});
          });
      }
      return cred && cred.user;
    } catch (err) {
      const code = (err && err.code) || "";
      if (code === "auth/email-already-in-use") {
        throw new Error("Este e-mail já possui conta! Troque para 'Já tenho conta' para entrar.");
      }
      if (code === "auth/invalid-email") {
        throw new Error("Formato de e-mail inválido.");
      }
      if (code === "auth/weak-password") {
        throw new Error("Escolha uma senha mais forte (mínimo de 6 caracteres).");
      }
      if (code === "auth/operation-not-allowed") {
        throw new Error("Cadastro por e-mail sendo ativado — você também pode entrar em 1 toque com o Google!");
      }
      throw new Error(err.message || "Erro ao criar conta por e-mail.");
    }
  }

  async function signInTutorWithEmail(emailInput, passwordInput) {
    const cleanEmail = String(emailInput || "").trim().toLowerCase();
    const pass = String(passwordInput || "");
    if (!cleanEmail || cleanEmail.indexOf("@") < 1) throw new Error("Digite seu e-mail.");
    if (!pass) throw new Error("Digite sua senha.");
    if (!isFirebaseConfigured()) {
      return { uid: "demo-email-uid", displayName: cleanEmail.split("@")[0], email: cleanEmail, isDemo: true };
    }
    const fb = await loadFirebase();
    try {
      const cred = await fb.authMod.signInWithEmailAndPassword(fb.auth, cleanEmail, pass);
      return cred && cred.user;
    } catch (err) {
      const code = (err && err.code) || "";
      if (
        code === "auth/invalid-credential" ||
        code === "auth/wrong-password" ||
        code === "auth/user-not-found"
      ) {
        throw new Error("E-mail ou senha incorretos. Confira os dados ou clique em 'Esqueci a senha'.");
      }
      throw new Error(err.message || "Erro ao entrar com e-mail e senha.");
    }
  }

  async function resetTutorPassword(emailInput) {
    const cleanEmail = String(emailInput || "").trim().toLowerCase();
    if (!cleanEmail || cleanEmail.indexOf("@") < 1) {
      throw new Error("Digite seu e-mail no campo acima para receber o link de redefinição.");
    }
    if (!isFirebaseConfigured()) return true;
    const fb = await loadFirebase();
    try {
      await fb.authMod.sendPasswordResetEmail(fb.auth, cleanEmail, { url: "https://shihtzuz.com.br/conta/" });
    } catch (e) {
      await fb.authMod.sendPasswordResetEmail(fb.auth, cleanEmail);
    }
    return true;
  }

  function subscribeMyPets(tutorUid, callback, onError) {
    const cleanUid = String(tutorUid || "").trim();
    if (!cleanUid) {
      callback([]);
      return function () {};
    }
    if (!isFirebaseConfigured()) {
      const all = readDemoPets();
      callback(all);
      return function () {};
    }

    let unsub = null;
    let cancelled = false;
    loadFirebase()
      .then(function (fb) {
        if (cancelled) return;
        const q = fb.fs.query(
          fb.fs.collection(fb.db, "live_pets"),
          fb.fs.where("tutorUid", "==", cleanUid)
        );
        unsub = fb.fs.onSnapshot(
          q,
          function (snap) {
            const items = [];
            snap.forEach(function (docSnap) {
              items.push(normalizePetDoc(docSnap.id, docSnap.data()));
            });
            items.sort(function (a, b) {
              return (b.createdAtMs || 0) - (a.createdAtMs || 0);
            });
            callback(items);
          },
          function (err) {
            if (onError) onError(err);
            else callback([]);
          }
        );
      })
      .catch(function (err) {
        if (onError) onError(err);
        else callback([]);
      });

    return function () {
      cancelled = true;
      if (unsub) unsub();
    };
  }

  function getPetDuelEnergyState(pet, nowMs) {
    const now = Number(nowMs) || Date.now();
    const last = Number((pet && pet.lastDuelBoostAtMs) || 0);
    if (!last) {
      return { ready: true, remainingMs: 0, remainingSec: 0, pct: 100 };
    }
    const elapsed = Math.max(0, now - last);
    if (elapsed >= DUEL_COOLDOWN_MS) {
      return { ready: true, remainingMs: 0, remainingSec: 0, pct: 100 };
    }
    const remMs = DUEL_COOLDOWN_MS - elapsed;
    const pct = Math.max(4, Math.min(99, Math.round((elapsed / DUEL_COOLDOWN_MS) * 100)));
    return {
      ready: false,
      remainingMs: remMs,
      remainingSec: Math.ceil(remMs / 1000),
      pct: pct
    };
  }

  async function boostMyPetForDuel(petId) {
    const cleanId = String(petId || "").trim();
    if (!cleanId) throw new Error("Pet inválido.");
    const now = Date.now();

    if (!isFirebaseConfigured()) {
      const list = readDemoPets().map(function (p) {
        if (p.id === cleanId) {
          return Object.assign({}, p, { approvedAtMs: now, lastDuelBoostAtMs: now });
        }
        return p;
      });
      writeDemoPets(list);
      return { ok: true, boostedAtMs: now };
    }

    const fb = await loadFirebase();
    const user = fb.auth && fb.auth.currentUser;
    if (!user) throw new Error("Entre na sua conta Google para enviar seu pet para um novo duelo.");

    const ref = fb.fs.doc(fb.db, "live_pets", cleanId);
    const snap = await fb.fs.getDoc(ref);
    if (!snap.exists()) throw new Error("Pet não encontrado.");
    const data = snap.data() || {};
    if (data.tutorUid && data.tutorUid !== user.uid && !isAuthorizedAdminUser(user)) {
      throw new Error("Este pet pertence a outro tutor.");
    }
    if (data.status !== "approved") {
      throw new Error("Aguarde a aprovação inicial da moderação para entrar nos duelos!");
    }
    const energy = getPetDuelEnergyState({ lastDuelBoostAtMs: data.lastDuelBoostAtMs }, now);
    if (!energy.ready) {
      const mins = Math.floor(energy.remainingSec / 60);
      const secs = energy.remainingSec % 60;
      throw new Error(
        "⚡ Energia recarregando! Aguarde " +
          (mins > 0 ? mins + "m " : "") +
          secs +
          "s para puxar novo duelo com este pet."
      );
    }

    await fb.fs.updateDoc(ref, {
      approvedAtMs: now,
      lastDuelBoostAtMs: now
    });
    return { ok: true, boostedAtMs: now };
  }

  /* ==========================================================================
     AUTENTICAÇÃO DO PAINEL DE MODERAÇÃO (/live/admin) — GOOGLE 2FA EXCLUSIVO
     ========================================================================== */
  function getAllowedAdminEmails() {
    const rawList = Array.isArray(CFG.allowedAdminEmails) ? CFG.allowedAdminEmails : [];
    const normalized = rawList
      .map(function (e) { return String(e || "").trim().toLowerCase(); })
      .filter(Boolean);
    if (normalized.length === 0 && CFG.adminEmail) {
      normalized.push(String(CFG.adminEmail).trim().toLowerCase());
    }
    return normalized;
  }

  function isAuthorizedAdminUser(user) {
    if (!user) return false;
    if (user.isDemo) return true;
    const email = String(user.email || "").trim().toLowerCase();
    if (!email || user.emailVerified === false) return false;
    const allowed = getAllowedAdminEmails();
    return allowed.indexOf(email) >= 0;
  }

  function onAdminAuthChanged(callback) {
    if (!isFirebaseConfigured()) {
      const fn = function (user) {
        callback(user, { mode: "demo" });
      };
      demoListeners.auth.add(fn);
      fn(isDemoAdminLogged() ? { email: "demo@shihtzuz.com.br", isDemo: true } : null);
      return function () {
        demoListeners.auth.delete(fn);
      };
    }

    let unsub = null;
    let cancelled = false;

    loadFirebase()
      .then(function (fb) {
        if (cancelled) return;
        unsub = fb.authMod.onAuthStateChanged(fb.auth, function (user) {
          if (user && !isAuthorizedAdminUser(user)) {
            const rejectedEmail = String(user.email || "conta não autorizada");
            fb.authMod.signOut(fb.auth).catch(function () {});
            callback(null, { mode: "firebase", unauthorizedEmail: rejectedEmail });
            return;
          }
          callback(user || null, { mode: "firebase" });
        });
      })
      .catch(function () {
        callback(null, { mode: "firebase" });
      });

    return function () {
      cancelled = true;
      if (unsub) unsub();
    };
  }

  async function signInAdminWithGoogle() {
    if (!isFirebaseConfigured()) {
      throw new Error("Configure o Firebase em live/live-config.js para usar o Login Google com 2 Fatores.");
    }
    const fb = await loadFirebase();
    const provider = new fb.authMod.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });

    try {
      const cred = await fb.authMod.signInWithPopup(fb.auth, provider);
      const user = cred && cred.user;
      if (!isAuthorizedAdminUser(user)) {
        const attempted = (user && user.email) || "desconhecido";
        await fb.authMod.signOut(fb.auth).catch(function () {});
        throw new Error(
          "🚫 Acesso bloqueado: a conta " +
            attempted +
            " não tem permissão de administrador deste canal."
        );
      }
      return user;
    } catch (err) {
      const code = (err && err.code) || "";
      if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") {
        throw new Error("Janela de autenticação do Google foi fechada antes de concluir.");
      }
      if (code === "auth/popup-blocked") {
        throw new Error("O navegador bloqueou o popup do Google. Permita popups para shihtzuz.com.br e tente novamente.");
      }
      if (code === "auth/operation-not-allowed") {
        throw new Error("Provedor Google ainda sendo ativado no Firebase Auth. Tente novamente em instantes.");
      }
      throw new Error(err.message || ("Falha ao autenticar com o Google: " + code));
    }
  }

  async function signInAdmin(emailInput, passwordInput) {
    const pass = String(passwordInput || "");
    if (!pass) {
      throw new Error("Digite a senha de administrador.");
    }

    if (!isFirebaseConfigured()) {
      if (pass !== String(CFG.demoAdminPassword || "shihtzuz-live")) {
        throw new Error(
          'Senha incorreta no Modo Demonstração. Use "' +
            (CFG.demoAdminPassword || "shihtzuz-live") +
            '" (ou configure o Firebase em live/live-config.js).'
        );
      }
      sessionStorage.setItem(STORAGE_KEYS.demoAuth, "1");
      notifyDemo("auth");
      return { email: "demo@shihtzuz.com.br", isDemo: true };
    }

    const email = String(emailInput || CFG.adminEmail || "").trim();
    if (!email) {
      throw new Error("Informe o e-mail do administrador cadastrado no Firebase Auth.");
    }

    const fb = await loadFirebase();
    try {
      const cred = await fb.authMod.signInWithEmailAndPassword(fb.auth, email, pass);
      return cred.user;
    } catch (err) {
      const code = (err && err.code) || "";
      if (
        code === "auth/invalid-credential" ||
        code === "auth/wrong-password" ||
        code === "auth/user-not-found"
      ) {
        throw new Error("E-mail ou senha de administrador incorretos.");
      }
      if (code === "auth/too-many-requests") {
        throw new Error("Muitas tentativas seguidas. Aguarde alguns instantes e tente novamente.");
      }
      throw new Error("Falha ao autenticar no Firebase: " + (err.message || code));
    }
  }

  async function signOutAdmin() {
    if (!isFirebaseConfigured()) {
      sessionStorage.removeItem(STORAGE_KEYS.demoAuth);
      notifyDemo("auth");
      return;
    }
    const fb = await loadFirebase();
    await fb.authMod.signOut(fb.auth);
  }

  /* ==========================================================================
     GERADOR NATIVO DE QR CODE VETORIAL (ISO/IEC 18004 — BYTE MODE, ECC LEVEL M)
     Zero dependência externa • Funciona 100% offline dentro do OBS Studio
     ========================================================================== */
  const QR_VERSIONS_M = [
    null,
    { ver: 1, total: 26, dataBytes: 16, ecBytes: 10, blocks: 1, align: [] },
    { ver: 2, total: 44, dataBytes: 28, ecBytes: 16, blocks: 1, align: [6, 18] },
    { ver: 3, total: 70, dataBytes: 44, ecBytes: 26, blocks: 1, align: [6, 22] },
    { ver: 4, total: 100, dataBytes: 64, ecBytes: 18, blocks: 2, align: [6, 26] },
    { ver: 5, total: 134, dataBytes: 86, ecBytes: 24, blocks: 2, align: [6, 30] }
  ];

  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  (function initGalois() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) {
      GF_EXP[i] = GF_EXP[i - 255];
    }
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(degree) {
    let poly = [1];
    for (let i = 0; i < degree; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const root = GF_EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], root);
      }
      poly = next;
    }
    return poly;
  }

  function rsEncode(data, ecLen) {
    const gen = rsGeneratorPoly(ecLen);
    const rem = new Uint8Array(ecLen);
    for (let i = 0; i < data.length; i++) {
      const factor = data[i] ^ rem[0];
      for (let j = 0; j < ecLen - 1; j++) {
        rem[j] = rem[j + 1] ^ gfMul(gen[j + 1], factor);
      }
      rem[ecLen - 1] = gfMul(gen[ecLen], factor);
    }
    return rem;
  }

  function encodeQrMatrix(text) {
    const utf8 = new TextEncoder().encode(String(text || ""));
    let spec = null;
    for (let v = 1; v < QR_VERSIONS_M.length; v++) {
      // Byte mode overhead: 4 bits mode + 8 bits length + 4 bits terminator = 2 bytes max
      if (utf8.length + 2 <= QR_VERSIONS_M[v].dataBytes) {
        spec = QR_VERSIONS_M[v];
        break;
      }
    }
    if (!spec) {
      throw new Error("URL muito longa para o QR Code local.");
    }

    // Monta bitstream: modo Byte (0100) + tamanho (8 bits) + bytes + terminador
    const bits = [];
    function pushBits(val, len) {
      for (let i = len - 1; i >= 0; i--) {
        bits.push((val >>> i) & 1);
      }
    }
    pushBits(0x4, 4);
    pushBits(utf8.length, 8);
    for (let i = 0; i < utf8.length; i++) {
      pushBits(utf8[i], 8);
    }

    const maxBits = spec.dataBytes * 8;
    const term = Math.min(4, maxBits - bits.length);
    pushBits(0, term);
    while (bits.length % 8 !== 0) bits.push(0);

    const dataCodewords = new Uint8Array(spec.dataBytes);
    for (let i = 0; i < bits.length / 8; i++) {
      let b = 0;
      for (let j = 0; j < 8; j++) {
        b = (b << 1) | bits[i * 8 + j];
      }
      dataCodewords[i] = b;
    }
    const pads = [0xec, 0x11];
    for (let i = bits.length / 8, p = 0; i < spec.dataBytes; i++, p++) {
      dataCodewords[i] = pads[p % 2];
    }

    // Divide em blocos e gera Reed-Solomon ECC
    const blockDataLen = spec.dataBytes / spec.blocks;
    const dataBlocks = [];
    const ecBlocks = [];
    for (let b = 0; b < spec.blocks; b++) {
      const slice = dataCodewords.slice(b * blockDataLen, (b + 1) * blockDataLen);
      dataBlocks.push(slice);
      ecBlocks.push(rsEncode(slice, spec.ecBytes));
    }

    const fullCodewords = [];
    for (let i = 0; i < blockDataLen; i++) {
      for (let b = 0; b < spec.blocks; b++) fullCodewords.push(dataBlocks[b][i]);
    }
    for (let i = 0; i < spec.ecBytes; i++) {
      for (let b = 0; b < spec.blocks; b++) fullCodewords.push(ecBlocks[b][i]);
    }

    const size = spec.ver * 4 + 17;
    const modules = Array.from({ length: size }, function () {
      return new Uint8Array(size);
    });
    const isFunc = Array.from({ length: size }, function () {
      return new Uint8Array(size);
    });

    function setFunc(r, c, dark) {
      if (r < 0 || r >= size || c < 0 || c >= size) return;
      modules[r][c] = dark ? 1 : 0;
      isFunc[r][c] = 1;
    }

    function drawFinder(topR, leftC) {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const onBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
          const inInner = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
          setFunc(topR + dr, leftC + dc, inOuter && (onBorder || inInner));
        }
      }
    }

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      setFunc(6, i, i % 2 === 0);
      setFunc(i, 6, i % 2 === 0);
    }

    // Alignment patterns
    const ap = spec.align;
    for (let i = 0; i < ap.length; i++) {
      for (let j = 0; j < ap.length; j++) {
        if ((i === 0 && j === 0) || (i === 0 && j === ap.length - 1) || (i === ap.length - 1 && j === 0)) {
          continue;
        }
        const cr = ap[i];
        const cc = ap[j];
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dist = Math.max(Math.abs(dr), Math.abs(dc));
            setFunc(cr + dr, cc + dc, dist !== 1);
          }
        }
      }
    }

    // Reserva áreas de Format Info + Dark Module
    for (let i = 0; i <= 8; i++) {
      if (i !== 6) {
        if (!isFunc[8][i]) setFunc(8, i, false);
        if (!isFunc[i][8]) setFunc(i, 8, false);
      }
    }
    for (let i = 0; i < 8; i++) {
      if (!isFunc[8][size - 1 - i]) setFunc(8, size - 1 - i, false);
      if (!isFunc[size - 1 - i][8]) setFunc(size - 1 - i, 8, false);
    }
    setFunc(size - 8, 8, true);

    // Preenche bits de dados em zigue-zague
    let bitIdx = 0;
    const totalBits = fullCodewords.length * 8;
    let upward = true;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++) {
        const r = upward ? size - 1 - vert : vert;
        for (let j = 0; j < 2; j++) {
          const c = right - j;
          if (!isFunc[r][c]) {
            let dark = false;
            if (bitIdx < totalBits) {
              dark = ((fullCodewords[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1) !== 0;
              bitIdx++;
            }
            // Aplica máscara 0: (r + c) % 2 === 0
            if ((r + c) % 2 === 0) dark = !dark;
            modules[r][c] = dark ? 1 : 0;
          }
        }
      }
      upward = !upward;
    }

    // Escreve Format Info para ECC Level M (00) + Mask 0 (000) -> data = 0b00000
    // BCH(15,5) com polinômio 0x537 XOR máscara padrão 0x5412 => 0x5412
    const formatData = (0 << 3) | 0;
    let rem = formatData << 10;
    for (let i = 14; i >= 10; i--) {
      if ((rem >>> i) & 1) rem ^= 0x537 << (i - 10);
    }
    const formatBits = ((formatData << 10) | rem) ^ 0x5412;

    function getFmtBit(idx) {
      return ((formatBits >>> idx) & 1) !== 0;
    }

    // Topo-esquerda (ISO/IEC 18004: bits 0..7 na coluna 8, bits 8..14 na linha 8)
    for (let i = 0; i <= 5; i++) setFunc(i, 8, getFmtBit(i));
    setFunc(7, 8, getFmtBit(6));
    setFunc(8, 8, getFmtBit(7));
    setFunc(8, 7, getFmtBit(8));
    for (let i = 9; i < 15; i++) setFunc(8, 14 - i, getFmtBit(i));

    // Canto inferior-esquerdo e superior-direito
    for (let i = 0; i < 8; i++) setFunc(8, size - 1 - i, getFmtBit(i));
    for (let i = 8; i < 15; i++) setFunc(size - 15 + i, 8, getFmtBit(i));

    return { size: size, modules: modules };
  }

  function renderQrSvg(text, opts) {
    const options = Object.assign(
      {
        darkColor: "#14110e",
        lightColor: "#ffffff",
        margin: 2
      },
      opts || {}
    );
    const qr = encodeQrMatrix(text);
    const total = qr.size + options.margin * 2;
    let path = "";
    for (let r = 0; r < qr.size; r++) {
      for (let c = 0; c < qr.size; c++) {
        if (qr.modules[r][c]) {
          const x = c + options.margin;
          const y = r + options.margin;
          path += "M" + x + "," + y + "h1v1h-1z";
        }
      }
    }
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' +
      total +
      " " +
      total +
      '" shape-rendering="crispEdges" role="img" aria-label="QR Code para ' +
      String(text).replace(/"/g, "") +
      '">' +
      '<rect width="' +
      total +
      '" height="' +
      total +
      '" rx="2" fill="' +
      options.lightColor +
      '"/>' +
      '<path d="' +
      path +
      '" fill="' +
      options.darkColor +
      '"/>' +
      "</svg>"
    );
  }

  /* ==========================================================================
     MODERAÇÃO AUTOMÁTICA DE CONTEÚDO E VOZ (DIRETRIZES DA COMUNIDADE YOUTUBE)
     ========================================================================== */
  const BLOCKED_TERM_PATTERNS = [
    /\b(porr[ao]s?|caralh\w*|puta\w*|puto\w*|fod[aei]\w*|fud[ei]\w*|arrombad\w*|bucet\w*|piroca\w*|cacete\w*|cuzao|cuzão|viad\w*|bich[ao]n\w*|desgra[cç]\w*|vagabund\w*|merda\w*|bosta\w*|otari\w*|otári\w*|imbecil|idiota\w*|babaca\w*|corno\w*|vadia\w*|piranh\w*)\b/gi,
    /\b(nazis\w*|hitler|suicid\w*|estupr\w*|pedofil\w*|macac[oa]s?\s+pret\w*|racis\w*|terroris\w*|fuck\w*|shit\w*|bitch\w*|nigg\w*)\b/gi
  ];

  function moderateAlertText(raw, maxLen) {
    let clean = sanitizeText(raw || "", maxLen || 200);
    if (!clean) return { text: "", hadBlockedContent: false };

    let flagged = false;
    // Remove links/URLs de spam ou phishing
    const withoutUrls = clean.replace(/https?:\/\/\S+|www\.\S+|\b[a-z0-9-]+\.(com|net|org|xyz|bet|casino|top|vip)(\/\S*)?/gi, "");
    if (withoutUrls !== clean) {
      clean = withoutUrls;
    }

    BLOCKED_TERM_PATTERNS.forEach(function (rx) {
      if (rx.test(clean)) {
        flagged = true;
        clean = clean.replace(rx, "***");
      }
      rx.lastIndex = 0;
    });

    // Evita repetição exagerada de caracteres (spam no leitor de voz)
    clean = clean.replace(/(.)\1{5,}/g, "$1$1$1").replace(/\s+/g, " ").trim();
    return { text: clean, hadBlockedContent: flagged };
  }

  /* ==========================================================================
     ALERTAS EM TEMPO REAL NO OBS (NOVOS INSCRITOS, SUPER CHAT, MEMBROS E PIX)
     ========================================================================== */
  async function triggerLiveAlert(input) {
    const allowedTypes = ["subscriber", "superchat", "pix", "member", "reaction", "duel_now", "quiz_now"];
    const type = allowedTypes.indexOf(input.type) >= 0 ? input.type : "superchat";
    const modAuthor = moderateAlertText(input.authorName || "Inscrito do Canal", 45);
    const authorName = modAuthor.hadBlockedContent ? "Apoiador do Canal" : (modAuthor.text || "Inscrito do Canal");
    const amountText = sanitizeText(input.amountText || "", 25);
    const modMsg = moderateAlertText(input.message || "", 200);
    const message = modMsg.hadBlockedContent ? "Obrigado pelo carinho com a live! 🐾" : modMsg.text;
    const avatarUrl = sanitizeText(input.avatarUrl || "", 350);
    const readTts = input.readTts !== false;
    const externalId = sanitizeText(input.externalId || "", 90);
    const now = Date.now();

    const alertPayload = {
      type: type,
      authorName: authorName,
      amountText: amountText,
      message: message,
      avatarUrl: avatarUrl,
      readTts: readTts,
      externalId: externalId,
      createdAtMs: now
    };

    if (!isFirebaseConfigured()) {
      const demoItem = Object.assign({ id: "alert-" + now + "-" + Math.random().toString(36).slice(2, 6) }, alertPayload);
      localStorage.setItem(STORAGE_KEYS.demoAlerts, JSON.stringify(demoItem));
      notifyDemo("alerts");
      if (demoBus) demoBus.postMessage({ type: "alerts" });
      return demoItem;
    }

    const fb = await loadFirebase();
    const colRef = fb.fs.collection(fb.db, "live_alerts");
    const docRef = await fb.fs.addDoc(colRef, Object.assign({}, alertPayload, {
      createdAt: fb.fs.serverTimestamp()
    }));
    return Object.assign({ id: docRef.id }, alertPayload);
  }

  function subscribeLiveAlerts(onNewAlert) {
    const seenIds = new Set();

    if (!isFirebaseConfigured()) {
      try {
        const existingRaw = localStorage.getItem(STORAGE_KEYS.demoAlerts);
        if (existingRaw) {
          const existingObj = JSON.parse(existingRaw);
          if (existingObj && existingObj.id) seenIds.add(existingObj.id);
        }
      } catch (e) {}
      const fn = function (alertObj) {
        if (!alertObj || !alertObj.id || seenIds.has(alertObj.id)) return;
        seenIds.add(alertObj.id);
        onNewAlert(alertObj);
      };
      demoListeners.alerts.add(fn);
      return function () {
        demoListeners.alerts.delete(fn);
      };
    }

    let unsub = null;
    let cancelled = false;
    let initialSnapDone = false;

    loadFirebase()
      .then(function (fb) {
        if (cancelled) return;
        const q = fb.fs.query(
          fb.fs.collection(fb.db, "live_alerts"),
          fb.fs.orderBy("createdAtMs", "desc"),
          fb.fs.limit(20)
        );
        unsub = fb.fs.onSnapshot(
          q,
          function (snap) {
            if (!initialSnapDone) {
              snap.docs.forEach(function (docSnap) {
                seenIds.add(docSnap.id);
              });
              initialSnapDone = true;
              return;
            }
            const added = [];
            snap.docChanges().forEach(function (change) {
              if (change.type === "added") {
                const d = change.doc.data() || {};
                const id = change.doc.id;
                if (!seenIds.has(id)) {
                  seenIds.add(id);
                  added.push({
                    id: id,
                    type: String(d.type || "superchat"),
                    authorName: String(d.authorName || "Inscrito"),
                    amountText: String(d.amountText || ""),
                    message: String(d.message || ""),
                    avatarUrl: String(d.avatarUrl || ""),
                    readTts: d.readTts !== false,
                    createdAtMs: Number(d.createdAtMs) || Date.now()
                  });
                }
              }
            });
            added
              .sort(function (a, b) {
                return a.createdAtMs - b.createdAtMs;
              })
              .forEach(onNewAlert);
          },
          function (err) {
            console.error("Erro ao escutar alertas da Live:", err);
          }
        );
      })
      .catch(function () {});

    return function () {
      cancelled = true;
      if (unsub) unsub();
    };
  }

  /* ==========================================================================
     BANCO DE PERGUNTAS QUIZ PET (100% EDUCATIVO & SEGURO P/ DIRETRIZES YOUTUBE)
     + CLIENTE DO DUELO DE FOFURAS & RANKING TOP PETS
     ========================================================================== */
  const LIVE_QUIZ_BANK = [
    {
      q: "Qual destas frutas o cachorro NUNCA pode comer por ser tóxica aos rins?",
      A: "Maçã sem sementes",
      B: "Uva (e uva-passa)",
      C: "Banana madura",
      ans: "B",
      exp: "Uvas e passas podem causar insuficiência renal aguda em cães!"
    },
    {
      q: "Qual é o sentido mais poderoso e desenvolvido dos cachorros?",
      A: "Visão noturna",
      B: "Paladar para doces",
      C: "Olfato (faro)",
      ans: "C",
      exp: "O olfato canino é até 100 mil vezes mais sensível que o humano!"
    },
    {
      q: "De qual região do mundo surgiram os ancestrais da raça Shih Tzu?",
      A: "Tibete e China Imperial",
      B: "Escócia e Inglaterra",
      C: "Egito Antigo",
      ans: "A",
      exp: "O nome Shih Tzu significa 'Pequeno Leão' e eles viviam nos palácios imperiais!"
    },
    {
      q: "Por que os cachorros giram em círculos antes de deitar para dormir?",
      A: "Para esticar a coluna",
      B: "Instinto ancestral de ajeitar o ninho e checar o redor",
      C: "Porque estão com frio nas patas",
      ans: "B",
      exp: "Na natureza, os ancestrais amassavam a grama para afastar insetos e dormir seguros!"
    },
    {
      q: "Por onde os cães eliminam a maior parte do calor quando estão ofegantes?",
      A: "Pelos ouvidos e cauda",
      B: "Pela respiração (língua) e coxins das patinhas",
      C: "Suando pelas costas como humanos",
      ans: "B",
      exp: "Cães quase não suam pela pele: regulam o calor ofegando e pelas almofadinhas das patas!"
    },
    {
      q: "O que significa quando um gato pisca bem devagar olhando para você?",
      A: "Confiança total e 'beijo de carinho' felino",
      B: "Sono atrasado",
      C: "Irritação com a luz",
      ans: "A",
      exp: "O piscar lento é o famoso 'sorriso do gato', sinal máximo de afeto e paz!"
    },
    {
      q: "Por que o chocolate é proibido para cães e gatos?",
      A: "Porque dá cárie rápida",
      B: "Contém teobromina, substância tóxica que eles não metabolizam",
      C: "Apenas deixa o pelo oleoso",
      ans: "B",
      exp: "A teobromina do cacau afeta coração e sistema nervoso dos pets — nunca ofereça!"
    },
    {
      q: "Como cada cachorro pode ser identificado de forma única, igual à nossa digital?",
      A: "Pelo desenho do focinho (trufa nasal)",
      B: "Pelo tamanho das unhas",
      C: "Pelo formato dos caninos",
      ans: "A",
      exp: "As linhas do focinho de cada cão e gato são únicas no mundo, igual impressão digital!"
    },
    {
      q: "Quando o cachorro mostra a barriga deitado de costas para o tutor, geralmente indica:",
      A: "Dor nas patas traseiras",
      B: "Confiança, relaxamento e pedido de carinho",
      C: "Vontade de beber água",
      ans: "B",
      exp: "Expor a barriga mostra que o pet se sente 100% seguro ao seu lado!"
    },
    {
      q: "Quantas horas por dia, em média, um cachorro adulto saudável costuma dormir ou cochilar?",
      A: "Apenas 5 a 6 horas",
      B: "Cerca de 12 a 14 horas por dia",
      C: "22 horas seguidas",
      ans: "B",
      exp: "Cães adultos tiram vários cochilos somando 12 a 14h (e filhotes chegam a 18h)!"
    },
    {
      q: "Para que servem os bigodes (vibrissas) dos gatos e cachorros?",
      A: "Sensores táteis de espaço e correntes de ar",
      B: "Apenas enfeite da pelagem",
      C: "Proteger contra pulgas",
      ans: "A",
      exp: "As vibrissas funcionam como radares super sensíveis — nunca devem ser cortadas!"
    },
    {
      q: "Qual o horário mais seguro para passear com o pet em dias muito quentes?",
      A: "Ao meio-dia no sol forte",
      B: "Bem cedinho (antes das 9h) ou após as 17h",
      C: "Entre 13h e 15h",
      ans: "B",
      exp: "O asfalto quente pode queimar os coxins das patinhas — faça sempre o teste dos 5 segundos com a mão!"
    },
    {
      q: "Os cachorros enxergam o mundo apenas em preto e branco?",
      A: "Sim, zero cores",
      B: "Não! Eles enxergam tons de azul e amarelo",
      C: "Eles enxergam mais cores que os humanos",
      ans: "B",
      exp: "Cães distinguem muito bem azul e amarelo, por isso adoram brinquedos nessas cores!"
    },
    {
      q: "Qual tempero comum da cozinha humana faz mal para o sangue de cães e gatos?",
      A: "Cebola e alho",
      B: "Cenoura cozida",
      C: "Abóbora cozida sem sal",
      ans: "A",
      exp: "Cebola e alho oxidam os glóbulos vermelhos dos pets e causam anemia!"
    },
    {
      q: "O famoso 'Vira-Lata Caramelo' (SRD) costuma ter qual grande vantagem genética?",
      A: "Não precisa tomar vacinas",
      B: "Alta diversidade genética e ótima resistência",
      C: "Nasce sabendo falar",
      ans: "B",
      exp: "A mistura genética reduz doenças hereditárias — mas vacinas e check-up continuam essenciais!"
    },
    {
      q: "Por que muitos cães inclinam a cabecinha para o lado quando falamos com eles?",
      A: "Para captar melhor o tom da voz e ver nossa expressão",
      B: "Porque estão com água na orelha",
      C: "Para pedir banho",
      ans: "A",
      exp: "Inclinar a cabeça ajuda a localizar o som e enxergar nosso sorriso além do focinho!"
    },
    {
      q: "Na raça Shih Tzu, qual cuidado diário ajuda a evitar nós na pelagem longa?",
      A: "Escovação suave regular e hidratação",
      B: "Dar banho com detergente",
      C: "Deixar o pelo molhado no vento",
      ans: "A",
      exp: "Escovar com carinho mantém o pelo sedoso, ventilado e vira um momento de vínculo com o pet!"
    },
    {
      q: "O ronronar dos gatos serve apenas para demonstrar alegria?",
      A: "Sim, só quando comem sachê",
      B: "Não: além de prazer, a frequência do ronronar ajuda a acalmar e recuperar o corpo",
      C: "É sinal de gripe",
      ans: "B",
      exp: "As vibrações entre 25 e 150 Hz liberam endorfina e ajudam até na recuperação óssea e muscular!"
    },
    {
      q: "Cachorros sonham enquanto dormem e mexem as patinhas?",
      A: "Sim! Eles têm fase REM e sonham com passeios e donos",
      B: "Não, cães nunca sonham",
      C: "Só sonham depois dos 10 anos",
      ans: "A",
      exp: "Estudos mostram que o cérebro canino entra em sono REM e revive momentos do dia com a família!"
    },
    {
      q: "Qual destes petiscos naturais (sem tempero e sem sementes) é seguro em pedacinhos para a maioria dos cães?",
      A: "Cenoura crua ou cozida",
      B: "Abacate com caroço",
      C: "Bombom ao leite",
      ans: "A",
      exp: "Cenoura em pedacinhos é leve, crocante e adorada por muitos cães!"
    }
  ];

  function getVoterDeviceToken() {
    try {
      let tok = localStorage.getItem(STORAGE_KEYS.voterDeviceToken);
      if (!tok || tok.length < 8) {
        tok = "v_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 10);
        localStorage.setItem(STORAGE_KEYS.voterDeviceToken, tok);
      }
      return tok;
    } catch (e) {
      return "v_anon";
    }
  }

  function readDemoGameState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.demoGame);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { ok: true, serverNowMs: Date.now(), round: null, leaderboard: [] };
  }

  function writeDemoGameState(next) {
    const payload = Object.assign({ ok: true, serverNowMs: Date.now() }, next);
    try {
      localStorage.setItem(STORAGE_KEYS.demoGame, JSON.stringify(payload));
    } catch (e) {}
    if (demoBus) demoBus.postMessage({ type: "game" });
    return payload;
  }

  async function fetchGameState() {
    if (!isFirebaseConfigured()) {
      return readDemoGameState();
    }
    const resp = await fetch(resolveVideoApiUrl() + "?action=game_state", { cache: "no-store" });
    const data = await resp.json().catch(function () { return null; });
    if (!resp.ok || !data || !data.ok) {
      return { ok: false, serverNowMs: Date.now(), round: null, leaderboard: [] };
    }
    return data;
  }

  async function startInteractiveRound(spec, forceWithAdmin) {
    const nowMs = Date.now();
    if (!isFirebaseConfigured()) {
      const cur = readDemoGameState();
      const dur = Math.max(8, Math.min(60, Number(spec.durationSec) || (spec.mode === "duel" ? 40 : 15)));
      const round = spec.mode === "duel"
        ? {
            roundId: spec.roundId || "duel_" + nowMs,
            mode: "duel",
            startedAtMs: nowMs,
            endsAtMs: nowMs + dur * 1000,
            finished: false,
            themeTitle: sanitizeText(spec.themeTitle || "⚔️ Duelo de Fofuras", 56),
            pet1: spec.pet1,
            pet2: spec.pet2,
            votes: { "1": 0, "2": 0 },
            recentVoters: []
          }
        : {
            roundId: spec.roundId || "quiz_" + nowMs,
            mode: "quiz",
            startedAtMs: nowMs,
            endsAtMs: nowMs + dur * 1000,
            finished: false,
            question: spec.question,
            options: spec.options,
            answer: spec.answer,
            explanation: spec.explanation,
            votes: { A: 0, B: 0, C: 0 },
            firstCorrectAuthor: "",
            recentVoters: []
          };
      return writeDemoGameState({ round: round, leaderboard: cur.leaderboard || [] });
    }

    const headers = { "Content-Type": "application/json" };
    if (forceWithAdmin) {
      try {
        const tok = await getAdminIdToken(false);
        if (tok) headers.Authorization = "Bearer " + tok;
      } catch (e) {}
    }
    const resp = await fetch(resolveVideoApiUrl() + "?action=start_round", {
      method: "POST",
      headers: headers,
      body: JSON.stringify(spec)
    });
    const data = await resp.json().catch(function () { return null; });
    return data && data.ok ? data : { ok: false };
  }

  async function castInteractiveVote(voteInput) {
    const choice = String(voteInput.choice || "").trim().toUpperCase();
    const powerKind = String(voteInput.powerKind || "").trim().toLowerCase();
    if (!isFirebaseConfigured()) {
      const cur = readDemoGameState();
      if (!cur.round || cur.round.finished) throw new Error("A rodada já encerrou.");
      const isCrit = cur.round.mode === "duel" && powerKind === "crit2x";
      const weight = isCrit ? 2 : 1;
      cur.round.votes[choice] = (Number(cur.round.votes[choice]) || 0) + weight;
      cur.round.recentVoters = (cur.round.recentVoters || []).concat([
        {
          name: voteInput.chatAuthorName || voteInput.voterName || "Inscrito",
          choice: choice,
          kind: powerKind || "chat",
          weight: weight,
          ts: Date.now()
        }
      ]).slice(-10);
      if (cur.round.mode === "quiz" && !cur.round.firstCorrectAuthor && choice === cur.round.answer) {
        cur.round.firstCorrectAuthor = voteInput.chatAuthorName || "Inscrito";
      }
      return Object.assign(writeDemoGameState(cur), {
        votedChoice: choice,
        powerKind: powerKind || "chat",
        powerWeight: weight,
        cooldownSec: 15
      });
    }

    const headers = { "Content-Type": "application/json" };
    if (voteInput.useAdminToken) {
      try {
        const tok = await getAdminIdToken(false);
        if (tok) headers.Authorization = "Bearer " + tok;
      } catch (e) {}
    }
    const resp = await fetch(resolveVideoApiUrl() + "?action=cast_vote", {
      method: "POST",
      headers: headers,
      body: JSON.stringify({
        roundId: voteInput.roundId || "",
        choice: choice,
        powerKind: powerKind,
        deviceToken: getVoterDeviceToken(),
        voterName: sanitizeText(voteInput.voterName || "", 22),
        chatAuthorId: voteInput.chatAuthorId || "",
        chatAuthorName: sanitizeText(voteInput.chatAuthorName || "", 26)
      })
    });
    const data = await resp.json().catch(function () { return null; });
    if (!resp.ok || !data || !data.ok) {
      throw new Error((data && data.error) || "Não foi possível registrar seu voto agora.");
    }
    return data;
  }

  async function finishInteractiveRound(roundId, comboWinnerSlot) {
    if (!isFirebaseConfigured()) {
      const cur = readDemoGameState();
      if (cur.round && !cur.round.finished) {
        cur.round.finished = true;
        if (cur.round.mode === "duel") {
          const v1 = Number(cur.round.votes["1"]) || 0;
          const v2 = Number(cur.round.votes["2"]) || 0;
          const winSlot = v1 > v2 ? "1" : v2 > v1 ? "2" : (comboWinnerSlot || "1");
          cur.round.winnerSlot = winSlot;
          const wPet = winSlot === "1" ? cur.round.pet1 : winSlot === "2" ? cur.round.pet2 : null;
          if (wPet && wPet.id) {
            const prevK = cur.currentKing;
            cur.currentKing = {
              petId: wPet.id,
              petName: wPet.petName || "Pet",
              tutorCity: wPet.tutorCity || "",
              streak: prevK && prevK.petId === wPet.id ? (Number(prevK.streak) || 1) + 1 : 1
            };
            const lb = Array.isArray(cur.leaderboard) ? cur.leaderboard : [];
            const idx = lb.findIndex(function (x) { return (x.petId || x.id) === wPet.id; });
            if (idx >= 0) {
              lb[idx].wins = (Number(lb[idx].wins) || 0) + 1;
              lb[idx].votes = (Number(lb[idx].votes) || 0) + (winSlot === "1" ? v1 : v2);
            } else {
              lb.push({
                petId: wPet.id,
                petName: wPet.petName || "Pet",
                tutorCity: wPet.tutorCity || "",
                wins: 1,
                votes: winSlot === "1" ? v1 : v2
              });
            }
            lb.sort(function (a, b) {
              return (b.wins - a.wins) || (b.votes - a.votes);
            });
            cur.leaderboard = lb;
          }
        }
      }
      return writeDemoGameState(cur);
    }

    const resp = await fetch(resolveVideoApiUrl() + "?action=finish_round", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ roundId: roundId || "", comboWinnerSlot: comboWinnerSlot || "" })
    });
    const data = await resp.json().catch(function () { return null; });
    return data && data.ok ? data : { ok: false };
  }

  async function resetInteractiveLeaderboard() {
    if (!isFirebaseConfigured()) {
      const cur = readDemoGameState();
      cur.leaderboard = [];
      return writeDemoGameState(cur);
    }
    const tok = await getAdminIdToken(false);
    const resp = await fetch(resolveVideoApiUrl() + "?action=reset_leaderboard", {
      method: "POST",
      headers: Object.assign({ "Content-Type": "application/json" }, tok ? { Authorization: "Bearer " + tok } : {})
    });
    const data = await resp.json().catch(function () { return null; });
    if (!resp.ok || !data || !data.ok) {
      throw new Error((data && data.error) || "Erro ao zerar ranking.");
    }
    return data;
  }

  /* ==========================================================================
     EVOLUÇÃO DE GUERREIROS RPG: GRADUAÇÃO DE FAIXAS, ROUPAS VETORIAIS & CARD VIRAL
     ========================================================================== */
  const FIGHTER_BELT_TIERS = [
    {
      level: 1,
      key: "branca",
      minWins: 0,
      nextWins: 1,
      emoji: "🥋",
      beltName: "Faixa Branca",
      title: "Aprendiz do Dojo",
      gearLabel: "Bandana & Faixa Branca",
      color: "#f8fafc",
      stripe: "#cbd5e1",
      border: "#94a3b8",
      textOnBelt: "#0f172a",
      glow: "rgba(248, 250, 252, 0.55)",
      vestFill: "",
      hasVest: false,
      hasAura: false,
      hasCape: false,
      hasCrown: false
    },
    {
      level: 2,
      key: "amarela",
      minWins: 1,
      nextWins: 2,
      emoji: "🟡",
      beltName: "Faixa Amarela",
      title: "Guerreiro Júnior",
      gearLabel: "Bandana & Faixa Amarela",
      color: "#fde047",
      stripe: "#eab308",
      border: "#ca8a04",
      textOnBelt: "#14110e",
      glow: "rgba(250, 204, 21, 0.75)",
      vestFill: "",
      hasVest: false,
      hasAura: false,
      hasCape: false,
      hasCrown: false
    },
    {
      level: 3,
      key: "laranja",
      minWins: 2,
      nextWins: 4,
      emoji: "🟠",
      beltName: "Faixa Laranja",
      title: "Combatente Valente",
      gearLabel: "Colete Dojo & Faixa Laranja",
      color: "#fb923c",
      stripe: "#ea580c",
      border: "#c2410c",
      textOnBelt: "#14110e",
      glow: "rgba(251, 146, 60, 0.78)",
      vestFill: "#fff7ed",
      hasVest: true,
      hasAura: false,
      hasCape: false,
      hasCrown: false
    },
    {
      level: 4,
      key: "azul",
      minWins: 4,
      nextWins: 6,
      emoji: "🔵",
      beltName: "Faixa Azul",
      title: "Campeão Técnico",
      gearLabel: "Quimono Elite & Faixa Azul",
      color: "#38bdf8",
      stripe: "#0284c7",
      border: "#0369a1",
      textOnBelt: "#082f49",
      glow: "rgba(56, 189, 248, 0.8)",
      vestFill: "#e0f2fe",
      hasVest: true,
      hasAura: false,
      hasCape: false,
      hasCrown: false
    },
    {
      level: 5,
      key: "roxa",
      minWins: 6,
      nextWins: 9,
      emoji: "🟣",
      beltName: "Faixa Roxa",
      title: "Veterano Épico",
      gearLabel: "Quimono Épico & Faixa Roxa",
      color: "#c084fc",
      stripe: "#9333ea",
      border: "#7e22ce",
      textOnBelt: "#1e1b4b",
      glow: "rgba(192, 132, 252, 0.84)",
      vestFill: "#3b0764",
      hasVest: true,
      hasAura: true,
      hasCape: false,
      hasCrown: false
    },
    {
      level: 6,
      key: "marrom",
      minWins: 9,
      nextWins: 12,
      emoji: "🟤",
      beltName: "Faixa Marrom",
      title: "Sensei da Arena",
      gearLabel: "Armadura Dojo & Faixa Marrom",
      color: "#b45309",
      stripe: "#fde047",
      border: "#78350f",
      textOnBelt: "#fef3c7",
      glow: "rgba(217, 119, 6, 0.85)",
      vestFill: "#291d12",
      hasVest: true,
      hasAura: true,
      hasCape: false,
      hasCrown: false
    },
    {
      level: 7,
      key: "preta",
      minWins: 12,
      nextWins: 16,
      emoji: "⚫",
      beltName: "Faixa Preta",
      title: "Mestre Faixa Preta",
      gearLabel: "Quimono Mestre, Capa & Faixa Preta",
      color: "#18181b",
      stripe: "#facc15",
      border: "#facc15",
      textOnBelt: "#fde047",
      glow: "rgba(250, 204, 21, 0.92)",
      vestFill: "#14110e",
      hasVest: true,
      hasAura: true,
      hasCape: true,
      hasCrown: false
    },
    {
      level: 8,
      key: "lenda",
      minWins: 16,
      nextWins: null,
      emoji: "👑",
      beltName: "Faixa Coral & Ouro",
      title: "Grão-Mestre Imortal",
      gearLabel: "Coroa Real, Manto & Faixa Coral",
      color: "#f59e0b",
      stripe: "#dc2626",
      border: "#fef08a",
      textOnBelt: "#14110e",
      glow: "rgba(253, 224, 71, 0.98)",
      vestFill: "#451a03",
      hasVest: true,
      hasAura: true,
      hasCape: true,
      hasCrown: true
    }
  ];

  function getFighterEvolutionTier(winsCount) {
    const w = Math.max(0, Math.floor(Number(winsCount) || 0));
    let current = FIGHTER_BELT_TIERS[0];
    let nextTier = FIGHTER_BELT_TIERS[1];
    for (let i = 0; i < FIGHTER_BELT_TIERS.length; i++) {
      if (w >= FIGHTER_BELT_TIERS[i].minWins) {
        current = FIGHTER_BELT_TIERS[i];
        nextTier = FIGHTER_BELT_TIERS[i + 1] || null;
      }
    }
    let progressPct = 100;
    let winsToNext = 0;
    if (nextTier) {
      const span = Math.max(1, nextTier.minWins - current.minWins);
      progressPct = Math.min(99, Math.max(8, Math.round(((w - current.minWins) / span) * 100)));
      winsToNext = Math.max(1, nextTier.minWins - w);
    }
    return Object.assign({}, current, {
      wins: w,
      nextBeltName: nextTier ? nextTier.beltName : "",
      nextBeltEmoji: nextTier ? nextTier.emoji : "👑",
      winsToNext: winsToNext,
      progressPct: progressPct
    });
  }

  function buildWarriorGearSvg(tierInput, options) {
    const t = tierInput && tierInput.beltName ? tierInput : getFighterEvolutionTier(Number(tierInput) || 0);
    const opts = options || {};
    const c = t.color || "#f8fafc";
    const b = t.border || "#94a3b8";
    const st = t.stripe || b;
    const isCoral = t.key === "lenda";
    const isBlack = t.key === "preta";

    // Camadas vetoriais leves posicionadas sobre o guerreiro 2D (0 requests HTTP, 60 FPS)
    let parts = [];

    if (t.hasCape) {
      const capeMain = isCoral ? "#dc2626" : "#991b1b";
      const capeTrim = "#facc15";
      parts.push(
        '<path d="M58 106 C28 128 18 176 28 214 L76 204 C74 166 76 132 82 112 Z" fill="' +
          capeMain +
          '" stroke="' +
          capeTrim +
          '" stroke-width="3" opacity="0.92"/>'
      );
    }

    if (t.hasVest) {
      const vestBg = t.vestFill || "#fff7ed";
      parts.push(
        '<g opacity="0.93">' +
          '<path d="M76 118 L104 146 L120 128 L136 146 L164 118 L172 166 L68 166 Z" fill="' +
          vestBg +
          '" stroke="' +
          b +
          '" stroke-width="3.2" stroke-linejoin="round"/>' +
          '<path d="M88 118 L120 152 L152 118" fill="none" stroke="' +
          c +
          '" stroke-width="5" stroke-linecap="round"/>' +
        "</g>"
      );
    }

    // Faixa de Artes Marciais na Cintura + Nó Central + Pontas com Graus
    parts.push(
      '<g class="sf-svg-waist-belt">' +
        '<rect x="68" y="157" width="104" height="15" rx="7.5" fill="' +
        c +
        '" stroke="' +
        b +
        '" stroke-width="2.8"/>' +
        (isCoral
          ? '<rect x="86" y="158.5" width="18" height="12" fill="#dc2626"/><rect x="136" y="158.5" width="18" height="12" fill="#dc2626"/>'
          : "") +
        '<path d="M114 164 L100 206 L114 209 L123 170 Z" fill="' +
        c +
        '" stroke="' +
        b +
        '" stroke-width="2.4"/>' +
        '<path d="M126 164 L141 205 L127 209 L118 170 Z" fill="' +
        c +
        '" stroke="' +
        b +
        '" stroke-width="2.4"/>' +
        (isBlack || isCoral || t.level >= 4
          ? '<line x1="103" y1="196" x2="115" y2="198" stroke="' +
            st +
            '" stroke-width="3.5"/><line x1="126" y1="198" x2="138" y2="196" stroke="' +
            st +
            '" stroke-width="3.5"/>'
          : "") +
        '<rect x="110" y="154" width="20" height="20" rx="6" fill="' +
        c +
        '" stroke="' +
        b +
        '" stroke-width="3"/>' +
      "</g>"
    );

    // Bandana de Guerreiro na Testa com Fitas Esvoaçantes
    if (!opts.hideHeadband) {
      parts.push(
        '<g class="sf-svg-headband">' +
          '<path d="M62 56 C40 48 24 58 18 74 C34 72 48 68 64 66 Z" fill="' +
          c +
          '" stroke="' +
          b +
          '" stroke-width="2.4"/>' +
          '<path d="M60 63 C38 66 24 80 22 95 C37 89 49 80 64 72 Z" fill="' +
          c +
          '" stroke="' +
          b +
          '" stroke-width="2.4"/>' +
          '<path d="M66 54 Q120 42 174 54 L172 68 Q120 57 68 68 Z" fill="' +
          c +
          '" stroke="' +
          b +
          '" stroke-width="2.8"/>' +
          '<circle cx="120" cy="57" r="7.5" fill="' +
          (isBlack ? "#facc15" : st) +
          '" stroke="' +
          b +
          '" stroke-width="2"/>' +
        "</g>"
      );
    }

    if (t.hasCrown) {
      parts.push(
        '<g class="sf-svg-crown">' +
          '<path d="M88 44 L95 16 L120 32 L145 16 L152 44 Z" fill="#fde047" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/>' +
          '<circle cx="95" cy="15" r="4" fill="#ef4444"/>' +
          '<circle cx="120" cy="29" r="4.5" fill="#ef4444"/>' +
          '<circle cx="145" cy="15" r="4" fill="#ef4444"/>' +
        "</g>"
      );
    }

    return (
      '<svg viewBox="0 0 240 240" class="sf-warrior-gear-svg" aria-hidden="true" focusable="false">' +
      parts.join("") +
      "</svg>"
    );
  }

  const sharedCoatCache = new Map();

  function analyzeCoatPaletteShared(photoSrc) {
    return new Promise(function (resolve) {
      if (!photoSrc) {
        resolve("dourado");
        return;
      }
      const cacheKey = photoSrc.length > 140 ? photoSrc.slice(0, 140) + ":" + photoSrc.length : photoSrc;
      if (sharedCoatCache.has(cacheKey)) {
        resolve(sharedCoatCache.get(cacheKey));
        return;
      }
      const img = new Image();
      if (!/^data:/i.test(photoSrc)) {
        img.crossOrigin = "anonymous";
      }
      const timer = setTimeout(function () {
        resolve("dourado");
      }, 1600);
      img.onload = function () {
        clearTimeout(timer);
        try {
          const cv = document.createElement("canvas");
          cv.width = 48;
          cv.height = 48;
          const ctx = cv.getContext("2d", { willReadFrequently: true });
          ctx.drawImage(img, 0, 0, 48, 48);
          const data = ctx.getImageData(0, 0, 48, 48).data;
          let total = 0;
          let jetBlack = 0;
          let dark = 0;
          let brightWhite = 0;
          let warmTan = 0;
          for (let y = 7; y <= 41; y++) {
            for (let x = 9; x <= 39; x++) {
              const idx = (y * 48 + x) * 4;
              const r = data[idx];
              const g = data[idx + 1];
              const b = data[idx + 2];
              const a = data[idx + 3];
              if (a < 128) continue;
              const luma = 0.299 * r + 0.587 * g + 0.114 * b;
              if (g > r * 1.09 && g > b * 1.13) continue;
              if (b > r * 1.24 && b > g * 1.08 && luma > 92) continue;
              const maxC = Math.max(r, g, b);
              const minC = Math.min(r, g, b);
              const sat = maxC > 0 ? (maxC - minC) / maxC : 0;
              total += 1;
              if (luma < 68 && sat < 0.36) jetBlack += 1;
              if (luma < 82) dark += 1;
              if (luma > 152 && sat < 0.3) brightWhite += 1;
              if (r - b >= 28 && r > g && sat >= 0.23 && luma >= 65 && luma <= 212) warmTan += 1;
            }
          }
          let coat = "dourado";
          if (total >= 40) {
            const jetR = jetBlack / total;
            const darkR = dark / total;
            const whiteR = brightWhite / total;
            const warmR = warmTan / total;
            if (darkR >= 0.44 && whiteR < 0.11 && warmR < 0.22) coat = "preto";
            else if (whiteR >= 0.46 && jetR < 0.07 && warmR < 0.23) coat = "branco";
            else if ((jetR >= 0.075 && whiteR >= 0.09) || (darkR >= 0.16 && whiteR >= 0.14 && warmR < darkR + whiteR)) coat = "pb";
            else if (warmR >= 0.5 && whiteR < 0.1 && jetR < 0.06) coat = "caramelo_puro";
          }
          sharedCoatCache.set(cacheKey, coat);
          resolve(coat);
        } catch (e) {
          resolve("dourado");
        }
      };
      img.onerror = function () {
        clearTimeout(timer);
        resolve("dourado");
      };
      img.src = photoSrc;
    });
  }

  async function resolvePetFighterSpriteAsync(pet, assetPrefix) {
    const pfx = typeof assetPrefix === "string" ? assetPrefix : "./assets/fighters/";
    if (pet && pet.customSpriteUrl) return pet.customSpriteUrl;
    const b = String(((pet && pet.fighterBreed) || "") + " " + ((pet && pet.petName) || "")).toLowerCase();
    if (b.indexOf("gat") >= 0) return pfx + "fighter-gato.webp";
    if (
      b.indexOf("caramelo") >= 0 ||
      b.indexOf("vira-lata") >= 0 ||
      b.indexOf("srd") >= 0 ||
      b.indexOf("resgat") >= 0 ||
      b.indexOf("salsicha") >= 0 ||
      b.indexOf("golden") >= 0
    ) {
      return pfx + "fighter-caramelo.webp";
    }
    if (b.indexOf("pinscher") >= 0 || b.indexOf("pug") >= 0 || b.indexOf("bulldog") >= 0 || b.indexOf("outra") >= 0) {
      return pfx + "fighter-guard.webp";
    }
    if (b.indexOf("preto e branco") >= 0 || b.indexOf("panda") >= 0 || b.indexOf("frajola") >= 0) {
      return pfx + "fighter-shihtzu-pb.webp";
    }
    if (b.indexOf("branquinho") >= 0 || b.indexOf("neve") >= 0 || b.indexOf("maltês") >= 0 || b.indexOf("poodle") >= 0) {
      return pfx + "fighter-shihtzu-branco.webp";
    }
    if (b.indexOf("pretinho") >= 0 || b.indexOf("escuro") >= 0) {
      return pfx + "fighter-shihtzu-preto.webp";
    }
    const coat = await analyzeCoatPaletteShared(pet && pet.photoData);
    if (coat === "pb") return pfx + "fighter-shihtzu-pb.webp";
    if (coat === "branco") return pfx + "fighter-shihtzu-branco.webp";
    if (coat === "preto") return pfx + "fighter-shihtzu-preto.webp";
    return pfx + "fighter-shihtzu.webp";
  }

  function cropSquarePetPhotoDataUrl(sourceDataUrl, zoomVal, panXVal, panYVal, maxCharsOverride) {
    return new Promise(function (resolve, reject) {
      if (!sourceDataUrl) {
        reject(new Error("Foto vazia."));
        return;
      }
      const img = new Image();
      if (!/^data:/i.test(sourceDataUrl)) img.crossOrigin = "anonymous";
      img.onload = function () {
        try {
          const srcW = img.naturalWidth || img.width;
          const srcH = img.naturalHeight || img.height;
          const zoom = Math.max(1, Math.min(2.6, Number(zoomVal) || 1));
          const panX = Math.max(-1, Math.min(1, Number(panXVal) || 0));
          const panY = Math.max(-1, Math.min(1, Number(panYVal) || 0));

          const minSide = Math.min(srcW, srcH);
          const cropSide = minSide / zoom;
          const maxShiftX = Math.max(0, (srcW - cropSide) / 2);
          const maxShiftY = Math.max(0, (srcH - cropSide) / 2);
          const cx = srcW / 2 + panX * maxShiftX;
          const cy = srcH / 2 + panY * maxShiftY;
          const sx = Math.max(0, Math.min(srcW - cropSide, cx - cropSide / 2));
          const sy = Math.max(0, Math.min(srcH - cropSide, cy - cropSide / 2));

          const charLimit = Math.max(140000, Number(maxCharsOverride) || 380000);
          const outDim = 720;
          const cv = document.createElement("canvas");
          cv.width = outDim;
          cv.height = outDim;
          const ctx = cv.getContext("2d");
          ctx.fillStyle = "#14110e";
          ctx.fillRect(0, 0, outDim, outDim);
          ctx.drawImage(img, sx, sy, cropSide, cropSide, 0, 0, outDim, outDim);

          const qs = [0.8, 0.72, 0.62, 0.52, 0.42];
          for (let i = 0; i < qs.length; i++) {
            let url = cv.toDataURL("image/webp", qs[i]);
            let mime = "image/webp";
            if (url.indexOf("data:image/webp") !== 0) {
              url = cv.toDataURL("image/jpeg", qs[i]);
              mime = "image/jpeg";
            }
            if (url.length <= charLimit) {
              const approxKB = Math.max(1, Math.round(((url.length * 3) / 4) / 1024));
              resolve({ dataUrl: url, width: outDim, height: outDim, sizeKB: approxKB, mimeType: mime });
              return;
            }
          }
          const fallbackUrl = cv.toDataURL("image/jpeg", 0.38);
          resolve({
            dataUrl: fallbackUrl,
            width: outDim,
            height: outDim,
            sizeKB: Math.max(1, Math.round(((fallbackUrl.length * 3) / 4) / 1024)),
            mimeType: "image/jpeg"
          });
        } catch (err) {
          reject(err);
        }
      };
      img.onerror = function () {
        reject(new Error("Erro ao recortar foto do guerreiro."));
      };
      img.src = sourceDataUrl;
    });
  }

  async function downloadWarriorShareCard(pet, stats) {
    const st = stats || {};
    const wins = Number(st.wins) || 0;
    const votes = Number(st.votes) || 0;
    const tier = getFighterEvolutionTier(wins);
    const spritePrefix = st.assetPrefix || (window.location.pathname.indexOf("/live") >= 0 ? "./assets/fighters/" : "./live/assets/fighters/");
    const spriteUrl = await resolvePetFighterSpriteAsync(pet, spritePrefix);

    function loadCanvasImg(src) {
      return new Promise(function (resolve) {
        if (!src) return resolve(null);
        const im = new Image();
        if (!/^data:/i.test(src)) im.crossOrigin = "anonymous";
        im.onload = function () { resolve(im); };
        im.onerror = function () { resolve(null); };
        im.src = src;
      });
    }

    const loaded = await Promise.all([
      loadCanvasImg(pet && pet.photoData),
      loadCanvasImg(spriteUrl)
    ]);
    const petImg = loaded[0];
    const spriteImg = loaded[1];

    const cv = document.createElement("canvas");
    cv.width = 1080;
    cv.height = 1350;
    const ctx = cv.getContext("2d");

    // Fundo Arcade RPG Dourado/Escuro
    const bgGrad = ctx.createLinearGradient(0, 0, 1080, 1350);
    bgGrad.addColorStop(0, "#1d150e");
    bgGrad.addColorStop(0.5, "#120d09");
    bgGrad.addColorStop(1, "#271b10");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1080, 1350);

    // Moldura externa na cor da Faixa do Pet
    ctx.strokeStyle = tier.color === "#18181b" ? "#facc15" : tier.color;
    ctx.lineWidth = 14;
    ctx.strokeRect(32, 32, 1016, 1286);
    ctx.strokeStyle = "rgba(250, 204, 21, 0.38)";
    ctx.lineWidth = 4;
    ctx.strokeRect(52, 52, 976, 1246);

    // Cabeçalho Oficial
    ctx.fillStyle = "#fde047";
    ctx.font = "900 34px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("⚔️ ARENA DUELO DE FOFURAS • CANAL SHIHTZU BRAZIL", 540, 118);

    // Faixa de Graduação em destaque
    ctx.fillStyle = tier.color;
    ctx.fillRect(190, 146, 700, 66);
    ctx.strokeStyle = tier.border;
    ctx.lineWidth = 4;
    ctx.strokeRect(190, 146, 700, 66);
    ctx.fillStyle = tier.textOnBelt;
    ctx.font = "900 32px sans-serif";
    ctx.fillText(tier.emoji + " NÍVEL " + tier.level + " • " + tier.beltName.toUpperCase() + " (" + tier.title.toUpperCase() + ")", 540, 190);

    // Foto Real do Pet em Moldura Quadrada Grande
    const frameX = 165;
    const frameY = 244;
    const frameS = 560;
    ctx.fillStyle = "#0c0907";
    ctx.fillRect(frameX, frameY, frameS, frameS);
    if (petImg) {
      const sw = petImg.naturalWidth || petImg.width;
      const sh = petImg.naturalHeight || petImg.height;
      const side = Math.min(sw, sh);
      ctx.drawImage(petImg, (sw - side) / 2, (sh - side) / 2, side, side, frameX, frameY, frameS, frameS);
    }
    ctx.strokeStyle = tier.color === "#18181b" ? "#facc15" : tier.color;
    ctx.lineWidth = 10;
    ctx.strokeRect(frameX, frameY, frameS, frameS);

    // Bonequinho 2D RPG ao lado compondo o Guerreiro
    if (spriteImg) {
      ctx.drawImage(spriteImg, 640, 440, 355, 355);
    }

    // Nome e Cidade do Pet
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 66px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(String((pet && pet.petName) || "Guerreiro Pet").toUpperCase(), 540, 892);

    ctx.fillStyle = "#e2d6c5";
    ctx.font = "700 30px sans-serif";
    const subMeta = [
      (pet && pet.fighterBreed) || "Shih Tzu",
      pet && pet.tutorCity ? "📍 " + pet.tutorCity : ""
    ].filter(Boolean).join("  •  ");
    ctx.fillText(subMeta, 540, 942);

    // Placar de Vitórias e Votos
    ctx.fillStyle = "rgba(250, 204, 21, 0.14)";
    ctx.fillRect(110, 976, 860, 92);
    ctx.strokeStyle = "rgba(250, 204, 21, 0.65)";
    ctx.lineWidth = 3;
    ctx.strokeRect(110, 976, 860, 92);
    ctx.fillStyle = "#fef08a";
    ctx.font = "900 38px sans-serif";
    ctx.fillText("🏆 " + wins + (wins === 1 ? " VITÓRIA" : " VITÓRIAS") + "   •   ❤️ " + votes + " VOTOS NA LIVE", 540, 1035);

    // Golpes Especiais
    const sk1 = (pet && pet.fighterSkill1) || "🥰 Mordida de carinho";
    const sk2 = (pet && pet.fighterSkill2) || "";
    ctx.fillStyle = "#fde047";
    ctx.font = "800 28px sans-serif";
    ctx.fillText("⚡ GOLPES: " + sk1 + (sk2 ? "  |  " + sk2 : ""), 540, 1126);

    // Rodapé Viral
    ctx.fillStyle = "#dc2626";
    ctx.fillRect(90, 1178, 900, 92);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 33px sans-serif";
    ctx.fillText("🔴 VOTE AO VIVO EM: SHIHTZUZ.COM.BR/LIVE", 540, 1236);

    const safeSlug = String((pet && pet.petName) || "pet")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "pet";

    return new Promise(function (resolve) {
      cv.toBlob(async function (blob) {
        if (!blob) {
          resolve(false);
          return;
        }
        const fileName = "guerreiro-" + safeSlug + "-" + tier.key + ".png";
        try {
          const file = new File([blob], fileName, { type: "image/png" });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({
              title: (pet && pet.petName) + " — " + tier.beltName + " na Arena Shihtzuz!",
              text:
                "Olha o card de guerreiro do " +
                ((pet && pet.petName) || "meu pet") +
                " (" +
                tier.beltName +
                ") na Live do Canal ShihTzu Brazil! Entra lá pra torcer e votar: https://shihtzuz.com.br/live",
              files: [file]
            });
            resolve(true);
            return;
          }
        } catch (e) {}

        const a = document.createElement("a");
        const objUrl = URL.createObjectURL(blob);
        a.href = objUrl;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(objUrl); }, 2500);
        resolve(true);
      }, "image/png");
    });
  }

  function formatTimeHHMM(ms) {
    if (!ms) return "--:--";
    try {
      return new Date(ms).toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch (e) {
      return "--:--";
    }
  }

  window.ShihtzuzLive = {
    config: CFG,
    socialNetworks: SOCIAL_NETWORKS,
    photoAnimStyles: PHOTO_ANIM_STYLES,
    petCuriosities: PET_CURIOSITIES,
    fighterPresets: FIGHTER_PRESETS,
    getSocialMeta: getSocialMeta,
    normalizeSocialHandle: normalizeSocialHandle,
    isFirebaseConfigured: isFirebaseConfigured,
    compressPetPhoto: compressPetPhoto,
    compressMultiplePetPhotos: compressMultiplePetPhotos,
    preparePetVideo: preparePetVideo,
    uploadRawVideoChunks: uploadRawVideoChunks,
    registerVideoProcessingJob: registerVideoProcessingJob,
    resolveVideoApiUrl: resolveVideoApiUrl,
    getAdminIdToken: getAdminIdToken,
    updatePetVideoMeta: updatePetVideoMeta,
    deleteServerVideoFiles: deleteServerVideoFiles,
    getRemainingCooldownSeconds: getRemainingCooldownSeconds,
    getMaxSubmissionsPerDevice: getMaxSubmissionsPerDevice,
    getRemainingDeviceSubmissions: getRemainingDeviceSubmissions,
    resetDeviceSubmissionLimit: resetDeviceSubmissionLimit,
    subscribeSettings: subscribeSettings,
    updateSettings: updateSettings,
    submitPet: submitPet,
    subscribeApprovedPets: subscribeApprovedPets,
    subscribeAllPetsAdmin: subscribeAllPetsAdmin,
    setPetStatus: setPetStatus,
    deletePet: deletePet,
    clearPetsByFilter: clearPetsByFilter,
    seedDemoPets: seedDemoPets,
    onAdminAuthChanged: onAdminAuthChanged,
    isAuthorizedAdminUser: isAuthorizedAdminUser,
    signInAdminWithGoogle: signInAdminWithGoogle,
    signInAdmin: signInAdmin,
    signOutAdmin: signOutAdmin,
    duelCooldownMs: DUEL_COOLDOWN_MS,
    onTutorAuthChanged: onTutorAuthChanged,
    signInTutorWithGoogle: signInTutorWithGoogle,
    signOutTutor: signOutTutor,
    registerTutorWithEmail: registerTutorWithEmail,
    signInTutorWithEmail: signInTutorWithEmail,
    resetTutorPassword: resetTutorPassword,
    subscribeMyPets: subscribeMyPets,
    getPetDuelEnergyState: getPetDuelEnergyState,
    boostMyPetForDuel: boostMyPetForDuel,
    triggerLiveAlert: triggerLiveAlert,
    subscribeLiveAlerts: subscribeLiveAlerts,
    quizBank: LIVE_QUIZ_BANK,
    fetchGameState: fetchGameState,
    startInteractiveRound: startInteractiveRound,
    castInteractiveVote: castInteractiveVote,
    finishInteractiveRound: finishInteractiveRound,
    resetInteractiveLeaderboard: resetInteractiveLeaderboard,
    beltTiers: FIGHTER_BELT_TIERS,
    getFighterEvolutionTier: getFighterEvolutionTier,
    buildWarriorGearSvg: buildWarriorGearSvg,
    resolvePetFighterSpriteAsync: resolvePetFighterSpriteAsync,
    cropSquarePetPhotoDataUrl: cropSquarePetPhotoDataUrl,
    downloadWarriorShareCard: downloadWarriorShareCard,
    renderQrSvg: renderQrSvg,
    formatTimeHHMM: formatTimeHHMM
  };
})();
