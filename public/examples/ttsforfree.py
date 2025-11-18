# ttsforfree.py
import time, requests

def tts_for_free(text, voice_id, api_key, base_url="https://api2.ttsforfree.com",
                 pitch=0, max_wait_ms=60000, interval_ms=1500):
    r = requests.post(f"{base_url}/api/tts/createby",
                      headers={"X-API-Key": api_key, "Content-Type": "application/json"},
                      json={"Texts": text, "Voice": voice_id, "Pitch": pitch,
                            "ConnectionId": "", "CallbackUrl": ""})
    data = r.json()
    if not r.ok or "Id" not in data:
        raise RuntimeError(data.get("Message", f"Create failed: {r.status_code}"))
    job_id = data["Id"]

    start = time.time()
    while (time.time() - start) * 1000 < max_wait_ms:
        s = requests.get(f"{base_url}/api/tts/status/{job_id}", headers={"X-API-Key": api_key}).json()
        if s.get("Status") == "SUCCESS" and s.get("Data"):
            return f"{base_url}/api/tts/StreamFile?filename={requests.utils.quote(s['Data'])}"
        if s.get("Status") == "ERROR":
            raise RuntimeError(s.get("Message", "TTS failed"))
        time.sleep(interval_ms / 1000.0)
    raise TimeoutError("Timeout waiting for job")

# Example:
# url = tts_for_free("hello", "v1:xxx", "YOUR_API_KEY")
# print("Audio:", url)
# # Download:
# open("out.mp3", "wb").write(requests.get(url).content)