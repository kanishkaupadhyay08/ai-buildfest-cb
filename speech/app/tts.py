
import os
import requests
from dotenv import load_dotenv

load_dotenv()

BODHAN_API_KEY = os.getenv("BODHAN_API_KEY")
BODHAN_TTS_URL = "https://api.bodhan.ai/v1/audio/speech"

VOICES = {
    "hi": "Kavya",
    "en": "Kavya",
    "mr": "Anagha"
}


def synthesize_speech(text: str, language: str = "hi") -> bytes:

    if not BODHAN_API_KEY:
        raise RuntimeError("BODHAN_API_KEY is missing")

    if not text or not text.strip():
        raise ValueError("Text cannot be empty")

    language = language.lower()

    if language not in VOICES:
        raise ValueError("Supported languages: hi, en and mr")

    payload = {
        "model": "indic-speak",
        "input": text.strip(),
        "voice": VOICES[language],
        "instructions": f'{{"lang": "{language}"}}'
    }

    headers = {
        "Authorization": f"Bearer {BODHAN_API_KEY}",
        "Content-Type": "application/json"
    }

    response = requests.post(
        BODHAN_TTS_URL,
        headers=headers,
        json=payload,
        timeout=120
    )

    if response.status_code != 200:
        raise RuntimeError(
            f"Bodhan TTS failed ({response.status_code}): {response.text}"
        )

    return response.content
