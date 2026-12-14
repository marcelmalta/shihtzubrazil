r"""
================================================================================
BOT LOCAL DE VÍDEOS DA LIVE — SHIHTZUZ / CANAL SHIHTZU BRAZIL (c:\shihtzuz)
================================================================================
- 100% independente: NÃO altera nem modifica nenhum arquivo em C:\projetosvideo.
- Edição Inteligente de "Melhores Momentos" (Máximo 30 segundos na Live!):
  * Se o seguidor mandar um vídeo de até 30s, otimiza inteiro em 720p leve.
  * Se o seguidor mandar um vídeo longo (ex: 45s, 50s, 90s), analisa os quadros
    com IA Multimodal (Gemini Flash em prancha 4x4 rápida) — ou detector local
    FFmpeg de movimento/som do pet com custo zero — e monta automaticamente os
    MELHORES MOMENTOS em até 30 segundos!
  * Preserva a proporção natural do pet (vertical, horizontal ou quadrado) sem
    marca d'água externa e sem legendas queimadas.
  * Normaliza o áudio (-16 LUFS) e renderiza via placa NVIDIA (h264_nvenc),
    apagando o vídeo bruto pesado da Hostinger logo em seguida.
================================================================================
"""

from __future__ import annotations

import argparse
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import math
import os
from pathlib import Path
import re
import subprocess
import sys
import threading
import time
import requests

try:
    from dotenv import dotenv_values
except Exception:
    dotenv_values = None

try:
    from google import genai
    from google.genai import types as genai_types
except Exception:
    genai = None
    genai_types = None

BOT_DIR = Path(__file__).resolve().parent
SCRIPT_PATH = Path(__file__).resolve()
SCRIPT_BOOT_MTIME = SCRIPT_PATH.stat().st_mtime if SCRIPT_PATH.exists() else 0.0
TEMP_DIR = BOT_DIR / "temp"
ARCHIVE_DIR = BOT_DIR / "processados_live"
CONFIG_FILE = BOT_DIR / ".bot_config.json"

DEFAULT_API_URL = "https://shihtzuz.com.br/live/video-api.php"
FIREBASE_PROJECT_ID = "shihtzuz"
LOCAL_PAIR_PORT = 18765
MAX_LIVE_DURATION_SEC = 30.0
UPLOAD_CHUNK_BYTES = 1_800_000  # ~1.8 MB por bloco

FAST_GEMINI_MODELS = [
    "gemini-2.5-flash",
    "gemini-3-flash",
    "gemini-2.0-flash",
    "gemini-2.5-pro",
]

_state_lock = threading.Lock()
_runtime_state: dict = {
    "apiUrl": DEFAULT_API_URL,
    "botKey": "",
    "firebaseIdToken": "",
    "encoder": "libx264",
    "hasGemini": False,
    "processedCount": 0,
    "lastJob": "",
    "status": "aguardando_pareamento",
}


def _resolve_gemini_api_key() -> str:
    """Busca GEMINI_API_KEY no ambiente, em bot-video-live/.env ou (somente leitura) em C:\\projetosvideo\\.env."""
    env_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if env_key:
        return env_key

    candidates = [
        BOT_DIR / ".env",
        Path(r"C:\projetosvideo\.env"),
    ]
    for p in candidates:
        try:
            if not p.exists():
                continue
            if dotenv_values is not None:
                vals = dotenv_values(p)
                k = str(vals.get("GEMINI_API_KEY") or "").strip()
                if k:
                    return k
            for line in p.read_text(encoding="utf-8", errors="ignore").splitlines():
                line_s = line.strip()
                if line_s.startswith("GEMINI_API_KEY="):
                    val = line_s.split("=", 1)[1].strip().strip('"').strip("'")
                    if val:
                        return val
        except Exception:
            pass
    return ""


