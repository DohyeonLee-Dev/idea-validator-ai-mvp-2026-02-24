export interface StartupIdea {
  id: string
  name: string
  description: string
  url: string
  source: "hackernews" | "github" | "reddit" | "producthunt" | "devto" | "lobsters"
  upvotes: number
  comments: number
  stars: number
  tags: string[]
  tractionScore: number
  domain: string
  soloDevScore: number
}

export interface ValidationResult {
  overallScore: number
  marketPotential: string
  feasibility: string
  competition: string
  suggestions: string[]
}

export interface TrendItem {
  rank: number
  name: string
  field: string
  score: number
  examples: string
}

export interface WeeklyReport {
  date: string
  totalIdeas: number
  topTrend: string
  topRecommendation: string
  topScore: number
}
