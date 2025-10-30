import { createClient } from "@supabase/supabase-js"
import { apiClient, SAMPLE_COMPANIES } from "./api-client"
import { mlAnalyzer } from "./ml-analyzer"
import type { MLAnalysis, ProsAndCons } from "./ml-analyzer"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// Check if Supabase environment variables are available
export const isSupabaseConfigured =
  typeof supabaseUrl === "string" &&
  supabaseUrl.length > 0 &&
  typeof supabaseAnonKey === "string" &&
  supabaseAnonKey.length > 0

if (!isSupabaseConfigured) {
  console.warn("Supabase environment variables are not properly configured")
}

export const supabase = isSupabaseConfigured ? createClient(supabaseUrl!, supabaseAnonKey!) : null

export async function getAllCompanies() {
  try {
    // Fetch companies from external API
    const companies = await apiClient.fetchMultipleCompanies(SAMPLE_COMPANIES)

    // Get ML analysis results from database if available
    if (supabase) {
      const { data: analysisData } = await supabase
        .from("analysis")
        .select("*")
        .order("analysis_date", { ascending: false })

      // Merge API data with ML analysis results
      return companies.map((company) => {
        const analysis = analysisData?.find((a) => a.company_id === company.id)
        return {
          ...company,
          analysis: analysis || null,
        }
      })
    }

    return companies
  } catch (error) {
    console.error("Error fetching companies:", error)
    return []
  }
}

export async function getCompanyAnalysis(companyId: string) {
  try {
    // Fetch company data from external API
    const apiResponse = await apiClient.fetchCompanyData(companyId)

    if (!apiResponse.success || !apiResponse.data) {
      console.error("Failed to fetch company data from API")
      return null
    }

    const companyData = apiResponse.data

    // Check if we have ML analysis in database
    let analysis: MLAnalysis[] = []
    let pros: string[] = []
    let cons: string[] = []

    if (supabase) {
      // Get existing analysis
      const { data: analysisData } = await supabase
        .from("analysis")
        .select("*")
        .eq("company_id", companyId)
        .order("analysis_date", { ascending: false })

      // Get pros and cons
      const { data: prosconsData } = await supabase.from("prosandcons").select("*").eq("company_id", companyId)

      if (analysisData && analysisData.length > 0) {
        analysis = analysisData
      } else {
        // Generate new ML analysis if none exists
        const mlResult = mlAnalyzer.analyzeCompany(companyData)

        // Store in database
        await storeMLAnalysis(mlResult.analysis, mlResult.proscons)

        analysis = [mlResult.analysis]
        pros = mlResult.proscons.pros
        cons = mlResult.proscons.cons
      }

      if (prosconsData && prosconsData.length > 0) {
        pros = prosconsData.filter((item) => item.pros).map((item) => item.pros)
        cons = prosconsData.filter((item) => item.cons).map((item) => item.cons)
      }
    } else {
      // Generate ML analysis without storing if no database
      const mlResult = mlAnalyzer.analyzeCompany(companyData)
      analysis = [mlResult.analysis]
      pros = mlResult.proscons.pros
      cons = mlResult.proscons.cons
    }

    return {
      company: companyData,
      analysis,
      pros,
      cons,
    }
  } catch (error) {
    console.error("Error fetching company analysis:", error)
    return null
  }
}

export async function storeMLAnalysis(analysis: MLAnalysis, proscons: ProsAndCons) {
  if (!supabase) {
    console.warn("Cannot store analysis: Supabase not configured")
    return
  }

  try {
    // Store analysis
    const { error: analysisError } = await supabase.from("analysis").insert([analysis])

    if (analysisError) {
      console.error("Error storing analysis:", analysisError)
    }

    // Store pros and cons
    const prosConsData = [
      ...proscons.pros.map((pro) => ({
        company_id: proscons.company_id,
        pros: pro,
        cons: null,
      })),
      ...proscons.cons.map((con) => ({
        company_id: proscons.company_id,
        pros: null,
        cons: con,
      })),
    ]

    const { error: prosconsError } = await supabase.from("prosandcons").insert(prosConsData)

    if (prosconsError) {
      console.error("Error storing pros and cons:", prosconsError)
    }
  } catch (error) {
    console.error("Error storing ML analysis:", error)
  }
}

export async function runMLAnalysisOnAllCompanies() {
  try {
    const companies = await apiClient.fetchMultipleCompanies(SAMPLE_COMPANIES)
    const results = []

    for (const company of companies) {
      const mlResult = mlAnalyzer.analyzeCompany(company)
      await storeMLAnalysis(mlResult.analysis, mlResult.proscons)
      results.push(mlResult)
    }

    return results
  } catch (error) {
    console.error("Error running ML analysis:", error)
    return []
  }
}
