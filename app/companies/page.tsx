import { Suspense } from "react"
import { DashboardHeader } from "@/components/dashboard-header"
import { CompanyGrid } from "@/components/company-grid"
import { LoadingSpinner } from "@/components/loading-spinner"
import { Search, Filter, TrendingUp, TrendingDown, Minus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function CompaniesPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-serif text-3xl font-bold text-slate-900 mb-2">All Companies</h1>
          <p className="text-slate-600">Comprehensive financial analysis of all tracked companies</p>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-lg border border-slate-200 p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <Input placeholder="Search companies..." className="pl-10" />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>

              <div className="flex items-center gap-2 text-sm">
                <div className="flex items-center gap-1">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                  <span className="text-slate-600">Strong Buy</span>
                </div>
                <div className="flex items-center gap-1">
                  <TrendingUp className="w-4 h-4 text-blue-600" />
                  <span className="text-slate-600">Buy</span>
                </div>
                <div className="flex items-center gap-1">
                  <Minus className="w-4 h-4 text-yellow-600" />
                  <span className="text-slate-600">Hold</span>
                </div>
                <div className="flex items-center gap-1">
                  <TrendingDown className="w-4 h-4 text-red-600" />
                  <span className="text-slate-600">Sell</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Companies Grid */}
        <Suspense
          fallback={
            <div className="flex items-center justify-center py-12">
              <LoadingSpinner />
            </div>
          }
        >
          <CompanyGrid />
        </Suspense>
      </main>
    </div>
  )
}
