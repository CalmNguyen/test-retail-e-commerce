"use client";
import { BASE_URL } from "@/app/lib/api";
import { logEvent } from "@/app/lib/ga";
import { secureAxiosRequestClient } from "@/app/utils/secureAxiosRequest.client";
import React, { useEffect, useMemo, useRef, useState } from "react";

export type HelpfulCounts = {
  likes: number;
  dislikes: number;
};

export type HelpfulFeedbackProps = {
  slug: string; // Blog slug
  initialCounts?: HelpfulCounts; // (optional) render SSR counts to avoid hydration mismatch
  className?: string;
  // Endpoint on **your Next.js app** (recommended): e.g. "/api/blogs/feedback"
  // This route should accept POST { slug, action } and return { likes, dislikes, userChoice? }
  apiPath?: string;
};

// LocalStorage key helper
const keyFor = (slug: string) => `helpful:${slug}`;

export default function HelpfulFeedback({
  slug,
  initialCounts = { likes: 0, dislikes: 0 },
  className
}: HelpfulFeedbackProps) {
  const [counts, setCounts] = useState<HelpfulCounts>(initialCounts);
  const [choice, setChoice] = useState<"like" | "dislike" | null>(null);
  const [loading, setLoading] = useState(false);
  const mounted = useRef(false);

  // On mount, read previous vote (if any)
  useEffect(() => {
    if (mounted.current) return;
    mounted.current = true;
    try {
      const saved = localStorage.getItem(keyFor(slug));
      if (saved) {
        const parsed = JSON.parse(saved) as {
          choice: "like" | "dislike";
          counts?: HelpfulCounts;
        };
        if (parsed.choice) setChoice(parsed.choice);
        // if server gave SSR counts we keep them; otherwise allow cached counts as a fallback
        if (!initialCounts || (initialCounts.likes === 0 && initialCounts.dislikes === 0)) {
          if (parsed.counts) setCounts(parsed.counts);
        }
      }
    } catch {
      // ignore
    }
  }, [slug]);

  const hasVoted = useMemo(() => choice !== null, [choice]);

  async function send(action: "like" | "dislike") {
    logEvent("feedback", "blog", `Feedback action: ${action}`)
    setLoading(true);
    const optimistic: HelpfulCounts = { ...counts };

    // Optimistic update (toggleable)
    if (choice === action) {
      // undo current action
      if (action === "like" && optimistic.likes > 0) optimistic.likes -= 1;
      if (action === "dislike" && optimistic.dislikes > 0) optimistic.dislikes -= 1;
      setCounts(optimistic);
      setChoice(null);
    } else {
      // switch to new action
      if (action === "like") {
        optimistic.likes += 1;
        if (choice === "dislike" && optimistic.dislikes > 0) optimistic.dislikes -= 1;
      } else {
        optimistic.dislikes += 1;
        if (choice === "like" && optimistic.likes > 0) optimistic.likes -= 1;
      }
      setCounts(optimistic);
      setChoice(action);
    }

    try {
      const res = await secureAxiosRequestClient(`${BASE_URL}/api/blogs/feedback?slug=${slug}&action=${action}`)

      if (res.data.Id < 1) throw new Error(`HTTP ${res.status}`);
      const data = (await res.data.Data) as {
        LikeCount: number;
        DislikeCount: number;
        userChoice?: "like" | "dislike" | null;
      };

      // Trust server counts if returned
      if (typeof data.LikeCount === "number" && typeof data.DislikeCount === "number") {
        setCounts({ likes: data.LikeCount, dislikes: data.DislikeCount });
      }
      // Respect server decision for user choice if provided
      if (data.userChoice === undefined) {
        // keep local choice
      } else {
        setChoice(data.userChoice);
      }

      try {
        localStorage.setItem(
          keyFor(slug),
          JSON.stringify({ choice: data.userChoice ?? choice, counts: data })
        );
      } catch {}
    } catch (err) {
      // Revert optimistic on failure
      setCounts(counts);
      setChoice(choice);
      console.error("feedback error", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      className={
        "my-8 rounded-2xl border bg-white/70 dark:bg-neutral-900/60 backdrop-blur p-4" +
        (className ?? "")
      }
      aria-label="Article helpfulness"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-gray-600 dark:text-white">
        <p className="text-sm text-neutral-700 dark:text-neutral-300 p-4">
          Was this article helpful?
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => !loading && send("like")}
            aria-pressed={choice === "like"}
            aria-label="Mark article as helpful"
            disabled={loading}
            className={
              "inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm transition " +
              (choice === "like"
                ? "bg-emerald-50 dark:bg-emerald-900/30 border-emerald-300 dark:border-emerald-700"
                : "hover:bg-neutral-50 dark:hover:bg-neutral-800 border-neutral-200 dark:border-neutral-700")
            }
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M2 21h4V9H2v12zM22 10c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L13 1 6.59 7.41C6.22 7.78 6 8.3 6 8.83V19c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/>
            </svg>
            <span className="tabular-nums">{counts.likes}</span>
          </button>

          <button
            type="button"
            onClick={() => !loading && send("dislike")}
            aria-pressed={choice === "dislike"}
            aria-label="Mark article as not helpful"
            disabled={loading}
            className={
              "inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm transition " +
              (choice === "dislike"
                ? "bg-rose-50 dark:bg-rose-900/30 border-rose-300 dark:border-rose-700"
                : "hover:bg-neutral-50 dark:hover:bg-neutral-800 border-neutral-200 dark:border-neutral-700")
            }
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M22 3h-4v12h4V3zM2 14c0 1.1.9 2 2 2h6.31l-.95 4.57-.03.32c0 .41.17.79.44 1.06L11 23l6.41-6.41c.37-.37.59-.89.59-1.42V5c0-1.1-.9-2-2-2H7C6.17 3 5.46 3.5 5.16 4.22L2.14 11.27c-.09.23-.14.47-.14.73v2z"/>
            </svg>
            <span className="tabular-nums">{counts.dislikes}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
