interface ShortenedUrl {
  id: string;
  originalUrl: string;
  shortUrl: string;
  shortCode: string;
  createdAt: Date;
  clickCount: number;
  isActive: boolean;
  expiresAt?: Date | null;
  note?: string;
}

interface UrlCreateOptions {
  customAlias?: string;
  codeLength?: number;
  expiresAt?: Date | null;
  note?: string;
  utmParams?: {
    source?: string;
    medium?: string;
    campaign?: string;
  };
}

type ShortenResult =
  | { success: true; url: ShortenedUrl }
  | { success: false; error: string; field: "url" | "alias" };

export type { ShortenedUrl, UrlCreateOptions, ShortenResult };
