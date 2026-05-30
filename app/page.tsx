import Link from "next/link";
import { newsItems, getAllCategories } from "@/lib/data";

export default function HomePage() {
  const categories = getAllCategories();

  return (
    <main className="min-h-screen p-8 bg-gray-100">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            📰 Hybrid News Portal
          </h1>
          <p className="text-gray-700 text-lg">
            Demonstrating SSG | SSR | ISR | CSR in Next.js 15
          </p>
          <div className="flex justify-center gap-2 mt-4">
            <span className="inline-block px-3 py-1 bg-green-600 text-white rounded-full text-xs">
              SSG
            </span>
            <span className="inline-block px-3 py-1 bg-purple-600 text-white rounded-full text-xs">
              SSR
            </span>
            <span className="inline-block px-3 py-1 bg-orange-600 text-white rounded-full text-xs">
              ISR
            </span>
            <span className="inline-block px-3 py-1 bg-red-600 text-white rounded-full text-xs">
              CSR
            </span>
          </div>
        </div>

        {/* Navigation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Link href="/category/Tech">
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition border-t-4 border-green-600 cursor-pointer">
              <div className="flex justify-between items-start mb-3">
                <span className="text-3xl">📄</span>
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                  SSG
                </span>
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Static Categories
              </h2>
              <p className="text-gray-600 text-sm">Tech, Nature, Politics</p>
              <p className="text-gray-500 text-xs mt-2">
                Pre-rendered at build time
              </p>
            </div>
          </Link>

          <Link href="/live-metrics">
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition border-t-4 border-purple-600 cursor-pointer">
              <div className="flex justify-between items-start mb-3">
                <span className="text-3xl">🔄</span>
                <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded">
                  SSR
                </span>
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Live Metrics
              </h2>
              <p className="text-gray-600 text-sm">Bitcoin Price API</p>
              <p className="text-gray-500 text-xs mt-2">
                Fresh data on every request
              </p>
            </div>
          </Link>

          <Link href="/trending">
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition border-t-4 border-orange-600 cursor-pointer">
              <div className="flex justify-between items-start mb-3">
                <span className="text-3xl">⚡</span>
                <span className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded">
                  ISR
                </span>
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Trending News
              </h2>
              <p className="text-gray-600 text-sm">Most viewed articles</p>
              <p className="text-gray-500 text-xs mt-2">
                Revalidates every 30 seconds
              </p>
            </div>
          </Link>
        </div>

        {/* All News Section */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              📰 All News Articles
            </h2>
            <div className="flex gap-2">
              {categories.map((cat) => (
                <Link
                  key={cat}
                  href={`/category/${cat}`}
                  className="text-sm bg-gray-200 hover:bg-gray-300 text-gray-800 px-3 py-1 rounded-full transition"
                >
                  {cat}
                </Link>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {newsItems.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
              >
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                      {item.category}
                    </span>
                    <div className="flex gap-2 text-xs text-gray-600">
                      <span>👁️ {item.views}</span>
                      <span>❤️ {item.likes}</span>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    <Link
                      href={`/news/${item.id}`}
                      className="hover:text-blue-600"
                    >
                      {item.title}
                    </Link>
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {item.content}
                  </p>
                  <div className="flex justify-between items-center">
                    <Link
                      href={`/news/${item.id}`}
                      className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                    >
                      Read more →
                    </Link>
                    <span className="text-xs text-gray-400">
                      {new Date(item.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-800 text-white rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4 text-center">
            🎯 Hybrid Rendering Strategies
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
            <div className="text-center">
              <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-2">
                📄
              </div>
              <p className="font-semibold">SSG</p>
              <p className="text-gray-400 text-xs">/category/[name]</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-2">
                🔄
              </div>
              <p className="font-semibold">SSR</p>
              <p className="text-gray-400 text-xs">/live-metrics</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-2">
                ⚡
              </div>
              <p className="font-semibold">ISR</p>
              <p className="text-gray-400 text-xs">/trending (30s)</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-2">
                💻
              </div>
              <p className="font-semibold">CSR</p>
              <p className="text-gray-400 text-xs">Like Button</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