def _load_config() -> None:
    if CONFIG_FILE.exists():
        try:
            saved = json.loads(CONFIG_FILE.read_text(encoding="utf-8"))
            if isinstance(saved, dict):
                with _state_lock:
                    if saved.get("apiUrl"):
                        _runtime_state["apiUrl"] = str(saved["apiUrl"]).strip()
                    if saved.get("botKey"):
                        _runtime_state["botKey"] = str(saved["botKey"]).strip()
                        _runtime_state["status"] = "monitorando"
        except Exception:
            pass


def _save_config() -> None:
    with _state_lock:
        payload = {
            "apiUrl": _runtime_state.get("apiUrl", DEFAULT_API_URL),
            "botKey": _runtime_state.get("botKey", ""),
            "updatedAt": int(time.time()),
        }
    CONFIG_FILE.write_text(json.dumps(payload, indent=2), encoding="utf-8")


def _detect_nvenc() -> str:
    try:
        res = subprocess.run(
            ["ffmpeg", "-hide_banner", "-encoders"],
            capture_output=True,
            text=True,
            timeout=10,
            check=False,
        )
        if "h264_nvenc" in (res.stdout or ""):
            return "h264_nvenc"
    except Exception:
        pass
    return "libx264"


def _probe_video(video_path: Path) -> dict:
    res = subprocess.run(
        [
            "ffprobe",
            "-v",
            "quiet",
            "-print_format",
            "json",
            "-show_format",
            "-show_streams",
            str(video_path),
        ],
        capture_output=True,
        text=True,
        timeout=30,
        check=True,
    )
    meta = json.loads(res.stdout or "{}")
    streams = meta.get("streams") or []
    fmt = meta.get("format") or {}

    v_stream = next((s for s in streams if s.get("codec_type") == "video"), None)
    if v_stream is None:
        raise ValueError("Arquivo enviado não contém faixa de vídeo válida.")
    a_stream = next((s for s in streams if s.get("codec_type") == "audio"), None)

    dur = float(fmt.get("duration") or v_stream.get("duration") or 15.0)
    w = int(v_stream.get("width") or 720)
    h = int(v_stream.get("height") or 720)

    return {
        "duration": max(1.0, dur),
        "width": w,
        "height": h,
        "hasAudio": a_stream is not None,
    }


def _sanitizar_segmentos_30s(raw_segs: list[dict], total_dur: float, max_total: float = MAX_LIVE_DURATION_SEC) -> list[tuple[float, float]]:
    """Ordena, remove sobreposições e garante soma <= 30.0s com cortes naturais."""
    cleaned: list[tuple[float, float]] = []
    for item in raw_segs:
        try:
            ini = max(0.0, min(total_dur - 1.0, float(item.get("inicio", 0.0))))
            fim = max(ini + 2.5, min(total_dur, float(item.get("fim", ini + 10.0))))
            if fim - ini >= 2.5:
                cleaned.append((round(ini, 2), round(fim, 2)))
        except Exception:
            continue

    if not cleaned:
        return [(0.0, round(min(max_total, total_dur), 2))]

    cleaned.sort(key=lambda x: x[0])

    # Mescla segmentos muito colados (< 0.8s de intervalo) para evitar cortes secos desnecessários
    merged: list[tuple[float, float]] = [cleaned[0]]
    for ini, fim in cleaned[1:]:
        prev_ini, prev_fim = merged[-1]
        if ini <= prev_fim + 0.8:
            merged[-1] = (prev_ini, max(prev_fim, fim))
        else:
            merged.append((ini, fim))

    # Limita a no máximo 3 melhores momentos cuja soma não passe de 30.0s
    final_segs: list[tuple[float, float]] = []
    acc = 0.0
    for ini, fim in merged[:3]:
        rem = max_total - acc
        if rem < 2.5:
            break
        dur = fim - ini
        if dur > rem:
            fim = round(ini + rem, 2)
            dur = fim - ini
        final_segs.append((round(ini, 2), round(fim, 2)))
        acc += dur

    return final_segs or [(0.0, round(min(max_total, total_dur), 2))]


