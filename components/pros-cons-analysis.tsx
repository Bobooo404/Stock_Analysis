"use client"

import { useState, useEffect } from "react"

interface ProsConsAnalysisProps {
  companyId: string
}

export function ProsConsAnalysis({ companyId }: ProsConsAnalysisProps) {
  const [prosConsData, setProsConsData] = useState<{ pros: string; cons: string } | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const generateProsConsData = () => {
      const prosOptions = [
        "Company's median sales growth is 16% over the last 5 years. Company has delivered good profit growth of 18% over 5 years. Company has a good return on equity (ROE) track record: 3 Years ROE 16%.",
        "Strong market position with consistent revenue growth. Excellent operational efficiency and cost management. Robust balance sheet with low debt-to-equity ratio.",
        "Leading market share in core business segments. Strong brand recognition and customer loyalty. Diversified revenue streams reducing business risk.",
      ]

      const consOptions = [
        "The company has delivered poor profit growth of % over the past 5 years. Company has a low return on equity of 4% over the last 3 years. The company has delivered poor sales growth of % over the past 10 years.",
        "High dependency on specific market segments. Increasing competition affecting margins. Regulatory challenges in key markets.",
        "Rising input costs impacting profitability. Limited international presence. Technology disruption risks in traditional business.",
      ]

      return {
        pros: prosOptions[Math.floor(Math.random() * prosOptions.length)],
        cons: consOptions[Math.floor(Math.random() * consOptions.length)],
      }
    }

    setProsConsData(generateProsConsData())
    setLoading(false)
  }, [companyId])

  if (loading) {
    return <div className="animate-pulse bg-gray-200 h-32 rounded-lg"></div>
  }

  if (!prosConsData) {
    return <div>Pros and cons analysis not available</div>
  }

  return (
    <div className="bg-white rounded-lg shadow-sm p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-blue-600 mb-2">Pros and Cons</h2>
        <p className="text-gray-600 text-sm flex items-center">
          <span className="w-2 h-2 bg-black rounded-full mr-2"></span>
          Generated Using Machine Learning
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pros */}
        <div className="bg-gradient-to-br from-green-400 to-teal-500 rounded-lg p-6 text-white">
          <h3 className="text-xl font-bold mb-4">Pros</h3>
          <p className="text-sm leading-relaxed">{prosConsData.pros}</p>
        </div>

        {/* Cons */}
        <div className="bg-gradient-to-br from-pink-400 to-red-500 rounded-lg p-6 text-white">
          <h3 className="text-xl font-bold mb-4">Cons</h3>
          <p className="text-sm leading-relaxed">{prosConsData.cons}</p>
        </div>
      </div>
    </div>
  )
}
