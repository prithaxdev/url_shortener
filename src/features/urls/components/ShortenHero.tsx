import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Fade } from "@/components/ui/fade";
import { bringIntoView } from "@/lib/motion";
import {
  EMPTY_DRAFT,
  expiryDate,
  previewUrl,
  trimUtm,
  type Draft,
  type FormError,
} from "../draft";
import type { ShortenedUrl, ShortenResult, UrlCreateOptions } from "../types";
import { buildShortUrl } from "../utils";
import LinkPreview from "./LinkPreview";
import UrlForm from "./UrlForm";

const EXAMPLE_URL =
  "https://docs.google.com/document/d/1xQ4mP8vZr2KfT0bW9nYcL3hJ7/edit?usp=sharing&utm_source=newsletter";
const EXAMPLE_CODE = "Xp4kR2hQ8v";

const ShortenHero = ({
  onShorten,
}: {
  onShorten: (url: string, options?: UrlCreateOptions) => ShortenResult;
}) => {
  const [draft, setDraft] = useState(EMPTY_DRAFT);
  const [error, setError] = useState<FormError | null>(null);
  const [saved, setSaved] = useState<ShortenedUrl | null>(null);

  const resultRef = useRef<HTMLDivElement>(null);

  const handleChange = (patch: Partial<Draft>) => {
    // A new URL after saving starts a new link; the old alias, note and tags
    // belong to the one just made
    const startsOver = saved !== null && patch.url !== undefined;
    setDraft((prev) =>
      startsOver
        ? { ...prev, alias: "", note: "", utm: null, ...patch }
        : { ...prev, ...patch },
    );
    setSaved(null);
    setError(null);
  };

  const handleSubmit = () => {
    // Already saved, e.g. on a double click
    if (saved) return;
    const result = onShorten(draft.url.trim(), {
      customAlias: draft.alias,
      codeLength: draft.codeLength,
      expiresAt: expiryDate(draft.expiryDays),
      note: draft.note,
      utmParams: trimUtm(draft.utm),
    });
    if (result.success) {
      flushSync(() => {
        setSaved(result.url);
        setError(null);
      });
      // The result is the only confirmation, and sits below the fold on phones
      bringIntoView(resultRef.current);
      return;
    }
    setError({ message: result.error, field: result.field });
    document.getElementById(result.field === "url" ? "long-url" : "alias")?.focus();
  };

  const code =
    saved?.shortCode ??
    (draft.alias || EXAMPLE_CODE.slice(0, draft.codeLength));

  return (
    <section className="mx-4 border border-t-0 border-line">
      <h1 className="px-5 pt-11 pb-9 indent-[-0.05em] text-[clamp(52px,9.7vw,156px)] leading-[0.94] font-light tracking-[-0.062em] sm:px-8">
        <Fade as="span">Short links </Fade>
        <Fade as="span" step={1} className="hl-serif text-[1.09em] text-accent">
          that stick
        </Fade>
      </h1>
      <UrlForm
        draft={draft}
        error={error}
        onChange={handleChange}
        onSubmit={handleSubmit}
      />
      <LinkPreview
        resultRef={resultRef}
        longUrl={saved?.originalUrl ?? (previewUrl(draft) || EXAMPLE_URL)}
        shortUrl={saved?.shortUrl ?? buildShortUrl(code)}
        code={code}
        savedId={saved?.id}
        status={
          saved
            ? "Link zapped. Saved in this browser."
            : draft.url.trim()
              ? "Press Zap it to save this one."
              : "Example"
        }
      />
    </section>
  );
};

export default ShortenHero;
