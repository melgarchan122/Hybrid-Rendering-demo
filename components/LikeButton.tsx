"use client";

import { useState, useEffect } from "react";

interface LikeButtonProps {
  initialLikes: number;
  newsId: string;
}

export default function LikeButton({ initialLikes, newsId }: LikeButtonProps) {
  const [likes, setLikes] = useState(initialLikes);
  const [isLiked, setIsLiked] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const likedStatus = localStorage.getItem(`liked-${newsId}`);
    if (likedStatus === "true") {
      setIsLiked(true);
    }
  }, [newsId]);

  const handleLike = async () => {
    if (isLiked) return;

    setIsAnimating(true);
    setLikes((prev) => prev + 1);
    setIsLiked(true);
    localStorage.setItem(`liked-${newsId}`, "true");

    try {
      await fetch(`/api/likes/${newsId}`, {
        method: "POST",
      });
    } catch (error) {
      console.error("Failed to save like:", error);
      setLikes((prev) => prev - 1);
      setIsLiked(false);
      localStorage.removeItem(`liked-${newsId}`);
    }

    setTimeout(() => setIsAnimating(false), 300);
  };

  return (
    <button
      onClick={handleLike}
      disabled={isLiked}
      className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
        isLiked
          ? "bg-red-500 text-white cursor-default"
          : "bg-gray-200 text-gray-700 hover:bg-red-500 hover:text-white active:scale-95"
      } ${isAnimating ? "scale-110" : ""}`}
    >
      <span className="text-xl">{isLiked ? "❤️" : "🤍"}</span>
      <span>
        {likes} {likes === 1 ? "Like" : "Likes"}
      </span>
    </button>
  );
}
