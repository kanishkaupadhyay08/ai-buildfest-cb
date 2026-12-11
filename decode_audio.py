import json
import base64

with open("response.json", "r", encoding="utf-8") as f:
    data = json.load(f)

audio_bytes = base64.b64decode(data["audio_base64"])

with open("marathi_output.wav", "wb") as f:
    f.write(audio_bytes)

print("Audio decoded successfully!")