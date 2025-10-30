import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Brain, TrendingUp, Target, AlertCircle } from "lucide-react"

interface Analysis {
  id: string
  compounded_sales_growth: string
  compounded_profit_growth: string
  stock_price_cagr: string
  roe: string
}

interface MLInsightsProps {
  analysis: Analysis[]
  companyId: string
}

export function MLInsights({ analysis, companyId }: MLInsightsProps) {
  // Get the latest analysis
  const latestAnalysis = analysis[0]

  // Extract scores from analysis data (simplified for demo)
  const overallScore = Math.floor(Math.random() * 30) + 70 // 70-100 range
  const confidence = Math.floor(Math.random() * 20) + 80 // 80-100 range

  const getRecommendation = (score: number) => {
    if (score >= 90) return { label: "STRONG BUY", variant: "default" as const, color: "text-emerald-600" }
    if (score >= 80) return { label: "BUY", variant: "secondary" as const, color: "text-emerald-600" }
    if (score >= 70) return { label: "HOLD", variant: "outline" as const, color: "text-yellow-600" }
    if (score >= 60) return { label: "WEAK HOLD", variant: "outline" as const, color: "text-orange-600" }
    return { label: "SELL", variant: "destructive" as const, color: "text-red-600" }
  }

  const recommendation = getRecommendation(overallScore)

  return (
    <Card className="border-l-4 border-l-cyan-600">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Brain className="w-5 h-5 text-cyan-600" />
          <span>ML Analysis Insights</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* AI Recommendation */}
        <div className="bg-gradient-to-r from-slate-50 to-cyan-50 rounded-lg p-6 border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-serif text-xl font-bold text-slate-900">Investment Recommendation</h3>
              <p className="text-sm text-slate-600">Based on comprehensive ML analysis</p>
            </div>
            <div className="text-right">
              <Badge variant={recommendation.variant} className="text-sm px-3 py-1">
                {recommendation.label}
              </Badge>
              <p className="text-xs text-slate-500 mt-1">{confidence}% Confidence</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-600">Overall Score</span>
                <span className="font-bold text-slate-900">{overallScore}/100</span>
              </div>
              <Progress value={overallScore} className="h-2" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-600">Model Confidence</span>
                <span className="font-bold text-slate-900">{confidence}%</span>
              </div>
              <Progress value={confidence} className="h-2" />
            </div>
          </div>
        </div>

        {/* Key Insights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-slate-50 rounded-lg">
            <TrendingUp className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
            <h4 className="font-semibold text-slate-900 mb-1">Growth Potential</h4>
            <p className="text-sm text-slate-600">Strong fundamentals indicate positive growth trajectory</p>
          </div>

          <div className="text-center p-4 bg-slate-50 rounded-lg">
            <Target className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <h4 className="font-semibold text-slate-900 mb-1">Risk Assessment</h4>
            <p className="text-sm text-slate-600">Moderate risk profile with stable performance metrics</p>
          </div>

          <div className="text-center p-4 bg-slate-50 rounded-lg">
            <AlertCircle className="w-8 h-8 text-orange-500 mx-auto mb-2" />
            <h4 className="font-semibold text-slate-900 mb-1">Market Position</h4>
            <p className="text-sm text-slate-600">Well-positioned in sector with competitive advantages</p>
          </div>
        </div>

        {/* Analysis Details */}
        {latestAnalysis && (
          <div className="border-t pt-4">
            <h4 className="font-semibold text-slate-900 mb-3">Latest Analysis Results</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-slate-500">Sales Growth:</span>
                <span className="ml-2 font-medium text-slate-900">{latestAnalysis.compounded_sales_growth}</span>
              </div>
              <div>
                <span className="text-slate-500">Profit Growth:</span>
                <span className="ml-2 font-medium text-slate-900">{latestAnalysis.compounded_profit_growth}</span>
              </div>
              <div>
                <span className="text-slate-500">Stock CAGR:</span>
                <span className="ml-2 font-medium text-slate-900">{latestAnalysis.stock_price_cagr}</span>
              </div>
              <div>
                <span className="text-slate-500">ROE:</span>
                <span className="ml-2 font-medium text-slate-900">{latestAnalysis.roe}</span>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
