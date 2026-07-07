# Ceramic Portfolio Website — Design Spec

**Date:** 2026-07-03
**Status:** Approved

## Overview

A static portfolio website for a ceramic design graduate (MFA) to showcase ~20 ceramic works for job seeking and personal branding. Chinese-English bilingual, wabi-sabi visual style.

## Tech Stack

- **Framework:** Astro (static site generator)
- **Content:** Markdown files (one per work)
- **Deployment:** GitHub Pages (free hosting)
- **Languages:** zh-CN + en (bilingual — language toggle on each page, default zh)

## Visual Design

### Style Direction
Wabi-sabi / quiet elegance — earthy tones, generous whitespace, serif-only typography. The site recedes to let the ceramic works speak.

### Color Palette
| Role | Hex | Usage |
|------|-----|-------|
| Background | #F5F0E8 | Page background |
| Body text | #8B7355 | Paragraphs, secondary text |
| Heading | #6B5B4F | Titles, emphasis |
| Divider | #D4C5B2 | 1px separators, borders |
| Accent | #A08060 | Links, interactive elements |

### Typography
- **Chinese headings & body:** Noto Serif SC (思源宋体)
- **English headings & body:** Cormorant Garamond
- No sans-serif fonts used anywhere — uniform warmth

### Design Principles
- Generous whitespace throughout
- Images dominate; text is restrained
- 1px #D4C5B2 dividers, no heavy borders
- Subtle rounded corners (2-4px) on image containers

## Site Structure

```
/                          Home — hero image + name + tagline + CTA
/works/                    Work list — thumbnail grid grouped by category
/works/[slug]/             Work detail — image carousel + info
/about/                    About — photo + education + exhibitions + philosophy
/contact/                  Contact — email + social links
```

### Home Page
Single large hero image (signature piece), artist name, one-line philosophy, downward guidance to browse works. Like a gallery poster — establish atmosphere first, then invite exploration.

### Work List Page
Thumbnail grid with two sections:
- **日用器皿** (Functional Tableware) — cups, plates, bowls, etc.
- **艺术作品** (Art Objects) — exhibition/award-winning pieces

Each thumbnail: image + title + year. Click through to detail page.

### Work Detail Page
Multi-image carousel above, information block below:
- Title (zh + en)
- Year
- Technique (e.g. 手工拉坯, 还原烧)
- Material (e.g. 景德镇高白泥)
- Dimensions
- Description paragraph (zh + en)

### About Page
Portrait photo, education (undergrad + grad), exhibition history, awards, artist statement / creative philosophy.

### Contact Page
Email address, social media links (WeChat, Instagram, Xiaohongshu as applicable).

## Content Model

Each work is a Markdown file with frontmatter:

```yaml
---
title:
  zh: 青釉斗笠碗
  en: Celadon Conical Bowl
category: tableware    # "tableware" | "art"
year: 2024
technique:
  zh: 手工拉坯 · 还原烧
  en: Hand-thrown · Reduction Firing
material:
  zh: 景德镇高白泥
  en: Jingdezhen Kaolin
dimensions: ø12 × H6 cm
images:
  - bowl-01.jpg
  - bowl-02.jpg
  - bowl-03.jpg
order: 1
---

(description in zh)

(en description)
```

## i18n Strategy

Single page with language toggle (中 / EN) in the top-right corner. All text on the page switches in-place — no separate URL per language. The toggle persists across navigation via a simple client-side store. Default language is Chinese.

Route structure stays flat:
```
/           → Home (zh default, toggle to en)
/works/     → Work list
/works/bowl → Work detail
/about/     → About
/contact/   → Contact
```

Static page content (about, contact) is kept in a translations dictionary. Work content uses the bilingual frontmatter fields shown in the content model above.

## Responsive Behavior

- **Desktop:** Full layout as designed
- **Tablet:** Grid reduces columns, spacing adjusts
- **Mobile:** Single column, carousel becomes swipe, split layouts stack vertically

## Out of Scope

- CMS / admin panel
- E-commerce / shopping cart
- Analytics (can add later)
- Custom domain setup (use GitHub Pages default, can configure later)
- Dark mode

## Future Considerations

- Add more works beyond 20 by adding Markdown files
- Add CMS (e.g. Decap CMS) if self-management becomes necessary
- Add custom domain
- Add simple analytics (e.g. Plausible)
