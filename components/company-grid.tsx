"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Minus, ExternalLink } from "lucide-react"
import { generateMockAnalysis, COMPREHENSIVE_COMPANIES } from "@/lib/mock-data"
import { apiClient, analyzeCompanyFinancials } from "@/lib/api-client"

interface Company {
  id: string
  company_name: string
  company_logo: string
  roe_percentage: number
  roce_percentage: number
  book_value: number
}

export function CompanyGrid() {
  const [companies, setCompanies] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchAndAnalyzeCompanies() {
      try {
        const companiesToAnalyze = COMPREHENSIVE_COMPANIES.slice(0, 12)
        const analysisResults = []

        for (const companyId of companiesToAnalyze) {
          try {
            const apiResponse = await apiClient.fetchCompanyData(companyId)
            if (apiResponse.success && apiResponse.data) {
              const analysis = analyzeCompanyFinancials(apiResponse.data)
              analysisResults.push({
                id: companyId,
                company_name: companyId, // Use ID as name for now
                roe_percentage: analysis.metrics.roe,
                roce_percentage: analysis.metrics.roce,
                book_value: analysis.metrics.bookValue,
                analysis: analysis,
              })
            } else {
              const mockAnalysis = generateMockAnalysis(companyId)
              analysisResults.push(mockAnalysis)
            }
          } catch (error) {
            console.error(`Error analyzing ${companyId}:`, error)
            const mockAnalysis = generateMockAnalysis(companyId)
            analysisResults.push(mockAnalysis)
          }
        }

        setCompanies(analysisResults)
      } catch (error) {
        console.error("Error fetching companies:", error)
        const mockCompanies = COMPREHENSIVE_COMPANIES.slice(0, 12).map(generateMockAnalysis)
        setCompanies(mockCompanies)
      } finally {
        setLoading(false)
      }
    }

    fetchAndAnalyzeCompanies()
  }, [])

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader className="pb-3">
              <div className="h-4 bg-slate-200 rounded w-3/4"></div>
              <div className="h-3 bg-slate-200 rounded w-1/2"></div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="h-3 bg-slate-200 rounded"></div>
                <div className="h-3 bg-slate-200 rounded w-2/3"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  const getPerformanceBadge = (roe: number) => {
    if (roe >= 20) return { label: "Excellent", variant: "default" as const, icon: TrendingUp }
    if (roe >= 15) return { label: "Good", variant: "secondary" as const, icon: TrendingUp }
    if (roe >= 10) return { label: "Average", variant: "outline" as const, icon: Minus }
    return { label: "Poor", variant: "destructive" as const, icon: TrendingDown }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {companies.map((company) => {
        const performance = getPerformanceBadge(company.roe_percentage || 0)
        const IconComponent = performance.icon

        return (
          <Link key={company.id} href={`/company/${company.id}`}>
            <Card className="hover:shadow-lg transition-all duration-200 hover:border-cyan-200 cursor-pointer group">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-sm font-semibold text-slate-900 group-hover:text-cyan-600 transition-colors line-clamp-2">
                      {company.company_name}
                    </CardTitle>
                    <p className="text-xs text-slate-500 mt-1">{company.id}</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-cyan-600 transition-colors" />
                </div>
              </CardHeader>

              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant={performance.variant} className="text-xs">
                    <IconComponent className="w-3 h-3 mr-1" />
                    {performance.label}
                  </Badge>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-500">ROE:</span>
                    <span className="font-medium text-slate-900">{company.roe_percentage?.toFixed(1) || "N/A"}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">ROCE:</span>
                    <span className="font-medium text-slate-900">{company.roce_percentage?.toFixed(1) || "N/A"}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Book Value:</span>
                    <span className="font-medium text-slate-900">₹{company.book_value || "N/A"}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        )
      })}
    </div>
  )
}
