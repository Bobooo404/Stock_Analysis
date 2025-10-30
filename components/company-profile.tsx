"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ChartModal } from "@/components/chart-modal"
import { getCompanyDetails } from "@/lib/mock-data"

interface CompanyInfo {
  name: string
  description: string
  website: string
  symbol: string
  sector?: string
}

interface CompanyProfileProps {
  companyId: string
}

function getCompanyLogoUrl(companyId: string): string {
  const logoUrls: Record<string, string> = {
    AAPL: "https://logos-world.net/wp-content/uploads/2020/04/Apple-Logo.png",
    HDFCBANK: "https://logos-world.net/wp-content/uploads/2021/02/HDFC-Bank-Logo.png",
    TCS: "https://logos-world.net/wp-content/uploads/2020/09/Tata-Consultancy-Services-TCS-Logo.png",
    INFY: "https://logos-world.net/wp-content/uploads/2020/06/Infosys-Logo.png",
    RELIANCE: "https://logos-world.net/wp-content/uploads/2021/02/Reliance-Industries-Logo.png",
    WIPRO: "https://logos-world.net/wp-content/uploads/2020/06/Wipro-Logo.png",
    ITC: "https://logos-world.net/wp-content/uploads/2021/02/ITC-Logo.png",
    BHARTIARTL: "https://logos-world.net/wp-content/uploads/2021/02/Bharti-Airtel-Logo.png",
    ICICIBANK: "https://logos-world.net/wp-content/uploads/2021/02/ICICI-Bank-Logo.png",
    SBIN: "https://logos-world.net/wp-content/uploads/2021/02/State-Bank-of-India-SBI-Logo.png",
    LT: "https://logos-world.net/wp-content/uploads/2021/02/Larsen-Toubro-Logo.png",
    MARUTI: "https://logos-world.net/wp-content/uploads/2021/02/Maruti-Suzuki-Logo.png",
    AXISBANK: "https://logos-world.net/wp-content/uploads/2021/02/Axis-Bank-Logo.png",
    KOTAKBANK: "https://logos-world.net/wp-content/uploads/2021/02/Kotak-Mahindra-Bank-Logo.png",
    HCLTECH: "https://logos-world.net/wp-content/uploads/2020/06/HCL-Technologies-Logo.png",
    TECHM: "https://logos-world.net/wp-content/uploads/2020/06/Tech-Mahindra-Logo.png",
    SUNPHARMA: "https://logos-world.net/wp-content/uploads/2021/02/Sun-Pharmaceutical-Logo.png",
    DRREDDY: "https://logos-world.net/wp-content/uploads/2021/02/Dr-Reddys-Laboratories-Logo.png",
    CIPLA: "https://logos-world.net/wp-content/uploads/2021/02/Cipla-Logo.png",
    TATAMOTORS: "https://logos-world.net/wp-content/uploads/2021/02/Tata-Motors-Logo.png",
    BAJAJ: "https://logos-world.net/wp-content/uploads/2021/02/Bajaj-Auto-Logo.png",
    HEROMOTOCO: "https://logos-world.net/wp-content/uploads/2021/02/Hero-MotoCorp-Logo.png",
  }

  return (
    logoUrls[companyId] ||
    `/placeholder.svg?height=96&width=96&query=${encodeURIComponent(companyId + " company logo")}`
  )
}

export function CompanyProfile({ companyId }: CompanyProfileProps) {
  const [company, setCompany] = useState<CompanyInfo | null>(null)
  const [loading, setLoading] = useState(true)
  const [showChart, setShowChart] = useState(false)

  useEffect(() => {
    setTimeout(() => {
      const companyDetails = getCompanyDetails(companyId)
      const companyInfo: CompanyInfo = {
        name: companyDetails.name,
        description: companyDetails.description,
        website: companyDetails.website,
        symbol: companyId,
        sector: companyDetails.sector,
      }
      setCompany(companyInfo)
      setLoading(false)
    }, 500)
  }, [companyId])

  if (loading) {
    return <div className="animate-pulse bg-gray-200 h-64 rounded-lg"></div>
  }

  if (!company) {
    return <div>Company information not available</div>
  }

  return (
    <>
      <div className="bg-white rounded-lg shadow-sm p-8">
        <div className="flex items-start space-x-6">
          {/* Company Logo */}
          <div className="flex-shrink-0">
            <img
              src={getCompanyLogoUrl(companyId) || "/placeholder.svg"}
              alt={`${company.name} logo`}
              className="w-24 h-24 rounded-full object-contain bg-white border border-gray-200 p-2"
              onError={(e) => {
                // Fallback to text logo if image fails to load
                const target = e.target as HTMLImageElement
                target.style.display = "none"
                const fallback = target.nextElementSibling as HTMLElement
                if (fallback) fallback.style.display = "flex"
              }}
            />
            <div className="w-24 h-24 bg-teal-500 rounded-full flex items-center justify-center text-white font-bold text-xs hidden">
              COMPANY
              <br />
              LOGO
            </div>
          </div>

          {/* Company Information */}
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-4">
              <h1 className="text-3xl font-bold text-gray-900">{company.name}</h1>
              {company.sector && company.sector !== "Unknown" && (
                <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                  {company.sector}
                </span>
              )}
            </div>
            <p className="text-gray-600 leading-relaxed mb-6">{company.description}</p>

            <div className="space-y-3">
              <div>
                <span className="font-semibold text-gray-700">Website: </span>
                <a
                  href={company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  {company.website}
                </a>
              </div>

              <div className="flex items-center space-x-4">
                <span className="font-semibold text-gray-700">Chart: </span>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-blue-600 border-blue-600 hover:bg-blue-50 bg-transparent"
                  onClick={() => setShowChart(true)}
                >
                  Launch Chart
                </Button>
              </div>

              <div>
                <span className="font-semibold text-gray-700">Symbol: </span>
                <span className="text-gray-900">{company.symbol}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showChart && <ChartModal companyId={companyId} companyName={company.name} onClose={() => setShowChart(false)} />}
    </>
  )
}
