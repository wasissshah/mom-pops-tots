"use client";

import { useShare } from "@/components/ui/ShareButtons";

// "Share this article:" row on the article page – same working buttons as the event detail sidebar
export default function ArticleShare({ title }: { title: string }) {
  const { icons, message } = useShare(title);
  return (
    <div className="emag-article__share">
      <span>Share this article:</span>
      {icons}
      <p className="emag-article__share-msg" role="status" aria-live="polite">{message}</p>
    </div>
  );
}
