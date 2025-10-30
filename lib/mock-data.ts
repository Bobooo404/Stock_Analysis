export const COMPREHENSIVE_COMPANIES = [
  // From Excel screenshots - comprehensive list
  "AAPL",
  "ADANISOL",
  "ADANIENT",
  "ADANIGREEN",
  "ADANIPORTS",
  "ADANIPOWER",
  "AMBUJACEM",
  "APOLLOHOSP",
  "ASIAPAINT",
  "AXISBANK",
  "BAJAJ-AUTO",
  "BAJAJFINSV",
  "BAJAJHLDNG",
  "BAJFINANCE",
  "BANKBARODA",
  "BHARTIARTL",
  "BHEL",
  "BPCL",
  "BRITANNIA",
  "CANBK",
  "CHOLAFIN",
  "CIPLA",
  "COALINDIA",
  "DABUR",
  "DLF",
  "DMART",
  "DRREDDY",
  "EICHERMOT",
  "GAIL",
  "GODREJCP",
  "GRASIM",
  "HAL",
  "HAVELLS",
  "HCLTECH",
  "HDFCBANK",
  "HDFCLIFE",
  "HEROMOTOCO",
  "HINDALCO",
  "HINDUNILVR",
  "ICICIBANK",
  "ICICIPRULI",
  "INDIGO",
  "INDUSINDBK",
  "INFY",
  "IOC",
  "IRCTC",
  "ITC",
  "JINDALSTEL",
  "JSWENERGY",
  "JSWSTEEL",
  "KOTAKBANK",
  "LODHA",
  "LT",
  "LTI",
  "M&M",
  "MARUTI",
  "MOTHERSON",
  "NAUKRI",
  "NESTLEIND",
  "NHPC",
  "NTPC",
  "ONGC",
  "PFC",
  "PIDILITIND",
  "PNB",
  "POWERGRID",
  "RECLTD",
  "RELIANCE",
  "SBILIFE",
  "SBIN",
  "SHREECEM",
  "SHRIRAMFIN",
  "SIEMENS",
  "SUNPHARMA",
  "TATACONSM",
  "TATACONSUM",
  "TATAMOTORS",
  "TATAPOWER",
  "TATASTEEL",
  "TCS",
  "TECHM",
  "TITAN",
  "TORNTPHARM",
  "TRENT",
  "TVSMOTORS",
  "ULTRACEMCO",
  "UNIONBANK",
  "UNITDSPR",
  "VBL",
  "VEDL",
  "WIPRO",
  "ZOMATO",
  "ZYDUSLIFE",
]

const COMPANY_SPECIFIC_DATA: Record<
  string,
  {
    name: string
    sector: string
    description: string
    website: string
    metrics: {
      roe: number
      roce: number
      bookValue: number
      salesGrowth3Y: number
      profitGrowth3Y: number
      salesGrowth5Y: number
      profitGrowth5Y: number
      salesGrowth10Y: number
      profitGrowth10Y: number
      roeGrowth3Y: number
      roeGrowth5Y: number
      roeGrowth10Y: number
    }
    pros: string[]
    cons: string[]
  }
