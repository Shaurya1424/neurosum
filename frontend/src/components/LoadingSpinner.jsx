export default function LoadingSpinner({ text = "Running NLP Pipeline..." }) {
  return (
    <div className="card p-8 text-center border-blue-400/30 pulse-glow">
      <div className="mx-auto h-12 w-12 rounded-full border-4 border-blue-400/20 border-t-blue-400 animate-spin" />
      <p className="mt-4 font-medium">{text}</p>
    </div>
  );
}
