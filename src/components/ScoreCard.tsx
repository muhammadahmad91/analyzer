export default function ScoreCard({ result }: any) {
  return (
    <div className="max-w-2xl mx-auto bg-gray-900 p-6 rounded-xl border border-gray-700">

      <h2 className="text-3xl text-blue-400 font-bold">
        Match Score: {result.score}%
      </h2>

      <div className="mt-4">
        <h3 className="text-red-400">Missing Skills</h3>
        <ul className="list-disc ml-5 text-gray-300">
          {result.missingSkills.map((s: string, i: number) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      </div>

      <div className="mt-4">
        <h3 className="text-green-400">Suggestions</h3>
        <ul className="list-disc ml-5 text-gray-300">
          {result.suggestions.map((s: string, i: number) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      </div>

    </div>
  );
}