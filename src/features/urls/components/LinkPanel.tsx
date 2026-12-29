import { useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { Arrow } from "@/components/ui/arrow";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import type { ShortenedUrl } from "../types";
import { formatDate, getExpiry } from "../utils";
import CharGrid from "./CharGrid";

const Detail = ({ label, children }: { label: string; children: ReactNode }) => (
  <div>
    <dt className="text-caption text-ink-soft">{label}</dt>
    <dd className="mt-1 text-body wrap-anywhere">{children}</dd>
  </div>
);

const actions = "hl-frame border-x-0 border-b-0 [--cell:0px]";

interface LinkPanelProps {
  url: ShortenedUrl;
  onVisit: () => void;
  onDelete: () => void;
}

/** Everything about the selected link. */
const LinkPanel = (props: LinkPanelProps) => {
  const { id, shortUrl, shortCode, expiresAt } = props.url;

  return (
    <div className="top-0 min-[1080px]:sticky">
      <CharGrid
        text={shortUrl}
        label={shortUrl}
        min={32}
        columns={8}
        codeFrom={shortUrl.length - shortCode.length}
        dead={getExpiry(expiresAt).status === "expired"}
        className="-mr-px grid-cols-8 text-[clamp(16px,1.4vw,21px)]"
      />
      <LinkDetails key={id} {...props} />
    </div>
  );
};

const LinkDetails = ({ url, onVisit, onDelete }: LinkPanelProps) => {
  const [confirming, setConfirming] = useState(false);
  const deleteRef = useRef<HTMLButtonElement>(null);

  const expiry = getExpiry(url.expiresAt);
  const expired = expiry.status === "expired";

  const handleKeep = () => {
    flushSync(() => setConfirming(false));
    deleteRef.current?.focus();
  };

  return (
    <>
      {confirming ? (
        <div
          key="confirm"
          role="group"
          aria-labelledby="delete-title"
          aria-describedby="delete-body"
          onKeyDown={(e) => e.key === "Escape" && handleKeep()}
        >
          <div className="hl-fade-quick px-6 pt-7 pb-8">
            <h2 id="delete-title" className="text-h28">Delete this link?</h2>
            <p id="delete-body" className="mt-2.5 text-body text-panel-ink-soft">
              It will stop opening and be removed from this browser. This can't
              be undone.
            </p>
          </div>
          <div className={actions}>
            <Button type="button" variant="cell" size="cell" autoFocus onClick={handleKeep}>
              Keep it
            </Button>
            <Button type="button" variant="cellSolid" size="cell" onClick={onDelete}>
              Delete
            </Button>
          </div>
        </div>
      ) : (
        <div key="details">
          <dl className="hl-fade-quick flex flex-col gap-5 px-6 pt-7 pb-8">
            <Detail label="Goes to">
              <span className="line-clamp-6">{url.originalUrl}</span>
            </Detail>
            <div className="flex flex-wrap gap-x-9 gap-y-5">
              <Detail label="Created">{formatDate(url.createdAt)}</Detail>
              <Detail label="Expires">{expiry.label}</Detail>
              <Detail label="Characters">
                {url.originalUrl.length.toLocaleString()}{" "}
                <Arrow className="mx-0.5 h-2.5" /> {url.shortUrl.length}
              </Detail>
              {/* The table drops its Clicks column on phones */}
              <div className="min-[761px]:hidden">
                <Detail label="Clicks">{url.clickCount.toLocaleString()}</Detail>
              </div>
            </div>
            {url.note && <Detail label="Note">{url.note}</Detail>}
          </dl>
          {expired && (
            <p className="px-6 pb-8 text-body">
              This link has expired. Shorten the URL again to get a fresh one.
            </p>
          )}
          <div className={actions}>
            <CopyButton
              text={url.shortUrl}
              label="Copy"
              variant="cellSolid"
              size="cell"
            />
            <Button type="button" variant="cell" size="cell" disabled={expired} onClick={onVisit}>
              Visit
            </Button>
            <Button
              ref={deleteRef}
              type="button"
              variant="cell"
              size="cell"
              onClick={() => setConfirming(true)}
            >
              Delete
            </Button>
          </div>
        </div>
      )}
    </>
  );
};

export default LinkPanel;
