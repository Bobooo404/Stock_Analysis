import type { CompanyData } from "./api-client"

export interface MLAnalysis {
  company_id: string
  company_name: string
  overall_score: number
  recommendation: "Strong Buy" | "Buy" | "Hold" | "Sell" | "Strong Sell"
  sales_growth_3y: number
  sales_growth_5y: number
  profit_growth_3y: number
  profit_growth_5y: number
  roe_3y: number
  debt_to_equity: number
  current_ratio: number
  analysis_date: string
}

export interface ProsAndCons {
  company_id: string
  pros: string[]
  cons: string[]
}

class MLFinancialAnalyzer {
  analyzeCompany(companyData: CompanyData): { analysis: MLAnalysis; proscons: ProsAndCons } {
    // Simulate ML analysis with realistic financial metrics
    const salesGrowth3y = this.calculateGrowthRate()
    const salesGrowth5y = this.calculateGrowthRate()
    const profitGrowth3y = this.calculateGrowthRate()
    const profitGrowth5y = this.calculateGrowthRate()
    const roe3y = this.calculateROE()
    const debtToEquity = this.calculateDebtRatio()
    const currentRatio = this.calculateCurrentRatio()

    // Calculate overall score based on multiple factors
    const overallScore = this.calculateOverallScore({
      salesGrowth3y,
      salesGrowth5y,
      profitGrowth3y,
      profitGrowth5y,
      roe3y,
      debtToEquity,
      currentRatio,
    })

    const recommendation = this.getRecommendation(overallScore)

    const analysis: MLAnalysis = {
      company_id: companyData.id,
      company_name: companyData.name,
      overall_score: overallScore,
      recommendation,
      sales_growth_3y: salesGrowth3y,
      sales_growth_5y: salesGrowth5y,
      profit_growth_3y: profitGrowth3y,
      profit_growth_5y: profitGrowth5y,
      roe_3y: roe3y,
      debt_to_equity: debtToEquity,
      current_ratio: currentRatio,
      analysis_date: new Date().toISOString(),
    }

    const proscons = this.generateProsAndCons(companyData.id, analysis)

    return { analysis, proscons }
  }

  private calculateGrowthRate(): number {
    // Simulate realistic growth rates between -20% to 40%
    return Math.round((Math.random() * 60 - 20) * 100) / 100
  }

  private calculateROE(): number {
    // Simulate ROE between 5% to 25%
    return Math.round((Math.random() * 20 + 5) * 100) / 100
  }

  private calculateDebtRatio(): number {
    // Simulate debt-to-equity ratio between 0.1 to 2.0
    return Math.round((Math.random() * 1.9 + 0.1) * 100) / 100
  }

  private calculateCurrentRatio(): number {
    // Simulate current ratio between 0.8 to 3.0
    return Math.round((Math.random() * 2.2 + 0.8) * 100) / 100
  }

  private calculateOverallScore(metrics: {
    salesGrowth3y: number
    salesGrowth5y: number
    profitGrowth3y: number
    profitGrowth5y: number
    roe3y: number
    debtToEquity: number
    currentRatio: number
  }): number {
    let score = 50 // Base score

    // Sales growth impact
    score += metrics.salesGrowth3y > 10 ? 10 : metrics.salesGrowth3y > 0 ? 5 : -5
    score += metrics.salesGrowth5y > 8 ? 8 : metrics.salesGrowth5y > 0 ? 4 : -4

    // Profit growth impact
    score += metrics.profitGrowth3y > 15 ? 12 : metrics.profitGrowth3y > 0 ? 6 : -6
    score += metrics.profitGrowth5y > 12 ? 10 : metrics.profitGrowth5y > 0 ? 5 : -5

    // ROE impact
    score += metrics.roe3y > 15 ? 10 : metrics.roe3y > 10 ? 5 : -3

    // Debt impact (lower is better)
    score += metrics.debtToEquity < 0.5 ? 8 : metrics.debtToEquity < 1.0 ? 3 : -5

    // Current ratio impact
    score += metrics.currentRatio > 1.5 ? 5 : metrics.currentRatio > 1.0 ? 2 : -3

    return Math.max(0, Math.min(100, Math.round(score)))
  }

  private getRecommendation(score: number): MLAnalysis["recommendation"] {
    if (score >= 80) return "Strong Buy"
    if (score >= 65) return "Buy"
    if (score >= 45) return "Hold"
    if (score >= 30) return "Sell"
    return "Strong Sell"
  }

  private generateProsAndCons(companyId: string, analysis: MLAnalysis): ProsAndCons {
    const pros: string[] = []
    const cons: string[] = []

    // Generate pros based on positive metrics
    if (analysis.sales_growth_3y > 10) {
      pros.push(`Strong sales growth of ${analysis.sales_growth_3y}% over 3 years`)
    }
    if (analysis.profit_growth_3y > 15) {
      pros.push(`Excellent profit growth of ${analysis.profit_growth_3y}% over 3 years`)
    }
    if (analysis.roe_3y > 15) {
      pros.push(`High return on equity of ${analysis.roe_3y}%`)
    }
    if (analysis.debt_to_equity < 0.5) {
      pros.push(`Low debt-to-equity ratio of ${analysis.debt_to_equity}`)
    }
    if (analysis.current_ratio > 1.5) {
      pros.push(`Healthy current ratio of ${analysis.current_ratio}`)
    }

    // Generate cons based on negative metrics
    if (analysis.sales_growth_3y < 0) {
      cons.push(`Declining sales growth of ${analysis.sales_growth_3y}% over 3 years`)
    }
    if (analysis.profit_growth_3y < 0) {
      cons.push(`Negative profit growth of ${analysis.profit_growth_3y}% over 3 years`)
    }
    if (analysis.roe_3y < 10) {
      cons.push(`Low return on equity of ${analysis.roe_3y}%`)
    }
    if (analysis.debt_to_equity > 1.5) {
      cons.push(`High debt-to-equity ratio of ${analysis.debt_to_equity}`)
    }
    if (analysis.current_ratio < 1.0) {
      cons.push(`Poor liquidity with current ratio of ${analysis.current_ratio}`)
    }

    // Ensure we have at least some pros and cons
    if (pros.length === 0) {
      pros.push("Company maintains stable operations")
    }
    if (cons.length === 0) {
      cons.push("Market volatility may affect performance")
    }

    return { company_id: companyId, pros, cons }
  }
}

export const mlAnalyzer = new MLFinancialAnalyzer()
