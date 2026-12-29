import { Fade } from "@/components/ui/fade";
import { Link } from "@/components/ui/link";
import { PATHS } from "@/lib/router";
import { COPYRIGHT, GITHUB_URL } from "@/lib/site";

const cell = "hl-cell px-5 py-12";

const Footer = () => (
  <footer data-theme="dark" className="bg-ground text-ink">
    <div className="mx-auto max-w-[1680px] p-4">
      <div className="hl-frame text-h22 [--cell:280px]">
        <Link href={PATHS.home} className={cell}>
          <Fade as="span">Shorten a link</Fade>
        </Link>
        <Link href={PATHS.links} className={cell}>
          <Fade as="span" step={1}>Your links</Fade>
        </Link>
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={cell}>
          <Fade as="span" step={2}>GitHub</Fade>
        </a>
      </div>
      <p className="px-4 pt-6 pb-3 text-caption text-ink-soft">{COPYRIGHT}</p>
    </div>
  </footer>
);

export default Footer;
