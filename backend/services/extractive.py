from typing import Dict, List, Tuple

import networkx as nx
import numpy as np
from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity

from .preprocessing import tokenize_sentences

sbert_model = SentenceTransformer("all-MiniLM-L6-v2")


def build_semantic_similarity_matrix(sentences: List[str]) -> np.ndarray:
    embeddings = sbert_model.encode(sentences, convert_to_numpy=True)
    similarity_matrix = cosine_similarity(embeddings)
    np.fill_diagonal(similarity_matrix, 0)
    return similarity_matrix


def _normalize_scores(raw_scores: Dict[int, float]) -> Dict[int, float]:
    values = np.array(list(raw_scores.values()), dtype=float)
    min_v, max_v = float(np.min(values)), float(np.max(values))
    if max_v - min_v < 1e-12:
        return {idx: 1.0 for idx in raw_scores}
    return {idx: float((val - min_v) / (max_v - min_v)) for idx, val in raw_scores.items()}


def semantic_textrank(
    text: str, top_n: int = 5, ner_boosts: Dict[int, float] = None
) -> Tuple[str, List[Tuple[int, str, float]]]:
    sentences = tokenize_sentences(text)
    if not sentences:
        return text, []
    if len(sentences) <= top_n:
        return " ".join(sentences), [(i, s, 1.0) for i, s in enumerate(sentences)]

    similarity_matrix = build_semantic_similarity_matrix(sentences)
    graph = nx.from_numpy_array(similarity_matrix)
    scores = nx.pagerank(graph, max_iter=500, tol=1e-6)

    if ner_boosts:
        for idx, boost in ner_boosts.items():
            if idx in scores:
                scores[idx] *= boost

    normalized = _normalize_scores(scores)
    ranked = sorted([(normalized[i], i, s) for i, s in enumerate(sentences)], reverse=True)
    top_sentences = sorted(ranked[:top_n], key=lambda x: x[1])

    summary = " ".join([s for _, _, s in top_sentences])
    sentence_scores = [(i, s, float(normalized[i])) for i, s in enumerate(sentences)]
    return summary, sentence_scores
