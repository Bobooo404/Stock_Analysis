import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Globe, TrendingUp } from "lucide-react"
import Link from "next/link"

interface Company {
  id: string
  company_name: string
  company_logo?: string
  website?: string
  about_company?: string
  nse_profile?: string
  bse_profile?: string
}

interface CompanyHeaderProps {
  company: Company
}

export function CompanyHeader({ company }: CompanyHeaderProps) {
  return (
    <div className="bg-gradient-to-r from-slate-50 to-cyan-50 rounded-lg p-8 border border-slate-200">
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-4">
          {company.company_logo && (
            <img
              src={company.company_logo || "/placeholder.svg"}
              alt={`${company.company_name} logo`}
              className="w-16 h-16 rounded-lg object-cover border border-slate-200"
            />
          )}

          <div>
            <div className="flex items-center space-x-3 mb-2">
              <h1 className="font-serif text-3xl font-bold text-slate-900">{company.company_name}</h1>
              <Badge variant="outline" className="text-xs">
                {company.id}
              </Badge>
            </div>

            {company.about_company && (
              <p className="text-slate-600 max-w-3xl leading-relaxed">
                {company.about_company.length > 200
                  ? `${company.about_company.substring(0, 200)}...`
                  : company.about_company}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {company.website && (
            <Link href={company.website} target="_blank">
              <Button variant="outline" size="sm">
                <Globe className="w-4 h-4 mr-2" />
                Website
              </Button>
            </Link>
          )}

          {company.nse_profile && (
            <Link href={company.nse_profile} target="_blank">
              <Button variant="outline" size="sm">
                <TrendingUp className="w-4 h-4 mr-2" />
                NSE
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
