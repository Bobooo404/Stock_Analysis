import { Suspense } from "react"
import Link from "next/link"
import { CompanyProfile } from "@/components/company-profile"
import { CompanyAnalysis } from "@/components/company-analysis"
import { ProsConsAnalysis } from "@/components/pros-cons-analysis"
import { FinancialTables } from "@/components/financial-tables"

interface CompanyPageProps {
  params: {
    id: string
  }
}

export default function CompanyPage({ params }: CompanyPageProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb Navigation */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-3">
          <nav className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-blue-600 hover:underline">
              Home
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-600">Company Analysis</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="space-y-8">
          {/* Company Profile */}
          <Suspense fallback={<div className="animate-pulse bg-gray-200 h-64 rounded-lg"></div>}>
            <CompanyProfile companyId={params.id} />
          </Suspense>

          {/* Analysis Section */}
          <Suspense fallback={<div className="animate-pulse bg-gray-200 h-64 rounded-lg"></div>}>
            <CompanyAnalysis companyId={params.id} />
          </Suspense>

          {/* Pros and Cons */}
          <Suspense fallback={<div className="animate-pulse bg-gray-200 h-32 rounded-lg"></div>}>
            <ProsConsAnalysis companyId={params.id} />
          </Suspense>

          {/* Financial Tables */}
          <Suspense fallback={<div className="animate-pulse bg-gray-200 h-96 rounded-lg"></div>}>
            <FinancialTables companyId={params.id} />
          </Suspense>
        </div>
      </div>
    </div>
  )
}
