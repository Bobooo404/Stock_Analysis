import Link from "next/link"
import { Button } from "@/components/ui/button"
import { TrendingUp, BarChart3, Brain, Activity } from "lucide-react"

export function DashboardHeader() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="container mx-auto px-4 py-4 max-w-7xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-cyan-600 rounded-lg">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-serif text-xl font-bold text-slate-900">ML Financial Analytics</h1>
              <p className="text-sm text-slate-500">Intelligent Investment Insights</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/" className="flex items-center space-x-2 text-slate-600 hover:text-cyan-600 transition-colors">
              <BarChart3 className="w-4 h-4" />
              <span className="font-medium">Dashboard</span>
            </Link>
            <Link
              href="/companies"
              className="flex items-center space-x-2 text-slate-600 hover:text-cyan-600 transition-colors"
            >
              <TrendingUp className="w-4 h-4" />
              <span className="font-medium">All Companies</span>
            </Link>
            {/* Added real-time analysis link */}
            <Link
              href="/analysis"
              className="flex items-center space-x-2 text-slate-600 hover:text-cyan-600 transition-colors"
            >
              <Activity className="w-4 h-4" />
              <span className="font-medium">Live Analysis</span>
            </Link>
          </nav>

          <Button className="bg-cyan-600 hover:bg-cyan-700 text-white">Run Analysis</Button>
        </div>
      </div>
    </header>
  )
}
