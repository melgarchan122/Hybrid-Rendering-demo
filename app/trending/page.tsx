import Link from "next/link";
import { getTrendingNews } from "@/lib/data";

// ISR: Revalidate every 30 seconds
export const revalidate = 30;

// Optional: Add generateStaticParams for initial static generation
export async function generateStaticParams() {
  // Return empty array or specific params
  return [];
}

export default async function TrendingPage() {
  // This data will be revalidated every 30 seconds
  const trendingNews = getTrendingNews();
  const generatedAt = new Date().toISOString();

  return (
    <main className="min-h-screen p-8 bg-gradient-to-br from-red-50 to-orange-50">
      <div className="max-w-4xl mx-auto">
        {/* Navigation */}
        <div className="mb-6">
          <Link
            href="/"
            className="text-blue-600 hover:text-blue-800 inline-flex items-center gap-2"
          >
            ← Back to Home
          </Link>
        </div>

        {/* ISR Info Card */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8 border-l-4 border-orange-500">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold mb-2">🔥 Trending News</h1>
              <p className="text-gray-600">
                ⚡ Incremental Static Regeneration (ISR) - Revalidates every 30
                seconds
              </p>
            </div>
            <div>
              <span className="inline-block px-3 py-1 bg-orange-500 text-white rounded-full text-sm font-semibold">
                ISR (30s)
              </span>
            </div>
          </div>
        </div>

        {/* Revalidation Info Banner */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <div className="flex items-center gap-3">
            <span className="text-2xl">⏱️</span>
            <div>
              <p className="font-semibold text-blue-800">
                Page Generated at: {generatedAt}
              </p>
              <p className="text-sm text-blue-600">
                This page will stay static for 30 seconds, then revalidate on
                next visit
              </p>
            </div>
          </div>
        </div>

        {/* Trending News List */}
        <div className="space-y-4">
          {trendingNews.map((item, index) => (
            <article
              key={item.id}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start gap-4">
                {/* Rank Number */}
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {index + 1}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm bg-gray-100 text-gray-700 px-2 py-1 rounded">
                      {item.category}
                    </span>
                    <span className="text-sm text-gray-500">
                      👁️ {item.views} views
                    </span>
                    <span className="text-sm text-gray-500">
                      ❤️ {item.likes} likes
                    </span>
                  </div>

                  <h2 className="text-xl font-bold mb-2">
                    <Link
                      href={`/news/${item.id}`}
                      className="hover:text-orange-600"
                    >
                      {item.title}
                    </Link>
                  </h2>

                  <p className="text-gray-600 mb-3">{item.content}</p>

                  <Link
                    href={`/news/${item.id}`}
                    className="text-orange-600 hover:underline text-sm font-medium"
                  >
                    Read full article →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* ISR Explanation */}
        <div className="mt-8 bg-gray-100 rounded-lg p-6">
          <h3 className="font-bold text-lg mb-3">🔄 How ISR Works</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="bg-white rounded p-3 text-center">
              <span className="text-2xl block mb-2">📄</span>
              <p className="font-semibold">First Visit</p>
              <p className="text-gray-600">Serves static cached page</p>
            </div>
            <div className="bg-white rounded p-3 text-center">
              <span className="text-2xl block mb-2">⏱️</span>
              <p className="font-semibold">After 30 seconds</p>
              <p className="text-gray-600">Page revalidates in background</p>
            </div>
            <div className="bg-white rounded p-3 text-center">
              <span className="text-2xl block mb-2">🆕</span>
              <p className="font-semibold">Next Visit</p>
              <p className="text-gray-600">Fresh content is served</p>
            </div>
          </div>
          <p className="text-xs text-gray-500 text-center mt-4">
            ⚡ ISR combines the speed of static pages with the freshness of
            dynamic content
          </p>
        </div>
      </div>
    </main>
  );
}
