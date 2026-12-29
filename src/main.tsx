import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { resolveShortPath } from "@/features/urls";

const FONT_WAIT_MS = 600;

const shortPath = resolveShortPath();

// The headline is the first thing to fade in, so give its preloaded fonts a
// moment to arrive; past that the metric-matched fallbacks take over
const fontsReady = Promise.race([
  Promise.allSettled([
    document.fonts.load("300 1em Inter"),
    document.fonts.load("300 1em Newsreader"),
  ]),
  new Promise((resolve) => setTimeout(resolve, FONT_WAIT_MS)),
]);

fontsReady.then(() => {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <App shortPath={shortPath} />
    </StrictMode>,
  );
});
