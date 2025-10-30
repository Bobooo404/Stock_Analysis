"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Play, Square, Terminal, Activity, CheckCircle, AlertCircle } from "lucide-react"

interface AnalysisLog {
  id: string
  timestamp: string
  level: "info" | "success" | "warning" | "error"
  message: string
  companyId?: string
}

interface AnalysisStatus {
  isRunning: boolean
  currentCompany: string
  progress: number
  totalCompanies: number
  completedCompanies: number
  startTime?: string
  estimatedCompletion?: string
}

export function RealTimeAnalysis() {
  const [logs, setLogs] = useState<AnalysisLog[]>([])
  const [status, setStatus] = useState<AnalysisStatus>({
    isRunning: false,
    currentCompany: "",
    progress: 0,
    totalCompanies: 0,
    completedCompanies: 0,
  })
  const [autoScroll, setAutoScroll] = useState(true)
  const scrollAreaRef = useRef<HTMLDivElement>(null)
  const logIdCounter = useRef(0)

  // Simulate real-time analysis execution
  const simulateAnalysis = () => {
    const companies = ["TCS", "HDFCBANK", "INFY", "WIPRO", "SBILIFE", "RELIANCE", "BHARTIARTL", "ICICIBANK"]
    let currentIndex = 0

    setStatus({
      isRunning: true,
      currentCompany: companies[0],
      progress: 0,
      totalCompanies: companies.length,
      completedCompanies: 0,
      startTime: new Date().toISOString(),
    })

    addLog("info", "🚀 Starting ML Financial Analysis Pipeline...")
    addLog("info", `📊 Analyzing ${companies.length} companies...`)

    const analysisInterval = setInterval(() => {
      if (currentIndex >= companies.length) {
        clearInterval(analysisInterval)
        setStatus((prev) => ({
          ...prev,
          isRunning: false,
          progress: 100,
          completedCompanies: companies.length,
        }))
        addLog("success", "🎉 Analysis pipeline completed successfully!")
        addLog("info", `💾 Results saved to database`)
        return
      }

      const company = companies[currentIndex]
      const progress = ((currentIndex + 1) / companies.length) * 100

      // Simulate analysis steps for current company
      addLog("info", `🔄 Processing ${company}...`)

      setTimeout(() => addLog("info", `  📥 Fetching financial data for ${company}...`), 500)
      setTimeout(() => addLog("info", `  🤖 Performing ML analysis on ${company}...`), 1000)
      setTimeout(() => addLog("info", `  📝 Generating insights for ${company}...`), 1500)
      setTimeout(
        () =>
          addLog("success", `  ✅ Completed analysis for ${company} (Score: ${(Math.random() * 30 + 70).toFixed(1)})`),
        2000,
      )

      setStatus((prev) => ({
        ...prev,
        currentCompany: company,
        progress,
        completedCompanies: currentIndex + 1,
      }))

      currentIndex++
    }, 2500)

    return () => clearInterval(analysisInterval)
  }

  const addLog = (level: AnalysisLog["level"], message: string, companyId?: string) => {
    const newLog: AnalysisLog = {
      id: `log-${logIdCounter.current++}`,
      timestamp: new Date().toISOString(),
      level,
      message,
      companyId,
    }

    setLogs((prev) => [...prev, newLog])
  }

  const clearLogs = () => {
    setLogs([])
    logIdCounter.current = 0
  }

  const stopAnalysis = () => {
    setStatus((prev) => ({ ...prev, isRunning: false }))
    addLog("warning", "⏹️ Analysis stopped by user")
  }

  // Auto-scroll to bottom when new logs are added
  useEffect(() => {
    if (autoScroll && scrollAreaRef.current) {
      const scrollElement = scrollAreaRef.current.querySelector("[data-radix-scroll-area-viewport]")
      if (scrollElement) {
        scrollElement.scrollTop = scrollElement.scrollHeight
      }
    }
  }, [logs, autoScroll])

  const getLogIcon = (level: AnalysisLog["level"]) => {
    switch (level) {
      case "success":
        return <CheckCircle className="w-4 h-4 text-emerald-500" />
      case "warning":
        return <AlertCircle className="w-4 h-4 text-yellow-500" />
      case "error":
        return <AlertCircle className="w-4 h-4 text-red-500" />
      default:
        return <Activity className="w-4 h-4 text-blue-500" />
    }
  }

  const getLogColor = (level: AnalysisLog["level"]) => {
    switch (level) {
      case "success":
        return "text-emerald-600"
      case "warning":
        return "text-yellow-600"
      case "error":
        return "text-red-600"
      default:
        return "text-slate-600"
    }
  }

  return (
    <div className="space-y-6">
      {/* Analysis Control Panel */}
      <Card className="border-l-4 border-l-cyan-600">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Terminal className="w-5 h-5 text-cyan-600" />
            <span>Real-time ML Analysis Monitor</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <Button
                onClick={simulateAnalysis}
                disabled={status.isRunning}
                className="bg-cyan-600 hover:bg-cyan-700 text-white"
              >
                <Play className="w-4 h-4 mr-2" />
                Start Analysis
              </Button>

              <Button onClick={stopAnalysis} disabled={!status.isRunning} variant="outline">
                <Square className="w-4 h-4 mr-2" />
                Stop
              </Button>

              <Button onClick={clearLogs} variant="outline" size="sm">
                Clear Logs
              </Button>
            </div>

            <div className="flex items-center space-x-4">
              <Badge variant={status.isRunning ? "default" : "secondary"}>
                {status.isRunning ? "Running" : "Idle"}
              </Badge>

              <label className="flex items-center space-x-2 text-sm">
                <input
                  type="checkbox"
                  checked={autoScroll}
                  onChange={(e) => setAutoScroll(e.target.checked)}
                  className="rounded"
                />
                <span>Auto-scroll</span>
              </label>
            </div>
          </div>

          {/* Progress Section */}
          {status.isRunning && (
            <div className="mb-6 p-4 bg-slate-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-700">Processing: {status.currentCompany}</span>
                <span className="text-sm text-slate-500">
                  {status.completedCompanies} / {status.totalCompanies} companies
                </span>
              </div>
              <Progress value={status.progress} className="h-2" />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>{status.progress.toFixed(1)}% complete</span>
                {status.startTime && <span>Started: {new Date(status.startTime).toLocaleTimeString()}</span>}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Real-time Logs */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Activity className="w-5 h-5 text-slate-600" />
              <span>Analysis Logs</span>
            </div>
            <Badge variant="outline" className="text-xs">
              {logs.length} entries
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea ref={scrollAreaRef} className="h-96 w-full border rounded-lg bg-slate-900 text-slate-100 p-4">
            <div className="space-y-1 font-mono text-sm">
              {logs.length === 0 ? (
                <div className="text-slate-400 italic">No logs yet. Start an analysis to see real-time output...</div>
              ) : (
                logs.map((log) => (
                  <div key={log.id} className="flex items-start space-x-2 py-1">
                    <span className="text-slate-400 text-xs mt-0.5 w-20 flex-shrink-0">
                      {new Date(log.timestamp).toLocaleTimeString()}
                    </span>
                    <div className="flex items-center space-x-2 flex-1">
                      {getLogIcon(log.level)}
                      <span className={getLogColor(log.level)}>{log.message}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Analysis Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Activity className="w-5 h-5 text-blue-500" />
              <div>
                <div className="text-2xl font-bold text-slate-900">{status.completedCompanies}</div>
                <div className="text-sm text-slate-500">Companies Analyzed</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-emerald-500" />
              <div>
                <div className="text-2xl font-bold text-slate-900">
                  {logs.filter((log) => log.level === "success").length}
                </div>
                <div className="text-sm text-slate-500">Successful Operations</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Terminal className="w-5 h-5 text-slate-500" />
              <div>
                <div className="text-2xl font-bold text-slate-900">{logs.length}</div>
                <div className="text-sm text-slate-500">Total Log Entries</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
