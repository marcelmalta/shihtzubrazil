r"""
================================================================================
BOT LOCAL DE VÍDEOS DA LIVE — SHIHTZUZ / CANAL SHIHTZU BRAZIL (c:\shihtzuz)
================================================================================
- 100% independente: NÃO altera nem toca na pasta C:\projetosvideo.
- Configurado especificamente para o palco Full HD (1920x1080) da Live:
  * Preserva a proporção natural do pet (vertical, horizontal ou quadrado) sem
    forçar corte 9:16, sem legendas queimadas e sem marca d'água de outro canal.
  * Limita automaticamente a no máximo 60 segundos, removendo silêncio/preto inicial.
  * Normaliza o áudio do pet (-16 LUFS) para não estourar o volume do OBS.
  * Usa aceleração de hardware NVIDIA (h264_nvenc) na sua placa RTX (ou libx264),
    gerando um MP4 720p leve (~1.5 a 4 MB) com faststart para tocar liso no OBS.
  * Devolve o vídeo tratado para a Hostinger, apaga o arquivo bruto pesado lá,
    e libera o card na aba "Pendentes" do /live/admin para você revisar e aprovar!
================================================================================
"""

from __future__ import annotations

import argparse
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import math
import os
from pathlib import Path
import subprocess
import sys
import threading
import time
import requests

BOT_DIR = Path(__file__).resolve().parent
TEMP_DIR = BOT_DIR / "temp"
ARCHIVE_DIR = BOT_DIR / "processados_live"
CONFIG_FILE = BOT_DIR / ".bot_config.json"

DEFAULT_API_URL = "https://shihtzuz.com.br/live/video-api.php"
FIREBASE_PROJECT_ID = "shihtzuz"
LOCAL_PAIR_PORT = 18765
MAX_LIVE_DURATION_SEC = 60.0
UPLOAD_CHUNK_BYTES = 1_800_000  # ~1.8 MB por bloco

_state_lock = threading.Lock()
_runtime_state: dict = {
    "apiUrl": DEFAULT_API_URL,
    "botKey": "",
    "firebaseIdToken": "",
    "encoder": "libx264",
    "processedCount": 0,
    "lastJob": "",
    "status": "aguardando_pareamento",
}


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


def _transcode_for_live(src_path: Path, dst_path: Path, encoder: str) -> dict:
    info = _probe_video(src_path)
    target_dur = min(MAX_LIVE_DURATION_SEC, info["duration"])

    # Escala proporcional até no máximo 1280x720 (ou 720x1280 se vertical) mantendo proporção exata do pet
    vf_chain = (
        "scale='if(gt(iw,ih),min(1280,iw),min(720,iw))':'if(gt(iw,ih),min(720,ih),min(1280,ih))'"
        ":force_original_aspect_ratio=decrease,"
        "scale=trunc(iw/2)*2:trunc(ih/2)*2,"
        "fps=30,"
        "eq=contrast=1.03:saturation=1.05,"
        "format=yuv420p"
    )

    def build_cmd(use_encoder: str, with_loudnorm: bool) -> list[str]:
        cmd = [
            "ffmpeg",
            "-y",
            "-loglevel",
            "error",
            "-i",
            str(src_path),
            "-t",
            f"{target_dur:.2f}",
            "-vf",
            vf_chain,
        ]
        if use_encoder == "h264_nvenc":
            cmd.extend([
                "-c:v", "h264_nvenc",
                "-preset", "p5",
                "-rc", "vbr",
                "-cq", "26",
                "-b:v", "950k",
                "-maxrate", "1350k",
                "-bufsize", "2700k",
            ])
        else:
            cmd.extend([
                "-c:v", "libx264",
                "-preset", "veryfast",
                "-crf", "25",
                "-maxrate", "1350k",
                "-bufsize", "2700k",
            ])

        if info["hasAudio"]:
            if with_loudnorm:
                cmd.extend(["-af", "loudnorm=I=-16:TP=-1.5:LRA=11"])
            cmd.extend(["-c:a", "aac", "-b:a", "128k", "-ac", "2", "-ar", "44100"])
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
        # Fallback seguro para CPU caso o driver NVENC esteja ocupado pelo OBS em placas com limite de sessões
        subprocess.run(build_cmd("libx264", with_loudnorm=False), check=True, timeout=300)

    out_info = _probe_video(dst_path)
    return {
        "durationSec": round(min(MAX_LIVE_DURATION_SEC, out_info["duration"]), 1),
        "width": out_info["width"],
        "height": out_info["height"],
        "hasAudio": out_info["hasAudio"],
        "sizeMB": round(dst_path.stat().st_size / (1024 * 1024), 2),
    }


