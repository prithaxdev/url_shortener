import { Fade } from "@/components/ui/fade";
import { Link } from "@/components/ui/link";
import { PATHS } from "@/lib/router";
import type { ShortPathResult } from "../redirect";
import CharGrid from "./CharGrid";
import PulledPlug from "./drawings/PulledPlug";

// Three phone rows; a stray path can be any length
const MAX_CHARS = 72;

const COPY = {
  missing: {
    plain: "This link lives",
    felt: "in another browser",
    body: "Zap keeps links in the browser that created them, so a short link only opens there. If this is that browser, the link has been deleted.",
  },
  expired: {
    plain: "This link",
    felt: "has expired",
    body: "It was set to stop working after a while, and that time is up. Shorten the URL again to get a fresh one.",
  },
};

const ShortLinkStatus = ({
  result,
}: {
  result: Exclude<ShortPathResult, { status: "none" }>;
}) => {
  if (result.status === "redirecting") {
    return (
      <main tabIndex={-1} className="flex flex-1 items-center justify-center p-8 outline-none">
        <p role="status">Opening link</p>
      </main>
    );
  }

  const prefix = `${window.location.host}/`;
  const link = prefix + result.code;
  const { plain, felt, body } = COPY[result.status];

  return (
    <main
      tabIndex={-1}
      className="mx-auto flex w-full max-w-[1680px] flex-1 px-4 pb-4 outline-none"
    >
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden border border-t-0 border-line">
        <CharGrid
          text={link.slice(0, MAX_CHARS)}
          label={link}
          min={24}
          columns={24}
          codeFrom={prefix.length}
          dead={result.status === "expired"}
          className="-mr-px grid-cols-8 text-[clamp(16px,1.7vw,26px)] min-[760px]:grid-cols-24"
        />
        <div className="relative flex flex-1 flex-wrap items-center gap-x-14 gap-y-10 py-14">
          <Fade
            as="span"
            step={2}
            className="hl-bloom hl-bloom-dawn -bottom-[420px] -left-[380px] h-[700px] w-[900px]"
          />
          <Fade step={2} className="relative min-w-0 flex-[0_1_760px]">
            <PulledPlug className="block h-auto w-full" />
          </Fade>
          <div className="relative flex-[1_1_340px] px-5 sm:px-8">
            <h1 className="text-[clamp(42px,4.6vw,76px)] leading-[0.98] font-light tracking-[-0.06em]">
              <Fade as="span" className="block">{plain}</Fade>{" "}
              <Fade as="span" step={1} className="hl-serif block text-[1.09em] text-accent">
                {felt}
              </Fade>
            </h1>
            <Fade as="p" step={2} className="mt-7 max-w-[420px]">{body}</Fade>
          </div>
        </div>
        <div className="hl-frame border-x-0 border-b-0 text-h22 [--cell:300px]">
          <Link href={PATHS.home} className="hl-cell hl-cell-solid px-5 py-10">
            Shorten a link
          </Link>
          <Link href={PATHS.links} className="hl-cell px-5 py-10">
            Your links
          </Link>
        </div>
      </div>
    </main>
  );
};

export default ShortLinkStatus;
