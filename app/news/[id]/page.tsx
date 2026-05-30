import { notFound } from "next/navigation";
import Link from "next/link";
import { getNewsById, newsItems } from "@/lib/data";
import LikeButton from "@/components/LikeButton";

export async function generateStaticParams() {
  return newsItems.map((item) => ({
    id: item.id,
  }));
}

export const revalidate = 60;

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function NewsPage({ params }: Props) {
  // Need to await params in Next.js 15
  const { id } = await params;
  const news = getNewsById(id);

  if (!news) {
    notFound();
  }

  const serverTime = new Date().toISOString();

  return (
    <main className="min-h-screen p-8 bg-gray-100">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/"
          className="text-blue-600 hover:underline inline-block mb-6"
        >
          ← Back to Home
        </Link>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="bg-blue-600 p-6 text-white">
            <span className="inline-block bg-white/20 rounded-full px-3 py-1 text-sm mb-3">
              {news.category}
            </span>
            <h1 className="text-3xl font-bold">{news.title}</h1>
          </div>

          <div className="p-8">
            <div className="bg-gray-50 rounded-lg p-4 mb-6 text-sm">
              <p>🕐 Server rendered at: {serverTime}</p>
              <p>🔄 Revalidates every 60 seconds (ISR)</p>
            </div>

            <p className="text-gray-700 text-lg leading-relaxed mb-8">
              {news.content}
            </p>

            <div className="flex gap-6 mb-8 p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="text-2xl font-bold text-blue-600">{news.views}</p>
                <p className="text-sm text-gray-500">Views</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-red-600">{news.likes}</p>
                <p className="text-sm text-gray-500">Likes</p>
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="font-semibold text-lg mb-4">
                ❤️ Like this article?
              </h3>
              <LikeButton initialLikes={news.likes} newsId={news.id} />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
