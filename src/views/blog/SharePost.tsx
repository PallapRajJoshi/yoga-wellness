"use client";

/** VIEW: share a post on WhatsApp or Instagram, or copy its link. */
import { useState } from "react";
import { Link2 } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "@/components/shared/SocialIcons";

const pill =
  "inline-flex min-h-11 items-center gap-2 rounded-full border border-charcoal/20 bg-white px-4 text-base font-medium transition-colors duration-300 hover:border-sage-deep hover:bg-sage-100";

export function SharePost({ title, url }: { title: string; url: string }) {
  const [message, setMessage] = useState("");

  const copy = async (success: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setMessage(success);
    } catch {
      setMessage(`Could not copy. The link is ${url}`);
    }
  };

  return (
    <section aria-labelledby="share-title" className="border-t border-sage/40 pt-6">
      <h2 id="share-title" className="text-2xl">
        Share this post
      </h2>
      <div className="mt-3 flex flex-wrap gap-3">
        <a
          href={`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className={pill}
        >
          <WhatsAppIcon className="size-5 text-whatsapp" />
          WhatsApp
        </a>
        {/* Instagram has no "share a link" address, so the link is copied for pasting. */}
        <button
          type="button"
          onClick={() => copy("Link copied. Paste it into an Instagram story or message.")}
          className={pill}
        >
          <InstagramIcon className="size-5" />
          Instagram
        </button>
        <button type="button" onClick={() => copy("Link copied.")} className={pill}>
          <Link2 aria-hidden className="size-5" />
          Copy link
        </button>
      </div>
      <p role="status" className="mt-3 min-h-6 text-base text-sage-deep [overflow-wrap:anywhere]">
        {message}
      </p>
    </section>
  );
}
