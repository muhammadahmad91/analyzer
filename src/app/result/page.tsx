"use client";

import { useEffect, useState } from "react";
import ScoreCard from "@/components/ScoreCard";
import { analyzeMatch } from "@/lib/analyzer";

export default function ResultPage() {
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const resume = localStorage.getItem("resume") || "";
    const job = localStorage.getItem("job") || "";

    const run = async () => {
      const data = await analyzeMatch(resume, job);
      setResult(data);
      setLoading(false);
    };

    run();
  }, []);

  if (loading) return <p className="text-white p-6">Analyzing...</p>;

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <ScoreCard result={result} />
    </div>
  );
}