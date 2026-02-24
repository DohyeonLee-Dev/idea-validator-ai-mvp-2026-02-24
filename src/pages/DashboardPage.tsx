import { useState } from "react"

const stats = [
  { label: "Ideas Validated", value: "2,847", change: "+12.3%", up: true },
  { label: "Avg. Feasibility", value: "67.4", change: "+3.2%", up: true },
  { label: "Trending This Week", value: "156", change: "+28.1%", up: true },
  { label: "Success Rate", value: "34%", change: "-2.1%", up: false },
]

const recentIdeas = [
  { name: "AI Code Reviewer", score: 82, market: "High", feasibility: "High", domain: "DevTools", source: "HN" },
  { name: "Subscription Tracker", score: 78, market: "High", feasibility: "High", domain: "Fintech", source: "Reddit" },
  { name: "Recipe Simplifier", score: 71, market: "Medium", feasibility: "High", domain: "Consumer", source: "HN" },
  { name: "Local LLM Platform", score: 69, market: "High", feasibility: "Medium", domain: "AI/ML", source: "GitHub" },
  { name: "Email Warm-up SaaS", score: 65, market: "Medium", feasibility: "High", domain: "MarTech", source: "Reddit" },
  { name: "Freelancer CRM", score: 61, market: "Medium", feasibility: "Medium", domain: "SaaS", source: "PH" },
  { name: "Smart Bookmark Mgr", score: 58, market: "Low", feasibility: "High", domain: "Productivity", source: "Lobsters" },
]

function scoreColor(score: number) {
  if (score >= 75) return "text-green-400"
  if (score >= 50) return "text-yellow-400"
  return "text-red-400"
}

function badgeColor(level: string) {
  if (level === "High") return "bg-green-500/10 text-green-400"
  if (level === "Medium") return "bg-yellow-500/10 text-yellow-400"
  return "bg-red-500/10 text-red-400"
}

export default function DashboardPage() {
  const [sortBy, setSortBy] = useState("score")

  const sorted = [...recentIdeas].sort((a, b) => {
    if (sortBy === "score") return b.score - a.score
    return a.name.localeCompare(b.name)
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold mb-8">Dashboard</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s, i) => (
          <div key={i} className="card p-5">
            <p className="text-sm text-slate-400 mb-1">{s.label}</p>
            <p className="text-2xl font-bold">{s.value}</p>
            <p className={`text-sm mt-1 ${s.up ? "text-green-400" : "text-red-400"}`}>{s.change} vs last week</p>
          </div>
        ))}
      </div>

      <div className="card p-6 mb-8">
        <h2 className="font-semibold mb-4">Domain Distribution This Week</h2>
        <div className="space-y-3">
          {[
            { domain: "AI/ML", pct: 32, color: "bg-indigo-500" },
            { domain: "DevTools", pct: 24, color: "bg-purple-500" },
            { domain: "SaaS", pct: 18, color: "bg-pink-500" },
            { domain: "Fintech", pct: 14, color: "bg-blue-500" },
            { domain: "Other", pct: 12, color: "bg-slate-500" },
          ].map((d) => (
            <div key={d.domain} className="flex items-center gap-3">
              <span className="text-sm text-slate-400 w-20">{d.domain}</span>
              <div className="flex-1 bg-slate-700/50 rounded-full h-3">
                <div className={`${d.color} h-3 rounded-full`} style={{ width: d.pct + "%" }} />
              </div>
              <span className="text-sm font-medium w-10 text-right">{d.pct}%</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="p-5 border-b border-slate-700/50 flex items-center justify-between">
          <h2 className="font-semibold">Recent Validations</h2>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-1.5 text-sm"
          >
            <option value="score">Sort by Score</option>
            <option value="name">Sort by Name</option>
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-800/50">
              <tr>
                <th className="px-5 py-3 text-left text-slate-400 font-medium">Idea</th>
                <th className="px-5 py-3 text-left text-slate-400 font-medium">Score</th>
                <th className="px-5 py-3 text-left text-slate-400 font-medium">Market</th>
                <th className="px-5 py-3 text-left text-slate-400 font-medium">Feasibility</th>
                <th className="px-5 py-3 text-left text-slate-400 font-medium">Domain</th>
                <th className="px-5 py-3 text-left text-slate-400 font-medium">Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {sorted.map((idea, i) => (
                <tr key={i} className="hover:bg-slate-800/30 transition-colors">
                  <td className="px-5 py-3 font-medium">{idea.name}</td>
                  <td className={`px-5 py-3 font-bold ${scoreColor(idea.score)}`}>{idea.score}</td>
                  <td className="px-5 py-3"><span className={`px-2 py-0.5 rounded text-xs font-medium ${badgeColor(idea.market)}`}>{idea.market}</span></td>
                  <td className="px-5 py-3"><span className={`px-2 py-0.5 rounded text-xs font-medium ${badgeColor(idea.feasibility)}`}>{idea.feasibility}</span></td>
                  <td className="px-5 py-3 text-slate-400">{idea.domain}</td>
                  <td className="px-5 py-3 text-slate-400">{idea.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
