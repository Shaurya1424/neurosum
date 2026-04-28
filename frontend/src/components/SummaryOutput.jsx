import toast from "react-hot-toast";

const wc = (txt) => (txt?.trim() ? txt.trim().split(/\s+/).length : 0);

export default function SummaryOutput({ result, model }) {
  const cards = [
    { k: "extractive_summary", title: "Extractive Summary", tag: "EXTRACTIVE", cls: "tag-cyan" },
    { k: "abstractive_summary", title: "Abstractive Summary", tag: "ABSTRACTIVE", cls: "tag-purple" },
    { k: "hybrid_summary", title: "Hybrid Summary", tag: "HYBRID ★", cls: "tag-green border-green-400/40" },
  ];

  const copyText = async (text) => {
    await navigator.clipboard.writeText(text || "");
    toast.success("Copied");
  };

  const exportAll = () => {
    const payload = cards.map((c) => `${c.title}\n${result[c.k] || ""}`).join("\n\n");
    const blob = new Blob([payload], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "neurosum-summaries.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-3">
        {cards.map((c) => (
          <div key={c.k} className={`card p-6 ${c.k === "hybrid_summary" ? "border-green-400/40" : ""}`}>
            <span className={`tag ${c.cls}`}>{c.tag}</span>
            <h3 className="mt-3 text-lg font-semibold">{c.title}</h3>
            <p className="mt-3 text-sm text-slate-200 leading-7">{result[c.k]}</p>
            <div className="mt-4 text-xs text-slate-400">
              {wc(result[c.k])} words {c.k === "abstractive_summary" ? `| ${model.toUpperCase()}` : ""}
            </div>
            <button className="mt-3 text-xs text-blue-300 hover:text-blue-200" onClick={() => copyText(result[c.k])}>
              Copy to clipboard
            </button>
          </div>
        ))}
      </div>
      <button className="btn-primary" onClick={exportAll}>
        Export all summaries (.txt)
      </button>
    </section>
  );
}
