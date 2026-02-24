import React from "react"
import ReactDOM from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import App from "./App"
import "./index.css"

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter basename="/idea-validator-ai-mvp-2026-02-24">
      <App />
    </BrowserRouter>
  </React.StrictMode>
)
