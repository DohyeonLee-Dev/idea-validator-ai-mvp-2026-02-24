const trends = [
  { rank: 1, name: "LLM Inference on Consumer Hardware", field: "AI/ML", score: 92, examples: "ntransformer, heretic" },
  { rank: 2, name: "In-Process Vector Databases", field: "Infrastructure", score: 87, examples: "zvec (Alibaba)" },
  { rank: 3, name: "AI Agents with Persistent Memory", field: "AI/ML", score: 84, examples: "rowboat, Cloudflare Agents" },
  { rank: 4, name: "Time Series Foundation Models", field: "Data Science", score: 79, examples: "Google TimesFM" },
  { rank: 5, name: "AI-Powered Code Quality in CI/CD", field: "DevTools", score: 74, examples: "Continue, cursor-lint" },
]

const gaps = [
  { title: "Subscription Leak Detection", exists: "Basic bank apps, Mint-like aggregators", missing: "AI-powered proactive leak detection", effort: "Medium" },
  { title: "Self-Hosted Personal AI Agent", exists: "rowboat (complex), Cloudflare (cloud-locked)", missing: "Simple self-hosted agent with memory", effort: "High" },
  { title: "Idea Validation as a Service", exists: "DontBuild.it (basic)", missing: "Live multi-platform data + AI analysis", effort: "Low" },
]

export default function TrendsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold mb-2">AI Trend Radar</h1>
      <p className="text-slate-400 mb-8">What's gaining traction this week across 6 platforms.</p>

      <div className="card overflow-hidden mb-10">
        <div className="p-5 border-b border-slate-700/50">
          <h2 className="font-semibold">Top 5 Tech Trends This Week</h2>
        </div>
        <div className="divide-y divide-slate-700/50">
          {trends.map((t) => (
            <div key={t.rank} className="p-5 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-indigo-600/20 flex items-center justify-center font-bold text-indigo-400">
                {t.rank}
              </div>
              <div className="flex-1">
                <p className="font-medium">{t.name}</p>
                <p className="text-sm text-slate-400">Field: {t.field} | Examples: {t.examples}</p>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2">
                  <div className="w-24 bg-slate-700/50 rounded-full h-2">
                    <div className="bg-indigo-500 h-2 rounded-full" style={{ width: t.score + "%" }} />
                  </div>
                  <span className="text-sm font-medium w-8">{t.score}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <h2 className="text-xl font-bold mb-4">Opportunity Gaps</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {gaps.map((g, i) => (
          <div key={i} className="card p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold">{g.title}</h3>
              <span className={`text-xs px-2 py-0.5 rounded font-medium ${
                g.effort === "Low" ? "bg-green-500/10 text-green-400" :
                g.effort === "Medium" ? "bg-yellow-500/10 text-yellow-400" :
                "bg-red-500/10 text-red-400"
              }`}>
                {g.effort} effort
              </span>
            </div>
            <div className="space-y-2 text-sm">
              <div><span className="text-slate-500">Exists: </span><span className="text-slate-300">{g.exists}</span></div>
              <div><span className="text-slate-500">Missing: </span><span className="text-slate-300">{g.missing}</span></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
