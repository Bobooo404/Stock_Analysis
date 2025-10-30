"use client"

import { useState, useEffect } from "react"

interface FinancialData {
  balanceSheet: Array<{
    year: string
    equityCapital: number
    reserves: number
    borrowings: number
    otherLiabilities: number
    totalLiabilities: number
    fixedAssets: number
    cwip: number
    investments: number
    otherAssets: number
    totalAssets: number
  }>
  profitLoss: Array<{
    year: string
    sales: number
    expenses: number
    operatingProfit: number
    opm: string
    otherIncome: number
    interest: number
    depreciation: number
    profitBeforeTax: number
    tax: string
    netProfit: number
    eps: number
    dividend: number
  }>
  cashFlow: Array<{
    year: string
    operating: number
    investing: number
    financing: number
    netIncrease: number
  }>
}

interface FinancialTablesProps {
  companyId: string
}

export function FinancialTables({ companyId }: FinancialTablesProps) {
  const [data, setData] = useState<FinancialData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const generateFinancialData = (): FinancialData => {
      const years = [
        "Mar 2024",
        "Mar 2023",
        "Mar 2022",
        "Mar 2021",
        "Mar 2020",
        "Mar 2019",
        "Mar 2018",
        "Mar 2017",
        "Mar 2016",
        "Mar 2015",
        "Mar 2014",
        "Mar 2013",
      ]

      return {
        balanceSheet: years.map((year, index) => {
          const baseValue = 400000 + index * 50000 + Math.random() * 100000
          return {
            year,
            equityCapital: Math.round(baseValue * 0.001),
            reserves: Math.round(baseValue * 0.9),
            borrowings: Math.round(baseValue * 0.8),
            otherLiabilities: Math.round(baseValue * 0.1),
            totalLiabilities: Math.round(baseValue),
            fixedAssets: Math.round(baseValue * 0.02),
            cwip: 0,
            investments: Math.round(baseValue * 0.3),
            otherAssets: Math.round(baseValue * 0.7),
            totalAssets: Math.round(baseValue),
          }
        }),
        profitLoss: years.map((year, index) => {
          const baseSales = 30000 + index * 5000 + Math.random() * 10000
          const expenses = baseSales * 0.6
          const operatingProfit = baseSales - expenses
          return {
            year,
            sales: Math.round(baseSales),
            expenses: Math.round(expenses),
            operatingProfit: Math.round(operatingProfit),
            opm: `${Math.round((operatingProfit / baseSales) * 100)}`,
            otherIncome: Math.round(baseSales * 0.02),
            interest: Math.round(baseSales * 0.15),
            depreciation: Math.round(baseSales * 0.02),
            profitBeforeTax: Math.round(operatingProfit * 0.8),
            tax: `${Math.round(30 + Math.random() * 10)}`,
            netProfit: Math.round(operatingProfit * 0.6),
            eps: Math.round(10 + index * 2 + Math.random() * 10),
            dividend: Math.round(15 + Math.random() * 5),
          }
        }),
        cashFlow: years.map((year, index) => {
          const operating = -50000 + Math.random() * 100000
          const investing = -3000 + Math.random() * 2000
          const financing = 5000 + Math.random() * 40000
          return {
            year,
            operating: Math.round(operating),
            investing: Math.round(investing),
            financing: Math.round(financing),
            netIncrease: Math.round(operating + investing + financing),
          }
        }),
      }
    }

    setData(generateFinancialData())
    setLoading(false)
  }, [companyId])

  if (loading) {
    return <div className="animate-pulse bg-gray-200 h-96 rounded-lg"></div>
  }

  if (!data) {
    return <div>Financial data not available</div>
  }

  return (
    <div className="space-y-8">
      {/* Balance Sheet */}
      <div className="bg-white rounded-lg shadow-sm p-8">
        <h2 className="text-2xl font-bold text-blue-600 mb-2">Balance Sheet</h2>
        <p className="text-gray-600 text-sm mb-6">Consolidated Financial Reports. All Figures in INR Crores</p>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left p-3 font-semibold">Year</th>
                <th className="text-right p-3 font-semibold">Equity Capital</th>
                <th className="text-right p-3 font-semibold">Reserves</th>
                <th className="text-right p-3 font-semibold">Borrowings</th>
                <th className="text-right p-3 font-semibold">Other Liabilities</th>
                <th className="text-right p-3 font-semibold">Total Liabilities</th>
                <th className="text-right p-3 font-semibold">Fixed Assets</th>
                <th className="text-right p-3 font-semibold">CWIP</th>
                <th className="text-right p-3 font-semibold">Investments</th>
                <th className="text-right p-3 font-semibold">Other Assets</th>
                <th className="text-right p-3 font-semibold">Total Assets</th>
              </tr>
            </thead>
            <tbody>
              {data.balanceSheet.map((row, index) => (
                <tr key={index} className="border-b hover:bg-gray-50">
                  <td className="p-3 font-medium">{row.year}</td>
                  <td className="p-3 text-right">{row.equityCapital.toFixed(1)}</td>
                  <td className="p-3 text-right">{row.reserves.toLocaleString()}</td>
                  <td className="p-3 text-right">{row.borrowings.toLocaleString()}</td>
                  <td className="p-3 text-right">{row.otherLiabilities.toLocaleString()}</td>
                  <td className="p-3 text-right">{row.totalLiabilities.toLocaleString()}</td>
                  <td className="p-3 text-right">{row.fixedAssets}</td>
                  <td className="p-3 text-right">{row.cwip}</td>
                  <td className="p-3 text-right">{row.investments.toLocaleString()}</td>
                  <td className="p-3 text-right">{row.otherAssets.toLocaleString()}</td>
                  <td className="p-3 text-right">{row.totalAssets.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-gray-500 text-xs mt-4">Scroll horizontally for a detailed view.</p>
      </div>

      {/* Profit and Loss */}
      <div className="bg-white rounded-lg shadow-sm p-8">
        <h2 className="text-2xl font-bold text-blue-600 mb-2">Profit and Loss</h2>
        <p className="text-gray-600 text-sm mb-6">Consolidated Financial Reports. All Figures in INR Crores</p>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left p-3 font-semibold">Year</th>
                <th className="text-right p-3 font-semibold">Sales</th>
                <th className="text-right p-3 font-semibold">Expenses</th>
                <th className="text-right p-3 font-semibold">Operating Profit</th>
                <th className="text-right p-3 font-semibold">OPM (%)</th>
                <th className="text-right p-3 font-semibold">Other Income</th>
                <th className="text-right p-3 font-semibold">Interest</th>
                <th className="text-right p-3 font-semibold">Depreciation</th>
                <th className="text-right p-3 font-semibold">Profit Before Tax</th>
                <th className="text-right p-3 font-semibold">Tax (%)</th>
                <th className="text-right p-3 font-semibold">Net Profit</th>
                <th className="text-right p-3 font-semibold">EPS</th>
                <th className="text-right p-3 font-semibold">Dividend</th>
              </tr>
            </thead>
            <tbody>
              {data.profitLoss.map((row, index) => (
                <tr key={index} className="border-b hover:bg-gray-50">
                  <td className="p-3 font-medium">{row.year}</td>
                  <td className="p-3 text-right">{row.sales.toLocaleString()}</td>
                  <td className="p-3 text-right">{row.expenses.toLocaleString()}</td>
                  <td className="p-3 text-right">{row.operatingProfit.toLocaleString()}</td>
                  <td className="p-3 text-right">{row.opm}</td>
                  <td className="p-3 text-right">{row.otherIncome}</td>
                  <td className="p-3 text-right">{row.interest.toLocaleString()}</td>
                  <td className="p-3 text-right">{row.depreciation}</td>
                  <td className="p-3 text-right">{row.profitBeforeTax.toLocaleString()}</td>
                  <td className="p-3 text-right">{row.tax}</td>
                  <td className="p-3 text-right">{row.netProfit.toLocaleString()}</td>
                  <td className="p-3 text-right">{row.eps}</td>
                  <td className="p-3 text-right">{row.dividend}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-gray-500 text-xs mt-4">Scroll horizontally for a detailed view.</p>
      </div>

      {/* Cash Flow */}
      <div className="bg-white rounded-lg shadow-sm p-8">
        <h2 className="text-2xl font-bold text-blue-600 mb-2">Cash Flow</h2>
        <p className="text-gray-600 text-sm mb-6">Consolidated Financial Reports. All Figures in INR Crores</p>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left p-3 font-semibold">Year</th>
                <th className="text-right p-3 font-semibold">Net Cash from Operating Activities</th>
                <th className="text-right p-3 font-semibold">Net Cash from Investing Activities</th>
                <th className="text-right p-3 font-semibold">Net Cash from Financing Activities</th>
                <th className="text-right p-3 font-semibold">Net Increase in Cash</th>
              </tr>
            </thead>
            <tbody>
              {data.cashFlow.map((row, index) => (
                <tr key={index} className="border-b hover:bg-gray-50">
                  <td className="p-3 font-medium">{row.year}</td>
                  <td className="p-3 text-right">{row.operating.toLocaleString()}</td>
                  <td className="p-3 text-right">{row.investing.toLocaleString()}</td>
                  <td className="p-3 text-right">{row.financing.toLocaleString()}</td>
                  <td className="p-3 text-right">{row.netIncrease.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-gray-500 text-xs mt-4">Scroll horizontally for a detailed view.</p>
      </div>

      {/* Documents */}
      <div className="bg-white rounded-lg shadow-sm p-8">
        <h2 className="text-2xl font-bold text-blue-600 mb-6">Documents</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left p-3 font-semibold">Year</th>
                <th className="text-right p-3 font-semibold">Annual Report</th>
              </tr>
            </thead>
            <tbody>
              {["2024", "2023", "2022", "2021", "2020"].map((year) => (
                <tr key={year} className="border-b hover:bg-gray-50">
                  <td className="p-3 font-medium">{year}</td>
                  <td className="p-3 text-right">
                    <button className="text-blue-600 hover:underline">Download PDF</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
