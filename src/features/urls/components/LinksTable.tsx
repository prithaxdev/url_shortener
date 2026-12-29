import type { ShortenedUrl } from "../types";
import { getExpiry } from "../utils";

const splitUrl = (url: string) => {
  const bare = url.replace(/^https?:\/\//, "");
  const cut = bare.search(/[/?#]/);
  return cut < 0
    ? { host: bare, path: "" }
    : { host: bare.slice(0, cut), path: bare.slice(cut) };
};

const optional = "max-[760px]:hidden";

const LinksTable = ({
  urls,
  selectedId,
  onSelect,
}: {
  urls: ShortenedUrl[];
  selectedId: string | undefined;
  onSelect: (id: string) => void;
}) => (
  <table className="links-table text-body max-[760px]:text-[14px]">
    <thead>
      <tr className="text-caption">
        <th scope="col" className="w-[20%] text-caption max-[760px]:w-[37%]">Link</th>
        <th scope="col" className="w-[32%] text-caption max-[760px]:w-[36%]">Goes to</th>
        <th scope="col" className={`w-[23%] text-caption ${optional}`}>Note</th>
        <th scope="col" className="w-[16%] text-caption max-[760px]:w-[27%]">Expires</th>
        <th scope="col" className={`w-[9%] text-caption ${optional}`}>Clicks</th>
      </tr>
    </thead>
    <tbody>
      {urls.map((url) => {
        const selected = url.id === selectedId;
        const { host, path } = splitUrl(url.originalUrl);
        const soft = selected ? "opacity-70" : "text-panel-ink-soft";
        return (
          // The button in the first cell is the real control; its click bubbles
          // up here, and the rest of the row is a bigger target for pointers
          <tr
            key={url.id}
            data-selected={selected || undefined}
            onClick={() => onSelect(url.id)}
          >
            <td>
              <button
                type="button"
                id={`link-${url.id}`}
                aria-pressed={selected}
                className="min-h-11 max-w-full text-left text-h22 wrap-anywhere max-[760px]:text-[18px]"
              >
                /{url.shortCode}
              </button>
            </td>
            <td>
              <div className="truncate">{host}</div>
              <div className={`truncate text-caption ${soft}`}>{path}</div>
            </td>
            <td className={optional}>
              <span className="line-clamp-2 wrap-anywhere">{url.note}</span>
            </td>
            <td>{getExpiry(url.expiresAt).label}</td>
            <td className={`tabular-nums ${optional}`}>
              {url.clickCount.toLocaleString()}
            </td>
          </tr>
        );
      })}
    </tbody>
  </table>
);

export default LinksTable;
