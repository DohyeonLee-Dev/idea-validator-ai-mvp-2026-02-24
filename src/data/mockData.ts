import { StartupIdea } from "../types"

export const mockIdeas: StartupIdea[] = [
  { id: "1", name: "AI Code Reviewer", description: "Automated code review powered by LLMs", url: "#", source: "hackernews", upvotes: 342, comments: 89, stars: 0, tags: ["ai", "devtools"], tractionScore: 520, domain: "DevTools", soloDevScore: 82 },
  { id: "2", name: "Subscription Tracker", description: "Find and cancel forgotten subscriptions", url: "#", source: "reddit", upvotes: 253, comments: 94, stars: 0, tags: ["fintech"], tractionScore: 441, domain: "Fintech", soloDevScore: 78 },
  { id: "3", name: "Recipe Simplifier", description: "Strip recipes to just ingredients and steps", url: "#", source: "reddit", upvotes: 156, comments: 43, stars: 0, tags: ["consumer"], tractionScore: 242, domain: "Consumer", soloDevScore: 71 },
]
