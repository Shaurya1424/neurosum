import spacy

from .preprocessing import tokenize_sentences

nlp = spacy.load("en_core_web_sm")

ENTITY_BOOST_MAP = {
    "PERSON": 1.3,
    "ORG": 1.3,
    "GPE": 1.2,
    "DATE": 1.1,
    "MONEY": 1.2,
    "EVENT": 1.3,
    "PRODUCT": 1.2,
    "LAW": 1.2,
}


def extract_entities(text: str) -> list:
    doc = nlp(text)
    return [
        {"text": ent.text, "label": ent.label_, "start": ent.start_char, "end": ent.end_char}
        for ent in doc.ents
    ]


def extract_entities_with_boosts(text: str) -> dict:
    sentences = tokenize_sentences(text)
    boosts = {}
    for i, sent in enumerate(sentences):
        doc = nlp(sent)
        if doc.ents:
            boosts[i] = max(ENTITY_BOOST_MAP.get(ent.label_, 1.0) for ent in doc.ents)
    return boosts
