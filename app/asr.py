
import onnx_asr

# Hindi ASR
print("Loading Hindi ASR...")
hindi_model = onnx_asr.load_model(
    "OpenVoiceOS/ai4bharat-indicconformer-hi-onnx"
)

# Marathi ASR
print("Loading Marathi ASR...")
marathi_model = onnx_asr.load_model(
    "OpenVoiceOS/ai4bharat-indicconformer-mr-onnx"
)

# English ASR
print("Loading English ASR...")
english_model = onnx_asr.load_model("whisper-base")

print("Hindi, English and Marathi ASR ready!")


def transcribe_audio(audio_path: str, language: str = "hi"):

    language = language.lower()

    if language == "hi":
        model = hindi_model
        text = model.recognize(audio_path)

    elif language == "mr":
        model = marathi_model
        text = model.recognize(audio_path)

    elif language == "en":
        model = english_model
        text = model.recognize(
            audio_path,
            language="en"
        )

    else:
        raise ValueError(
            "Unsupported language. Use 'hi', 'en' or 'mr'."
        )

    return {
        "text": text.strip(),
        "language": language
    }
