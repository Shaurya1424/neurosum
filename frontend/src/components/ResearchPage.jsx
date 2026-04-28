const ref = [
  "TextRank: Mihalcea and Tarau (2004)",
  "BART: Lewis et al. (2020)",
  "SBERT: Reimers and Gurevych (2019)",
  "BERTScore: Zhang et al. (2020)",
];

export default function ResearchPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 pt-28 pb-12 space-y-8">
      <section className="card p-8">
        <h1 className="font-display text-4xl">Project Overview</h1>
        <p className="mt-3 text-slate-300">NeuroSum is a hybrid NLP system combining SBERT-based semantic ranking and transformer generation to improve factual grounding and readability.</p>
      </section>
      <section className="card p-8">
        <h2 className="text-2xl font-semibold">Pipeline Architecture</h2>
        <p className="mt-3 text-slate-300">Input → Preprocessing → SBERT Embeddings → Similarity Matrix → PageRank → NER Boost → Extractive Sentences → BART/T5 → Hybrid Summary</p>
      </section>
      <section className="grid gap-4 md:grid-cols-2">
        {[
          ["Semantic TextRank", "Uses SBERT semantic similarity rather than sparse TF-IDF overlap."],
          ["BART Transformer", "Sequence-to-sequence denoising model suited for abstractive summarization."],
          ["KeyBERT", "Extracts informative words/phrases using BERT embedding relevance."],
          ["BERTScore", "Evaluates semantic faithfulness via contextual embedding similarity."],
        ].map(([title, body]) => (
          <div key={title} className="card p-6">
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-slate-300 text-sm">{body}</p>
          </div>
        ))}
      </section>
      <section className="card p-8">
        <h2 className="text-2xl font-semibold">Evaluation Metrics</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead><tr className="bg-blue-500/20"><th className="px-3 py-2 text-left">Metric</th><th className="px-3 py-2 text-left">Formula / Meaning</th></tr></thead>
            <tbody>
              <tr className="border-t border-blue-300/10"><td className="px-3 py-2">ROUGE</td><td className="px-3 py-2">n-gram overlap with reference summary</td></tr>
              <tr className="border-t border-blue-300/10"><td className="px-3 py-2">BERTScore</td><td className="px-3 py-2">Embedding-level precision, recall, F1</td></tr>
              <tr className="border-t border-blue-300/10"><td className="px-3 py-2">Compression Ratio</td><td className="px-3 py-2">summary_words / original_words</td></tr>
              <tr className="border-t border-blue-300/10"><td className="px-3 py-2">Abstractiveness</td><td className="px-3 py-2">Novel bigram ratio in generated summary</td></tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="card p-8">
        <h2 className="text-2xl font-semibold">References</h2>
        <ul className="mt-3 space-y-2 text-slate-300">{ref.map((r) => <li key={r}>- {r}</li>)}</ul>
      </section>
    </main>
  );
}
