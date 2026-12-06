<p align="center">
  <img src="docs/media/banner.png" alt="SynFlow, a reading ruler for wandering minds" width="100%">
</p>

<p align="center">
  <img src="docs/media/logo.svg" alt="" width="44"><br>
  <b>SynFlow</b><br>
  A Chrome extension that notices when your focus slips and calms the page down.
</p>

<p align="center">
  <a href="https://synflow-lilac.vercel.app"><b>Website</b></a> ·
  <a href="https://synflow-lilac.vercel.app/synflow-extension.zip"><b>Download (86 KB)</b></a> ·
  <a href="#install-it-no-web-store-needed">Install</a> ·
  <a href="#the-tools-and-when-each-one-helps">Tools</a> ·
  <a href="#how-its-put-together">How it works</a> ·
  <a href="#privacy">Privacy</a>
</p>

<p align="center">
  <img alt="Manifest V3" src="https://img.shields.io/badge/Chrome-Manifest_V3-141416?style=flat-square">
  <img alt="WXT and React" src="https://img.shields.io/badge/WXT-React_19-141416?style=flat-square">
  <img alt="Next.js 15" src="https://img.shields.io/badge/site-Next.js_15-141416?style=flat-square">
  <img alt="No account" src="https://img.shields.io/badge/account-none-f5c33b?style=flat-square">
  <img alt="Runs locally" src="https://img.shields.io/badge/data-stays_on_your_laptop-f5c33b?style=flat-square">
</p>

<p align="center">
  <img src="docs/media/hero.jpg" alt="The SynFlow website hero, with a working reading ruler over a physics paragraph" width="100%">
</p>

---

SynFlow is a Chrome extension for people with ADHD and dyslexia, and for anyone who loses their place reading on a screen. It watches for the signs that your focus is slipping, like hopping between tabs every few seconds or scrolling up and down without reading, and when that happens it calms the page down. A reading ruler follows your cursor and dims everything else. Words get a bold anchor. The page can read itself aloud, take on a soft tint, or hide YouTube until your study burst is over.

It runs on your laptop. There's no account and no server, and nothing you read gets sent anywhere unless you ask for it.

This repo has two parts: the extension (`apps/extension`) and the website people download it from (`apps/web`).

## Why I built it

Most reading tools for ADHD and dyslexia work, but you have to remember to turn them on, and the moment you need them is exactly the moment you're least likely to remember. I wanted something that noticed for you.

It started with students reading dense textbook chapters with five lecture tabs open, but the same thing happens to anyone with a research paper, a long email thread or a page of terms and conditions.

## What it does

**Focus Mode** is the switch that turns everything on. Flip it from the toolbar icon, press `Alt+Shift+F`, or let SynFlow flip it when the fatigue score crosses your threshold (60 by default).

**The fatigue score** goes from 0 to 100 and lives in `chrome.storage` on your machine.
- Changing tabs within 3 seconds of the last change adds 12.
- An erratic scroll burst (six direction changes inside four seconds) adds 6.
- Every calm minute takes 8 off, so the score falls back on its own once you settle into a page.

### The tools, and when each one helps

| Tool | What it does | Use it when |
| --- | --- | --- |
| Reading ruler | A band about three lines tall follows the pointer, and everything above and below it dims. | You reach the end of a line and can't find the start of the next one, or your eyes keep jumping down the page. |
| Bionic reading | Bolds the first half of each word. Only touches paragraphs, list items, table cells and headings, never code, inputs or editable fields. Turning it off restores the original text exactly. | Long paragraphs blur together. The bold half gives your eye somewhere to land. Some people love it and some don't, which is why it's one switch. |
| Dyslexia-friendly text | Verdana, wider letter and word spacing, a 1.8 line height, left-aligned text and no italics. | Letters crowd or swim, or justified text leaves rivers of white space. |
| Read aloud | Your computer's own voice reads from where you are, and each word is highlighted as it's spoken. Press `Alt+Shift+R`, use the popup button, or right-click a selection. | Reading is slow or tiring, and hearing and seeing the same word at once helps it stick. |
| Soft tint | Peach, mint, sage or sky, blended over the page so it doesn't hide anything. | Bright white pages cause glare or visual stress. |
| Focus bursts | 10, 12 or 15 minute timers. A thin bar across the top of every tab empties as time runs out, then a quiet note says to look away for a minute. | Starting is the hard part. A short, visible finish line makes it easier. |
| Distraction shield | During a burst, sites on your blocklist (YouTube, Instagram, Reddit, X, TikTok and a few others by default) sit behind a calm card that says how many minutes are left. You can always click through. | You open a new tab "for a second" and lose twenty minutes. |
| Simplify | Highlight a hard passage, right-click, choose *Simplify with SynFlow*. You get a one-line summary, a few short bullets and an everyday comparison. Facts, formulas and numbers are kept. | A sentence is so dense you've read it three times. |

