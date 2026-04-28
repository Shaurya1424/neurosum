import re

import nltk
from langdetect import detect

nltk.download("punkt", quiet=True)
nltk.download("punkt_tab", quiet=True)
nltk.download("stopwords", quiet=True)


def clean_text(text: str) -> str:
    """Remove URLs, special characters, and normalize whitespace."""
    text = re.sub(r"http\S+|www\S+", "", text)
    text = re.sub(r"\s+", " ", text)
    text = re.sub(r"[^\w\s\.\,\!\?\;\:\-\(\)]", "", text)
    return text.strip()


def tokenize_sentences(text: str) -> list:
    """Tokenize text into sentences using NLTK."""
    sentences = nltk.sent_tokenize(text)
    return [s.strip() for s in sentences if len(s.split()) > 5]


def detect_language(text: str) -> str:
    try:
        return detect(text)
    except Exception:
        return "en"
