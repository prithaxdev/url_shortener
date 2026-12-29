import { useRef, useState, type KeyboardEvent } from "react";
import { Fade } from "@/components/ui/fade";
import { crossfade, prefersReducedMotion } from "@/lib/motion";
import { COPYRIGHT } from "@/lib/site";
import LinkPanel from "./components/LinkPanel";
import LinksTable from "./components/LinksTable";
import useUrls from "./hooks/useUrls";
import type { ShortenedUrl } from "./types";
import { getExpiry, pluralize, SOON_DAYS } from "./utils";

const hasStatus = (status: "soon" | "expired") => (url: ShortenedUrl) =>
  getExpiry(url.expiresAt).status === status;

const TABS = [
  {
    id: "all",
    label: "All",
    matches: () => true,
    empty: "Nothing here right now. Shorten a link and it will show up in this list.",
  },
  {
    id: "soon",
    label: "Expiring soon",
    matches: hasStatus("soon"),
    empty: `Nothing expires in the next ${SOON_DAYS} days.`,
  },
  {
    id: "expired",
    label: "Expired",
    matches: hasStatus("expired"),
    empty: "None of your links have expired.",
  },
];

const LinksPage = () => {
  const { urls, deleteUrl, incrementClickCount } = useUrls();
  const [tab, setTab] = useState(TABS[0]);
  const [selectedId, setSelectedId] = useState<string>();
  const [notice, setNotice] = useState("");
  const panelRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const shown = urls.filter(tab.matches);
  const selected = shown.find((url) => url.id === selectedId) ?? shown[0];
  const clicks = urls.reduce((sum, url) => sum + url.clickCount, 0);

  const handleTabKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = TABS.length - 1;
    const index = TABS.indexOf(tab);
    const next = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setTab(TABS[next]);
    document.getElementById(`tab-${TABS[next].id}`)?.focus();
  };

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setNotice("");
    // Stacked under the list on small screens, the panel may be out of sight
    const panel = panelRef.current;
    if (panel && panel.getBoundingClientRect().top > window.innerHeight - 160) {
      panel.scrollIntoView({
        block: "start",
        behavior: prefersReducedMotion() ? "instant" : "smooth",
      });
    }
  };

  const handleVisit = (url: ShortenedUrl) => {
    incrementClickCount(url.id);
    window.open(url.originalUrl, "_blank", "noopener");
  };

  const handleDelete = (url: ShortenedUrl) => {
    const index = shown.indexOf(url);
    const neighbour = shown[index + 1] ?? shown[index - 1];
    crossfade(
      () => {
        deleteUrl(url.id);
        setSelectedId(neighbour?.id);
        setNotice(`/${url.shortCode} deleted`);
      },
      () => {
        const target = neighbour
          ? document.getElementById(`link-${neighbour.id}`)
          : listRef.current;
        target?.focus({ preventScroll: true });
      },
    );
  };

  return (
    <main
      tabIndex={-1}
      className="mx-auto w-full max-w-[1680px] px-4 pb-4 outline-none"
    >
      <div className="border border-t-0 border-line">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6 px-5 pt-16 pb-11 sm:px-8">
          <Fade as="h1" className="hl-serif text-[clamp(64px,9.7vw,156px)] leading-[0.84]">
            your links
          </Fade>
          <Fade as="p" step={1} className="text-h28 tabular-nums">
            {pluralize(urls.length, "link")}
            <span className="pl-5 text-ink-soft">{pluralize(clicks, "click")}</span>
          </Fade>
        </div>

        <div
          role="tablist"
          aria-label="Show"
          className="flex overflow-x-auto border-t border-line pt-[18px]"
        >
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={item === tab}
              aria-controls="links-panel"
              tabIndex={item === tab ? 0 : -1}
              onClick={() => setTab(item)}
              onKeyDown={handleTabKey}
              className="hl-tab text-h18 tracking-[-0.016em]"
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col border-t border-line min-[1080px]:flex-row">
          <div
            ref={listRef}
            role="tabpanel"
            id="links-panel"
            aria-labelledby={`tab-${tab.id}`}
            tabIndex={-1}
            className="min-w-0 flex-1 outline-none"
          >
            <div key={tab.id} className="hl-fade-quick">
              {shown.length > 0 ? (
                <LinksTable
                  urls={shown}
                  selectedId={selected?.id}
                  onSelect={handleSelect}
                />
              ) : (
                <p className="px-5 py-18 sm:px-8">{tab.empty}</p>
              )}
            </div>
          </div>
          {selected && (
            <aside
              ref={panelRef}
              aria-label="Selected link"
              className="min-w-0 border-line max-[1080px]:border-t min-[1080px]:w-[31%] min-[1080px]:min-w-[400px] min-[1080px]:border-l"
            >
              <LinkPanel
                url={selected}
                onVisit={() => handleVisit(selected)}
                onDelete={() => handleDelete(selected)}
              />
            </aside>
          )}
        </div>
      </div>
      <p role="status" className="sr-only">{notice}</p>
      <p className="px-4 pt-6 pb-3 text-caption text-ink-soft">{COPYRIGHT}</p>
    </main>
  );
};

export default LinksPage;
