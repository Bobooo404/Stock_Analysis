"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, Brain, Target, AlertTriangle } from "lucide-react"

interface AnalysisStats {
  totalCompanies: number
  strongBuys: number
  avgScore: number
  analysisAccuracy: number
}

export function AnalysisOverview() {
  const [stats, setStats] = useState<AnalysisStats>({
    totalCompanies: 0,
    strongBuys: 0,
    avgScore: 0,
    analysisAccuracy: 0,
  })

  useEffect(() => {
    // Simulate fetching analysis overview stats
    // In real implementation, this would fetch from your database
    setStats({
      totalCompanies: 150,
      strongBuys: 23,
      avgScore: 72.5,
      analysisAccuracy: 87.3,
    })
  }, [])

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card className="border-l-4 border-l-cyan-600">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-slate-600">Companies Analyzed</CardTitle>
          <Brain className="h-4 w-4 text-cyan-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-slate-900">{stats.totalCompanies}</div>
          <p className="text-xs text-slate-500 mt-1">Active ML monitoring</p>
        </CardContent>
      </Card>

      <Card className="border-l-4 border-l-emerald-500">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-slate-600">Strong Buy Signals</CardTitle>
          <TrendingUp className="h-4 w-4 text-emerald-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-slate-900">{stats.strongBuys}</div>
          <p className="text-xs text-slate-500 mt-1">High confidence recommendations</p>
        </CardContent>
      </Card>

      <Card className="border-l-4 border-l-blue-500">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-slate-600">Average ML Score</CardTitle>
          <Target className="h-4 w-4 text-blue-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-slate-900">{stats.avgScore}%</div>
          <Progress value={stats.avgScore} className="mt-2" />
        </CardContent>
      </Card>

      <Card className="border-l-4 border-l-orange-500">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-slate-600">Model Accuracy</CardTitle>
          <AlertTriangle className="h-4 w-4 text-orange-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-slate-900">{stats.analysisAccuracy}%</div>
          <p className="text-xs text-slate-500 mt-1">Prediction reliability</p>
        </CardContent>
      </Card>
    </div>
  )
}
