from fastapi import APIRouter

from services.keywords import extract_keywords
from services.ner import extract_entities
from services.preprocessing import clean_text, detect_language, tokenize_sentences

router = APIRouter(prefix="/api/analyze", tags=["analysis"])


@router.post("/text")
async def analyze_text(payload: dict):
    text = clean_text(payload.get("text", ""))
    return {
        "language": detect_language(text),
        "sentence_count": len(tokenize_sentences(text)),
        "word_count": len(text.split()),
        "keywords": extract_keywords(text, top_n=10),
        "entities": extract_entities(text),
    }