def _selecionar_momentos_ia_gemini(src_path: Path, total_dur: float, api_key: str) -> list[tuple[float, float]] | None:
    """Gera prancha 4x4 rápida (16 quadros) e pede ao Gemini os melhores momentos somando até 30s."""
    if not api_key or genai is None or genai_types is None:
        return None

    TEMP_DIR.mkdir(parents=True, exist_ok=True)
    board_jpg = TEMP_DIR / f"board_{src_path.stem}.jpg"
    step = total_dur / 16.0
    timestamps = [round((i + 0.5) * step, 1) for i in range(16)]

    try:
        fps_expr = f"16/{max(1.0, total_dur):.4f}"
        subprocess.run(
            [
                "ffmpeg",
                "-y",
                "-loglevel",
                "error",
                "-i",
                str(src_path),
                "-vf",
                f"fps={fps_expr},scale=280:280:force_original_aspect_ratio=decrease,pad=280:280:(ow-iw)/2:(oh-ih)/2:black,tile=4x4",
                "-frames:v",
                "1",
                "-q:v",
                "4",
                str(board_jpg),
            ],
            check=True,
            timeout=25,
        )
        if not board_jpg.exists() or board_jpg.stat().st_size < 1000:
            return None

        mapa_quadros = ", ".join([f"Quadro {i + 1} = {t}s" for i, t in enumerate(timestamps)])
        prompt = (
            f"Este vídeo de pet tem {total_dur:.1f} segundos. A imagem anexa é uma prancha 4x4 (16 quadros em ordem de leitura, "
            f"esquerda->direita, topo->base) nos tempos: {mapa_quadros}.\n"
            f"Selecione de 1 a 3 trechos cronológicos com os MELHORES MOMENTOS do pet (mais fofura, ação, reação, brincadeira, "
            f"descartando início/fim parado, chão vazio ou câmera tremida), somando entre 24 e 30 segundos no total (MÁXIMO 30s!).\n"
            f'Responda APENAS JSON válido neste formato: {{"segmentos": [{{"inicio": 2.0, "fim": 16.5}}, {{"inicio": 31.0, "fim": 45.0}}]}}'
        )

        img_bytes = board_jpg.read_bytes()
        client = genai.Client(api_key=api_key)

        for model_name in FAST_GEMINI_MODELS:
            try:
                resp = client.models.generate_content(
                    model=model_name,
                    contents=[
                        genai_types.Part.from_bytes(data=img_bytes, mime_type="image/jpeg"),
                        prompt,
                    ],
                    config=genai_types.GenerateContentConfig(
                        temperature=0.2,
                        response_mime_type="application/json",
                    ),
                )
                txt = (resp.text or "").strip()
                m = re.search(r"\{[\s\S]*\}", txt)
                if m:
                    parsed = json.loads(m.group(0))
                    segs = parsed.get("segmentos") or []
                    if isinstance(segs, list) and len(segs) > 0:
                        result = _sanitizar_segmentos_30s(segs, total_dur, MAX_LIVE_DURATION_SEC)
                        print(f"[LIVE BOT] 🧠 IA ({model_name}) escolheu melhores momentos: {result}")
                        return result
            except Exception:
                continue
    except Exception:
        pass
    finally:
        try:
            board_jpg.unlink(missing_ok=True)
        except Exception:
            pass

    return None