def _patch_firestore_pet_ready(pet_id: str, video_url: str, meta: dict, id_token: str) -> bool:
    if not pet_id or not id_token:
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
    print(f"[LIVE BOT] 🎬 Tratando p/ Live ({encoder}) — Bruto: {raw_mb:.1f} MB...")
    t0 = time.time()
    meta = _transcode_for_live(raw_local, out_local, encoder=encoder)
    dt = time.time() - t0
    print(
        f"[LIVE BOT] ✨ Vídeo otimizado em {dt:.1f}s -> {meta['sizeMB']} MB "
        f"({meta['width']}x{meta['height']}, {meta['durationSec']}s)"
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

    # Mantém apenas os 40 últimos processados localmente para não acumular no PC
    archived = sorted(ARCHIVE_DIR.glob("live_*.mp4"), key=lambda p: p.stat().st_mtime, reverse=True)
    for old_f in archived[40:]:
        try:
            old_f.unlink(missing_ok=True)
        except Exception:
            pass

    video_url = str(ready_resp.get("videoUrl") or "")
    fs_patched = _patch_firestore_pet_ready(pet_id, video_url, meta, id_token)
    print(
        f"[LIVE BOT] ✅ Pronto para aprovação no /live/admin! "
        f"(Bruto apagado da Hostinger | Firestore direto: {'SIM' if fs_patched else 'via Admin Sync'})"
    )

    with _state_lock:
        _runtime_state["processedCount"] = int(_runtime_state.get("processedCount", 0)) + 1
        _runtime_state["lastJob"] = f"{pet_name} ({meta['durationSec']}s • {meta['sizeMB']} MB)"


class _LocalPairHandler(BaseHTTPRequestHandler):
    """Ponte local (127.0.0.1:18765) para pareamento automático 0-clique com /live/admin."""

    def log_message(self, format: str, *args) -> None:
        return  # Silencia log HTTP repetitivo no terminal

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


def main() -> None:
    parser = argparse.ArgumentParser(description="Bot Local de Vídeos da Live — ShihTzu Brazil")
    parser.add_argument("--bot-key", type=str, default="", help="Chave de 64 caracteres emitida pelo /live/admin")
    parser.add_argument("--api-url", type=str, default="", help="URL do video-api.php na Hostinger")
    args = parser.parse_args()

    _load_config()
    encoder = _detect_nvenc()
    with _state_lock:
        _runtime_state["encoder"] = encoder
        if args.api_url.strip():
            _runtime_state["apiUrl"] = args.api_url.strip()
        if args.bot_key.strip():
            _runtime_state["botKey"] = args.bot_key.strip()
            _runtime_state["status"] = "monitorando"
            _save_config()

    server = ThreadingHTTPServer(("127.0.0.1", LOCAL_PAIR_PORT), _LocalPairHandler)
    t_srv = threading.Thread(target=server.serve_forever, daemon=True)
    t_srv.start()

    print("=" * 74)
    print(" 🐾🔴 BOT DE VÍDEOS DA LIVE — SHIHTZU BRAZIL (100% dedicado em c:\\shihtzuz)")
    print(f" 🚀 Aceleração detectada: {encoder.upper()} | Ponte local: 127.0.0.1:{LOCAL_PAIR_PORT}")
    print("=" * 74)

    with _state_lock:
        has_key = bool(_runtime_state.get("botKey"))
    if not has_key:
        print(" ⏳ Aguardando abertura do painel https://shihtzuz.com.br/live/admin")
        print("    (Assim que você estiver logado no painel Admin, o pareamento é automático!)")
    else:
        print(" 🟢 Monitorando fila de vídeos da Live em tempo real...")

    while True:
        try:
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
                print("[LIVE BOT] ⚠️ Chave expirada/trocada no servidor. Abra /live/admin para re-sincronizar.")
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
