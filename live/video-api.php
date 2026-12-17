<?php
/**
 * ============================================================================
 * API DE VÍDEOS DA LIVE — SHIHTZUZ / CANAL SHIHTZU BRAZIL (Hostinger PHP)
 * ============================================================================
 * Fluxo leve sem sobrecarregar a hospedagem nem o Firebase gratuito (Spark):
 * 1. Seguidor envia vídeo em blocos de ~1.8 MB (evita limite post_max_size no 4G/5G)
 *    para `uploads_raw/` (pasta bloqueada contra acesso direto e execução).
 * 2. O Bot Local do PC (`bot-video-live/live_video_bot.py`, com GPU NVIDIA NVENC)
 *    baixa o bruto, corta/normaliza áudio/compacta em MP4 720p leve (~1.5 a 4 MB)
 *    no formato ideal da tela da Live (sem marca d'água externa nem corte forçado),
 *    devolve para `videos_ready/` e APAGA imediatamente o arquivo bruto pesado!
 * 3. Limpeza automática contínua: brutos órfãos > 3h são removidos e `videos_ready/`
 *    mantém apenas os 120 vídeos mais recentes (~300 MB máx. na Hostinger).
 * ============================================================================
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('X-Content-Type-Options: nosniff');

const FIREBASE_WEB_API_KEY = 'AIzaSyDfkQIY15dxYVsiIHeMi4Bqe21JGqBEc7M';
const ALLOWED_ADMIN_EMAILS = ['cacanutricortes@gmail.com'];
const MAX_RAW_VIDEO_BYTES = 30 * 1024 * 1024; // 30 MB teto bruto
const MAX_UPLOADS_PER_IP_24H = 5;             // Limite anti-spam: máx. 5 envios por IP/dispositivo em 24h
const MAX_READY_VIDEOS_KEEP = 120;            // Limite automático de espaço em disco
const RAW_TTL_SECONDS = 3 * 3600;             // 3 horas para limpeza de brutos órfãos

$rawDir = __DIR__ . '/uploads_raw';
$readyDir = __DIR__ . '/videos_ready';

function respondJson(int $status, array $payload): never {
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function ensureDirectories(string $rawDir, string $readyDir): void {
    if (!is_dir($rawDir)) {
        @mkdir($rawDir, 0755, true);
    }
    if (!is_dir($readyDir)) {
        @mkdir($readyDir, 0755, true);
    }

    $rawHtaccess = $rawDir . '/.htaccess';
    if (!is_file($rawHtaccess)) {
        $rules = "# Bloqueia acesso HTTP direto aos arquivos brutos e chaves\n"
            . "Options -Indexes -ExecCGI\n"
            . "<IfModule mod_authz_core.c>\n"
            . "  Require all denied\n"
            . "</IfModule>\n"
            . "<IfModule !mod_authz_core.c>\n"
            . "  Order allow,deny\n"
            . "  Deny from all\n"
            . "</IfModule>\n";
        @file_put_contents($rawHtaccess, $rules);
    }

    $readyHtaccess = $readyDir . '/.htaccess';
    if (!is_file($readyHtaccess)) {
        $rules = "# Permite streaming MP4 seguro no OBS e bloqueia execução de scripts\n"
            . "Options -Indexes -ExecCGI\n"
            . "<FilesMatch \"\\.(php|php[0-9]|phtml|phar|pl|py|cgi|sh|htaccess)$\">\n"
            . "  <IfModule mod_authz_core.c>\n"
            . "    Require all denied\n"
            . "  </IfModule>\n"
            . "  <IfModule !mod_authz_core.c>\n"
            . "    Order allow,deny\n"
            . "    Deny from all\n"
            . "  </IfModule>\n"
            . "</FilesMatch>\n"
            . "<IfModule mod_headers.c>\n"
            . "  <FilesMatch \"\\.mp4$\">\n"
            . "    Header set Accept-Ranges \"bytes\"\n"
            . "    Header set Cache-Control \"public, max-age=86400\"\n"
            . "    Header set Access-Control-Allow-Origin \"*\"\n"
            . "  </FilesMatch>\n"
            . "  <FilesMatch \"\\.json$\">\n"
            . "    Header set Cache-Control \"no-store, no-cache, must-revalidate\"\n"
            . "  </FilesMatch>\n"
            . "</IfModule>\n";
        @file_put_contents($readyHtaccess, $rules);
    }
}

function cleanupStorage(string $rawDir, string $readyDir): void {
    $now = time();

    // 1. Remove temporários/brutos órfãos com mais de 3 horas
    $rawItems = @scandir($rawDir) ?: [];
    foreach ($rawItems as $name) {
        if ($name === '.' || $name === '..' || $name[0] === '.') {
            continue;
        }
        $full = $rawDir . '/' . $name;
        if (is_file($full)) {
            $mtime = @filemtime($full) ?: $now;
            if (($now - $mtime) > RAW_TTL_SECONDS) {
                @unlink($full);
            }
        }
    }

    // 2. Mantém no máximo os 80 vídeos otimizados mais recentes na Hostinger
    $mediaFiles = array_merge(
        @glob($readyDir . '/pet_*.mp4') ?: [],
        @glob($readyDir . '/pet_*.webm') ?: [],
        @glob($readyDir . '/pet_*.mov') ?: []
    );
    if (count($mediaFiles) > 80) {
        usort($mediaFiles, static function (string $a, string $b): int {
            return (@filemtime($b) ?: 0) <=> (@filemtime($a) ?: 0);
        });
        $toDelete = array_slice($mediaFiles, 80);
        foreach ($toDelete as $mPath) {
            @unlink($mPath);
            $jsonTwin = preg_replace('/\.(mp4|webm|mov)$/', '.json', $mPath);
            if ($jsonTwin && is_file($jsonTwin)) {
                @unlink($jsonTwin);
            }
        }
    }
}

function isPcBotCurrentlyOnline(string $rawDir): bool {
    $hbFile = $rawDir . '/.bot_heartbeat.json';
    if (!is_file($hbFile)) {
        return false;
    }
    $hb = json_decode((string)@file_get_contents($hbFile), true);
    $lastSeen = (int)($hb['lastSeenAt'] ?? 0);
    return $lastSeen > 0 && (time() - $lastSeen) <= 22;
}

function promoteRawJobDirectly(string $rawDir, string $readyDir, array $job): ?array {
    $uploadId = trim((string)($job['uploadId'] ?? ''));
    if (!preg_match('/^[a-f0-9]{32}$/', $uploadId)) {
        return null;
    }
    $rawFileName = basename((string)($job['rawFileName'] ?? ''));
    $rawPath = $rawDir . '/' . $rawFileName;
    if ($rawFileName === '' || !is_file($rawPath)) {
        return null;
    }

    $ext = strtolower((string)($job['ext'] ?? 'mp4'));
    $playExt = ($ext === 'webm') ? 'webm' : 'mp4';
    $destFile = $readyDir . '/pet_' . $uploadId . '.' . $playExt;

    // Se o servidor Linux da Hostinger tiver FFmpeg liberado, já compacta em 720p ali mesmo!
    $transcodedByServer = false;
    if (function_exists('exec')) {
        $ffOut = [];
        $ffRc = 1;
        @exec('command -v ffmpeg 2>/dev/null', $ffOut, $ffRc);
        if ($ffRc === 0 && !empty($ffOut[0])) {
            $ffBin = escapeshellcmd(trim($ffOut[0]));
            $tmpMp4 = $readyDir . '/pet_' . $uploadId . '.srv.mp4';
            $cmd = $ffBin
                . ' -y -loglevel error -i ' . escapeshellarg($rawPath)
                . ' -t 30 -vf "scale=\'min(1280,iw)\':\'min(1280,ih)\':force_original_aspect_ratio=decrease,scale=trunc(iw/2)*2:trunc(ih/2)*2,format=yuv420p"'
                . ' -c:v libx264 -preset veryfast -crf 26 -maxrate 1400k -bufsize 2800k'
                . ' -c:a aac -b:a 128k -movflags +faststart '
                . escapeshellarg($tmpMp4) . ' 2>/dev/null';
            $trRc = 1;
            $trOut = [];
            @exec($cmd, $trOut, $trRc);
            if ($trRc === 0 && is_file($tmpMp4) && filesize($tmpMp4) > 1024) {
                $playExt = 'mp4';
                $destFile = $readyDir . '/pet_' . $uploadId . '.mp4';
                @rename($tmpMp4, $destFile);
                $transcodedByServer = true;
            } else {
                @unlink($tmpMp4);
            }
        }
    }

    if (!$transcodedByServer) {
        if (!@rename($rawPath, $destFile)) {
            if (!@copy($rawPath, $destFile)) {
                return null;
            }
            @unlink($rawPath);
        }
    } else {
        @unlink($rawPath);
    }

    @unlink($rawDir . '/' . $uploadId . '.job.json');
    @unlink($rawDir . '/' . $uploadId . '.meta.json');

    clearstatcache(true, $destFile);
    $finalBytes = (int)(@filesize($destFile) ?: 0);
    $durHint = round(max(2.0, min(30.0, (float)($job['durationHintSec'] ?? 15.0))), 1);
    $videoUrl = buildPublicBaseUrl() . '/videos_ready/pet_' . $uploadId . '.' . $playExt;

    $readyInfo = [
        'ready' => true,
        'uploadId' => $uploadId,
        'petId' => (string)($job['petId'] ?? ''),
        'videoUrl' => $videoUrl,
        'durationSec' => $durHint,
        'sizeMB' => round($finalBytes / (1024 * 1024), 2),
        'width' => 720,
        'height' => 720,
        'hasAudio' => true,
        'mode' => $transcodedByServer ? 'server_ffmpeg' : 'direct_cloud',
        'processedAt' => time(),
    ];
    @file_put_contents(
        $readyDir . '/pet_' . $uploadId . '.json',
        json_encode($readyInfo, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)
    );

    cleanupStorage($rawDir, $readyDir);
    return $readyInfo;
}

function autoPromoteStaleOrOfflineJobs(string $rawDir, string $readyDir, bool $forceAll = false): int {
    $botOnline = isPcBotCurrentlyOnline($rawDir);
    $now = time();
    $promoted = 0;
    $jobFiles = @glob($rawDir . '/*.job.json') ?: [];
    foreach ($jobFiles as $jf) {
        $job = json_decode((string)@file_get_contents($jf), true);
        if (!is_array($job)) {
            @unlink($jf);
            continue;
        }
        $age = $now - (int)($job['createdAt'] ?? $now);
        // Dá prioridade total ao Bot GPU do PC (75s quando online, ou 35s caso você esteja abrindo o .bat)
        if ($forceAll || (!$botOnline && $age >= 35) || ($botOnline && $age >= 75)) {
            if (promoteRawJobDirectly($rawDir, $readyDir, $job) !== null) {
                $promoted++;
            }
        }
    }
    return $promoted;
}

function readJsonBody(): array {
    $raw = file_get_contents('php://input');
    if (!$raw) {
        return [];
    }
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : [];
}

function getBearerToken(): string {
    $headers = [];
    if (function_exists('getallheaders')) {
        $headers = getallheaders() ?: [];
    }
    $auth = $headers['Authorization'] ?? $headers['authorization'] ?? ($_SERVER['HTTP_AUTHORIZATION'] ?? '');
    if (preg_match('/^Bearer\s+(.+)$/i', trim((string)$auth), $m)) {
        return trim($m[1]);
    }
    return '';
}

function verifyFirebaseAdminToken(string $idToken): bool {
    if ($idToken === '' || strlen($idToken) < 40) {
        return false;
    }
    $endpoint = 'https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=' . urlencode(FIREBASE_WEB_API_KEY);
    $payload = json_encode(['idToken' => $idToken]);

    $respBody = '';
    $httpCode = 0;

    if (function_exists('curl_init')) {
        $ch = curl_init($endpoint);
        curl_setopt_array($ch, [
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => $payload,
            CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT => 12,
        ]);
        $res = curl_exec($ch);
        $httpCode = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);
        $respBody = is_string($res) ? $res : '';
    } else {
        $ctx = stream_context_create([
            'http' => [
                'method' => 'POST',
                'header' => "Content-Type: application/json\r\n",
                'content' => $payload,
                'timeout' => 12,
                'ignore_errors' => true,
            ],
        ]);
        $res = @file_get_contents($endpoint, false, $ctx);
        $respBody = is_string($res) ? $res : '';
        $httpCode = $respBody !== '' ? 200 : 0;
    }

    if ($httpCode !== 200 || $respBody === '') {
        return false;
    }
    $data = json_decode($respBody, true);
    $user = $data['users'][0] ?? null;
    if (!is_array($user)) {
        return false;
    }
    $email = strtolower(trim((string)($user['email'] ?? '')));
    $verified = !empty($user['emailVerified']);
    return $verified && in_array($email, ALLOWED_ADMIN_EMAILS, true);
}

function getOrCreateBotKey(string $rawDir): string {
    $authFile = $rawDir . '/.bot_auth.json';
    if (is_file($authFile)) {
        $parsed = json_decode((string)@file_get_contents($authFile), true);
        $existing = trim((string)($parsed['botKey'] ?? ''));
        if (preg_match('/^[a-f0-9]{64}$/', $existing)) {
            return $existing;
        }
    }
    $fresh = bin2hex(random_bytes(32));
    @file_put_contents(
        $authFile,
        json_encode(['botKey' => $fresh, 'createdAt' => time()], JSON_PRETTY_PRINT)
    );
    return $fresh;
}

function verifyBotKey(string $rawDir, string $providedKey): bool {
    $provided = trim($providedKey);
    if (!preg_match('/^[a-f0-9]{64}$/', $provided)) {
        return false;
    }
    $authFile = $rawDir . '/.bot_auth.json';
    if (!is_file($authFile)) {
        return false;
    }
    $parsed = json_decode((string)@file_get_contents($authFile), true);
    $stored = trim((string)($parsed['botKey'] ?? ''));
    return $stored !== '' && hash_equals($stored, $provided);
}

function isValidVideoMagicBytes(string $chunk): bool {
    if (strlen($chunk) < 12) {
        return false;
    }
    // ISO Base Media / MP4 / QuickTime MOV / M4V / 3GP
    $boxType = substr($chunk, 4, 4);
    if (in_array($boxType, ['ftyp', 'moov', 'mdat', 'wide', 'free', 'skip', 'styp', 'pdin', 'pnot', 'uuid', 'pict'], true)) {
        return true;
    }
    // WebM / Matroska EBML header: 0x1A 0x45 0xDF 0xA3
    if (substr($chunk, 0, 4) === "\x1A\x45\xDF\xA3") {
        return true;
    }
    // AVI RIFF
    if (substr($chunk, 0, 4) === 'RIFF' && substr($chunk, 8, 4) === 'AVI ') {
        return true;
    }
    return false;
}

function buildPublicBaseUrl(): string {
    $https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
        || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');
    $scheme = $https ? 'https' : 'http';
    $host = $_SERVER['HTTP_HOST'] ?? 'shihtzuz.com.br';
    $dir = rtrim(str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'] ?? '/live/video-api.php')), '/');
    return $scheme . '://' . $host . $dir;
}

function getClientIpHash(): string {
    $ip = trim((string)($_SERVER['HTTP_CF_CONNECTING_IP'] ?? $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0'));
    return hash('sha256', 'shihtzuz_live_ip_' . $ip);
}

function checkIpUploadQuotaAllowed(string $rawDir): bool {
    $file = $rawDir . '/.ip_limits.json';
    $now = time();
    $window = 86400;
    $all = is_file($file) ? (json_decode((string)@file_get_contents($file), true) ?: []) : [];
    $ipKey = getClientIpHash();
    $history = array_values(array_filter(
        is_array($all[$ipKey] ?? null) ? $all[$ipKey] : [],
        static fn($ts): bool => is_int($ts) && ($now - $ts) < $window
    ));
    return count($history) < MAX_UPLOADS_PER_IP_24H;
}

function recordIpUploadCompleted(string $rawDir): void {
    $file = $rawDir . '/.ip_limits.json';
    $now = time();
    $window = 86400;
    $all = is_file($file) ? (json_decode((string)@file_get_contents($file), true) ?: []) : [];
    // Limpa entradas expiradas (>24h) de todos os IPs para o arquivo ficar minúsculo
    foreach ($all as $k => $arr) {
        if (!is_array($arr)) {
            unset($all[$k]);
            continue;
        }
        $kept = array_values(array_filter($arr, static fn($ts): bool => is_int($ts) && ($now - $ts) < $window));
        if (empty($kept)) {
            unset($all[$k]);
        } else {
            $all[$k] = $kept;
        }
    }
    $ipKey = getClientIpHash();
    $all[$ipKey] = array_merge($all[$ipKey] ?? [], [$now]);
    @file_put_contents($file, json_encode($all));
}

ensureDirectories($rawDir, $readyDir);

$action = trim((string)($_GET['action'] ?? 'ping'));

// 0. Ping / Status público
if ($action === 'ping') {
    respondJson(200, [
        'ok' => true,
        'maxUploadMB' => 28,
        'maxDurationSec' => 30,
    ]);
}

// 1. Status em tempo real do Bot Local do PC (e auto-destravamento caso o Bot PC esteja fechado!)
if ($action === 'bot_status') {
    autoPromoteStaleOrOfflineJobs($rawDir, $readyDir, false);
    $hbFile = $rawDir . '/.bot_heartbeat.json';
    $lastSeen = 0;
    $encoder = 'cpu';
    if (is_file($hbFile)) {
        $hb = json_decode((string)@file_get_contents($hbFile), true);
        $lastSeen = (int)($hb['lastSeenAt'] ?? 0);
        $encoder = (string)($hb['encoder'] ?? 'cpu');
    }
    $age = $lastSeen > 0 ? max(0, time() - $lastSeen) : 999999;
    $jobs = @glob($rawDir . '/*.job.json') ?: [];
    respondJson(200, [
        'ok' => true,
        'botOnline' => $age <= 22,
        'lastSeenSecAgo' => $age,
        'encoder' => $encoder,
        'queuedCount' => count($jobs),
    ]);
}

// 1b. Consulta individual de vídeo pelo Admin (destrava na hora se o Bot PC estiver offline ou >15s)
if ($action === 'ensure_ready') {
    $uploadId = trim((string)($_GET['upload_id'] ?? ''));
    $force = ((int)($_GET['force'] ?? 0)) === 1;
    if (!preg_match('/^[a-f0-9]{32}$/', $uploadId)) {
        respondJson(400, ['ok' => false, 'error' => 'upload_id inválido.']);
    }
    $readyJsonPath = $readyDir . '/pet_' . $uploadId . '.json';
    if (is_file($readyJsonPath)) {
        $info = json_decode((string)@file_get_contents($readyJsonPath), true) ?: [];
        respondJson(200, array_merge(['ok' => true], $info));
    }
    $jobFile = $rawDir . '/' . $uploadId . '.job.json';
    if (is_file($jobFile)) {
        $job = json_decode((string)@file_get_contents($jobFile), true) ?: [];
        $age = time() - (int)($job['createdAt'] ?? time());
        if ($force || (!isPcBotCurrentlyOnline($rawDir) && $age >= 35) || $age >= 75) {
            $promoted = promoteRawJobDirectly($rawDir, $readyDir, $job);
            if ($promoted !== null) {
                respondJson(200, array_merge(['ok' => true], $promoted));
            }
        }
        respondJson(200, ['ok' => true, 'ready' => false, 'queued' => true, 'ageSec' => $age]);
    }
    // Caso tenha apenas .meta.json órfão mas o arquivo bruto completo já esteja lá
    $metaFile = $rawDir . '/' . $uploadId . '.meta.json';
    if (is_file($metaFile)) {
        $meta = json_decode((string)@file_get_contents($metaFile), true) ?: [];
        if (!empty($meta['uploaded']) && !empty($meta['rawFileName'])) {
            $promoted = promoteRawJobDirectly($rawDir, $readyDir, [
                'uploadId' => $uploadId,
                'rawFileName' => (string)$meta['rawFileName'],
                'ext' => (string)($meta['ext'] ?? 'mp4'),
                'durationHintSec' => 20.0,
            ]);
            if ($promoted !== null) {
                respondJson(200, array_merge(['ok' => true], $promoted));
            }
        }
    }
    respondJson(404, ['ok' => false, 'ready' => false, 'error' => 'Vídeo não encontrado no servidor.']);
}

// 2. Iniciar upload em blocos (evita bloqueio de tamanho no celular/4G)
if ($action === 'init_upload') {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        respondJson(405, ['ok' => false, 'error' => 'Método inválido.']);
    }
    cleanupStorage($rawDir, $readyDir);

    if (!checkIpUploadQuotaAllowed($rawDir)) {
        respondJson(429, [
            'ok' => false,
            'error' => 'Limite atingido: máximo de ' . MAX_UPLOADS_PER_IP_24H . ' envios por dispositivo/conexão na live de hoje.',
        ]);
    }

    $body = readJsonBody();
    $ext = strtolower(trim((string)($body['ext'] ?? 'mp4')));
    if (!in_array($ext, ['mp4', 'mov', 'webm', 'm4v'], true)) {
        $ext = 'mp4';
    }
    $totalBytes = (int)($body['totalBytes'] ?? 0);
    $totalChunks = (int)($body['totalChunks'] ?? 0);

    if ($totalBytes <= 0 || $totalBytes > MAX_RAW_VIDEO_BYTES) {
        respondJson(400, [
            'ok' => false,
            'error' => 'O vídeo ultrapassa o limite máximo de 28 MB. Envie um vídeo mais curto (até 1 minuto).',
        ]);
    }
    if ($totalChunks < 1 || $totalChunks > 30) {
        respondJson(400, ['ok' => false, 'error' => 'Quantidade de blocos inválida.']);
    }

    $uploadId = bin2hex(random_bytes(16));
    $meta = [
        'uploadId' => $uploadId,
        'ext' => $ext,
        'totalBytes' => $totalBytes,
        'totalChunks' => $totalChunks,
        'uploaded' => false,
        'createdAt' => time(),
    ];
    @file_put_contents($rawDir . '/' . $uploadId . '.meta.json', json_encode($meta));

    respondJson(200, [
        'ok' => true,
        'uploadId' => $uploadId,
        'ext' => $ext,
    ]);
}

// 3. Receber cada bloco (~1.8 MB) do vídeo do seguidor
if ($action === 'upload_chunk') {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        respondJson(405, ['ok' => false, 'error' => 'Método inválido.']);
    }
    $uploadId = trim((string)($_GET['upload_id'] ?? ''));
    $chunkIndex = (int)($_GET['chunk_index'] ?? -1);
    $totalChunks = (int)($_GET['total_chunks'] ?? 0);

    if (!preg_match('/^[a-f0-9]{32}$/', $uploadId)) {
        respondJson(400, ['ok' => false, 'error' => 'ID de upload inválido.']);
    }
    $metaFile = $rawDir . '/' . $uploadId . '.meta.json';
    if (!is_file($metaFile)) {
        respondJson(404, ['ok' => false, 'error' => 'Sessão de upload expirada. Tente enviar novamente.']);
    }
    $meta = json_decode((string)@file_get_contents($metaFile), true) ?: [];
    $expectedChunks = (int)($meta['totalChunks'] ?? $totalChunks);
    $ext = (string)($meta['ext'] ?? 'mp4');

    if ($chunkIndex < 0 || $chunkIndex >= $expectedChunks) {
        respondJson(400, ['ok' => false, 'error' => 'Índice de bloco inválido.']);
    }

    $chunkData = '';
    if (!empty($_FILES['chunk']['tmp_name']) && is_uploaded_file($_FILES['chunk']['tmp_name'])) {
        $chunkData = (string)file_get_contents($_FILES['chunk']['tmp_name']);
    } else {
        $chunkData = (string)file_get_contents('php://input');
    }

    $chunkLen = strlen($chunkData);
    if ($chunkLen === 0 || $chunkLen > 3 * 1024 * 1024) {
        respondJson(400, ['ok' => false, 'error' => 'Tamanho de bloco inválido.']);
    }

    if ($chunkIndex === 0 && !isValidVideoMagicBytes($chunkData)) {
        @unlink($metaFile);
        respondJson(400, ['ok' => false, 'error' => 'Formato de vídeo não reconhecido. Envie MP4, MOV ou WebM.']);
    }

    $partPath = $rawDir . '/' . $uploadId . '.part';
    $mode = $chunkIndex === 0 ? 'wb' : 'ab';
    $fp = @fopen($partPath, $mode);
    if (!$fp) {
        respondJson(500, ['ok' => false, 'error' => 'Falha ao gravar arquivo temporário no servidor.']);
    }
    fwrite($fp, $chunkData);
    fclose($fp);

    clearstatcache(true, $partPath);
    $currentSize = (int)(@filesize($partPath) ?: 0);
    if ($currentSize > MAX_RAW_VIDEO_BYTES) {
        @unlink($partPath);
        @unlink($metaFile);
        respondJson(400, ['ok' => false, 'error' => 'O vídeo excedeu o limite máximo de 28 MB.']);
    }

    $isComplete = ($chunkIndex === $expectedChunks - 1);
    $rawFileName = $uploadId . '.' . $ext;

    if ($isComplete) {
        $finalRawPath = $rawDir . '/' . $rawFileName;
        @rename($partPath, $finalRawPath);
        $meta['uploaded'] = true;
        $meta['rawFileName'] = $rawFileName;
        $meta['finalBytes'] = $currentSize;
        @file_put_contents($metaFile, json_encode($meta));
    }

    respondJson(200, [
        'ok' => true,
        'complete' => $isComplete,
        'uploadId' => $uploadId,
        'rawFileName' => $isComplete ? $rawFileName : '',
        'receivedBytes' => $currentSize,
    ]);
}

// 4. Vincular vídeo bruto enviado ao ID do documento recém-criado no Firestore
if ($action === 'register_job') {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        respondJson(405, ['ok' => false, 'error' => 'Método inválido.']);
    }
    $body = readJsonBody();
    $uploadId = trim((string)($body['uploadId'] ?? ''));
    $petId = trim((string)($body['petId'] ?? ''));

    if (!preg_match('/^[a-f0-9]{32}$/', $uploadId) || !preg_match('/^[A-Za-z0-9_-]{4,64}$/', $petId)) {
        respondJson(400, ['ok' => false, 'error' => 'Parâmetros de registro inválidos.']);
    }

    $metaFile = $rawDir . '/' . $uploadId . '.meta.json';
    if (!is_file($metaFile)) {
        respondJson(404, ['ok' => false, 'error' => 'Metadados do upload não encontrados.']);
    }
    $meta = json_decode((string)@file_get_contents($metaFile), true) ?: [];
    $rawFileName = (string)($meta['rawFileName'] ?? '');
    if ($rawFileName === '' || !is_file($rawDir . '/' . $rawFileName)) {
        respondJson(400, ['ok' => false, 'error' => 'Arquivo de vídeo bruto ainda incompleto.']);
    }

    $job = [
        'uploadId' => $uploadId,
        'petId' => $petId,
        'rawFileName' => $rawFileName,
        'ext' => (string)($meta['ext'] ?? 'mp4'),
        'rawBytes' => (int)($meta['finalBytes'] ?? 0),
        'petName' => mb_substr(trim((string)($body['petName'] ?? 'Pet')), 0, 30),
        'tutorCity' => mb_substr(trim((string)($body['tutorCity'] ?? '')), 0, 40),
        'durationHintSec' => max(1.0, min(60.0, (float)($body['durationHintSec'] ?? 30.0))),
        'createdAt' => time(),
    ];
    @file_put_contents($rawDir . '/' . $uploadId . '.job.json', json_encode($job, JSON_UNESCAPED_UNICODE));
    @unlink($metaFile);
    recordIpUploadCompleted($rawDir);

    respondJson(200, ['ok' => true, 'queued' => true, 'ready' => false, 'uploadId' => $uploadId]);
}

// 5. Emitir/obter chave secreta do Bot Local (somente Admin Google 2FA autenticado)
if ($action === 'issue_bot_key') {
    $idToken = getBearerToken();
    if (!verifyFirebaseAdminToken($idToken)) {
        respondJson(403, ['ok' => false, 'error' => 'Acesso restrito ao administrador Google 2FA do canal.']);
    }
    $botKey = getOrCreateBotKey($rawDir);
    respondJson(200, [
        'ok' => true,
        'botKey' => $botKey,
        'apiUrl' => buildPublicBaseUrl() . '/video-api.php',
    ]);
}

// 6. Listar fila de vídeos brutos aguardando processamento pelo Bot Local do PC
if ($action === 'list_jobs') {
    $botKey = (string)($_GET['bot_key'] ?? '');
    if (!verifyBotKey($rawDir, $botKey)) {
        respondJson(403, ['ok' => false, 'error' => 'Chave do bot inválida ou ainda não pareada no /live/admin.']);
    }

    $encoder = preg_replace('/[^a-zA-Z0-9_-]/', '', (string)($_GET['encoder'] ?? 'nvenc'));
    @file_put_contents(
        $rawDir . '/.bot_heartbeat.json',
        json_encode(['lastSeenAt' => time(), 'encoder' => $encoder ?: 'nvenc'])
    );

    cleanupStorage($rawDir, $readyDir);

    $jobFiles = @glob($rawDir . '/*.job.json') ?: [];
    $jobs = [];
    foreach ($jobFiles as $jf) {
        $j = json_decode((string)@file_get_contents($jf), true);
        if (!is_array($j)) {
            continue;
        }
        $rf = (string)($j['rawFileName'] ?? '');
        if ($rf !== '' && is_file($rawDir . '/' . $rf)) {
            $jobs[] = $j;
        } else {
            @unlink($jf);
        }
    }
    usort($jobs, static function (array $a, array $b): int {
        return ((int)($a['createdAt'] ?? 0)) <=> ((int)($b['createdAt'] ?? 0));
    });

    respondJson(200, ['ok' => true, 'jobs' => $jobs]);
}

// 7. Download do vídeo bruto pelo Bot Local do PC
if ($action === 'download_raw') {
    $botKey = (string)($_GET['bot_key'] ?? '');
    if (!verifyBotKey($rawDir, $botKey)) {
        respondJson(403, ['ok' => false, 'error' => 'Chave do bot inválida.']);
    }
    $uploadId = trim((string)($_GET['upload_id'] ?? ''));
    if (!preg_match('/^[a-f0-9]{32}$/', $uploadId)) {
        respondJson(400, ['ok' => false, 'error' => 'upload_id inválido.']);
    }
    $jobFile = $rawDir . '/' . $uploadId . '.job.json';
    if (!is_file($jobFile)) {
        respondJson(404, ['ok' => false, 'error' => 'Job não encontrado.']);
    }
    $job = json_decode((string)@file_get_contents($jobFile), true) ?: [];
    $rawFileName = basename((string)($job['rawFileName'] ?? ''));
    $rawPath = $rawDir . '/' . $rawFileName;
    if ($rawFileName === '' || !is_file($rawPath)) {
        respondJson(404, ['ok' => false, 'error' => 'Arquivo bruto não encontrado.']);
    }

    header_remove('Content-Type');
    header('Content-Type: application/octet-stream');
    header('Content-Length: ' . (string)filesize($rawPath));
    header('Content-Disposition: attachment; filename="' . $rawFileName . '"');
    readfile($rawPath);
    exit;
}

// 8. Receber vídeo otimizado (MP4 720p leve) do Bot Local e APAGAR o bruto imediatamente
if ($action === 'upload_ready_chunk') {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        respondJson(405, ['ok' => false, 'error' => 'Método inválido.']);
    }
    $botKey = (string)($_GET['bot_key'] ?? '');
    if (!verifyBotKey($rawDir, $botKey)) {
        respondJson(403, ['ok' => false, 'error' => 'Chave do bot inválida.']);
    }

    $uploadId = trim((string)($_GET['upload_id'] ?? ''));
    $chunkIndex = (int)($_GET['chunk_index'] ?? -1);
    $totalChunks = (int)($_GET['total_chunks'] ?? 0);

    if (!preg_match('/^[a-f0-9]{32}$/', $uploadId) || $chunkIndex < 0 || $totalChunks < 1 || $chunkIndex >= $totalChunks) {
        respondJson(400, ['ok' => false, 'error' => 'Parâmetros de bloco otimizado inválidos.']);
    }

    $chunkData = (string)file_get_contents('php://input');
    if ($chunkData === '' || strlen($chunkData) > 3 * 1024 * 1024) {
        respondJson(400, ['ok' => false, 'error' => 'Bloco otimizado vazio ou acima do limite.']);
    }

    $partReady = $readyDir . '/pet_' . $uploadId . '.mp4.part';
    $fp = @fopen($partReady, $chunkIndex === 0 ? 'wb' : 'ab');
    if (!$fp) {
        respondJson(500, ['ok' => false, 'error' => 'Falha ao gravar vídeo otimizado.']);
    }
    fwrite($fp, $chunkData);
    fclose($fp);

    $isComplete = ($chunkIndex === $totalChunks - 1);
    if (!$isComplete) {
        respondJson(200, ['ok' => true, 'complete' => false]);
    }

    $finalMp4 = $readyDir . '/pet_' . $uploadId . '.mp4';
    @rename($partReady, $finalMp4);
    clearstatcache(true, $finalMp4);
    $finalBytes = (int)(@filesize($finalMp4) ?: 0);

    // Lê job original antes de removê-lo
    $jobFile = $rawDir . '/' . $uploadId . '.job.json';
    $job = is_file($jobFile) ? (json_decode((string)@file_get_contents($jobFile), true) ?: []) : [];
    $petId = (string)($job['petId'] ?? ($_GET['pet_id'] ?? ''));
    $rawFileName = basename((string)($job['rawFileName'] ?? ''));

    // Apaga IMEDIATAMENTE o vídeo bruto pesado para economizar espaço na Hostinger
    if ($rawFileName !== '' && is_file($rawDir . '/' . $rawFileName)) {
        @unlink($rawDir . '/' . $rawFileName);
    }
    if (is_file($jobFile)) {
        @unlink($jobFile);
    }
    if (is_file($rawDir . '/' . $uploadId . '.meta.json')) {
        @unlink($rawDir . '/' . $uploadId . '.meta.json');
    }

    $durationSec = round(max(1.0, min(30.5, (float)($_GET['duration_sec'] ?? 15.0))), 1);
    $width = max(0, (int)($_GET['width'] ?? 720));
    $height = max(0, (int)($_GET['height'] ?? 720));
    $hasAudio = ((int)($_GET['has_audio'] ?? 1)) === 1;
    $sizeMB = round($finalBytes / (1024 * 1024), 2);
    $videoUrl = buildPublicBaseUrl() . '/videos_ready/pet_' . $uploadId . '.mp4';

    $readyInfo = [
        'ready' => true,
        'uploadId' => $uploadId,
        'petId' => $petId,
        'videoUrl' => $videoUrl,
        'durationSec' => $durationSec,
        'sizeMB' => $sizeMB,
        'width' => $width,
        'height' => $height,
        'hasAudio' => $hasAudio,
        'processedAt' => time(),
    ];
    @file_put_contents(
        $readyDir . '/pet_' . $uploadId . '.json',
        json_encode($readyInfo, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)
    );

    cleanupStorage($rawDir, $readyDir);

    respondJson(200, array_merge(['ok' => true, 'complete' => true], $readyInfo));
}

// 9. Excluir vídeo otimizado/bruto quando o moderador apaga o envio no /live/admin
if ($action === 'delete_video') {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        respondJson(405, ['ok' => false, 'error' => 'Método inválido.']);
    }
    $idToken = getBearerToken();
    $botKey = (string)($_GET['bot_key'] ?? '');
    if (!verifyFirebaseAdminToken($idToken) && !verifyBotKey($rawDir, $botKey)) {
        respondJson(403, ['ok' => false, 'error' => 'Não autorizado.']);
    }

    $body = readJsonBody();
    $ids = [];
    if (!empty($body['uploadId']) && is_string($body['uploadId'])) {
        $ids[] = trim($body['uploadId']);
    }
    if (!empty($body['uploadIds']) && is_array($body['uploadIds'])) {
        foreach ($body['uploadIds'] as $u) {
            if (is_string($u)) {
                $ids[] = trim($u);
            }
        }
    }

    $deleted = 0;
    foreach ($ids as $uid) {
        if (!preg_match('/^[a-f0-9]{32}$/', $uid)) {
            continue;
        }
        $candidates = array_merge(
            @glob($rawDir . '/' . $uid . '.*') ?: [],
            [
                $readyDir . '/pet_' . $uid . '.mp4',
                $readyDir . '/pet_' . $uid . '.webm',
                $readyDir . '/pet_' . $uid . '.mov',
                $readyDir . '/pet_' . $uid . '.mp4.part',
                $readyDir . '/pet_' . $uid . '.json',
            ]
        );
        foreach ($candidates as $path) {
            if (is_file($path) && @unlink($path)) {
                $deleted++;
            }
        }
    }

    respondJson(200, ['ok' => true, 'deletedFiles' => $deleted]);
}

// ============================================================================
// 10. MOTOR AO VIVO: DUELO DE FOFURAS (1 vs 2) + RANKING TOP PETS + QUIZ (A/B/C)
// ============================================================================
function loadGameState(string $rawDir): array {
    $file = $rawDir . '/.live_games.json';
    $default = [
        'round' => null,
        'leaderboard' => [],
        'currentKing' => null,
        'updatedAtMs' => (int)round(microtime(true) * 1000),
    ];
    if (!is_file($file)) {
        return $default;
    }
    $data = json_decode((string)@file_get_contents($file), true);
    if (!is_array($data)) {
        return $default;
    }
    if (!isset($data['leaderboard']) || !is_array($data['leaderboard'])) {
        $data['leaderboard'] = [];
    }
    return array_merge($default, $data);
}

function saveGameState(string $rawDir, array $state): void {
    $state['updatedAtMs'] = (int)round(microtime(true) * 1000);
    @file_put_contents(
        $rawDir . '/.live_games.json',
        json_encode($state, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
        LOCK_EX
    );
}

function publicGamePayload(array $state): array {
    $round = is_array($state['round'] ?? null) ? $state['round'] : null;
    if ($round !== null) {
        unset($round['voterHashes']);
    }
    $board = array_values(array_slice($state['leaderboard'] ?? [], 0, 50));
    $king = is_array($state['currentKing'] ?? null) ? $state['currentKing'] : null;
    return [
        'ok' => true,
        'serverNowMs' => (int)round(microtime(true) * 1000),
        'round' => $round,
        'leaderboard' => $board,
        'currentKing' => $king,
    ];
}

if ($action === 'game_state') {
    $state = loadGameState($rawDir);
    respondJson(200, publicGamePayload($state));
}

if ($action === 'start_round') {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        respondJson(405, ['ok' => false, 'error' => 'Método inválido.']);
    }
    $body = readJsonBody();
    $mode = (string)($body['mode'] ?? '');
    if (!in_array($mode, ['duel', 'quiz'], true)) {
        respondJson(400, ['ok' => false, 'error' => 'Modo inválido.']);
    }

    $nowMs = (int)round(microtime(true) * 1000);
    $state = loadGameState($rawDir);
    $cur = is_array($state['round'] ?? null) ? $state['round'] : null;

    $idToken = getBearerToken();
    $isAdminForce = $idToken !== '' && verifyFirebaseAdminToken($idToken) !== null;
    if (!$isAdminForce && $cur !== null && empty($cur['finished']) && (($cur['endsAtMs'] ?? 0) - $nowMs) > 4000) {
        respondJson(200, publicGamePayload($state));
    }

    $roundId = preg_replace('/[^a-zA-Z0-9_-]/', '', (string)($body['roundId'] ?? ''));
    if ($roundId === '' || strlen($roundId) > 48) {
        $roundId = $mode . '_' . $nowMs;
    }
    $durationSec = max(8, min(60, (int)($body['durationSec'] ?? ($mode === 'duel' ? 40 : 15))));

    if ($mode === 'duel') {
        $p1 = is_array($body['pet1'] ?? null) ? $body['pet1'] : [];
        $p2 = is_array($body['pet2'] ?? null) ? $body['pet2'] : [];
        $p1Id = mb_substr(trim((string)($p1['id'] ?? 'pet1')), 0, 48);
        $p2Id = mb_substr(trim((string)($p2['id'] ?? 'pet2')), 0, 48);
        $p1Name = mb_substr(trim((string)($p1['petName'] ?? 'Pet 1')), 0, 28);
        $p2Name = mb_substr(trim((string)($p2['petName'] ?? 'Pet 2')), 0, 28);
        $p1City = mb_substr(trim((string)($p1['tutorCity'] ?? '')), 0, 36);
        $p2City = mb_substr(trim((string)($p2['tutorCity'] ?? '')), 0, 36);

        $themeTitle = mb_substr(trim((string)($body['themeTitle'] ?? '⚔️ Duelo de Fofuras')), 0, 60);
        if ($themeTitle === '') {
            $themeTitle = '⚔️ Duelo de Fofuras';
        }

        $p1Breed = mb_substr(trim((string)($p1['fighterBreed'] ?? 'Shih Tzu')), 0, 40);
        $p2Breed = mb_substr(trim((string)($p2['fighterBreed'] ?? 'Shih Tzu')), 0, 40);
        $p1Weight = mb_substr(trim((string)($p1['fighterWeight'] ?? '')), 0, 40);
        $p2Weight = mb_substr(trim((string)($p2['fighterWeight'] ?? '')), 0, 40);

        $state['round'] = [
            'roundId' => $roundId,
            'mode' => 'duel',
            'themeTitle' => $themeTitle,
            'startedAtMs' => $nowMs,
            'endsAtMs' => $nowMs + ($durationSec * 1000),
            'finished' => false,
            'pet1' => ['id' => $p1Id, 'petName' => $p1Name, 'tutorCity' => $p1City, 'fighterBreed' => $p1Breed, 'fighterWeight' => $p1Weight],
            'pet2' => ['id' => $p2Id, 'petName' => $p2Name, 'tutorCity' => $p2City, 'fighterBreed' => $p2Breed, 'fighterWeight' => $p2Weight],
            'votes' => ['1' => 0, '2' => 0],
            'recentVoters' => [],
            'voterHashes' => [],
        ];
    } else {
        $question = mb_substr(trim((string)($body['question'] ?? '')), 0, 180);
        $opts = is_array($body['options'] ?? null) ? $body['options'] : [];
        $optA = mb_substr(trim((string)($opts['A'] ?? $opts[0] ?? 'Opção A')), 0, 90);
        $optB = mb_substr(trim((string)($opts['B'] ?? $opts[1] ?? 'Opção B')), 0, 90);
        $optC = mb_substr(trim((string)($opts['C'] ?? $opts[2] ?? 'Opção C')), 0, 90);
        $answer = strtoupper(trim((string)($body['answer'] ?? 'A')));
        if (!in_array($answer, ['A', 'B', 'C'], true)) {
            $answer = 'A';
        }
        $explain = mb_substr(trim((string)($body['explanation'] ?? '')), 0, 200);

        $state['round'] = [
            'roundId' => $roundId,
            'mode' => 'quiz',
            'startedAtMs' => $nowMs,
            'endsAtMs' => $nowMs + ($durationSec * 1000),
            'finished' => false,
            'question' => $question,
            'options' => ['A' => $optA, 'B' => $optB, 'C' => $optC],
            'answer' => $answer,
            'explanation' => $explain,
            'votes' => ['A' => 0, 'B' => 0, 'C' => 0],
            'firstCorrectAuthor' => '',
            'recentVoters' => [],
            'voterHashes' => [],
        ];
    }

    saveGameState($rawDir, $state);
    respondJson(200, publicGamePayload($state));
}

if ($action === 'cast_vote') {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        respondJson(405, ['ok' => false, 'error' => 'Método inválido.']);
    }
    $body = readJsonBody();
    $state = loadGameState($rawDir);
    $round = is_array($state['round'] ?? null) ? $state['round'] : null;
    $nowMs = (int)round(microtime(true) * 1000);

    if ($round === null || !empty($round['finished']) || $nowMs > ((int)($round['endsAtMs'] ?? 0) + 3500)) {
        respondJson(400, ['ok' => false, 'error' => 'A rodada de votação já encerrou. Aguarde a próxima!']);
    }

    $reqRoundId = (string)($body['roundId'] ?? '');
    if ($reqRoundId !== '' && $reqRoundId !== (string)($round['roundId'] ?? '')) {
        respondJson(400, ['ok' => false, 'error' => 'Rodada atualizada.']);
    }

    $choice = strtoupper(trim((string)($body['choice'] ?? '')));
    $mode = (string)($round['mode'] ?? '');
    if ($mode === 'duel' && !in_array($choice, ['1', '2'], true)) {
        respondJson(400, ['ok' => false, 'error' => 'Escolha 1 ou 2 para votar.']);
    }
    if ($mode === 'quiz' && !in_array($choice, ['A', 'B', 'C'], true)) {
        respondJson(400, ['ok' => false, 'error' => 'Escolha A, B ou C.']);
    }

    $idToken = getBearerToken();
    $isAdminChatBridge = $idToken !== '' && verifyFirebaseAdminToken($idToken) !== null;
    $chatAuthorId = trim((string)($body['chatAuthorId'] ?? ''));
    $rawPowerKind = strtolower(trim((string)($body['powerKind'] ?? '')));
    $voterLabel = '';
    $startedAtMs = (int)($round['startedAtMs'] ?? $nowMs);
    $cooldownSec = 15;
    $voteWeight = 1;
    $powerKind = 'chat';

    if ($isAdminChatBridge && $chatAuthorId !== '') {
        // Chat do YouTube: Ataque Rápido 1x com janela anti-spam de 5s para permitir torcida contínua durante o round
        $chatSlot = $mode === 'duel' ? (int)floor(max(0, $nowMs - $startedAtMs) / 5000) : 0;
        $voterHash = substr(hash('sha256', 'yt:' . $chatAuthorId . ':' . $round['roundId'] . ':' . $chatSlot), 0, 24);
        $voterLabel = mb_substr(trim((string)($body['chatAuthorName'] ?? 'Chat YouTube')), 0, 26);
        $cooldownSec = 5;
        $voteWeight = 1;
        $powerKind = 'chat';
    } else {
        // Controle Arcade Mobile / Portal: Golpe Crítico 2x ou Escudo com recarga de 15s!
        $deviceToken = substr(preg_replace('/[^a-zA-Z0-9_-]/', '', (string)($body['deviceToken'] ?? '')), 0, 36);
        $ipHash = getClientIpHash();
        $webSlot = $mode === 'duel' ? (int)floor(max(0, $nowMs - $startedAtMs) / 15000) : 0;
        $voterHash = substr(hash('sha256', 'web:' . $ipHash . ':' . $deviceToken . ':' . $round['roundId'] . ':' . $webSlot), 0, 24);
        $rawNick = mb_substr(trim((string)($body['voterName'] ?? '')), 0, 22);
        $voterLabel = $rawNick !== '' ? $rawNick : 'Arcade Site';
        $cooldownSec = 15;
        if ($mode === 'duel') {
            if ($rawPowerKind === 'shield') {
                $powerKind = 'shield';
                $voteWeight = 1;
            } else {
                $powerKind = 'crit2x';
                $voteWeight = 2;
            }
        }
    }

    $hashes = is_array($round['voterHashes'] ?? null) ? $round['voterHashes'] : [];
    if (in_array($voterHash, $hashes, true)) {
        respondJson(200, array_merge(publicGamePayload($state), ['alreadyVoted' => true, 'cooldownSec' => $cooldownSec]));
    }
    $hashes[] = $voterHash;
    if (count($hashes) > 800) {
        $hashes = array_slice($hashes, -800);
    }
    $round['voterHashes'] = $hashes;
    $round['votes'][$choice] = (int)($round['votes'][$choice] ?? 0) + $voteWeight;

    $recent = is_array($round['recentVoters'] ?? null) ? $round['recentVoters'] : [];
    $recent[] = [
        'name' => $voterLabel,
        'choice' => $choice,
        'kind' => $powerKind,
        'weight' => $voteWeight,
        'ts' => $nowMs,
    ];
    if (count($recent) > 10) {
        $recent = array_slice($recent, -10);
    }
    $round['recentVoters'] = $recent;

    if ($mode === 'quiz' && empty($round['firstCorrectAuthor']) && $choice === (string)($round['answer'] ?? '')) {
        $round['firstCorrectAuthor'] = $voterLabel;
    }

    // Soma voto imediato também no Ranking Geral do Duelo de Fofuras
    if ($mode === 'duel') {
        $chosenPet = $choice === '1' ? ($round['pet1'] ?? null) : ($round['pet2'] ?? null);
        if (is_array($chosenPet) && !empty($chosenPet['id'])) {
            $board = is_array($state['leaderboard'] ?? null) ? $state['leaderboard'] : [];
            $foundIdx = -1;
            foreach ($board as $idx => $entry) {
                if (($entry['petId'] ?? '') === $chosenPet['id']) {
                    $foundIdx = $idx;
                    break;
                }
            }
            if ($foundIdx >= 0) {
                $board[$foundIdx]['votes'] = (int)($board[$foundIdx]['votes'] ?? 0) + $voteWeight;
                $board[$foundIdx]['petName'] = (string)($chosenPet['petName'] ?? $board[$foundIdx]['petName']);
                if (!empty($chosenPet['tutorCity'])) {
                    $board[$foundIdx]['tutorCity'] = (string)$chosenPet['tutorCity'];
                }
            } else {
                $board[] = [
                    'petId' => (string)$chosenPet['id'],
                    'petName' => (string)($chosenPet['petName'] ?? 'Pet'),
                    'tutorCity' => (string)($chosenPet['tutorCity'] ?? ''),
                    'wins' => 0,
                    'votes' => $voteWeight,
                ];
            }
            usort($board, static function (array $a, array $b): int {
                $wDiff = ((int)($b['wins'] ?? 0)) <=> ((int)($a['wins'] ?? 0));
                if ($wDiff !== 0) {
                    return $wDiff;
                }
                return ((int)($b['votes'] ?? 0)) <=> ((int)($a['votes'] ?? 0));
            });
            $state['leaderboard'] = array_slice($board, 0, 50);
        }
    }

    $state['round'] = $round;
    saveGameState($rawDir, $state);
    respondJson(200, array_merge(publicGamePayload($state), [
        'votedChoice' => $choice,
        'powerKind' => $powerKind,
        'powerWeight' => $voteWeight,
        'cooldownSec' => $cooldownSec,
    ]));
}

if ($action === 'finish_round') {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        respondJson(405, ['ok' => false, 'error' => 'Método inválido.']);
    }
    $body = readJsonBody();
    $state = loadGameState($rawDir);
    $round = is_array($state['round'] ?? null) ? $state['round'] : null;
    if ($round === null) {
        respondJson(200, publicGamePayload($state));
    }

    $reqRoundId = (string)($body['roundId'] ?? '');
    if ($reqRoundId !== '' && $reqRoundId !== (string)($round['roundId'] ?? '')) {
        respondJson(200, publicGamePayload($state));
    }

    if (empty($round['finished'])) {
        $round['finished'] = true;
        if (($round['mode'] ?? '') === 'duel') {
            $v1 = (int)($round['votes']['1'] ?? 0);
            $v2 = (int)($round['votes']['2'] ?? 0);
            $comboSlot = in_array((string)($body['comboWinnerSlot'] ?? ''), ['1', '2'], true)
                ? (string)$body['comboWinnerSlot']
                : '';
            $winners = [];
            if ($v1 > $v2) {
                $winners[] = $round['pet1'] ?? null;
                $round['winnerSlot'] = '1';
            } elseif ($v2 > $v1) {
                $winners[] = $round['pet2'] ?? null;
                $round['winnerSlot'] = '2';
            } elseif ($comboSlot === '1' || $comboSlot === '2') {
                $winners[] = $comboSlot === '1' ? ($round['pet1'] ?? null) : ($round['pet2'] ?? null);
                $round['winnerSlot'] = $comboSlot;
            } else {
                $round['winnerSlot'] = 'tie';
                if ($v1 > 0) {
                    $winners[] = $round['pet1'] ?? null;
                    $winners[] = $round['pet2'] ?? null;
                }
            }

            // Atualiza Cinturão "Rei da Arena" (sequência invicta atual)
            if (count($winners) === 1 && is_array($winners[0]) && !empty($winners[0]['id'])) {
                $soleWinner = $winners[0];
                $prevKing = is_array($state['currentKing'] ?? null) ? $state['currentKing'] : null;
                $nextStreak = ($prevKing && ($prevKing['petId'] ?? '') === $soleWinner['id'])
                    ? ((int)($prevKing['streak'] ?? 1) + 1)
                    : 1;
                $state['currentKing'] = [
                    'petId' => (string)$soleWinner['id'],
                    'petName' => (string)($soleWinner['petName'] ?? 'Campeão'),
                    'tutorCity' => (string)($soleWinner['tutorCity'] ?? ''),
                    'streak' => $nextStreak,
                ];
            }

            $board = is_array($state['leaderboard'] ?? null) ? $state['leaderboard'] : [];
            foreach ($winners as $wPet) {
                if (!is_array($wPet) || empty($wPet['id'])) {
                    continue;
                }
                $foundIdx = -1;
                foreach ($board as $idx => $entry) {
                    if (($entry['petId'] ?? '') === $wPet['id']) {
                        $foundIdx = $idx;
                        break;
                    }
                }
                $curStreakForWinner = (is_array($state['currentKing'] ?? null) && ($state['currentKing']['petId'] ?? '') === $wPet['id'])
                    ? (int)($state['currentKing']['streak'] ?? 1)
                    : 1;
                if ($foundIdx >= 0) {
                    $board[$foundIdx]['wins'] = (int)($board[$foundIdx]['wins'] ?? 0) + 1;
                    $board[$foundIdx]['petName'] = (string)($wPet['petName'] ?? $board[$foundIdx]['petName']);
                    $board[$foundIdx]['bestStreak'] = max((int)($board[$foundIdx]['bestStreak'] ?? 0), $curStreakForWinner);
                } else {
                    $board[] = [
                        'petId' => (string)$wPet['id'],
                        'petName' => (string)($wPet['petName'] ?? 'Pet'),
                        'tutorCity' => (string)($wPet['tutorCity'] ?? ''),
                        'wins' => 1,
                        'votes' => $round['winnerSlot'] === '1' ? $v1 : $v2,
                        'bestStreak' => $curStreakForWinner,
                    ];
                }
            }
            usort($board, static function (array $a, array $b): int {
                $wDiff = ((int)($b['wins'] ?? 0)) <=> ((int)($a['wins'] ?? 0));
                if ($wDiff !== 0) {
                    return $wDiff;
                }
                return ((int)($b['votes'] ?? 0)) <=> ((int)($a['votes'] ?? 0));
            });
            $state['leaderboard'] = array_slice($board, 0, 50);
        }
        $state['round'] = $round;
        saveGameState($rawDir, $state);
    }

    respondJson(200, publicGamePayload($state));
}

if ($action === 'reset_leaderboard') {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        respondJson(405, ['ok' => false, 'error' => 'Método inválido.']);
    }
    $idToken = getBearerToken();
    if (!verifyFirebaseAdminToken($idToken)) {
        respondJson(403, ['ok' => false, 'error' => 'Apenas o administrador pode zerar o ranking.']);
    }
    $state = loadGameState($rawDir);
    $state['leaderboard'] = [];
    $state['currentKing'] = null;
    if (is_array($state['round'] ?? null)) {
        $state['round']['finished'] = true;
    }
    saveGameState($rawDir, $state);
    respondJson(200, publicGamePayload($state));
}

respondJson(400, ['ok' => false, 'error' => 'Ação desconhecida.']);
