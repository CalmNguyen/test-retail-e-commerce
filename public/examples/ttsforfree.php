<?php
// ttsforfree.php
function tts_for_free($text, $voiceId, $apiKey, $baseUrl="https://api2.ttsforfree.com",
                      $pitch=0, $maxWaitMs=60000, $intervalMs=1500) {
  // create
  $payload = json_encode([
    "Texts" => $text, "Voice" => $voiceId, "Pitch" => $pitch,
    "ConnectionId" => "", "CallbackUrl" => ""
  ]);
  $ch = curl_init("$baseUrl/api/tts/createby");
  curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_HTTPHEADER => ["X-API-Key: $apiKey", "Content-Type: application/json"],
    CURLOPT_POSTFIELDS => $payload,
    CURLOPT_RETURNTRANSFER => true
  ]);
  $resp = curl_exec($ch); $code = curl_getinfo($ch, CURLINFO_HTTP_CODE); curl_close($ch);
  $data = json_decode($resp, true);
  if ($code < 200 || $code >= 300 || !isset($data["Id"])) {
    throw new Exception(($data["Message"] ?? "Create failed")." (HTTP $code)");
  }
  $jobId = $data["Id"];

  // poll
  $start = microtime(true);
  while ((microtime(true) - $start) * 1000 < $maxWaitMs) {
    $ch = curl_init("$baseUrl/api/tts/status/$jobId");
    curl_setopt_array($ch, [
      CURLOPT_HTTPHEADER => ["X-API-Key: $apiKey"],
      CURLOPT_RETURNTRANSFER => true
    ]);
    $s = json_decode(curl_exec($ch), true);
    curl_close($ch);

    if (($s["Status"] ?? null) === "SUCCESS" && !empty($s["Data"])) {
      return $baseUrl."/api/tts/StreamFile?filename=".rawurlencode($s["Data"]);
    }
    if (($s["Status"] ?? null) === "ERROR") {
      throw new Exception($s["Message"] ?? "TTS failed");
    }
    usleep($intervalMs * 1000);
  }
  throw new Exception("Timeout waiting for job");
}

// Example:
// $url = tts_for_free("hello", "v1:xxx", "YOUR_API_KEY");
// echo "Audio: $url\n";
