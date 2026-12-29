import { useLayoutEffect } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  HomePage,
  LinksPage,
  ShortLinkStatus,
  type ShortPathResult,
} from "@/features/urls";
import { PATHS, usePath } from "@/lib/router";

const TITLES = {
  home: "Zap | Make Your Links Shorter",
  links: "Your links | Zap",
  status: "Short link | Zap",
};

function App({ shortPath }: { shortPath: ShortPathResult }) {
  const path = usePath();
  const page =
    path === PATHS.home ? "home" : path === PATHS.links ? "links" : "status";

  // On the root element so overscroll matches the page's ground
  useLayoutEffect(() => {
    document.title = TITLES[page];
    document.documentElement.dataset.theme = page === "links" ? "dark" : "light";
  }, [page]);

  return (
    <div className="flex min-h-dvh flex-col">
      <Header page={page} />
      {page === "home" && <HomePage />}
      {page === "links" && <LinksPage />}
      {page === "status" && shortPath.status !== "none" && (
        <ShortLinkStatus result={shortPath} />
      )}
      {page === "home" && <Footer />}
    </div>
  );
}

export default App;
