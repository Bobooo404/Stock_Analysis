import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, DollarSign, Percent, Building } from "lucide-react"

interface Company {
  id: string
  company_name: string
  face_value: number
  book_value: number
  roce_percentage: number
  roe_percentage: number
}

interface FinancialMetricsProps {
  company: Company
}

export function FinancialMetrics({ company }: FinancialMetricsProps) {
  const metrics = [
    {
      label: "Return on Equity (ROE)",
      value: `${company.roe_percentage?.toFixed(1) || "N/A"}%`,
      icon: Percent,
      trend: company.roe_percentage >= 15 ? "up" : company.roe_percentage >= 10 ? "neutral" : "down",
      description: "Measures profitability relative to shareholders' equity",
    },
    {
      label: "Return on Capital Employed (ROCE)",
      value: `${company.roce_percentage?.toFixed(1) || "N/A"}%`,
      icon: TrendingUp,
      trend: company.roce_percentage >= 20 ? "up" : company.roce_percentage >= 15 ? "neutral" : "down",
      description: "Indicates efficiency in generating profits from capital",
    },
    {
      label: "Book Value per Share",
      value: `₹${company.book_value || "N/A"}`,
      icon: DollarSign,
      trend: company.book_value >= 500 ? "up" : company.book_value >= 200 ? "neutral" : "down",
      description: "Net worth of company per share",
    },
    {
      label: "Face Value",
      value: `₹${company.face_value || "N/A"}`,
      icon: Building,
      trend: "neutral",
      description: "Nominal value of the share",
    },
  ]

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "up":
        return "text-emerald-600"
      case "down":
        return "text-red-600"
      default:
        return "text-slate-600"
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return TrendingUp
      case "down":
        return TrendingDown
      default:
        return () => null
    }
  }

  const getPerformanceBadge = (label: string, value: number | undefined) => {
    if (label.includes("ROE")) {
      if (!value) return { label: "N/A", variant: "outline" as const }
      if (value >= 20) return { label: "Excellent", variant: "default" as const }
      if (value >= 15) return { label: "Good", variant: "secondary" as const }
      if (value >= 10) return { label: "Average", variant: "outline" as const }
      return { label: "Poor", variant: "destructive" as const }
    }

    if (label.includes("ROCE")) {
      if (!value) return { label: "N/A", variant: "outline" as const }
      if (value >= 25) return { label: "Excellent", variant: "default" as const }
      if (value >= 20) return { label: "Good", variant: "secondary" as const }
      if (value >= 15) return { label: "Average", variant: "outline" as const }
      return { label: "Poor", variant: "destructive" as const }
    }

    return { label: "Standard", variant: "outline" as const }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <DollarSign className="w-5 h-5 text-cyan-600" />
          <span>Key Financial Metrics</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {metrics.map((metric, index) => {
            const IconComponent = metric.icon
            const TrendIcon = getTrendIcon(metric.trend)
            const badge = getPerformanceBadge(
              metric.label,
              metric.label.includes("ROE")
                ? company.roe_percentage
                : metric.label.includes("ROCE")
                  ? company.roce_percentage
                  : undefined,
            )

            return (
              <div
                key={index}
                className="p-4 border border-slate-200 rounded-lg hover:border-cyan-200 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <IconComponent className="w-5 h-5 text-slate-600" />
                    <h3 className="font-semibold text-slate-900 text-sm">{metric.label}</h3>
                  </div>
                  {TrendIcon && <TrendIcon className={`w-4 h-4 ${getTrendColor(metric.trend)}`} />}
                </div>

                <div className="mb-3">
                  <div className="text-2xl font-bold text-slate-900 mb-1">{metric.value}</div>
                  <Badge variant={badge.variant} className="text-xs">
                    {badge.label}
                  </Badge>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed">{metric.description}</p>
              </div>
            )
          })}
        </div>

        {/* Additional Financial Health Indicators */}
        <div className="mt-6 pt-6 border-t border-slate-200">
          <h4 className="font-semibold text-slate-900 mb-4">Financial Health Summary</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-3 bg-slate-50 rounded-lg">
              <div className="text-lg font-bold text-emerald-600">
                {company.roe_percentage && company.roe_percentage >= 15 ? "Strong" : "Moderate"}
              </div>
              <div className="text-xs text-slate-600">Profitability</div>
            </div>
            <div className="text-center p-3 bg-slate-50 rounded-lg">
              <div className="text-lg font-bold text-blue-600">
                {company.roce_percentage && company.roce_percentage >= 20 ? "Efficient" : "Average"}
              </div>
              <div className="text-xs text-slate-600">Capital Usage</div>
            </div>
            <div className="text-center p-3 bg-slate-50 rounded-lg">
              <div className="text-lg font-bold text-purple-600">
                {company.book_value && company.book_value >= 500 ? "High" : "Standard"}
              </div>
              <div className="text-xs text-slate-600">Asset Value</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
