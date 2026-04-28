import { useMemo, useState } from "react";
import { useDropzone } from "react-dropzone";
import toast from "react-hot-toast";
import LoadingSpinner from "./LoadingSpinner";

const tabs = ["Paste Text", "Upload File", "Article URL"];

export default function InputPanel({ onSubmit, loading, modelLoading }) {
  const [activeTab, setActiveTab] = useState(0);
  const [text, setText] = useState("");
  const [referenceSummary, setReferenceSummary] = useState("");
  const [url, setUrl] = useState("");
  const [file, setFile] = useState(null);
  const [mode, setMode] = useState("hybrid");
  const [model, setModel] = useState("bart");
  const [maxLength, setMaxLength] = useState(150);
  const [topN, setTopN] = useState(5);
  const [showRef, setShowRef] = useState(false);

  const onDrop = (accepted) => setFile(accepted[0] || null);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "text/plain": [".txt"], "application/pdf": [".pdf"], "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"] },
    maxFiles: 1,
  });

  const count = useMemo(() => ({ words: text.trim() ? text.trim().split(/\s+/).length : 0, chars: text.length }), [text]);
  const hasInput = activeTab === 0 ? text.trim() : activeTab === 1 ? Boolean(file) : Boolean(url.trim());

  const submit = () => {
    if (!hasInput) return;
    if (count.words > 2000 && activeTab === 0) toast("Long input (>2000 words). Processing may take longer.", { icon: "⚠️" });
    onSubmit({ activeTab, text, url, file, mode, model, maxLength, topN, referenceSummary });
  };

  return (
    <div id="tool" className="card p-6">
      <div className="mb-4 flex gap-2">
        {tabs.map((t, i) => (
          <button key={t} onClick={() => setActiveTab(i)} className={`rounded-lg px-4 py-2 text-sm ${activeTab === i ? "bg-blue-500/20 text-blue-200" : "bg-slate-800 text-slate-300"}`}>
            {t}
          </button>
        ))}
      </div>
      {activeTab === 0 && (
        <div>
          <textarea className="w-full min-h-[200px] rounded-xl border border-blue-300/20 bg-slate-900 p-4" placeholder="Paste your article or document here..." value={text} onChange={(e) => setText(e.target.value)} />
          <p className="mt-2 text-right text-xs text-slate-400">{count.words} words | {count.chars} chars</p>
          <button className="mt-2 text-xs text-blue-300" onClick={() => setShowRef((v) => !v)}>Optional Reference Summary</button>
          {showRef && <textarea className="mt-2 w-full min-h-[100px] rounded-xl border border-purple-300/20 bg-slate-900 p-3" placeholder="Paste reference summary for ROUGE/BERTScore..." value={referenceSummary} onChange={(e) => setReferenceSummary(e.target.value)} />}
        </div>
      )}
      {activeTab === 1 && (
        <div {...getRootProps()} className={`cursor-pointer rounded-xl border-2 border-dashed p-8 text-center ${isDragActive ? "border-cyan-300 bg-cyan-400/10" : "border-blue-300/20 bg-slate-900/40"}`}>
          <input {...getInputProps()} />
          <p>Drag and drop .txt/.pdf/.docx here, or click to select</p>
          {file && <p className="mt-2 text-cyan-300">{file.name}</p>}
        </div>
      )}
      {activeTab === 2 && (
        <input className="w-full rounded-xl border border-blue-300/20 bg-slate-900 p-3" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://www.bbc.com/news/article..." />
      )}
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div>
          <p className="mb-2 text-sm text-slate-300">Summarization Mode</p>
          <div className="flex gap-2">
            {["extractive", "abstractive", "hybrid"].map((m) => (
              <button key={m} onClick={() => setMode(m)} className={`rounded-lg px-3 py-2 text-sm ${mode === m ? "bg-green-500/20 text-green-200" : "bg-slate-800 text-slate-300"}`}>
                {m === "hybrid" ? "Hybrid ★" : m[0].toUpperCase() + m.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm text-slate-300">Model</p>
          <div className="flex gap-2">
            {["bart", "t5"].map((m) => (
              <button key={m} onClick={() => setModel(m)} className={`rounded-lg px-3 py-2 text-sm ${model === m ? "bg-purple-500/20 text-purple-200" : "bg-slate-800 text-slate-300"}`}>
                {m.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-4 space-y-3">
        <label className="block text-sm">Summary Length: <span className="font-mono">{maxLength}</span></label>
        <input type="range" min="50" max="250" value={maxLength} onChange={(e) => setMaxLength(Number(e.target.value))} className="w-full" />
        <label className="block text-sm">Key Sentences: <span className="font-mono">{topN}</span></label>
        <input type="range" min="3" max="10" value={topN} onChange={(e) => setTopN(Number(e.target.value))} className="w-full" />
      </div>
      <button disabled={!hasInput || loading} onClick={submit} className="btn-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-50">
        {loading ? "Running NLP Pipeline..." : "Generate Summary"}
      </button>
      {loading && modelLoading && <div className="mt-4"><LoadingSpinner text="Model Loading..." /></div>}
    </div>
  );
}