<table>
<tr>
<td width="36%" valign="top"><img src="docs/media/popup.png" alt="The SynFlow popup: fatigue meter, Focus Mode switch, tools, tints, bursts and today's stats"></td>
<td valign="top">

### The popup

Everything lives behind the toolbar icon. The meter at the top is the fatigue score, and the switch under it is Focus Mode. Below that are the tools, the four tints, the burst timers and today's numbers.

It's black and white on purpose, with one yellow for the things that are on. The idea is that the popup should be the calmest thing on your screen.

</td>
</tr>
</table>

**Today** in the popup shows how many minutes you spent in Focus Mode, how many tab hops it caught and how many bursts you finished. It resets each day and never leaves the browser.

Simplify is the only feature that needs an API key, and the only one that sends anything off your machine: the text you highlighted, sent to the endpoint you chose.

## Free and Pro

Everything above is free and stays free.

There's a Pro plan on the website marked *coming soon*. Nothing in it is built yet. These are the ideas I'd like to explore next:

- **AI study companion** that reads the page with you, answers "what does this mean?" in place, and quizzes you at the end of a burst
- **Parent and teacher digest**, a weekly summary of focus minutes and finished bursts, shared only if the student turns it on
- **Pick up where you left off**, which remembers the exact line you were on in every tab
- **Focus replay**, a timeline of when focus slipped during the day, so you can see your own patterns
- **Eye-guided ruler** that follows your gaze through the webcam, processed on-device
- **Quiet study rooms**, silent shared bursts with friends, showing only that everyone is still going
- **Offline Simplify** with a small model running on your laptop through WebGPU, no key needed
- **PDF and scanned notes** support for the ruler, read aloud and bionic text
- **Personal reading profile** that learns which tools help you and switches them on by itself
- **Sync and a phone reader** to carry your settings and saved pages to your phone

## Install it (no Web Store needed)

SynFlow isn't on the Chrome Web Store yet, so you load it the way developers test extensions. It takes about two minutes.

1. Download `synflow-extension.zip` (86 KB) from the website, or build it yourself (see below), and unzip it. You'll get a folder called `synflow`. Keep it somewhere permanent like Documents, because Chrome loads the extension from that folder.
2. Open `chrome://extensions`. Chrome won't open that address from a link, so paste it into the address bar.
3. Turn on **Developer mode** (top-right corner).
4. Click **Load unpacked** and choose the `synflow` folder.
5. Pin SynFlow from the puzzle-piece menu so the icon sits next to the address bar.

This also works in Edge, Brave and Arc. Phones can't run desktop extensions.

### Shortcuts

| Keys | Does |
| --- | --- |
| `Alt+Shift+F` | Turn Focus Mode on or off |
| `Alt+Shift+R` | Read the page aloud from where you are, press again to stop |

You can change them at `chrome://extensions/shortcuts`.

## Settings

Click the SynFlow icon, then **Settings** at the bottom of the popup.

- **API key**: an OpenAI key works out of the box. It's stored only in this browser profile's extension storage.
- **API base URL**: any OpenAI-compatible endpoint (`/chat/completions`). The default is `https://api.openai.com/v1`; Groq, Together, OpenRouter or a local server work too.
- **Model**: `gpt-4o-mini` by default.
- **Blocklist**: one site per line for the distraction shield.
- **Voice speed** for read aloud.

Everything except Simplify works without a key.

## Run it yourself

You'll need Node 20+ and pnpm 10.

```bash
pnpm install

pnpm dev:ext        # Chrome opens with the extension loaded and hot reload on
pnpm dev:web        # the website on http://localhost:3001
pnpm package:ext    # builds the extension and puts synflow-extension.zip in apps/web/public
pnpm build:web      # package:ext, then a production build of the site
```

## How it's put together

```
apps/
  extension/                  WXT + React, Manifest V3
    lib/settings.ts           types, defaults and chrome.storage helpers shared by every part
    lib/engine.ts             the fatigue score: bump, decay, and the scroll-burst detector
    entrypoints/background.ts service worker: tab hops, auto Focus Mode, shortcuts, context menus, Simplify calls
    entrypoints/content/      runs on every page: ruler, tint, burst bar, shield, simplify panel, bionic text, read aloud
    entrypoints/popup/        the toolbar popup (score meter, tools, tints, bursts, today's stats)
    entrypoints/options/      the settings page (API key, endpoint, model, blocklist, voice)
  web/                        Next.js 15 landing page and download
scripts/package-extension.sh  builds the extension and zips it for the website
eve/                          the original product requirements and design notes
```

A few decisions worth knowing about:

