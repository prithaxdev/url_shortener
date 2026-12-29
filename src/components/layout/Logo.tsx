import { Link } from "@/components/ui/link";
import { PATHS } from "@/lib/router";

const Logo = () => (
  <Link href={PATHS.home} className="flex min-h-11 items-center gap-2 text-h22">
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-6">
      <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
    </svg>
    Zap
  </Link>
);

export default Logo;
