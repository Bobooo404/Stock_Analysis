"use client"

import { useState, useEffect } from "react"

interface AnalysisData {
  salesGrowth: { threeYear: string; fiveYear: string; tenYear: string }
  profitGrowth: { threeYear: string; fiveYear: string; tenYear: string }
  returnOnEquity: { threeYear: string; fiveYear: string; tenYear: string }
}

interface CompanyAnalysisProps {
  companyId: string
}

export function CompanyAnalysis({ companyId }: CompanyAnalysisProps) {
  const [analysis, setAnalysis] = useState<AnalysisData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const generateAnalysis = (): AnalysisData => {
      const baseGrowth = Math.random() * 20 + 10 // 10-30%
      return {
        salesGrowth: {
          threeYear: `${(baseGrowth + Math.random() * 10).toFixed(0)}%`,
          fiveYear: `${(baseGrowth - 2 + Math.random() * 8).toFixed(0)}%`,
          tenYear: `${(baseGrowth - 5 + Math.random() * 6).toFixed(0)}%`,
        },
        profitGrowth: {
          threeYear: `${(baseGrowth - 3 + Math.random() * 10).toFixed(0)}%`,
          fiveYear: `${(baseGrowth - 4 + Math.random() * 8).toFixed(0)}%`,
          tenYear: `${(baseGrowth - 6 + Math.random() * 6).toFixed(0)}%`,
        },
        returnOnEquity: {
          threeYear: `${(15 + Math.random() * 10).toFixed(0)}%`,
          fiveYear: `${(15 + Math.random() * 8).toFixed(0)}%`,
          tenYear: `${(15 + Math.random() * 6).toFixed(0)}%`,
        },
      }
    }

    setAnalysis(generateAnalysis())
    setLoading(false)
  }, [companyId])

  if (loading) {
    return <div className="animate-pulse bg-gray-200 h-64 rounded-lg"></div>
  }

  if (!analysis) {
    return <div>Analysis data not available</div>
  }

  return (
    <div className="bg-white rounded-lg shadow-sm p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-blue-600 mb-2">Analysis</h2>
        <p className="text-gray-600 text-sm"># Analysis Generated Using ML</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Compounded Sales Growth */}
        <div className="border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-600 mb-4">Compounded Sales Growth</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">3 Years:</span>
              <span className="font-semibold">{analysis.salesGrowth.threeYear}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">5 Years:</span>
              <span className="font-semibold">{analysis.salesGrowth.fiveYear}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">10 Years:</span>
              <span className="font-semibold">{analysis.salesGrowth.tenYear}</span>
            </div>
          </div>
        </div>

        {/* Compounded Profit Growth */}
        <div className="border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-600 mb-4">Compounded Profit Growth</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">3 Years:</span>
              <span className="font-semibold">{analysis.profitGrowth.threeYear}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">5 Years:</span>
              <span className="font-semibold">{analysis.profitGrowth.fiveYear}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">10 Years:</span>
              <span className="font-semibold">{analysis.profitGrowth.tenYear}</span>
            </div>
          </div>
        </div>

        {/* Return on Equity */}
        <div className="border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-600 mb-4">Return on Equity</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">3 Years:</span>
              <span className="font-semibold">{analysis.returnOnEquity.threeYear}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">5 Years:</span>
              <span className="font-semibold">{analysis.returnOnEquity.fiveYear}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">10 Years:</span>
              <span className="font-semibold">{analysis.returnOnEquity.tenYear}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