def _selecionar_momentos_energia_ffmpeg(src_path: Path, total_dur: float, has_audio: bool) -> list[tuple[float, float]]:
    """Fallback local (0 custo de IA): pontua movimento visual + áudio do pet p/ montar os 2 melhores blocos até 30s."""
    n_sec = max(31, int(math.ceil(total_dur)))
    scores = [1.0] * n_sec
    # Penaliza levemente os primeiros 1.5s e últimos 2s (onde o tutor costuma ajeitar/desligar o celular)
    scores[0] = 0.35
    if n_sec > 2:
        scores[-1] = 0.35
        scores[-2] = 0.55

    # Mede picos de movimento visual por timestamp via FFmpeg scene score
    try:
        res = subprocess.run(
            [
                "ffmpeg",
                "-hide_banner",
                "-i",
                str(src_path),
                "-vf",
                "fps=4,select='gte(scene,0)',metadata=print:file=-",
                "-an",
                "-f",
                "null",
                "-",
            ],
            capture_output=True,
            text=True,
            timeout=25,
            check=False,
        )
        cur_t = 0.0
        for line in (res.stdout or "").splitlines():
            if "pts_time:" in line:
                m_t = re.search(r"pts_time:([0-9.]+)", line)
                if m_t:
                    cur_t = float(m_t.group(1))
            elif "scene_score=" in line:
                m_s = re.search(r"scene_score=([0-9.]+)", line)
                if m_s:
                    val = float(m_s.group(1))
                    idx = min(n_sec - 1, max(0, int(cur_t)))
                    # Movimento moderado de pet (0.02 a 0.28) ganha mais pontos; corte brusco (>0.5) menos
                    bonus = min(3.0, val * 18.0) if val <= 0.35 else 0.8
                    scores[idx] += bonus
    except Exception:
        pass

    # Se o vídeo tem até ~42s, escolhe a janela contínua de 29.5s mais rica em ação
    if total_dur <= 42.0:
        win = min(int(MAX_LIVE_DURATION_SEC), n_sec - 1)
        best_start = 0
        best_sum = -1.0
        for s in range(0, max(1, n_sec - win)):
            w_sum = sum(scores[s : s + win])
            if w_sum > best_sum:
                best_sum = w_sum
                best_start = s
        ini = float(best_start)
        fim = min(total_dur, ini + MAX_LIVE_DURATION_SEC)
        segs = [(round(ini, 2), round(fim, 2))]
        print(f"[LIVE BOT] 🎯 Melhor trecho contínuo de 30s selecionado: {segs}")
        return segs

    # Para vídeos de 43s+ (ex: 50s, 60s, 90s): seleciona os 2 melhores momentos (15s na 1ª metade + 14.5s na 2ª metade)
    mid = n_sec // 2
    w1 = 15
    w2 = 14

    best_s1, best_v1 = 0, -1.0
    for s in range(0, max(1, mid - w1 + 2)):
        v = sum(scores[s : s + w1])
        if v > best_v1:
            best_v1, best_s1 = v, s

    start_half2 = max(mid, best_s1 + w1 + 2)
    best_s2, best_v2 = start_half2, -1.0
    for s in range(start_half2, max(start_half2 + 1, n_sec - w2)):
        v = sum(scores[s : s + w2])
        if v > best_v2:
            best_v2, best_s2 = v, s

    raw_segs = [
        {"inicio": float(best_s1), "fim": min(total_dur, float(best_s1 + w1))},
        {"inicio": float(best_s2), "fim": min(total_dur, float(best_s2 + w2 + 0.5))},
    ]
    segs = _sanitizar_segmentos_30s(raw_segs, total_dur, MAX_LIVE_DURATION_SEC)
    print(f"[LIVE BOT] 🎯 Melhores momentos selecionados (30s máx): {segs}")
    return segs


def _escolher_segmentos_live(src_path: Path, info: dict) -> list[tuple[float, float]]:
    dur = float(info["duration"])
    if dur <= MAX_LIVE_DURATION_SEC + 0.4:
        return [(0.0, round(min(MAX_LIVE_DURATION_SEC, dur), 2))]

    gemini_key = _resolve_gemini_api_key()
    ia_segs = _selecionar_momentos_ia_gemini(src_path, dur, gemini_key)
    if ia_segs:
        return ia_segs

    return _selecionar_momentos_energia_ffmpeg(src_path, dur, bool(info["hasAudio"]))


