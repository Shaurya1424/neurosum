export default function SentenceHeatmap({ text, sentenceScores = [] }) {
  const scoreMap = new Map(sentenceScores.map((s) => [s.index, s.score]));
  const rankByIndex = new Map(
    [...sentenceScores].sort((a, b) => b.score - a.score).map((s, i) => [s.index, i + 1])
  );
  const segments = text.match(/[^.!?]+[.!?]?/g) || [text];

  const cls = (score) => {
    if (score > 0.8) return "heat-high";
    if (score > 0.5) return "heat-med";
    if (score > 0.2) return "heat-low";
    return "";
  };

  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold">Sentence Importance Heatmap (PageRank Scores)</h3>
      <p className="mt-4 leading-8 text-slate-200">
        {segments.map((s, i) => {
          const score = scoreMap.get(i) || 0;
          return (
            <span key={i} className={`sentence-heat ${cls(score)}`} title={`Score: ${score.toFixed(2)} | Rank #${rankByIndex.get(i) || "-"}`}>
              {s}{" "}
            </span>
          );
        })}
      </p>
      <div className="mt-4 flex gap-3 text-xs">
        <span className="tag tag-cyan">High Importance</span>
        <span className="tag tag-blue">Medium</span>
        <span className="tag tag-orange">Low</span>
      </div>
    </div>
  );
}
