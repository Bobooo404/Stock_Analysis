import { RealTimeAnalysis } from "@/components/real-time-analysis"
import { DashboardHeader } from "@/components/dashboard-header"

export default function AnalysisPage() {
  return (
    <div className="min-h-screen bg-white">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8">
          <h1 className="font-serif text-3xl font-bold text-slate-900 mb-4">Real-time ML Analysis Monitor</h1>
          <p className="text-lg text-slate-600 max-w-3xl">
            Monitor live execution of machine learning financial analysis pipeline. Watch as the system fetches data,
            performs analysis, and generates insights in real-time.
          </p>
        </div>

        <RealTimeAnalysis />
      </main>
    </div>
  )
}
