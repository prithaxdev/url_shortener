import type { ShortenedUrl, UrlCreateOptions, ShortenResult } from "../types";
import { useCallback, useMemo } from "react";
import useLocalStorage from "@/hooks/useLocalStorage";
import {
  buildShortUrl,
  buildUtmUrl,
  formatUrl,
  generateShortCode,
  getExpiry,
  validateAlias,
  validateUrl,
} from "../utils";

// Links saved before short URLs moved to the app's domain still point at
// zap.io, so always derive the short URL from the code
const withCurrentDomain = (list: ShortenedUrl[]) =>
  list.map((url) => ({ ...url, shortUrl: buildShortUrl(url.shortCode) }));

const useUrls = () => {
  const [storedUrls, setStoredUrls] = useLocalStorage<ShortenedUrl[]>(
    "shortened-urls",
    [],
  );
  const urls = useMemo(() => withCurrentDomain(storedUrls), [storedUrls]);

  const shortenUrl = useCallback(
    (originalUrl: string, options?: UrlCreateOptions): ShortenResult => {
      const formattedUrl = formatUrl(originalUrl);

      if (!validateUrl(formattedUrl)) {
        return {
          success: false,
          field: "url",
          error:
            "Couldn't zap that. Use a full address, like github.com/you/project.",
        };
      }

      const finalUrl = options?.utmParams
        ? buildUtmUrl(formattedUrl, options.utmParams)
        : formattedUrl;

      // An expired link doesn't block a fresh one for the same URL
      const existing = storedUrls.find(
        (u) =>
          u.originalUrl === finalUrl &&
          getExpiry(u.expiresAt).status !== "expired",
      );
      if (existing) {
        return {
          success: false,
          field: "url",
          error: `You already have a link for this URL: /${existing.shortCode}. It's in your links.`,
        };
      }

      const alias = options?.customAlias?.trim();
      if (alias && !validateAlias(alias)) {
        return {
          success: false,
          field: "alias",
          error:
            "An alias needs 3 to 20 letters, numbers, hyphens or underscores.",
        };
      }
      if (alias && storedUrls.some((u) => u.shortCode === alias)) {
        return {
          success: false,
          field: "alias",
          error: `/${alias} is already taken. Pick another alias.`,
        };
      }

      const shortCode = alias || generateShortCode(options?.codeLength ?? 6);
      const newUrl: ShortenedUrl = {
        id: Date.now().toString(),
        originalUrl: finalUrl,
        shortUrl: buildShortUrl(shortCode),
        shortCode,
        createdAt: new Date(),
        clickCount: 0,
        isActive: true,
        expiresAt: options?.expiresAt ?? null,
        note: options?.note?.trim() || undefined,
      };

      setStoredUrls([newUrl, ...storedUrls]);
      return { success: true, url: newUrl };
    },
    [storedUrls, setStoredUrls],
  );

  const deleteUrl = useCallback(
    (id: string) => {
      setStoredUrls(storedUrls.filter((url) => url.id !== id));
    },
    [storedUrls, setStoredUrls],
  );

  const incrementClickCount = useCallback(
    (id: string) => {
      setStoredUrls(
        storedUrls.map((url) =>
          url.id === id ? { ...url, clickCount: url.clickCount + 1 } : url,
        ),
      );
    },
    [storedUrls, setStoredUrls],
  );

  return { urls, shortenUrl, deleteUrl, incrementClickCount };
};

export default useUrls;
