from transformers import pipeline
import torch

_bart_pipeline = None
_t5_pipeline = None


def _build_pipeline(model_name: str):
    device = 0 if torch.cuda.is_available() else -1
    try:
        return pipeline("summarization", model=model_name, device=device)
    except KeyError:
        # Transformers v5 removed task alias "summarization"; fallback to text2text.
        return pipeline("text2text-generation", model=model_name, device=device)


def _extract_generated_text(result_item: dict) -> str:
    return result_item.get("summary_text") or result_item.get("generated_text") or ""


def get_bart_pipeline():
    global _bart_pipeline
    if _bart_pipeline is None:
        _bart_pipeline = _build_pipeline("facebook/bart-large-cnn")
    return _bart_pipeline


def get_t5_pipeline():
    global _t5_pipeline
    if _t5_pipeline is None:
        _t5_pipeline = _build_pipeline("t5-base")
    return _t5_pipeline


def chunk_text(text: str, tokenizer, max_tokens: int = 900) -> list:
    words = text.split()
    chunks, current_chunk = [], []
    current_len = 0

    for word in words:
        token_len = len(tokenizer.tokenize(word))
        if current_len + token_len > max_tokens:
            chunks.append(" ".join(current_chunk))
            current_chunk = [word]
            current_len = token_len
        else:
            current_chunk.append(word)
            current_len += token_len

    if current_chunk:
        chunks.append(" ".join(current_chunk))
    return chunks


def abstractive_summarize(
    text: str, model: str = "bart", max_length: int = 150, min_length: int = 40
) -> str:
    if model == "bart":
        summ_pipeline = get_bart_pipeline()
        tokenizer = summ_pipeline.tokenizer
    else:
        summ_pipeline = get_t5_pipeline()
        tokenizer = summ_pipeline.tokenizer
        if model == "t5":
            text = "summarize: " + text

    chunks = chunk_text(text, tokenizer, max_tokens=900)
    if len(chunks) == 1:
        result = summ_pipeline(
            chunks[0], max_length=max_length, min_length=min_length, do_sample=False, num_beams=4
        )
        return _extract_generated_text(result[0])

    chunk_summaries = []
    for chunk in chunks:
        res = summ_pipeline(chunk, max_length=80, min_length=20, do_sample=False)
        chunk_summaries.append(_extract_generated_text(res[0]))
    combined = " ".join(chunk_summaries)
    final = summ_pipeline(combined, max_length=max_length, min_length=min_length, do_sample=False)
    return _extract_generated_text(final[0])
