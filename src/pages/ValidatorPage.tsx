import { useState } from "react"

const mockResult = {
  score: 76,
  market: "Strong demand signal. 3 similar products launched this month with high traction.",
  feasibility: "Achievable solo in 2-3 weeks with React + FastAPI stack.",
  competition: "Moderate. Existing tools lack AI-powered analysis.",
  suggestions: [
    "Focus on the real-time data angle \u2014 competitors use static databases",
    "Add a free tier with 3 validations/month to drive adoption",
    "Target r/SideProject and Indie Hackers for initial distribution",
    "Consider a Chrome extension for quick validation while browsing",
  ],
}

export default function ValidatorPage() {
  const [idea, setIdea] = useState("")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<typeof mockResult | null>(null)

  const handleValidate = () => {
    if (!idea.trim()) return
    setLoading(true)
    setTimeout(() => {
      setResult(mockResult)
      setLoading(false)
    }, 2000)
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold mb-3">Validate Your Idea</h1>
        <p className="text-slate-400">Describe your startup idea and get instant AI-powered market analysis.</p>
      </div>

      <div className="card p-6 mb-8">
        <textarea
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder={"Describe your startup idea in 1-3 sentences...\n\nExample: An AI tool that analyzes Hacker News, Reddit, and GitHub to validate startup ideas using real-time market data."}
          className="w-full bg-slate-900/50 border border-slate-700 rounded-lg p-4 text-sm min-h-[120px] focus:outline-none focus:border-indigo-500 resize-none placeholder:text-slate-500"
        />
        <div className="flex justify-between items-center mt-4">
          <span className="text-xs text-slate-500">{idea.length}/500 characters</span>
          <button
            onClick={handleValidate}
            disabled={!idea.trim() || loading}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Analyzing..." : "Validate Idea \u2192"}
          </button>
        </div>
      </div>

      {result && (
        <div className="space-y-6">
          <div className="card p-6 text-center">
            <p className="text-sm text-slate-400 mb-2">Overall Validation Score</p>
            <p className={`text-6xl font-bold ${result.score >= 70 ? "text-green-400" : result.score >= 50 ? "text-yellow-400" : "text-red-400"}`}>
              {result.score}
            </p>
            <p className="text-sm text-slate-400 mt-2">out of 100</p>
          </div>
          <div className="grid gap-4">
            <div className="card p-5">
              <h3 className="font-semibold text-indigo-400 mb-2">Market Potential</h3>
              <p className="text-sm text-slate-300">{result.market}</p>
            </div>
            <div className="card p-5">
              <h3 className="font-semibold text-green-400 mb-2">Solo-Dev Feasibility</h3>
              <p className="text-sm text-slate-300">{result.feasibility}</p>
            </div>
            <div className="card p-5">
              <h3 className="font-semibold text-yellow-400 mb-2">Competition</h3>
              <p className="text-sm text-slate-300">{result.competition}</p>
            </div>
          </div>
          <div className="card p-5">
            <h3 className="font-semibold mb-3">Suggestions</h3>
            <ul className="space-y-2">
              {result.suggestions.map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                  <span className="text-indigo-400 mt-0.5">\u2192</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}
