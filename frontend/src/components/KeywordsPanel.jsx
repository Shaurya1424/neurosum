export default function KeywordsPanel({ keywords = [] }) {
  return (
    <div className="card p-6">
      <div className="flex items-center gap-2">
        <span className="tag tag-cyan">KEY</span>
        <h3 className="text-lg font-semibold">KeyBERT Keyword Extraction</h3>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {keywords.map((kw, i) => (
          <span
            key={`${kw}-${i}`}
            className="rounded-full border border-cyan-300/30 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-200"
            style={{ opacity: Math.max(0.45, 1 - i * 0.06) }}
          >
            {kw}
          </span>
        ))}
      </div>
    </div>
  );
}
