import { Fade } from "@/components/ui/fade";
import { ScrubText } from "@/components/ui/scrub-text";
import CatInBrowser from "./components/drawings/CatInBrowser";
import ShortenHero from "./components/ShortenHero";
import useUrls from "./hooks/useUrls";
import type { CSSProperties } from "react";

const PROMISES = [
  {
    title: "Nothing to sign up for",
    body: "Open the page, paste a URL, press Zap it. That is the whole setup.",
  },
  {
    title: "Nobody else can look",
    body: "Links, notes and click counts never leave this device.",
  },
  {
    title: "No spare copy either",
    body: "Clear this site's data and your links go too. They can't be recovered.",
  },
];

const ALIAS_FACTS = [
  { title: "Goes to", body: "github.com/syntax/url-shortener" },
  { title: "Note", body: "Sharing with team on Slack" },
  { title: "Expires", body: "After 1, 7 or 30 days, or never" },
  { title: "Clicks", body: "Counted each time you open it in this browser" },
];

const KeptHere = () => (
  <section data-theme="dark" className="mt-24 bg-ground text-ink">
    <div className="mx-auto max-w-[1680px] px-4 py-24 sm:py-34">
      <div className="hl-frame [--cell:460px]">
        <div className="hl-cell flex flex-col justify-center gap-9 px-5 py-20 sm:px-8">
          <h2 className="hl-serif text-[clamp(56px,7.6vw,120px)] leading-[0.86]">
            <Fade as="span" className="block">kept in</Fade>
            <Fade as="span" step={1} className="block">this browser</Fade>
          </h2>
          <ScrubText
            className="max-w-[440px]"
            text="Zap has no accounts and no server. Your links live in the browser that made them, so a short link only opens there."
          />
        </div>
        <div className="hl-cell flex items-center justify-center px-6 py-14">
          <Fade step={1} className="w-full max-w-[600px]">
            <CatInBrowser className="block h-auto w-full" />
          </Fade>
        </div>
      </div>
      <div className="hl-frame border-t-0 [--cell:300px]">
        {PROMISES.map(({ title, body }, i) => (
          <div key={title} className="hl-cell px-5 pt-10 pb-12 sm:px-8">
            <Fade step={i}>
              <h3 className="text-h22">{title}</h3>
              <p className="mt-2.5 max-w-[340px] text-body text-ink-soft">{body}</p>
            </Fade>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const NameIt = () => (
  <section className="mx-auto w-full max-w-[1680px] px-4 py-24 sm:py-34">
    <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6 px-1 pb-14 sm:px-8">
      <Fade as="h2" className="text-[clamp(48px,6.1vw,88px)] leading-none font-light tracking-[-0.059em]">
        Call it something
      </Fade>
      <Fade as="p" step={1} className="max-w-[400px]">
        An alias can be 3 to 20 letters, numbers, hyphens or underscores. If
        it's taken, Zap tells you before saving.
      </Fade>
    </div>
    <div className="relative overflow-hidden border border-line">
      <Fade
        as="span"
        className="hl-bloom hl-bloom-sky -top-[300px] -left-[300px] h-[520px] w-[900px]"
      />
      <Fade
        role="img"
        aria-label="/my-repo"
        className="chars-fade hl-serif relative grid grid-cols-8 text-[clamp(38px,10vw,156px)] leading-none tracking-normal"
        style={{ "--pace": "110ms" } as CSSProperties}
      >
        {[..."/my-repo"].map((char, i) => (
          <span
            key={i}
            className="char aspect-auto border-0 pt-[0.2em] pb-[0.26em] font-light not-first:border-l first:text-ink-soft"
            style={{ "--n": i } as CSSProperties}
          >
            {char}
          </span>
        ))}
      </Fade>
      <dl className="hl-frame relative border-x-0 border-b-0 [--cell:260px]">
        {ALIAS_FACTS.map(({ title, body }, i) => (
          <div key={title} className="hl-cell px-5 pt-7 pb-9 sm:px-8">
            <Fade step={i}>
              <dt className="text-caption text-ink-soft">{title}</dt>
              <dd className="mt-2 wrap-anywhere">{body}</dd>
            </Fade>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

const HomePage = () => {
  const { shortenUrl } = useUrls();

  return (
    <main tabIndex={-1} className="outline-none">
      <div className="mx-auto max-w-[1680px]">
        <ShortenHero onShorten={shortenUrl} />
      </div>
      <KeptHere />
      <NameIt />
    </main>
  );
};

export default HomePage;
