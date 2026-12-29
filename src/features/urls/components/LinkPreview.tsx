import type { Ref } from "react";
import { Arrow } from "@/components/ui/arrow";
import { CopyButton } from "@/components/ui/copy-button";
import { Fade } from "@/components/ui/fade";
import CharGrid from "./CharGrid";

const LONG_MIN = 100;

interface LinkPreviewProps {
  /** The short link's half: counts, status and copy button */
  resultRef: Ref<HTMLDivElement>;
  longUrl: string;
  shortUrl: string;
  code: string;
  status: string;
  /** Set once the link is saved; changing it stamps the code in */
  savedId?: string;
}

/** The long URL and its short link drawn to the same scale, side by side. */
const LinkPreview = ({
  resultRef,
  longUrl,
  shortUrl,
  code,
  status,
  savedId,
}: LinkPreviewProps) => {
  const from = longUrl.length;
  const to = shortUrl.length;

  return (
    <div className="flex flex-col min-[1160px]:flex-row">
      <div
        // Long URLs scroll inside the square, so it has to take focus
        tabIndex={from > LONG_MIN ? 0 : undefined}
        className="max-h-[490px] shrink-0 overflow-y-auto focus-visible:-outline-offset-3 max-[1160px]:border-b max-[1160px]:border-line min-[1160px]:w-[490px]"
      >
        <CharGrid
          text={longUrl}
          label={`Long URL, one character per square: ${longUrl}`}
          min={LONG_MIN}
          columns={20}
          step={2}
          className="-mb-px grid-cols-10 text-[clamp(15px,1.5vw,22px)] max-[1160px]:-mr-px sm:max-[1160px]:grid-cols-20"
        />
      </div>

      <div
        ref={resultRef}
        className="relative flex min-w-0 flex-1 flex-wrap content-between justify-between gap-y-10 overflow-hidden"
      >
        <Fade
          as="span"
          step={3}
          className="hl-bloom hl-bloom-lime -right-[330px] -bottom-[400px] h-[760px] w-[980px]"
        />
        <Fade step={2} className="relative flex-[1_0_100%] px-5 pt-12 sm:px-10">
          <p className="hl-serif flex items-center gap-[0.16em] text-[clamp(72px,9.4vw,136px)] leading-[0.9] lining-nums">
            {from.toLocaleString()} <Arrow /> {to.toLocaleString()}
          </p>
          <p className="mt-3.5">
            {to < from ? "characters" : "characters. This one was already short."}
          </p>
        </Fade>
        <Fade step={2} className="relative flex-[1_1_240px] self-end px-5 pb-9 sm:pl-10">
          <p role="status" className="text-body">
            {status}
          </p>
          <p className="mt-1.5 mb-5 text-h28 wrap-anywhere">/{code}</p>
          {savedId && (
            <div key={savedId} className="hl-fade-quick">
              <CopyButton text={shortUrl} label="Copy short link" />
            </div>
          )}
        </Fade>
        <CharGrid
          text={shortUrl}
          label={`Short link, one character per square: ${shortUrl}`}
          min={32}
          columns={8}
          codeFrom={to - code.length}
          stamp={savedId}
          edge="top"
          step={3}
          className="relative ml-auto w-[min(392px,80%)] grid-cols-8 self-end text-[clamp(15px,1.5vw,22px)]"
        />
      </div>
    </div>
  );
};

export default LinkPreview;
