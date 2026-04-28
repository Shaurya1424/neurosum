export default function Hero() {
  const steps = ["Input", "Preprocess", "TextRank", "BART/T5", "Summary"];
  return (
    <section className="mx-auto max-w-6xl px-6 pt-28 pb-10 text-center">
      <h1 className="font-display text-4xl md:text-6xl font-extrabold">
        Intelligent Text{" "}
        <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
          Summarization
        </span>
      </h1>
      <p className="mx-auto mt-4 max-w-3xl text-slate-300">
        Powered by Semantic TextRank + BART/T5 Transformers - Extract meaning, not just words.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <span className="tag tag-blue">SBERT Embeddings</span>
        <span className="tag tag-purple">BERTScore Evaluation</span>
        <span className="tag tag-green">NER-Aware Ranking</span>
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {steps.map((s, i) => (
          <div key={s} className="flow-item flex items-center gap-3" style={{ animationDelay: `${i * 120}ms` }}>
            <div className="rounded-xl border border-blue-300/20 bg-slate-900/80 px-4 py-2 text-sm">{s}</div>
            {i !== steps.length - 1 && <div className="text-cyan-300">···&gt;</div>}
          </div>
        ))}
      </div>
    </section>
  );
}