- **Pages never talk to each other.** The background worker writes the score and Focus Mode state to `chrome.storage`, and every tab redraws from `storage.onChanged`. Turning Focus Mode off in one tab turns it off everywhere, and a service worker that goes to sleep loses nothing.
- **Everything SynFlow draws on a page lives in one shadow root**, so a site's CSS can't break the ruler or the panel, and SynFlow's CSS can't break the site. The exceptions are the bold tags for bionic reading and the dyslexia font override, which have to sit in the page.
- **Read aloud doesn't touch the page's HTML.** It walks the text nodes, speaks them in sentence-sized pieces with `speechSynthesis`, and highlights the current word with the CSS Custom Highlight API, so nothing on the page is rewritten.
- **The model's answer is never inserted as HTML.** Simplify turns the reply into paragraphs and list items with `textContent`, so a page can't inject markup through it.
- **The score decays by time, not by timers.** The worker stores the score with the time it was written and works out the decay when it's read, so nothing has to keep running in the background.

## The website

`apps/web` is a single page built with Next.js 15, Tailwind CSS 4, GSAP, Lenis smooth scrolling, anime.js and two Hairline line drawings. It's live at **[synflow-lilac.vercel.app](https://synflow-lilac.vercel.app)**.

<p align="center">
  <img src="docs/media/lens-ruler.jpg" alt="The lens chapter where the reading ruler slides in" width="49%">
  <img src="docs/media/lens-bionic.jpg" alt="The lens chapter where words get a bold anchor" width="49%">
</p>
<p align="center">
  <img src="docs/media/lens-shield.jpg" alt="The lens chapter where the burst timer runs out and the shield appears" width="49%">
  <img src="docs/media/pricing.jpg" alt="Free and Pro plans" width="49%">
</p>

The design is built around how ADHD and dyslexic readers actually read. It uses very few colours: off-white paper, near-black ink and one highlighter yellow, used only where your eye should go. Small textures keep it from feeling flat: a fine film grain over everything, dot grids that fade out at the edges, hatching on the Pro card. The type is Lexend at 18px with a loose line height, with JetBrains Mono for numbers. Nothing is italic, nothing is justified, and nothing flashes.

- The hero is a working copy of Focus Mode on a physics paragraph. The ruler follows your cursor or finger, and the controls do what the extension does.
- A short statement fills in word by word as you scroll, and the highlighter sweeps across the key phrase.
- A slow strip of things people read (textbooks, research papers, terms and conditions) scrolls past and pauses when you hover it.
- *How it notices* is pinned while scrolling plays out a study session: tabs flicker, the page jitters, the fatigue meter climbs past 60, and Focus Mode fades in.
- *The lens* is the centrepiece, a ring pinned in the middle of the screen while you scroll through six chapters. A scattered page settles, the ruler slides in, words go bold, read aloud highlights them one by one, the tint warms the page, and the burst timer runs down until the shield appears. Each chapter has the plain use case on the left and the spec on the right.
- Two Hairline figures draw the ruler and a focus burst in isometric line.
- Pricing is two small cards: the free plan, and Pro marked coming soon.
- The page ends on a ring of tick marks and one line, "Give your focus a ruler."
- The logo is a lens: a circle with three lines, the middle one running straight through. It's one colour and works at 16px.
- Motion respects `prefers-reduced-motion`, hover effects only run on devices with a real pointer, and the layout respects the notch and home-bar safe areas.

<table>
<tr>
<td width="30%" valign="top"><img src="docs/media/mobile.jpg" alt="SynFlow website on a phone"></td>
<td valign="top">

### On a phone

The extension needs a desktop browser, but the site works on a phone. The ruler follows your finger, the sections stack in reading order, and the install section says plainly that you need a laptop to add it.

Photographs are from Wikimedia Commons (CC BY 2.0 and CC BY-SA 4.0). Credits are in the site footer.

</td>
</tr>
</table>

## Privacy

| What | Where it goes |
| --- | --- |
| Tab-change timing, scroll direction changes | Turned into one number in `chrome.storage.local`. The raw events aren't kept. |
| Today's stats | `chrome.storage.local`, reset daily |
| Your settings, blocklist and API key | `chrome.storage.local`, in this browser profile only |
| Page text, history, keystrokes | Never stored or sent. Read aloud speaks the page through your computer's own voice. |
| Text you choose to Simplify | Sent to the API endpoint you set, only when you click Simplify |

Permissions: `storage`, `tabs` (to notice tab changes) and `contextMenus` (for the right-click items). Host access lets the content script draw on pages and lets Simplify reach your API.

## What's next

- A Chrome Web Store listing
- The Pro ideas above, starting with pick up where you left off and offline Simplify
- MathML rendering and colour-coded variables for STEM pages

## A note on what this is

SynFlow is a study aid. It doesn't diagnose or treat ADHD, dyslexia or anything else.

---

<p align="center">
  <img src="docs/media/logo.svg" alt="" width="28"><br>
  <sub>Made by Manas Dhanawat. Built for anyone who has read the same line three times.</sub>
</p>