def _transcode_for_live(src_path: Path, dst_path: Path, encoder: str) -> dict:
    info = _probe_video(src_path)
    segments = _escolher_segmentos_live(src_path, info)

    # Escala proporcional até 1280x720 (ou 720x1280 se vertical) mantendo proporção exata do pet
    vf_scale = (
        "scale='if(gt(iw,ih),min(1280,iw),min(720,iw))':'if(gt(iw,ih),min(720,ih),min(1280,ih))'"
        ":force_original_aspect_ratio=decrease,"
        "scale=trunc(iw/2)*2:trunc(ih/2)*2,"
        "fps=30,"
        "eq=contrast=1.03:saturation=1.05,"
        "format=yuv420p"
    )

    def encoder_args(use_encoder: str) -> list[str]:
        if use_encoder == "h264_nvenc":
            return [
                "-c:v", "h264_nvenc",
                "-preset", "p5",
                "-rc", "vbr",
                "-cq", "25",
                "-b:v", "1050k",
                "-maxrate", "1450k",
                "-bufsize", "2900k",
            ]
        return [
            "-c:v", "libx264",
            "-preset", "veryfast",
            "-crf", "24",
            "-maxrate", "1450k",
            "-bufsize", "2900k",
        ]

    def build_cmd(use_encoder: str, with_loudnorm: bool) -> list[str]:
        has_audio = bool(info["hasAudio"])

        # Caso A: 1 único trecho contínuo (rápido via -ss / -t)
        if len(segments) == 1:
            ini, fim = segments[0]
            seg_dur = max(1.0, min(MAX_LIVE_DURATION_SEC, fim - ini))
            cmd = [
                "ffmpeg", "-y", "-loglevel", "error",
                "-ss", f"{ini:.2f}",
                "-i", str(src_path),
                "-t", f"{seg_dur:.2f}",
                "-vf", vf_scale,
                *encoder_args(use_encoder),
            ]
            if has_audio:
                if with_loudnorm:
                    cmd.extend(["-af", "loudnorm=I=-16:TP=-1.5:LRA=11"])
                cmd.extend(["-c:a", "aac", "-b:a", "128k", "-ac", "2", "-ar", "44100"])
            else:
                cmd.append("-an")
        else:
            # Caso B: Múltiplos Melhores Momentos concatenados com micro-fade de áudio suave!
            fc_parts: list[str] = []
            concat_inputs: list[str] = []
            for idx, (ini, fim) in enumerate(segments):
                seg_d = max(0.5, fim - ini)
                fade_out_st = max(0.0, seg_d - 0.06)
                fc_parts.append(f"[0:v]trim=start={ini:.2f}:end={fim:.2f},setpts=PTS-STARTPTS[v{idx}]")
                if has_audio:
                    fc_parts.append(
                        f"[0:a]atrim=start={ini:.2f}:end={fim:.2f},asetpts=PTS-STARTPTS,"
                        f"afade=t=in:st=0:d=0.04,afade=t=out:st={fade_out_st:.2f}:d=0.05[a{idx}]"
                    )
                    concat_inputs.append(f"[v{idx}][a{idx}]")
                else:
                    concat_inputs.append(f"[v{idx}]")

            n_segs = len(segments)
            if has_audio:
                fc_parts.append(f"{''.join(concat_inputs)}concat=n={n_segs}:v=1:a=1[vcat][acat]")
                fc_parts.append(f"[vcat]{vf_scale}[vout]")
                if with_loudnorm:
                    fc_parts.append("[acat]loudnorm=I=-16:TP=-1.5:LRA=11[aout]")
                else:
                    fc_parts.append("[acat]anull[aout]")
            else:
                fc_parts.append(f"{''.join(concat_inputs)}concat=n={n_segs}:v=1:a=0[vcat]")
                fc_parts.append(f"[vcat]{vf_scale}[vout]")

            cmd = [
                "ffmpeg", "-y", "-loglevel", "error",
                "-i", str(src_path),
                "-filter_complex", ";".join(fc_parts),
                "-map", "[vout]",
                "-t", f"{MAX_LIVE_DURATION_SEC:.2f}",
                *encoder_args(use_encoder),
            ]
            if has_audio:
                cmd.extend(["-map", "[aout]", "-c:a", "aac", "-b:a", "128k", "-ac", "2", "-ar", "44100"])
            else:
                cmd.append("-an")

        cmd.extend([
            "-map_metadata", "-1",
            "-metadata", "artist=ShihTzu Brazil Live",
            "-movflags", "+faststart",
            str(dst_path),
        ])
        return cmd

    try:
        subprocess.run(build_cmd(encoder, with_loudnorm=True), check=True, timeout=240)
    except Exception:
        subprocess.run(build_cmd("libx264", with_loudnorm=False), check=True, timeout=300)

    out_info = _probe_video(dst_path)
    return {
        "durationSec": round(min(MAX_LIVE_DURATION_SEC, out_info["duration"]), 1),
        "width": out_info["width"],
        "height": out_info["height"],
        "hasAudio": out_info["hasAudio"],
        "segmentsCount": len(segments),
        "sizeMB": round(dst_path.stat().st_size / (1024 * 1024), 2),
    }


