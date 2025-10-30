"use client"

import { useState, useEffect } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Line, LineChart, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Bar, BarChart } from "recharts"

interface ChartModalProps {
  companyId: string
  companyName: string
  onClose: () => void
}

// Mock financial data for charts
const generateMockChartData = (companyId: string) => {
  const basePrice = Math.floor(Math.random() * 2000) + 500
  const data = []

  for (let i = 0; i < 12; i++) {
    const month = new Date(2024, i, 1).toLocaleDateString("en-US", { month: "short" })
    const variation = (Math.random() - 0.5) * 200
    const price = Math.max(basePrice + variation, 100)
    const volume = Math.floor(Math.random() * 1000000) + 500000

    data.push({
      month,
      price: Math.round(price),
      volume,
      revenue: Math.floor(Math.random() * 5000) + 2000,
      profit: Math.floor(Math.random() * 1000) + 200,
    })
  }

  return data
}

export function ChartModal({ companyId, companyName, onClose }: ChartModalProps) {
  const [activeTab, setActiveTab] = useState<"price" | "volume" | "financials">("price")
  const [chartData, setChartData] = useState<any[]>([])

  useEffect(() => {
    setChartData(generateMockChartData(companyId))
  }, [companyId])

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{companyName}</h2>
            <p className="text-gray-600">Financial Charts & Analysis</p>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b">
          <button
            className={`px-6 py-3 font-medium ${
              activeTab === "price" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600 hover:text-gray-900"
            }`}
            onClick={() => setActiveTab("price")}
          >
            Stock Price
          </button>
          <button
            className={`px-6 py-3 font-medium ${
              activeTab === "volume" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600 hover:text-gray-900"
            }`}
            onClick={() => setActiveTab("volume")}
          >
            Trading Volume
          </button>
          <button
            className={`px-6 py-3 font-medium ${
              activeTab === "financials"
                ? "text-blue-600 border-b-2 border-blue-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
            onClick={() => setActiveTab("financials")}
          >
            Financial Performance
          </button>
        </div>

        {/* Chart Content */}
        <div className="p-6">
          <div className="h-96">
            {activeTab === "price" && (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`₹${value}`, "Stock Price"]} />
                  <Line
                    type="monotone"
                    dataKey="price"
                    stroke="#2563eb"
                    strokeWidth={2}
                    dot={{ fill: "#2563eb", strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}

            {activeTab === "volume" && (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => [value.toLocaleString(), "Volume"]} />
                  <Bar dataKey="volume" fill="#059669" />
                </BarChart>
              </ResponsiveContainer>
            )}

            {activeTab === "financials" && (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="revenue" stroke="#dc2626" strokeWidth={2} name="Revenue (Cr)" />
                  <Line type="monotone" dataKey="profit" stroke="#16a34a" strokeWidth={2} name="Profit (Cr)" />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* Chart Description */}
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            {activeTab === "price" && (
              <p className="text-sm text-gray-600">
                Stock price movement over the last 12 months showing trends and volatility patterns.
              </p>
            )}
            {activeTab === "volume" && (
              <p className="text-sm text-gray-600">
                Trading volume indicates market interest and liquidity for the stock.
              </p>
            )}
            {activeTab === "financials" && (
              <p className="text-sm text-gray-600">
                Revenue and profit trends showing the company's financial performance over time.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
