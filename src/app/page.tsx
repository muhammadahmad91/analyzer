"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import TextArea from "@/components/TextArea";

export default function Home() {
  const router = useRouter();

  const [resume, setResume] = useState("");
  const [job, setJob] = useState("");

  const handleAnalyze = () => {
    if (!resume || !job) return;

    localStorage.setItem("resume", resume);
    localStorage.setItem("job", job);

    router.push("/result");
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 flex flex-col items-center">

      <h1 className="text-4xl font-bold text-blue-500 mb-6">
        🤖 AI Resume Analyzer
      </h1>

      <div className="w-full max-w-2xl space-y-4">

        <TextArea
          placeholder="Paste your Resume..."
          value={resume}
          onChange={setResume}
        />

        <TextArea
          placeholder="Paste Job Description..."
          value={job}
          onChange={setJob}
        />

        <button
          onClick={handleAnalyze}
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 rounded-xl"
        >
          Analyze Match
        </button>

      </div>

    </div>
  );
}