> = {
  AAPL: {
    name: "Apple Inc.",
    sector: "Technology",
    description:
      "Apple Inc. is an American multinational technology company that specializes in consumer electronics, software and online services. Apple is the world's largest technology company by revenue and the world's most valuable company.",
    website: "https://www.apple.com/",
    metrics: {
      roe: 26.4,
      roce: 29.2,
      bookValue: 3.85,
      salesGrowth3Y: 7.8,
      profitGrowth3Y: 5.9,
      salesGrowth5Y: 9.2,
      profitGrowth5Y: 8.7,
      salesGrowth10Y: 12.1,
      profitGrowth10Y: 11.8,
      roeGrowth3Y: 25.2,
      roeGrowth5Y: 24.8,
      roeGrowth10Y: 22.1,
    },
    pros: [
      "Strong brand loyalty and ecosystem integration",
      "Consistent innovation in consumer electronics",
      "Excellent profit margins and cash generation",
      "Dominant position in premium smartphone market",
    ],
    cons: [
      "High dependence on iPhone sales",
      "Premium pricing may limit market expansion",
      "Increasing competition in services segment",
      "Regulatory scrutiny in multiple markets",
    ],
  },
  TCS: {
    name: "Tata Consultancy Services",
    sector: "Information Technology",
    description:
      "TCS is an Indian multinational information technology services and consulting company headquartered in Mumbai. It is a subsidiary of the Tata Group and operates in 149 locations across 46 countries.",
    website: "https://www.tcs.com/",
    metrics: {
      roe: 42.1,
      roce: 45.8,
      bookValue: 67.2,
      salesGrowth3Y: 12.4,
      profitGrowth3Y: 14.2,
      salesGrowth5Y: 11.8,
      profitGrowth5Y: 13.6,
      salesGrowth10Y: 15.2,
      profitGrowth10Y: 16.8,
      roeGrowth3Y: 41.2,
      roeGrowth5Y: 39.8,
      roeGrowth10Y: 35.4,
    },
    pros: [
      "Leading position in global IT services market",
      "Strong digital transformation capabilities",
      "Excellent employee retention and training programs",
      "Consistent dividend payments and strong cash flows",
    ],
    cons: [
      "High dependence on US and European markets",
      "Increasing wage inflation pressures",
      "Competition from global and local IT service providers",
      "Currency fluctuation risks",
    ],
  },
  HDFCBANK: {
    name: "HDFC Bank Limited",
    sector: "Banking",
    description:
      "HDFC Bank Limited is an Indian banking and financial services company headquartered in Mumbai. It is India's largest private sector bank by assets and the world's 10th largest bank by market capitalization.",
    website: "https://www.hdfcbank.com/",
    metrics: {
      roe: 17.2,
      roce: 3.8,
      bookValue: 1847.3,
      salesGrowth3Y: 18.5,
      profitGrowth3Y: 16.8,
      salesGrowth5Y: 19.2,
      profitGrowth5Y: 18.4,
      salesGrowth10Y: 21.3,
      profitGrowth10Y: 20.1,
      roeGrowth3Y: 16.8,
      roeGrowth5Y: 17.4,
      roeGrowth10Y: 18.2,
    },
    pros: [
      "Strong asset quality with low NPAs",
      "Excellent digital banking infrastructure",
      "Consistent profitability and growth track record",
      "Strong retail and corporate banking franchise",
    ],
    cons: [
      "Exposure to economic cycles and credit risks",
      "Increasing competition from fintech companies",
      "Regulatory changes in banking sector",
      "Rising operational costs",
    ],
  },
  // Add more companies as needed
}

