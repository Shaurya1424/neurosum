import textstat
from rouge_score import rouge_scorer


def calculate_rouge(hypothesis: str, reference: str) -> dict:
    scorer = rouge_scorer.RougeScorer(["rouge1", "rouge2", "rougeL"], use_stemmer=True)
    scores = scorer.score(reference, hypothesis)
    return {
        "rouge1": round(scores["rouge1"].fmeasure, 4),
        "rouge2": round(scores["rouge2"].fmeasure, 4),
        "rougeL": round(scores["rougeL"].fmeasure, 4),
    }


def calculate_bertscore(hypothesis: str, reference: str) -> dict:
    try:
        from bert_score import score

        p, r, f1 = score([hypothesis], [reference], lang="en", rescale_with_baseline=True)
        return {
            "bertscore_precision": round(p.mean().item(), 4),
            "bertscore_recall": round(r.mean().item(), 4),
            "bertscore_f1": round(f1.mean().item(), 4),
        }
    except Exception:
        return {"bertscore_precision": None, "bertscore_recall": None, "bertscore_f1": None}


def compression_ratio(original: str, summary: str) -> float:
    ow = len(original.split())
    sw = len(summary.split())
    return 0.0 if ow == 0 else round(sw / ow, 4)


def abstractiveness_score(original: str, summary: str) -> float:
    def bigrams(text: str):
        words = text.lower().split()
        return set(zip(words, words[1:]))

    ob, sb = bigrams(original), bigrams(summary)
    if not sb:
        return 0.0
    return round(len(sb - ob) / len(sb), 4)


def readability_score(text: str) -> float:
    try:
        return round(textstat.flesch_reading_ease(text), 2)
    except Exception:
        return 0.0


def evaluate_all(original: str, hybrid_summary: str, reference: str = None) -> dict:
    metrics = {}
    if reference:
        metrics.update(calculate_rouge(hybrid_summary, reference))
        metrics.update(calculate_bertscore(hybrid_summary, reference))
    else:
        metrics.update(
            {
                "rouge1": None,
                "rouge2": None,
                "rougeL": None,
                "bertscore_precision": None,
                "bertscore_recall": None,
                "bertscore_f1": None,
            }
        )

    metrics["compression_ratio"] = compression_ratio(original, hybrid_summary)
    metrics["abstractiveness_score"] = abstractiveness_score(original, hybrid_summary)
    metrics["readability_score"] = readability_score(hybrid_summary)
    return metrics
