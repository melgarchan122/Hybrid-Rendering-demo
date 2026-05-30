import Link from "next/link";
import { getNewsByCategory } from "@/lib/data";

export async function generateStaticParams() {
  const categories = ["Tech", "Nature", "Politics"];

  return categories.map((category) => ({
    name: category,
  }));
}

interface CategoryPageProps {
  params: {
    name: string;
  };
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const categoryName = params.name;
  const categoryNews = getNewsByCategory(categoryName);
  const buildTime = new Date().toISOString();

  return (
    <main className="min-h-screen p-8 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <Link
            href="/"
            className="text-blue-600 hover:text-blue-800 inline-flex items-center gap-2"
          >
            ← Back to Home
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8 border-l-4 border-green-500">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 capitalize mb-2">
                {categoryName} News
              </h1>
              <p className="text-gray-600">
                📄 Static Site Generation (SSG) - Pre-rendered at build time
              </p>
            </div>
            <div className="text-right">
              <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                SSG
              </span>
              <p className="text-xs text-gray-400 mt-2">Built: {buildTime}</p>
            </div>
          </div>
        </div>

        {categoryNews && categoryNews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categoryNews.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                  <Link
                    href={`/news/${item.id}`}
                    className="hover:text-blue-600"
                  >
                    {item.title}
                  </Link>
                </h2>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {item.content}
                </p>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-500">👁️ {item.views} views</span>
                  <span className="text-gray-500">❤️ {item.likes} likes</span>
                  <Link
                    href={`/news/${item.id}`}
                    className="text-blue-600 hover:underline"
                  >
                    Read more →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-8 text-center">
            <p className="text-yellow-800">
              No news found in {categoryName} category.
            </p>
            <Link
              href="/"
              className="text-blue-600 hover:underline mt-4 inline-block"
            >
              ← Go back to home page
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
