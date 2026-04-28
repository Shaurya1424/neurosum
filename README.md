# NeuroSum

Hybrid text summarization system combining Semantic TextRank and Transformer-based abstractive summarization.

## Backend Setup

```bash
cd backend
pip install -r requirements.txt
python -m nltk.downloader punkt punkt_tab stopwords
python -m spacy download en_core_web_sm
uvicorn main:app --reload --port 8000
```

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

## Notes

- Models load lazily on first request (initial request may be slower).
- GPU is used automatically when CUDA is available; otherwise CPU fallback is used.
- For long inputs, chunking is applied in abstractive summarization.
