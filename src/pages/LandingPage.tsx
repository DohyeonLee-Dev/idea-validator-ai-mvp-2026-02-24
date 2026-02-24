import { Link } from "react-router-dom"

const features = [
  { icon: "\u26A1", title: "Instant Analysis", desc: "Submit your idea and get AI-powered market analysis in under 60 seconds." },
  { icon: "\uD83D\uDCCA", title: "Live Market Data", desc: "Real-time data from Hacker News, Reddit, GitHub, and Product Hunt." },
  { icon: "\uD83C\uDFAF", title: "Solo-Dev Score", desc: "Feasibility rating based on whether one developer can build an MVP." },
  { icon: "\uD83D\uDCB0", title: "Revenue Modeling", desc: "Revenue model suggestions with pricing and distribution strategies." },
  { icon: "\uD83D\uDD25", title: "Trend Radar", desc: "Weekly AI trend radar showing what technologies are gaining traction." },
  { icon: "\uD83D\uDCE7", title: "Weekly Digests", desc: "Get a curated weekly report of the most promising ideas and gaps." },
]

export default function LandingPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 via-transparent to-purple-900/20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 relative">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-indigo-600/10 border border-indigo-500/20 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-sm text-indigo-300">Scanning 6 platforms in real-time</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Validate your startup idea{" "}
              <span className="gradient-text">in 60 seconds</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-400 mb-8 max-w-2xl mx-auto">
              AI-powered market intelligence from Hacker News, Reddit, GitHub, Product Hunt, Dev.to, and Lobsters. Know if your idea has legs before you write a single line of code.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/validate" className="btn-primary text-lg py-3 px-8">
                Validate My Idea &rarr;
              </Link>
              <Link to="/dashboard" className="btn-secondary text-lg py-3 px-8">
                View Dashboard
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 border-t border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Everything you need to validate fast</h2>
            <p className="text-slate-400 max-w-xl mx-auto">Real data, real analysis, real fast. No more guessing.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div key={i} className="card p-6 hover:border-indigo-500/50 transition-colors">
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-slate-400 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 border-t border-slate-800/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Simple pricing</h2>
            <p className="text-slate-400">Start free, upgrade when you need more.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <div className="card p-8">
              <h3 className="text-xl font-semibold mb-2">Free</h3>
              <p className="text-3xl font-bold mb-1">$0<span className="text-sm text-slate-400 font-normal">/month</span></p>
              <p className="text-slate-400 text-sm mb-6">For exploring ideas</p>
              <ul className="space-y-3 text-sm text-slate-300 mb-8">
                <li className="flex items-center gap-2"><span className="text-green-400">&#10003;</span> 3 validations per month</li>
                <li className="flex items-center gap-2"><span className="text-green-400">&#10003;</span> Basic market analysis</li>
                <li className="flex items-center gap-2"><span className="text-green-400">&#10003;</span> Solo-dev feasibility score</li>
                <li className="flex items-center gap-2 text-slate-500"><span>&#10007;</span> Weekly trend reports</li>
                <li className="flex items-center gap-2 text-slate-500"><span>&#10007;</span> Historical data</li>
              </ul>
              <button className="btn-secondary w-full">Get Started</button>
            </div>
            <div className="card p-8 border-indigo-500/50 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-xs font-semibold px-3 py-1 rounded-full">POPULAR</div>
              <h3 className="text-xl font-semibold mb-2">Pro</h3>
              <p className="text-3xl font-bold mb-1">$19<span className="text-sm text-slate-400 font-normal">/month</span></p>
              <p className="text-slate-400 text-sm mb-6">For serious builders</p>
              <ul className="space-y-3 text-sm text-slate-300 mb-8">
                <li className="flex items-center gap-2"><span className="text-green-400">&#10003;</span> Unlimited validations</li>
                <li className="flex items-center gap-2"><span className="text-green-400">&#10003;</span> Deep market analysis</li>
                <li className="flex items-center gap-2"><span className="text-green-400">&#10003;</span> Solo-dev feasibility score</li>
                <li className="flex items-center gap-2"><span className="text-green-400">&#10003;</span> Weekly trend reports</li>
                <li className="flex items-center gap-2"><span className="text-green-400">&#10003;</span> Historical data + export</li>
              </ul>
              <button className="btn-primary w-full">Start Pro Trial</button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-slate-800/50">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Stop guessing. Start validating.</h2>
          <p className="text-slate-400 mb-8">Join thousands of indie hackers who validate before they build.</p>
          <Link to="/validate" className="btn-primary text-lg py-3 px-8">
            Validate My Idea Now &rarr;
          </Link>
        </div>
      </section>
    </div>
  )
}
