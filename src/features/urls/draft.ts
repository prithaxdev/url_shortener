import type { ShortenResult } from "./types";
import { buildUtmUrl, formatUrl, validateUrl } from "./utils";

const LENGTHS = [4, 6, 8, 10].map((n) => ({ label: String(n), value: n }));

const EXPIRY_OPTIONS = [
  { label: "Never", value: null },
  { label: "1 day", value: 1 },
  { label: "7 days", value: 7 },
  { label: "30 days", value: 30 },
];

interface Draft {
  url: string;
  alias: string;
  codeLength: number;
  expiryDays: number | null;
  note: string;
  /** null while UTM tracking is off */
  utm: { source: string; medium: string; campaign: string } | null;
}

type FormError = {
  message: string;
  field: Extract<ShortenResult, { success: false }>["field"];
};

const NO_UTM = { source: "", medium: "", campaign: "" };

const EMPTY_DRAFT: Draft = {
  url: "",
  alias: "",
  codeLength: 6,
  expiryDays: null,
  note: "",
  utm: null,
};

const trimUtm = (utm: Draft["utm"]) =>
  utm
    ? {
        source: utm.source.trim(),
        medium: utm.medium.trim(),
        campaign: utm.campaign.trim(),
      }
    : undefined;

// The URL as it would be saved, while it's still being typed
const previewUrl = (draft: Draft) => {
  const typed = draft.url.trim();
  const typingScheme = ["http://", "https://"].some((s) => s.startsWith(typed));
  if (typingScheme) return typed;
  const url = formatUrl(typed);
  const utm = trimUtm(draft.utm);
  return utm && validateUrl(url) ? buildUtmUrl(url, utm) : url;
};

const expiryDate = (days: number | null) => {
  if (days === null) return null;
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date;
};

export {
  EMPTY_DRAFT,
  EXPIRY_OPTIONS,
  LENGTHS,
  NO_UTM,
  expiryDate,
  previewUrl,
  trimUtm,
};
export type { Draft, FormError };
