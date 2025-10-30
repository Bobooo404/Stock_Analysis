"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Activity, TrendingUp, Clock } from "lucide-react"

interface LiveAnalysisData {
  lastUpdate: string
  activeAnalyses: number
  recentCompletions: string[]
  systemStatus: "active" | "idle" | "maintenance"
}

export function LiveAnalysisWidget() {
  const [data, setData] = useState<LiveAnalysisData>({
    lastUpdate: new Date().toISOString(),
    activeAnalyses: 0,
    recentCompletions: [],
    systemStatus: "idle",
  })

  useEffect(() => {
    // Simulate live data updates
    const interval = setInterval(() => {
      setData((prev) => ({
        ...prev,
        lastUpdate: new Date().toISOString(),
        activeAnalyses: Math.floor(Math.random() * 5),
        recentCompletions: ["TCS - Score: 87.5", "HDFCBANK - Score: 82.1", "INFY - Score: 79.3"].slice(
          0,
          Math.floor(Math.random() * 4),
        ),
        systemStatus: Math.random() > 0.8 ? "active" : "idle",
      }))
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-emerald-500"
      case "maintenance":
        return "bg-yellow-500"
      default:
        return "bg-slate-400"
    }
  }

  return (
    <Card className="border-l-4 border-l-cyan-600">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between text-base">
          <div className="flex items-center space-x-2">
            <Activity className="w-4 h-4 text-cyan-600" />
            <span>Live Analysis Status</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${getStatusColor(data.systemStatus)}`}></div>
            <Badge variant="outline" className="text-xs capitalize">
              {data.systemStatus}
            </Badge>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-500">Active Analyses:</span>
          <span className="font-semibold text-slate-900">{data.activeAnalyses}</span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-500">Last Update:</span>
          <div className="flex items-center space-x-1">
            <Clock className="w-3 h-3 text-slate-400" />
            <span className="font-mono text-xs text-slate-600">{new Date(data.lastUpdate).toLocaleTimeString()}</span>
          </div>
        </div>

        {data.recentCompletions.length > 0 && (
          <div>
            <div className="text-sm text-slate-500 mb-2">Recent Completions:</div>
            <div className="space-y-1">
              {data.recentCompletions.map((completion, index) => (
                <div key={index} className="flex items-center space-x-2 text-xs">
                  <TrendingUp className="w-3 h-3 text-emerald-500" />
                  <span className="text-slate-600">{completion}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
