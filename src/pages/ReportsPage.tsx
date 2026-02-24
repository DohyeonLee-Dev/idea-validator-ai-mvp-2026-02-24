const reports = [
  { date: "Feb 24, 2026", ideas: 102, topTrend: "LLM on Consumer Hardware", topIdea: "IdeaValidator.ai", score: 82 },
  { date: "Feb 17, 2026", ideas: 94, topTrend: "AI Code Assistants", topIdea: "PromptLens", score: 78 },
  { date: "Feb 10, 2026", ideas: 110, topTrend: "Vector DB Explosion", topIdea: "AgentDesk", score: 75 },
  { date: "Feb 3, 2026", ideas: 87, topTrend: "Local-First Apps", topIdea: "CLIfy", score: 71 },
  { date: "Jan 27, 2026", ideas: 99, topTrend: "AI Agents", topIdea: "DataPipe", score: 80 },
]

export default function ReportsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold mb-2">Weekly Reports</h1>
      <p className="text-slate-400 mb-8">Historical intelligence reports from the past weeks.</p>
      <div className="space-y-4">
        {reports.map((r, i) => (
          <div key={i} className="card p-5 hover:border-indigo-500/50 transition-colors cursor-pointer">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-lg">{r.date}</p>
                <p className="text-sm text-slate-400 mt-1">{r.ideas} ideas analyzed | Top trend: {r.topTrend}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-slate-400">Top recommendation</p>
                <p className="font-medium">{r.topIdea} <span className="text-indigo-400">({r.score})</span></p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
