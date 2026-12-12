# Anteneh Tariku — Portfolio Upgrade & Google Sites Guide

## Option A (Best Experience): Embed the Full Cinematic Site in Google Sites
Because native Google Sites blocks do not support scroll-linked parallax, custom display fonts (`Instrument Serif` / `Space Grotesk`), 3D book tilt, or a video lightbox modal, we generated **`google-sites-embed.html`** — a single self-contained file with all HTML, CSS, and JavaScript bundled together.

### How to put it in Google Sites
1. Open your Google Site editor (`https://sites.google.com/view/anteneh-tariku-portfolio`).
2. Create a clean page (or clear your Home page), set **Header type → Title only** and delete the default header text/banner so the embed starts right at the top.
3. Click **Insert → Embed → Embed code**.
4. Open `google-sites-embed.html`, copy its entire contents, paste into **Embed code**, and click **Next → Insert**.
5. Drag the embed container edges to **full page width** (12 columns) and drag the bottom handle down so the section displays cleanly (Tip: for true full-viewport cinematic scrolling without double scrollbars, hosting `index.html`, `styles.css`, and `app.js` on **GitHub Pages, Cloudflare Pages, or Firebase Hosting** and linking/redirecting or embedding via URL is even smoother!).

---

## Option B: Direct Fixes if You Keep Native Google Sites Pages
If you also want to keep and polish your existing 5 Google Sites pages directly:

1. **Fix Broken Telegram Link (`contact` page):**
   - Change `http://@anteneh_tariku` → **`https://t.me/anteneh_tariku`**.
2. **Replace `Comic Sans MS` + Harsh `#FF9900`:**
   - In Google Sites **Themes → Custom**, set:
     - Background: `#090A0F` (Dark Obsidian) or `#F6F1E9` (Warm Parchment)
     - Surface / Section emphasis: `#161923` (Dark) or `#EDE5D8` (Warm)
     - Accent color: **`#E88A38`** (Aristotle Burnt Amber)
     - Heading font: **Space Grotesk** (or **Lato** Bold); Body font: **Plus Jakarta Sans** / **Roboto**
3. **Fix Header Contrast & Overlap (`Skills & Expertise`):**
   - Set **Navigation → Color** to **Black** (`#11131B`) instead of Transparent on light pages so white menu text never disappears over the blush background.
4. **Fix Navigation Capitalization:**
   - Rename `contact` → **`Contact`** and `About me` → **`About Me`** for consistent title case.
5. **Uncollapse Home Content:**
   - Turn off "Collapsible" on `WHAT I DO` and `ARISTOTLE` so recruiters see your role, skills, and impact immediately without clicking tiny chevrons.
6. **Fix `Skills & Expertise` Card 04:**
   - Left-align **`04 — COMMUNICATION & RESEARCH`** and restore the missing `—` em-dash to match cards `01`–`05`.
7. **Fix Cropped Hero Portrait & Unlabeled YouTube Buttons:**
   - Reposition/crop the Home banner image focus point upward so your eyes and forehead aren't clipped under the fixed header.
   - Label the two circular YouTube icons on `Project` as **`@ScroogeExplains`** and **`@Shield-k5o`**, and upgrade `http://` links to `https://`.
   - Make `+251 960 833 760` clickable (`tel:+251960833760`) and add a persistent **Footer** across all pages.
