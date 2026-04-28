from pydantic import BaseModel
from typing import List, Optional


class SummarizeRequest(BaseModel):
    text: str
    mode: str = "hybrid"  # extractive | abstractive | hybrid
    model: str = "bart"  # bart | t5
    top_n: int = 5
    max_length: int = 150
    min_length: int = 40
    reference_summary: Optional[str] = None


class SentenceScore(BaseModel):
    sentence: str
    score: float
    index: int


class Entity(BaseModel):
    text: str
    label: str
    start: int
    end: int


class EvaluationMetrics(BaseModel):
    rouge1: Optional[float]
    rouge2: Optional[float]
    rougeL: Optional[float]
    bertscore_precision: Optional[float]
    bertscore_recall: Optional[float]
    bertscore_f1: Optional[float]
    compression_ratio: float
    abstractiveness_score: float
    readability_score: float


class SummarizeResponse(BaseModel):
    extractive_summary: str
    abstractive_summary: str
    hybrid_summary: str
    sentence_scores: List[SentenceScore]
    keywords: List[str]
    entities: List[Entity]
    metrics: Optional[EvaluationMetrics]
    word_count_original: int
    word_count_summary: int
    language: str
    warning: Optional[str] = None
