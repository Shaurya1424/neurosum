export default function ComparisonTable({ rows = [] }) {
  const cols = ["rouge1", "rouge2", "rougeL", "compression"];
  const best = {};
  cols.forEach((c) => {
    const vals = rows.map((r) => (typeof r[c] === "number" ? r[c] : -1));
    best[c] = Math.max(...vals);
  });
  return (
    <div className="overflow-x-auto rounded-xl border border-blue-300/20">
      <table className="min-w-full text-sm">
        <thead className="bg-blue-500/20">
          <tr>
            <th className="px-4 py-3 text-left">Method</th>
            <th className="px-4 py-3">ROUGE-1</th>
            <th className="px-4 py-3">ROUGE-2</th>
            <th className="px-4 py-3">ROUGE-L</th>
            <th className="px-4 py-3">Compression</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.method} className="border-t border-blue-300/10">
              <td className="px-4 py-3">{r.method}</td>
              {cols.map((c) => (
                <td key={c} className={`px-4 py-3 text-center ${r[c] === best[c] ? "text-green-300" : "text-slate-300"}`}>
                  {typeof r[c] === "number" ? r[c].toFixed(3) : "N/A"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
