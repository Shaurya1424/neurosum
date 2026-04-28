from .abstractive import abstractive_summarize
from .extractive import semantic_textrank
from .ner import extract_entities_with_boosts


def hybrid_summarize(
    text: str, model: str = "bart", top_n: int = 5, max_length: int = 150, min_length: int = 40
):
    ner_boosts = extract_entities_with_boosts(text)
    extractive, sentence_scores = semantic_textrank(text, top_n=top_n, ner_boosts=ner_boosts)
    hybrid = abstractive_summarize(extractive, model=model, max_length=max_length, min_length=min_length)
    return extractive, hybrid, sentence_scores
