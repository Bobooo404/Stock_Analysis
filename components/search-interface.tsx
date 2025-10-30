"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Search, ArrowRight } from "lucide-react"
import { useRouter } from "next/navigation"
import { COMPREHENSIVE_COMPANIES, getCompanyDetails } from "@/lib/mock-data"

export function SearchInterface() {
  const [searchQuery, setSearchQuery] = useState("")
  const [showDropdown, setShowDropdown] = useState(false)
  const [filteredCompanies, setFilteredCompanies] = useState(COMPREHENSIVE_COMPANIES)
  const router = useRouter()
  const searchRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (searchQuery.trim()) {
      const filtered = COMPREHENSIVE_COMPANIES.filter((company) => {
        const companyDetails = getCompanyDetails(company)
        return (
          company.toLowerCase().includes(searchQuery.toLowerCase()) ||
          companyDetails.name.toLowerCase().includes(searchQuery.toLowerCase())
        )
      })
      setFilteredCompanies(filtered.sort()) // Sort alphabetically
    } else {
      setFilteredCompanies(COMPREHENSIVE_COMPANIES.sort()) // Sort alphabetically
    }
  }, [searchQuery])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowDropdown(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/company/${searchQuery.trim().toUpperCase()}`)
      setShowDropdown(false)
    }
  }

  const handleCompanySelect = (companyId: string) => {
    setSearchQuery(companyId)
    setShowDropdown(false)
  }

  const handleNavigate = () => {
    if (searchQuery.trim()) {
      router.push(`/company/${searchQuery.trim().toUpperCase()}`)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setShowDropdown(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Search Bar with Dropdown */}
      <div ref={searchRef} className="relative mb-8">
        <form onSubmit={handleSearch}>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for a company"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setShowDropdown(true)}
              onKeyDown={handleKeyDown}
              className="w-full pl-12 pr-20 py-4 text-lg border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent shadow-sm"
            />
            <button
              type="button"
              onClick={handleNavigate}
              disabled={!searchQuery.trim()}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-purple-500 hover:bg-purple-600 disabled:bg-gray-300 text-white rounded-md transition-colors duration-200"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>

        {showDropdown && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto z-50">
            {filteredCompanies.length > 0 ? (
              filteredCompanies.slice(0, 50).map((company) => {
                return (
                  <button
                    key={company}
                    onClick={() => handleCompanySelect(company)}
                    className="w-full text-left px-4 py-3 hover:bg-gray-50 border-b border-gray-100 last:border-b-0 transition-colors duration-150"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-gray-800 font-medium">{company}</span>
                    </div>
                  </button>
                )
              })
            ) : (
              <div className="px-4 py-3 text-gray-500 text-center">No companies found</div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
