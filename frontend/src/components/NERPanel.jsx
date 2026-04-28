const color = {
  PERSON: "tag-orange",
  ORG: "tag-blue",
  GPE: "tag-green",
  DATE: "tag-purple",
};

export default function NERPanel({ entities = [] }) {
  const grouped = entities.reduce((acc, e) => {
    acc[e.label] = acc[e.label] || [];
    acc[e.label].push(e.text);
    return acc;
  }, {});

  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold">Named Entity Recognition (spaCy)</h3>
      <div className="mt-4 space-y-3">
        {Object.entries(grouped).map(([label, vals]) => (
          <div key={label}>
            <div className="mb-2 flex items-center gap-2">
              <span className={`tag ${color[label] || "tag-cyan"}`}>{label}</span>
              <span className="text-xs text-slate-400">{vals.length}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {vals.map((v, i) => (
                <span key={`${v}-${i}`} className="rounded-full border border-slate-500/40 px-3 py-1 text-xs">
                  {v}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
