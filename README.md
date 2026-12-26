# parts-work.dk: coaching website

Philipp Mitterhofer's coaching website, live at **https://www.parts-work.dk**.

It's a plain website: each page is one HTML file with its own styles and scripts inside. There is no build step. Whatever is in the `main` branch is what's online (GitHub Pages publishes it within 1–2 minutes).

**Quick links**
- ✏️ Edit blog posts and workshops: **https://app.pagescms.org** (sign in with GitHub)
- 📖 How to add a workshop: **[WORKSHOPS.md](WORKSHOPS.md)**

---

## The pages

| Page | File | What's on it |
|---|---|---|
| **Home** | `index.html` | Hero, *This is for you if…* (`#who`), *How parts-work coaching can help you* (`#what-is`), *How I work* (`#offer`), *My story* (`#story`), *What I offer* with all offers and prices (`#work`), contact (`#contact`). |
| **Parts-work** | `parts-work.html` | What parts-work is and what happens in a session. |
| **Workshops** | `workshops.html` | The *Coffee with Your Inner Critic* workshop page, plus *More workshops* when you add others. Content comes from `workshops.json` (edit in Pages CMS). See [WORKSHOPS.md](WORKSHOPS.md). |
| **Blog** | `blog.html` | List of posts and the posts themselves. Content comes from `posts.json` (edit in Pages CMS). Includes the newsletter sign-up. |
| **Session reflection** | `reflect/index.html` → `parts-work.dk/reflect` | Client reflection form with a setup step only you see, and overall feedback. Hidden from search engines. |
| **First-session reflection** | `reflect-new/index.html` → `parts-work.dk/reflect-new` | *"After our first session"* reflection form, English and Danish. Hidden from search engines. |
| **Danish pages** | `da/index.html`, `da/parts-work.html`, `da/workshops.html`, `da/blog.html` | The same four pages in Danish. The **DA / EN** button in the menu switches between them. If you change text on an English page, change the Danish page too. |
| **Booking page** | `book/index.html` → `parts-work.dk/book` | Three options: the free 20-minute call and the 45-minute first session (both open Cal.com), and the newsletter sign-up. For QR codes at workshops. Not in the menu, and hidden from search engines. |
| **Newsletter thank-you** | `thank-you/index.html` → `parts-work.dk/thank-you` | Where Kit sends people after they confirm their newsletter sign-up. Not in the menu, and hidden from search engines. |
| **New-look tools** | `try-v2/`, `reflect-v2/`, `reflect-new-v2/` | Copies of the three tools in the new design. They send answers to the same Google Sheets as the originals. The originals (`try/`, `reflect/`, `reflect-new/`) are untouched and still work, so links on cards and in old emails keep working. |

The menu on every page links to: Parts-work, How I work, Story, Offers, Workshops, Blog, and the **Book** button.

---

## ⚠️ Printed links: don't break these

Some addresses are printed on paper (business cards), so they can't be updated once they're out there. They must keep working.

| Printed address | Where it's printed | What it opens |
|---|---|---|
| **https://www.parts-work.dk/#first** | QR code on the coaching business card | The *Start here* first-session offer (495 kr) on the English homepage. It opens automatically when someone arrives through this link. |
| **https://www.parts-work.dk/book/** | QR codes on Philipp's phone cards for events | The booking page (free call, first session or newsletter). |

**Before you change the site, check that you're not:**
- renaming or removing `id="first"` in `index.html`, or moving that section to another page (the Danish homepage has the same id; keep that too)
- changing the domain, the `www`, or the `CNAME` file
- moving the English homepage away from the root address (`/`)

If one of these has to change, keep an element with `id="first"` on the homepage, or add a redirect, so the QR code still lands somewhere useful.

---

## What you can edit without code (Pages CMS)

Go to **https://app.pagescms.org**, sign in with GitHub, choose **Coaching-site-Pyt** → **main**.

### Blog posts (`posts.json`)
1. **Blog posts** → **Add an entry**.
2. Fill in **Title**, **Web address** (lowercase, dashes, e.g. `my-new-post`), **Topic** (*Good kids*, *Parts work* or *Edges*), **Date**, **Reading time**, **Cover photo**, **Short intro** (shown on the blog overview) and **Text** (leave an empty line between paragraphs).
3. **Save**. The post is live after 1–2 minutes at `parts-work.dk/blog.html#` + the web address.

Cover photos you upload are stored in the `images/` folder.

### Workshops (`workshops.json`)
See **[WORKSHOPS.md](WORKSHOPS.md)** for the full step-by-step guide.

Each workshop also has **Danish:** fields at the bottom. Whatever you write there is shown on the Danish workshops page; anything you leave empty shows the English text instead.

