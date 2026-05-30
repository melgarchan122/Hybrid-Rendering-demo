import { NextRequest, NextResponse } from "next/server";
import { updateLikes, getLikes } from "@/lib/data";

// Force dynamic for API route
export const dynamic = "force-dynamic";

// GET handler - fetch current likes
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } },
) {
  try {
    const newsId = params.id;
    const likes = getLikes(newsId);

    return NextResponse.json({
      success: true,
      newsId,
      likes,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch likes" },
      { status: 500 },
    );
  }
}

// POST handler - increment likes
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } },
) {
  try {
    const newsId = params.id;
    updateLikes(newsId);
    const newLikes = getLikes(newsId);

    return NextResponse.json({
      success: true,
      newsId,
      likes: newLikes,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to update likes" },
      { status: 500 },
    );
  }
}
