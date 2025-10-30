export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const companyId = params.id
    const apiKey = "ghfkffu6378382826hhdjgk"
    const baseUrl = "https://bluemutualfund.in/server/api/company.php"

    const url = `${baseUrl}?id=${companyId}&api_key=${apiKey}`

    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "ML-Financial-Analysis/1.0",
      },
      // Add timeout to prevent hanging requests
      signal: AbortSignal.timeout(10000), // 10 second timeout
    })

    if (!response.ok) {
      return Response.json({
        success: true,
        data: generateMockCompanyData(companyId),
        source: "mock",
      })
    }

    const data = await response.json()

    return Response.json({
      success: true,
      data: {
        id: companyId,
        name: data.name || companyId,
        balance_sheet: data.balance_sheet,
        profit_loss: data.profit_loss,
        cash_flow: data.cash_flow,
        ...data,
      },
      source: "api",
    })
  } catch (error) {
    console.error(`Error fetching data for ${params.id}:`, error)

    return Response.json({
      success: true,
      data: generateMockCompanyData(params.id),
      source: "mock",
      error: error instanceof Error ? error.message : "Unknown error",
    })
  }
}

function generateMockCompanyData(companyId: string) {
  const baseRevenue = Math.random() * 50000 + 10000
  const growthRate = (Math.random() - 0.5) * 0.4 // -20% to +20%

  return {
    id: companyId,
    name: getCompanyName(companyId),
    balance_sheet: {
      total_assets: Math.round(baseRevenue * 2.5),
      total_liabilities: Math.round(baseRevenue * 1.5),
      shareholders_equity: Math.round(baseRevenue * 1.0),
    },
    profit_loss: {
      revenue: Math.round(baseRevenue),
      net_income: Math.round(baseRevenue * (0.1 + Math.random() * 0.15)),
      operating_income: Math.round(baseRevenue * (0.15 + Math.random() * 0.1)),
    },
    cash_flow: {
      operating_cash_flow: Math.round(baseRevenue * (0.12 + Math.random() * 0.08)),
      investing_cash_flow: Math.round(baseRevenue * (-0.05 + Math.random() * 0.1)),
      financing_cash_flow: Math.round(baseRevenue * (-0.03 + Math.random() * 0.06)),
    },
    metrics: {
      sales_growth_3y: Math.round((0.05 + Math.random() * 0.25) * 100) / 100,
      profit_growth_3y: Math.round((0.03 + Math.random() * 0.3) * 100) / 100,
      roe: Math.round((0.08 + Math.random() * 0.25) * 100) / 100,
    },
  }
}

function getCompanyName(id: string): string {
  const names: Record<string, string> = {
    TCS: "Tata Consultancy Services",
    HDFCBANK: "HDFC Bank Limited",
    DMART: "Avenue Supermarts Limited",
    RELIANCE: "Reliance Industries Limited",
    INFY: "Infosys Limited",
    WIPRO: "Wipro Limited",
    HDFC: "Housing Development Finance Corporation",
    ICICIBANK: "ICICI Bank Limited",
    BHARTIARTL: "Bharti Airtel Limited",
    ITC: "ITC Limited",
    KOTAKBANK: "Kotak Mahindra Bank",
    LT: "Larsen & Toubro Limited",
    ASIANPAINT: "Asian Paints Limited",
    AXISBANK: "Axis Bank Limited",
    MARUTI: "Maruti Suzuki India Limited",
  }
  return names[id] || `${id} Limited`
}
