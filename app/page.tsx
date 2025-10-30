import { Suspense } from "react"
import { SearchInterface } from "@/components/search-interface"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      <main className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="text-center">
          {/* Hero Illustration */}
          <div className="mb-8">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%20Aug%2013%2C%202025%20at%2002_08_35%20PM-Q0i7gDfcccN7oocg1S6g22BvxAGhlB.png"
              alt="Stock Market Analysis Illustration"
              className="mx-auto max-w-md"
            />
          </div>

          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-800">Find the best with this!</h1>
          </div>

          {/* Search Interface */}
          <Suspense fallback={<div>Loading...</div>}>
            <SearchInterface />
          </Suspense>
        </div>
      </main>
    </div>
  )
}
