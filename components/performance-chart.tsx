"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"
import { TrendingUp } from "lucide-react"

interface PerformanceChartProps {
  companyId: string
  metrics: any[]
}

export function PerformanceChart({ companyId, metrics }: PerformanceChartProps) {
  // Sample data for demonstration - in real app, this would come from your analysis
  const performanceData = [
    { period: "3Y", salesGrowth: 14, profitGrowth: 12, roe: 47 },
    { period: "5Y", salesGrowth: 10, profitGrowth: 8, roe: 44 },
    { period: "10Y", salesGrowth: 11, profitGrowth: 9, roe: 40 },
  ]

  const scoreData = [
    { metric: "Sales Growth", score: 85, benchmark: 75 },
    { metric: "Profit Growth", score: 78, benchmark: 70 },
    { metric: "ROE", score: 92, benchmark: 80 },
    { metric: "Financial Health", score: 88, benchmark: 75 },
  ]

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-cyan-600" />
            <span>Performance Trends</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="period" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                }}
              />
              <Line type="monotone" dataKey="salesGrowth" stroke="#0891b2" strokeWidth={3} name="Sales Growth (%)" />
              <Line type="monotone" dataKey="profitGrowth" stroke="#10b981" strokeWidth={3} name="Profit Growth (%)" />
              <Line type="monotone" dataKey="roe" stroke="#8b5cf6" strokeWidth={3} name="ROE (%)" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>ML Performance Scores vs Industry Benchmark</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={scoreData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="metric" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="benchmark" fill="#e2e8f0" name="Industry Benchmark" />
              <Bar dataKey="score" fill="#0891b2" name="Company Score" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
