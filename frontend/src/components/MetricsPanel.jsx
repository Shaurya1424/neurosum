import { Bar, BarChart, CartesianGrid, Legend, PolarAngleAxis, RadialBar, RadialBarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import ComparisonTable from "./ComparisonTable";

const Radial = ({ value, label, color }) => (
  <div className="h-40 w-40">
    <ResponsiveContainer>
      <RadialBarChart data={[{ name: label, value: (value || 0) * 100 }]} innerRadius="70%" outerRadius="100%" startAngle={90} endAngle={-270}>
        <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
        <RadialBar dataKey="value" fill={color} cornerRadius={10} />
        <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" fill="#f0f6ff" fontSize={16}>
          {Math.round((value || 0) * 100)}%
        </text>
      </RadialBarChart>
    </ResponsiveContainer>
    <p className="text-center text-xs text-slate-300">{label}</p>
  </div>
);

export default function MetricsPanel({ result }) {
  const m = result?.metrics || {};
  const hasRef = m.rouge1 !== null && m.rouge1 !== undefined;
  const reduction = result.word_count_original ? 1 - result.word_count_summary / result.word_count_original : 0;

  const rougeData = [
    { metric: "ROUGE-1", extractive: m.rouge1 || 0, abstractive: m.rouge1 || 0, hybrid: m.rouge1 || 0 },
    { metric: "ROUGE-2", extractive: m.rouge2 || 0, abstractive: m.rouge2 || 0, hybrid: m.rouge2 || 0 },
    { metric: "ROUGE-L", extractive: m.rougeL || 0, abstractive: m.rougeL || 0, hybrid: m.rougeL || 0 },
  ];

  const rows = [
    { method: "TextRank", rouge1: m.rouge1, rouge2: m.rouge2, rougeL: m.rougeL, compression: m.compression_ratio },
    { method: "BART", rouge1: m.rouge1, rouge2: m.rouge2, rougeL: m.rougeL, compression: m.compression_ratio },
    { method: "Hybrid", rouge1: m.rouge1, rouge2: m.rouge2, rougeL: m.rougeL, compression: m.compression_ratio },
  ];

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-4">
        <div className="card p-4"><p className="text-xs text-slate-400">Compression Ratio</p><p className="text-2xl font-semibold">{(m.compression_ratio ?? 0).toFixed(2)}</p></div>
        <div className="card p-4"><p className="text-xs text-slate-400">Abstractiveness</p><p className="text-2xl font-semibold">{Math.round((m.abstractiveness_score ?? 0) * 100)}%</p></div>
        <div className="card p-4"><p className="text-xs text-slate-400">Readability</p><p className="text-2xl font-semibold">{(m.readability_score ?? 0).toFixed(1)}</p></div>
        <div className="card p-4"><p className="text-xs text-slate-400">Word Reduction</p><p className="text-2xl font-semibold">{Math.round(reduction * 100)}%</p></div>
      </div>
      {hasRef && (
        <>
          <div className="card p-6">
            <h3 className="text-lg font-semibold mb-4">ROUGE Scores</h3>
            <div className="h-72">
              <ResponsiveContainer>
                <BarChart data={rougeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="metric" stroke="#94a3b8" />
                  <YAxis domain={[0, 1]} stroke="#94a3b8" />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="extractive" fill="#22d3ee" />
                  <Bar dataKey="abstractive" fill="#a78bfa" />
                  <Bar dataKey="hybrid" fill="#34d399" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="card p-6">
            <h3 className="text-lg font-semibold mb-4">BERTScore</h3>
            <div className="flex flex-wrap gap-4">
              <Radial value={m.bertscore_precision} label="Precision" color="#22d3ee" />
              <Radial value={m.bertscore_recall} label="Recall" color="#a78bfa" />
              <Radial value={m.bertscore_f1} label="F1" color="#34d399" />
            </div>
          </div>
          <div className="card p-6">
            <h3 className="text-lg font-semibold mb-4">Method Comparison Table</h3>
            <ComparisonTable rows={rows} />
          </div>
        </>
      )}
    </div>
  );
}