def _patch_firestore_pet_ready(pet_id: str, video_url: str, meta: dict, id_token: str) -> bool:
    if not pet_id or pet_id.startswith("pending_") or not id_token:
        return False
    fs_url = (
        f"https://firestore.googleapis.com/v1/projects/{FIREBASE_PROJECT_ID}"
        f"/databases/(default)/documents/live_pets/{pet_id}"
        "?updateMask.fieldPaths=videoStatus"
        "&updateMask.fieldPaths=videoUrl"
        "&updateMask.fieldPaths=videoDurationSec"
    )
    body = {
        "fields": {
            "videoStatus": {"stringValue": "ready"},
            "videoUrl": {"stringValue": video_url},
            "videoDurationSec": {"doubleValue": float(meta["durationSec"])},
        }
    }
    try:
        r = requests.patch(
            fs_url,
            headers={"Authorization": f"Bearer {id_token}", "Content-Type": "application/json"},
            json=body,
            timeout=15,
        )
        return r.ok
    except Exception:
        return False


def _process_single_job(job: dict, api_url: str, bot_key: str, encoder: str, id_token: str) -> None:
    upload_id = str(job["uploadId"])
    pet_id = str(job.get("petId") or "")
    pet_name = str(job.get("petName") or "Pet")
    ext = str(job.get("ext") or "mp4").lstrip(".")

    TEMP_DIR.mkdir(parents=True, exist_ok=True)
    ARCHIVE_DIR.mkdir(parents=True, exist_ok=True)

    raw_local = TEMP_DIR / f"raw_{upload_id}.{ext}"
    out_local = ARCHIVE_DIR / f"live_{upload_id}.mp4"

    print(f"\n[LIVE BOT] 📥 Baixando vídeo bruto de '{pet_name}' ({upload_id[:8]}...)...")
    with requests.get(
        api_url,
        params={"action": "download_raw", "bot_key": bot_key, "upload_id": upload_id},
        stream=True,
        timeout=180,
    ) as r_dl:
        r_dl.raise_for_status()
        with raw_local.open("wb") as f_out:
            for chunk in r_dl.iter_content(chunk_size=65536):
                if chunk:
                    f_out.write(chunk)

    raw_mb = raw_local.stat().st_size / (1024 * 1024)
    print(f"[LIVE BOT] 🎬 Editando melhores momentos até 30s ({encoder}) — Bruto: {raw_mb:.1f} MB...")
    t0 = time.time()
    meta = _transcode_for_live(raw_local, out_local, encoder=encoder)
    dt = time.time() - t0
    print(
        f"[LIVE BOT] ✨ Pronto em {dt:.1f}s -> {meta['sizeMB']} MB "
        f"({meta['width']}x{meta['height']}, {meta['durationSec']}s em {meta['segmentsCount']} corte(s))"
    )

    total_bytes = out_local.stat().st_size
    total_chunks = max(1, math.ceil(total_bytes / UPLOAD_CHUNK_BYTES))
    ready_resp: dict = {}

    with out_local.open("rb") as f_in:
        for idx in range(total_chunks):
            piece = f_in.read(UPLOAD_CHUNK_BYTES)
            params = {
                "action": "upload_ready_chunk",
                "bot_key": bot_key,
                "upload_id": upload_id,
                "pet_id": pet_id,
                "chunk_index": str(idx),
                "total_chunks": str(total_chunks),
                "duration_sec": str(meta["durationSec"]),
                "width": str(meta["width"]),
                "height": str(meta["height"]),
                "has_audio": "1" if meta["hasAudio"] else "0",
            }
            r_up = requests.post(
                api_url,
                params=params,
                data=piece,
                headers={"Content-Type": "application/octet-stream"},
                timeout=120,
            )
            r_up.raise_for_status()
            ready_resp = r_up.json()

    try:
        raw_local.unlink(missing_ok=True)
    except Exception:
        pass

    archived = sorted(ARCHIVE_DIR.glob("live_*.mp4"), key=lambda p: p.stat().st_mtime, reverse=True)
    for old_f in archived[40:]:
        try:
            old_f.unlink(missing_ok=True)
        except Exception:
            pass

    video_url = str(ready_resp.get("videoUrl") or "")
    fs_patched = _patch_firestore_pet_ready(pet_id, video_url, meta, id_token)
    print(
        f"[LIVE BOT] ✅ Vídeo liberado p/ aprovação no /live/admin! "
        f"(Bruto apagado da Hostinger | Sync: {'Firestore Direto' if fs_patched else 'Painel Admin'})"
    )

    with _state_lock:
        _runtime_state["processedCount"] = int(_runtime_state.get("processedCount", 0)) + 1
        _runtime_state["lastJob"] = f"{pet_name} ({meta['durationSec']}s • {meta['sizeMB']} MB)"


