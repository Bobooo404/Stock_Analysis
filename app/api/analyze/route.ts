import { NextResponse } from "next/server"
import { runMLAnalysisOnAllCompanies } from "@/lib/supabase-client"

export async function POST() {
  try {
    const results = await runMLAnalysisOnAllCompanies()

    return NextResponse.json({
      success: true,
      message: `Successfully analyzed ${results.length} companies`,
      results: results.length,
    })
  } catch (error) {
    console.error("Error running ML analysis:", error)

    return NextResponse.json(
      {
        success: false,
        error: "Failed to run ML analysis",
      },
      { status: 500 },
    )
  }
}
