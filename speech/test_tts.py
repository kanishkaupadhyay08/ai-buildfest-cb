
from app.tts import synthesize_speech
import os

os.makedirs("test_audio", exist_ok=True)

test_cases = [
    ("hi", "नमस्ते, मुझे सरकारी योजनाओं की जानकारी चाहिए।"),
    ("en", "Hello! I would like information about government schemes."),
    ("mr", "मला सरकारी योजनांची माहिती हवी आहे.")
]

for language, text in test_cases:
    print(f"Generating {language} audio...")

    try:
        audio = synthesize_speech(text, language)

        filename = f"test_audio/{language}_output.wav"

        with open(filename, "wb") as f:
            f.write(audio)

        print(f"Saved: {filename}")

    except Exception as e:
        print(f"Error for {language}: {e}")

print("TTS testing completed!")
