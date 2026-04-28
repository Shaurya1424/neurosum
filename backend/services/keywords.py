from keybert import KeyBERT

kw_model = KeyBERT()


def extract_keywords(text: str, top_n: int = 10) -> list:
    keywords = kw_model.extract_keywords(
        text,
        keyphrase_ngram_range=(1, 2),
        stop_words="english",
        use_maxsum=True,
        nr_candidates=20,
        top_n=top_n,
    )
    return [{"term": kw[0], "score": float(kw[1])} for kw in keywords]