Blog posts have no Danish fields: a post shows on both the English and the Danish blog in the language you wrote it in.

---

## What's written into the code

These things are not in the CMS. Change them in the HTML files (on GitHub: open the file → pencil icon → edit → **Commit changes**), or ask Claude to do it.

| What | Where |
|---|---|
| Offers and prices (free intro call, *A First Commitment*, *Three Months With Your Parts*, *A Full Season Inside*, single session, workshops) | `index.html`, section `#work` |
| Booking links (cal.com) | `index.html`, `parts-work.html`, `workshops.html`, `blog.html` |
| Contact email **Philipp@parts-work.dk** | Every page (footer and buttons) |
| Business address and CVR | Footer of every page |
| The menu | The `<header>` at the top of every page |
| The opening of the inner critic workshop page (label, title, question, crossed-out lines, first paragraphs) | `workshops.html`, near the top of `<main>` |

**Booking links in use**

| Link | Used for |
|---|---|
| `cal.com/philippm/coaching20` | Free 20-minute intro call |
| `cal.com/philippm/light` | *A First Commitment* |
| `cal.com/philippm/core` | *Three Months With Your Parts* |
| `cal.com/philippm/full` | *A Full Season Inside* |
| `cal.com/philippm/single-session` | Single session |

> **Design note (new design, Dec 2026):** the colours, fonts and new sections live in one shared file, `assets/v2.css`, which every main page (English and Danish) loads after its own styles. Change a colour there and it changes everywhere. The soft blot pictures are in `images/blots/`; they were generated for this site and are free to use anywhere.

---

## How the moving parts work

| Feature | Where | How it works |
|---|---|---|
| **Slow-moving pictures** | Every page | The blot pictures (top of each page, the booking section, the workshop header, the three part dots, the circle on the tools) drift, turn or breathe very slowly on their own. Nothing reacts to scrolling. It's all in `assets/v2.css` (look for `drift`, `float`, `pan`, `breathe`). People who've switched on *reduce motion* see them standing still. The old floating shapes were removed in Dec 2026. |
| **Journey line** | Home (*How I work*), Parts-work (*What happens in a session*) | A line draws itself between the numbered steps when the section comes into view. |
| **Crossed-out lines** | Workshops | The critic's lines get crossed out one by one, and a kinder question appears under each. |
| **Mobile menu** | Every page | On phones the top bar shows your name, **Book** and a ☰ button. Tapping ☰ opens the links as a list; tapping a link closes it. |
| **Workshops from the CMS** | Workshops | The page reads `workshops.json`. The first workshop fills the page; the others are listed under *More workshops*. Each one opens at `workshops.html#web-address`. Empty fields are hidden. |
| **Blog from the CMS** | Blog | The page reads `posts.json`. Each post opens at `blog.html#web-address`. |
| **Newsletter sign-up** | Blog (English and Danish), `/book/` | Adds the visitor to the Kit form *Parts-work newsletter* (`newsletter.js`). Kit then emails them a link to confirm. The sender address, email text and the *Parts-work letter* design are set in Kit; that design uses `images/newsletter-header.jpg`, so keep the file. |
| **Reflection forms** | `reflect/`, `reflect-new/` | Answers are sent to a Google Sheet through a Google Apps Script web app (the `script.google.com/macros/...` address in each form). If you ever make a new Apps Script, update that address in both forms. |

---

## Files

| File / folder | What it is |
|---|---|
| `index.html`, `parts-work.html`, `workshops.html`, `blog.html` | The main pages |
| `reflect/`, `reflect-new/` | The client reflection forms |
| `posts.json` | Blog posts (edited in Pages CMS) |
| `workshops.json` | Workshops (edited in Pages CMS) |
| `.pages.yml` | Tells Pages CMS which fields to show for blog posts and workshops |
| `images/` | Photos uploaded through Pages CMS |
| `philipp.jpg` | Photo on the home page |
| `favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `site.webmanifest` | Browser and phone icons |
| `CNAME` | Connects the site to www.parts-work.dk. Don't change it. |
| `README.md`, `WORKSHOPS.md` | These guides |

---

## Publishing

The site is published with **GitHub Pages**: *Settings → Pages → Deploy from a branch → `main` / `(root)`*. The domain **www.parts-work.dk** is registered at one.com and points to GitHub through the `CNAME` file.

Any change saved to `main` (from Pages CMS, from GitHub's editor or from Claude) is online after 1–2 minutes. If you don't see it, do a hard refresh (Ctrl + Shift + R / Cmd + Shift + R).

### Undo a change
Every save is stored in the repository history. On GitHub, open **Commits**, find the change, and use **Revert**, or ask Claude to undo it.
