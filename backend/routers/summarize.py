import io

from fastapi import APIRouter, File, Form, HTTPException, UploadFile

from models.schemas import SummarizeRequest, SummarizeResponse
from services.abstractive import abstractive_summarize
from services.evaluation import evaluate_all
from services.extractive import semantic_textrank
from services.hybrid import hybrid_summarize
from services.keywords import extract_keywords
from services.ner import extract_entities
from services.preprocessing import clean_text, detect_language
from services.scraper import scrape_article

router = APIRouter(prefix="/api", tags=["summarization"])


@router.post("/summarize", response_model=SummarizeResponse)
async def summarize(request: SummarizeRequest):
    text = clean_text(request.text)
    words = text.split()
    if len(words) < 30:
        raise HTTPException(status_code=400, detail="Text too short. Please provide at least 30 words.")

    language = detect_language(text)
    long_input = len(words) > 2000

    extractive, extractive_scores = semantic_textrank(text, top_n=request.top_n)
    abstractive = abstractive_summarize(
        text, model=request.model, max_length=request.max_length, min_length=request.min_length
    )
    hybrid_extractive, hybrid_summary, hybrid_scores = hybrid_summarize(
        text,
        model=request.model,
        top_n=request.top_n,
        max_length=request.max_length,
        min_length=request.min_length,
    )

    if request.mode == "extractive":
        target_summary = extractive
    elif request.mode == "abstractive":
        target_summary = abstractive
    else:
        target_summary = hybrid_summary

    metrics = evaluate_all(text, target_summary, reference=request.reference_summary)
    score_source = hybrid_scores if request.mode == "hybrid" else extractive_scores
    sentence_score_objs = [{"sentence": s, "score": sc, "index": i} for i, s, sc in score_source]

    return {
        "extractive_summary": extractive if request.mode != "hybrid" else hybrid_extractive,
        "abstractive_summary": abstractive,
        "hybrid_summary": hybrid_summary,
        "sentence_scores": sentence_score_objs,
        "keywords": [k["term"] for k in extract_keywords(text, top_n=10)],
        "entities": extract_entities(text),
        "metrics": metrics,
        "word_count_original": len(words),
        "word_count_summary": len(target_summary.split()),
        "language": language,
        "warning": "Input is very long (>2000 words). Processing may take longer." if long_input else None,
    }


@router.post("/summarize/url")
async def summarize_from_url(url: str = Form(...), mode: str = Form("hybrid"), model: str = Form("bart")):
    try:
        text = scrape_article(url)
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f"Could not scrape URL: {str(exc)}") from exc
    return await summarize(SummarizeRequest(text=text, mode=mode, model=model))


@router.post("/summarize/file")
async def summarize_from_file(
    file: UploadFile = File(...), mode: str = Form("hybrid"), model: str = Form("bart")
):
    content = await file.read()
    filename = file.filename.lower()

    if filename.endswith(".txt"):
        text = content.decode("utf-8", errors="ignore")
    elif filename.endswith(".pdf"):
        import PyPDF2

        reader = PyPDF2.PdfReader(io.BytesIO(content))
        text = " ".join(page.extract_text() for page in reader.pages if page.extract_text())
    elif filename.endswith(".docx"):
        from docx import Document

        doc = Document(io.BytesIO(content))
        text = " ".join(para.text for para in doc.paragraphs if para.text)
    else:
        raise HTTPException(status_code=400, detail="Unsupported file type. Use .txt, .pdf, or .docx")

    return await summarize(SummarizeRequest(text=text, mode=mode, model=model))
