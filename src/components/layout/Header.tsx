import { Button } from "@/components/ui/button";
import { Link } from "@/components/ui/link";
import { GITHUB_URL } from "@/lib/site";
import { PATHS } from "@/lib/router";
import Logo from "./Logo";

const Header = ({ page }: { page: "home" | "links" | "status" }) => (
  <header className="mx-auto flex h-20 w-full max-w-[1680px] shrink-0 items-center justify-between gap-6 border-b border-line px-8 max-sm:px-5">
    <Logo />
    {page === "home" && (
      <nav aria-label="Main" className="flex gap-7 text-label">
        <Link href={PATHS.links} className="hl-link">
          Your links
        </Link>
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="hl-link">
          GitHub
        </a>
      </nav>
    )}
    {page === "links" && (
      <Button asChild>
        <Link href={PATHS.home}>Shorten a link</Link>
      </Button>
    )}
  </header>
);

export default Header;
