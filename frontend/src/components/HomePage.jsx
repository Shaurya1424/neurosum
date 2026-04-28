import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import Hero from "./Hero";
import InputPanel from "./InputPanel";
import SummaryOutput from "./SummaryOutput";
import SentenceHeatmap from "./SentenceHeatmap";
import KeywordsPanel from "./KeywordsPanel";
import NERPanel from "./NERPanel";
import MetricsPanel from "./MetricsPanel";
import LoadingSpinner from "./LoadingSpinner";
import { summarizeFile, summarizeText, summarizeURL } from "../utils/api";

const fadeInUp = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } };

export default function HomePage() {
  const [loading, setLoading] = useState(false);
  const [modelLoading, setModelLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [rawText, setRawText] = useState("");
  const [selectedModel, setSelectedModel] = useState("bart");

  const handleSubmit = async ({ activeTab, text, url, file, mode, model, maxLength, topN, referenceSummary }) => {
    setLoading(true);
    setModelLoading(false);
    setSelectedModel(model);
    setResult(null);
    const timer = setTimeout(() => setModelLoading(true), 5000);
    try {
      let data;
      if (activeTab === 0) {
        setRawText(text);
        data = await summarizeText({ text, mode, model, top_n: topN, max_length: maxLength, min_length: Math.max(30, Math.floor(maxLength * 0.3)), reference_summary: referenceSummary || null });
      } else if (activeTab === 1) {
        data = await summarizeFile(file, mode, model);
        setRawText(data?.extractive_summary || "");
      } else {
        data = await summarizeURL(url, mode, model);
        setRawText(data?.extractive_summary || "");
      }
      if (data.warning) toast(data.warning, { icon: "⚠️" });
      setResult(data);
      toast.success("Summary generated");
    } catch (e) {
      toast.error(e?.response?.data?.detail || "Failed to summarize.");
    } finally {
      clearTimeout(timer);
      setLoading(false);
      setModelLoading(false);
    }
  };

  useEffect(() => window.scrollTo({ top: 0, behavior: "smooth" }), []);

  return (
    <main>
      <Hero />
      <section className="mx-auto max-w-6xl px-6 pb-14">
        <InputPanel onSubmit={handleSubmit} loading={loading} modelLoading={modelLoading} />
      </section>
      {loading && !modelLoading && (
        <section className="mx-auto max-w-6xl px-6 pb-8">
          <LoadingSpinner text="Running NLP Pipeline..." />
        </section>
      )}
      {result && (
        <section className="mx-auto max-w-6xl space-y-6 px-6 pb-16">
          <motion.div {...fadeInUp} transition={{ delay: 0.1 }}><SentenceHeatmap text={rawText || result.extractive_summary} sentenceScores={result.sentence_scores} /></motion.div>
          <motion.div {...fadeInUp} transition={{ delay: 0.2 }}><SummaryOutput result={result} model={selectedModel} /></motion.div>
          <motion.div {...fadeInUp} transition={{ delay: 0.3 }} className="grid gap-4 md:grid-cols-2">
            <KeywordsPanel keywords={result.keywords || []} />
            <NERPanel entities={result.entities || []} />
          </motion.div>
          <motion.div {...fadeInUp} transition={{ delay: 0.4 }}><MetricsPanel result={result} /></motion.div>
        </section>
      )}
    </main>
  );
}