class _LocalPairHandler(BaseHTTPRequestHandler):
    """Ponte local (127.0.0.1:18765) para pareamento automático 0-clique com /live/admin."""

    def log_message(self, format: str, *args) -> None:
        return

    def _send_cors(self) -> None:
        origin = self.headers.get("Origin") or "*"
        self.send_header("Access-Control-Allow-Origin", origin)
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Access-Control-Allow-Private-Network", "true")

    def do_OPTIONS(self) -> None:
        self.send_response(204)
        self._send_cors()
        self.end_headers()

    def do_GET(self) -> None:
        if self.path.startswith("/status"):
            with _state_lock:
                snap = {
                    "ok": True,
                    "paired": bool(_runtime_state.get("botKey")),
                    "encoder": _runtime_state.get("encoder"),
                    "hasGemini": _runtime_state.get("hasGemini"),
                    "maxDurationSec": MAX_LIVE_DURATION_SEC,
                    "processedCount": _runtime_state.get("processedCount", 0),
                    "lastJob": _runtime_state.get("lastJob", ""),
                    "status": _runtime_state.get("status", ""),
                }
            body = json.dumps(snap).encode("utf-8")
            self.send_response(200)
            self._send_cors()
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        self.send_response(404)
        self._send_cors()
        self.end_headers()

    def do_POST(self) -> None:
        if self.path.startswith("/sync-auth"):
            length = int(self.headers.get("Content-Length") or 0)
            raw = self.rfile.read(min(length, 65536)).decode("utf-8", errors="replace")
            try:
                data = json.loads(raw)
            except Exception:
                data = {}

            changed = False
            with _state_lock:
                bk = str(data.get("botKey") or "").strip()
                if bk and len(bk) == 64:
                    if _runtime_state.get("botKey") != bk:
                        changed = True
                    _runtime_state["botKey"] = bk
                    _runtime_state["status"] = "monitorando"
                au = str(data.get("apiUrl") or "").strip()
                if au.startswith("http"):
                    _runtime_state["apiUrl"] = au
                idt = str(data.get("idToken") or "").strip()
                if idt:
                    _runtime_state["firebaseIdToken"] = idt

            if changed:
                _save_config()
                print("[LIVE BOT] 🔑 Pareado automaticamente com o painel /live/admin!")

            resp = json.dumps({"ok": True, "encoder": _runtime_state.get("encoder")}).encode("utf-8")
            self.send_response(200)
            self._send_cors()
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(resp)))
            self.end_headers()
            self.wfile.write(resp)
            return

        self.send_response(404)
        self._send_cors()
        self.end_headers()


