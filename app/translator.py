
import torch
from transformers import AutoTokenizer, AutoModelForSeq2SeqLM

MODEL_NAME = "facebook/nllb-200-distilled-600M"

LANGUAGE_CODES = {
    "hi": "hin_Deva",
    "en": "eng_Latn",
    "mr": "mar_Deva"
}

print("Loading translation model...")

tokenizer = AutoTokenizer.from_pretrained(
    MODEL_NAME,
    src_lang="hin_Deva"
)

model = AutoModelForSeq2SeqLM.from_pretrained(MODEL_NAME)
model.eval()

print("Hindi, English and Marathi translation ready!")


def translate_text(text: str, source: str, target: str):

    if not text or not text.strip():
        raise ValueError("Input text cannot be empty")

    source = source.lower()
    target = target.lower()

    if source not in LANGUAGE_CODES or target not in LANGUAGE_CODES:
        raise ValueError(
            "Supported languages: hi, en and mr"
        )

    if source == target:
        return text.strip()

    tokenizer.src_lang = LANGUAGE_CODES[source]

    inputs = tokenizer(
        text.strip(),
        return_tensors="pt",
        truncation=True,
        max_length=512
    )

    with torch.no_grad():
        generated = model.generate(
            **inputs,
            forced_bos_token_id=tokenizer.convert_tokens_to_ids(
                LANGUAGE_CODES[target]
            ),
            max_new_tokens=256
        )

    translated_text = tokenizer.batch_decode(
        generated,
        skip_special_tokens=True
    )[0]

    return translated_text.strip()
