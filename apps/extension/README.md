<p align="center">
  <img src="../../docs/media/logo.svg" alt="" width="44"><br>
  <b>SynFlow extension</b><br>
  The Chrome extension itself, built with <a href="https://wxt.dev">WXT</a>, React and Manifest V3.
</p>

<p align="center">
  <img src="../../docs/media/popup.png" alt="The SynFlow popup" width="300">
</p>

See the [main README](../../README.md) for what SynFlow does, how to install it and what it keeps private. This page is for working on the code.

## Commands

Run these from `apps/extension`, or use the `pnpm dev:ext` and `pnpm package:ext` shortcuts from the repo root.

```bash
pnpm dev      # opens a Chrome window with the extension loaded and hot reload on
pnpm build    # writes .output/chrome-mv3, the folder you load unpacked
pnpm compile  # type-check
```

## Where things live

| Path | What it is |
| --- | --- |
| `lib/settings.ts` | Types, defaults and the `chrome.storage` helpers every part shares |
| `lib/engine.ts` | The fatigue score: bump, decay over time, and the scroll-burst detector |
| `entrypoints/background.ts` | Service worker. Tab hops, auto Focus Mode, keyboard shortcuts, context menus and Simplify calls |
| `entrypoints/content/` | Runs on every page. Ruler, tint, burst bar, shield, Simplify panel, bionic text and read aloud, all in one shadow root |
| `entrypoints/popup/` | The toolbar popup: score meter, Focus Mode, tools, tints, bursts and today's stats |
| `entrypoints/options/` | Settings: API key, endpoint, model, blocklist and voice speed |

## How the parts talk

Nothing messages anything else directly. The background worker writes state to `chrome.storage.local`, and every tab and the popup redraw from `storage.onChanged`. That's why turning Focus Mode off in one tab turns it off everywhere, and why a sleeping service worker loses nothing.

The score is saved with the time it was written, and the decay is worked out when it's read, so no timer has to keep running.

## Permissions

| Permission | Why |
| --- | --- |
| `storage` | Settings, the score and today's stats |
| `tabs` | Noticing how quickly you change tabs |
| `contextMenus` | The right-click Read aloud and Simplify items |
| Host access | Drawing the ruler and tint on pages, and reaching your API for Simplify |