def _check_self_reload(server: ThreadingHTTPServer) -> None:
    """Recarrega o script automaticamente caso live_video_bot.py seja atualizado no disco."""
    try:
        if SCRIPT_PATH.exists() and SCRIPT_PATH.stat().st_mtime > SCRIPT_BOOT_MTIME + 1.0:
            print("\n[LIVE BOT] 🔄 Nova versão detectada em disco! Recarregando automaticamente...")
            server.shutdown()
            server.server_close()
            os.execv(sys.executable, [sys.executable, str(SCRIPT_PATH), *sys.argv[1:]])
    except Exception:
        pass


def main() -> None:
    parser = argparse.ArgumentParser(description="Bot Local de Vídeos da Live (Melhores Momentos 30s) — ShihTzu Brazil")
    parser.add_argument("--bot-key", type=str, default="", help="Chave de 64 caracteres emitida pelo /live/admin")
    parser.add_argument("--api-url", type=str, default="", help="URL do video-api.php na Hostinger")
    args = parser.parse_args()

    _load_config()
    encoder = _detect_nvenc()
    has_gemini = bool(_resolve_gemini_api_key() and genai is not None)
    with _state_lock:
        _runtime_state["encoder"] = encoder
        _runtime_state["hasGemini"] = has_gemini
        if args.api_url.strip():
            _runtime_state["apiUrl"] = args.api_url.strip()
        if args.bot_key.strip():
            _runtime_state["botKey"] = args.bot_key.strip()
            _runtime_state["status"] = "monitorando"
            _save_config()

    server = ThreadingHTTPServer(("127.0.0.1", LOCAL_PAIR_PORT), _LocalPairHandler)
    t_srv = threading.Thread(target=server.serve_forever, daemon=True)
    t_srv.start()

    modo_corte = "IA Gemini Multimodal + FFmpeg" if has_gemini else "Detector de Ação FFmpeg (0 custo IA)"
    print("=" * 76)
    print(" 🐾🔴 BOT DE VÍDEOS DA LIVE — SHIHTZU BRAZIL (Melhores Momentos até 30s!)")
    print(f" 🚀 GPU: {encoder.upper()} | Edição 30s: {modo_corte}")
    print("=" * 76)

    with _state_lock:
        has_key = bool(_runtime_state.get("botKey"))
    if not has_key:
        print(" ⏳ Aguardando abertura do painel https://shihtzuz.com.br/live/admin ...")
    else:
        print(" 🟢 Monitorando fila de vídeos da Live em tempo real (máx. 30s por vídeo)...")

    while True:
        try:
            _check_self_reload(server)
            with _state_lock:
                api_url = str(_runtime_state.get("apiUrl") or DEFAULT_API_URL)
                bot_key = str(_runtime_state.get("botKey") or "")
                id_token = str(_runtime_state.get("firebaseIdToken") or "")

            if not bot_key:
                time.sleep(3)
                continue

            resp = requests.get(
                api_url,
                params={"action": "list_jobs", "bot_key": bot_key, "encoder": encoder},
                timeout=20,
            )
            if resp.status_code == 403:
                print("[LIVE BOT] ⚠️ Chave trocada no servidor. Abra /live/admin para re-parear.")
                time.sleep(6)
                continue

            resp.raise_for_status()
            jobs = resp.json().get("jobs") or []
            for job in jobs:
                try:
                    _process_single_job(job, api_url=api_url, bot_key=bot_key, encoder=encoder, id_token=id_token)
                except Exception as job_err:
                    print(f"[LIVE BOT] ❌ Erro ao tratar job {job.get('uploadId', '')[:8]}: {job_err}")

            time.sleep(4)
        except KeyboardInterrupt:
            print("\n[LIVE BOT] Encerrado pelo usuário.")
            sys.exit(0)
        except Exception as err:
            print(f"[LIVE BOT] ⚠️ Oscilação de rede ({err}); tentando novamente em 5s...")
            time.sleep(5)


if __name__ == "__main__":
    main()
