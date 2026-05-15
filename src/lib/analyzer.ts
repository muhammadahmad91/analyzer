export async function analyzeMatch(resume: string, job: string) {
  await new Promise((r) => setTimeout(r, 1200));

  const score = Math.floor(Math.random() * 40 + 60);

  return {
    score,
    missingSkills: [
      "System Design",
      "Advanced React",
      "API Optimization",
    ],
    suggestions: [
      "Add measurable achievements",
      "Improve keyword matching",
      "Highlight projects",
    ],
  };
}