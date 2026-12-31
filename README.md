# Zap

Long links are ugly, and sign-up forms are worse. Paste a URL and Zap spells it out one character per square, then shows you how short it gets.

No account and no server. Your links stay in the browser that made them.

**Live:** https://zap-it.vercel.app/

## What it does

| Feature | How it works |
| --- | --- |
| **Shorten** | Paste a URL and press "Zap it". `https://` is added if you leave it out. |
| **Live preview** | The long URL and the short link are drawn to the same scale as you type, with the character count of each. |
| **Custom alias** | 3 to 20 letters, numbers, hyphens or underscores. Zap tells you if it's taken. |
| **Code length** | 4, 6, 8 or 10 random characters. The default is 6. |
| **Expiry** | Never, 1 day, 7 days or 30 days. |
| **Note** | A reminder for yourself. It never becomes part of the link. |
| **UTM tags** | Adds `utm_source`, `utm_medium` and `utm_campaign` to the long URL. |

If you already have a working link for the same URL, Zap points you to it instead of making a second one.

## Pages

| Path | What it shows |
| --- | --- |
| `/` | The form, the preview and how Zap works |
| `/your/links` | Every link you've made, with tabs for the ones expiring within 3 days and the expired ones. Pick a link to copy, visit or delete it. |
| `/{code}` | Opens the long URL, or tells you the link is missing or has expired |

Short codes own every one-part path, so the links page sits at `/your/links`, where no alias can clash with it.

## Good to know

- **Short links only open in the browser that made them.** Send one to a friend and they'll see "This link lives in another browser".
- **Clearing this site's data deletes your links.** There is no other copy.
- **Clicks are your own.** Zap counts each time you open a link in this browser. It isn't traffic data.

This is on purpose. Zap is a personal tool, not a link service for a team.

## Tech stack

| Category | Technology |
| --- | --- |
| Framework | React 19 and TypeScript |
| Build tool | Vite 7 |
| Styling | Tailwind CSS 4, with `class-variance-authority` for button variants |
| Routing | A small router in `src/lib/router.ts` |
| Storage | The browser's `localStorage` |
| Hosting | Vercel |

## Design

Thin lines, square corners and one character per square.

- **Type:** Inter for the interface and Newsreader for the large serif words. Both are self-hosted.
- **Colour:** black on white, with violet for the short code. The links page is white on black.
- **Motion:** text and characters fade in where they sit. Entrances and transitions stop when the visitor asks for less motion.

The colours, type sizes and motion are all in `src/index.css`.

## Run it

You need [pnpm](https://pnpm.io) and Node 20.19 or later (or 22.12 or later).

```bash
pnpm install
pnpm dev       # start the dev server
pnpm build     # check types and build
pnpm preview   # serve the build
pnpm lint
```

There are no environment variables. `vercel.json` sends every path to the app, so short links work on Vercel.

## Project structure

```
src/
├── App.tsx              # Picks the page and its theme
├── index.css            # Colours, type, components and motion
├── main.tsx             # Resolves a short link, then renders the app
├── features/urls/
│   ├── HomePage.tsx
│   ├── LinksPage.tsx
│   ├── draft.ts         # What's in the form before it's saved
│   ├── redirect.ts      # Turns /{code} back into the long URL
│   ├── utils.ts         # Checking URLs, making codes, expiry
│   ├── hooks/useUrls.ts # Create, delete and count links
│   └── components/      # Form, preview, character grid, table, link panel
├── components/
│   ├── layout/          # Header, footer, logo
│   └── ui/              # Button, copy button, fade and other small parts
├── hooks/               # useLocalStorage
└── lib/                 # Router, motion and shared helpers
```

Links are saved under the `shortened-urls` key. Their shape is in `src/features/urls/types.ts`.