export function generateMockAnalysis(companyId: string) {
  // Check if we have specific data for this company
  if (COMPANY_SPECIFIC_DATA[companyId]) {
    const companyData = COMPANY_SPECIFIC_DATA[companyId]
    return {
      id: companyId,
      company_name: companyData.name,
      sector: companyData.sector,
      description: companyData.description,
      website: companyData.website,
      roe_percentage: companyData.metrics.roe,
      roce_percentage: companyData.metrics.roce,
      book_value: companyData.metrics.bookValue,
      analysis: {
        metrics: {
          roe: companyData.metrics.roe,
          roce: companyData.metrics.roce,
          bookValue: companyData.metrics.bookValue,
          salesGrowth3Y: companyData.metrics.salesGrowth3Y,
          profitGrowth3Y: companyData.metrics.profitGrowth3Y,
          salesGrowth5Y: companyData.metrics.salesGrowth5Y,
          profitGrowth5Y: companyData.metrics.profitGrowth5Y,
          salesGrowth10Y: companyData.metrics.salesGrowth10Y,
          profitGrowth10Y: companyData.metrics.profitGrowth10Y,
          roeGrowth3Y: companyData.metrics.roeGrowth3Y,
          roeGrowth5Y: companyData.metrics.roeGrowth5Y,
          roeGrowth10Y: companyData.metrics.roeGrowth10Y,
        },
        recommendation:
          companyData.metrics.roe >= 20
            ? "Strong Buy"
            : companyData.metrics.roe >= 15
              ? "Buy"
              : companyData.metrics.roe >= 12
                ? "Hold"
                : "Sell",
        score: Math.round(((companyData.metrics.roe + companyData.metrics.roce) / 2) * 10) / 10,
        pros: companyData.pros,
        cons: companyData.cons,
      },
    }
  }

  // Generate realistic financial metrics based on company type
  const isBank =
    companyId.includes("BANK") ||
    ["HDFC", "ICICI", "AXIS", "KOTAK", "SBI", "PNB", "CANBK", "UNIONBANK"].includes(companyId)
  const isTech = ["TCS", "INFY", "WIPRO", "HCLTECH", "TECHM", "LTI"].includes(companyId)
  const isPharm = ["SUNPHARMA", "DRREDDY", "CIPLA", "TORNTPHARM", "ZYDUSLIFE"].includes(companyId)
  const isAuto = ["MARUTI", "M&M", "TATAMOTORS", "BAJAJ-AUTO", "HEROMOTOCO", "TVSMOTORS", "EICHERMOT"].includes(
    companyId,
  )

  // Base metrics with realistic ranges
  let baseROE = Math.random() * 25 + 5 // 5-30%
  let baseROCE = Math.random() * 20 + 8 // 8-28%
  let baseBookValue = Math.random() * 2000 + 100 // ₹100-2100

  // Adjust based on sector
  if (isTech) {
    baseROE = Math.random() * 15 + 15 // 15-30% (tech companies typically higher)
    baseROCE = Math.random() * 12 + 18 // 18-30%
    baseBookValue = Math.random() * 1500 + 200 // ₹200-1700
  } else if (isBank) {
    baseROE = Math.random() * 10 + 12 // 12-22% (banks moderate ROE)
    baseROCE = Math.random() * 8 + 10 // 10-18%
    baseBookValue = Math.random() * 800 + 300 // ₹300-1100
  } else if (isPharm) {
    baseROE = Math.random() * 12 + 16 // 16-28% (pharma good margins)
    baseROCE = Math.random() * 10 + 15 // 15-25%
    baseBookValue = Math.random() * 1200 + 400 // ₹400-1600
  } else if (isAuto) {
    baseROE = Math.random() * 8 + 8 // 8-16% (auto cyclical)
    baseROCE = Math.random() * 6 + 12 // 12-18%
    baseBookValue = Math.random() * 3000 + 500 // ₹500-3500
  }

  // Add some premium companies
  const premiumCompanies = [
    "TCS",
    "RELIANCE",
    "HDFCBANK",
    "INFY",
    "HDFC",
    "ICICIBANK",
    "BHARTIARTL",
    "ITC",
    "MARUTI",
    "ASIANPAINT",
  ]
  if (premiumCompanies.includes(companyId)) {
    baseROE = Math.max(baseROE, 15) // Ensure minimum 15% ROE for premium companies
    baseROCE = Math.max(baseROCE, 12) // Ensure minimum 12% ROCE
  }

  return {
    id: companyId,
    company_name: companyId,
    roe_percentage: Math.round(baseROE * 10) / 10,
    roce_percentage: Math.round(baseROCE * 10) / 10,
    book_value: Math.round(baseBookValue),
    analysis: {
      metrics: {
        roe: Math.round(baseROE * 10) / 10,
        roce: Math.round(baseROCE * 10) / 10,
        bookValue: Math.round(baseBookValue),
      },
      recommendation: baseROE >= 18 ? "Strong Buy" : baseROE >= 15 ? "Buy" : baseROE >= 12 ? "Hold" : "Sell",
      score: Math.round(((baseROE + baseROCE) / 2) * 10) / 10,
    },
  }
}

export function getCompanyDetails(companyId: string) {
  if (COMPANY_SPECIFIC_DATA[companyId]) {
    return COMPANY_SPECIFIC_DATA[companyId]
  }

  // Return generic details for companies not in specific data
  return {
    name: companyId,
    sector: "Unknown",
    description: `${companyId} is a leading company in its sector with strong fundamentals and growth prospects. The company has demonstrated consistent performance and maintains a strong market position.`,
    website: `https://www.${companyId.toLowerCase()}.com/`,
  }
}
