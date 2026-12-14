# Portfolio: Audit + Decisions + Work Plan

Date: 2026-12-14 · Status: **draft, waiting for owner approval before any code changes**

## 1. Intent

Remove the visitor-tracking/email system, replace it with a public **Visitor Notes** section, add 2 new certificates, switch the language button to flags (JP later), and fix the remaining audit issues in priority order.

**Non-goals:** no admin page, no email notifications of any kind, no JP translation in this round, no changes to intentionally-English headings in TH mode.

## 2. Decisions made with the owner

| # | Decision |
|---|----------|
| D1 | Remove visitor tracking completely (confirmed). CV download button stays, but no notification. |
| D2 | Add a **Visitor Notes** section placed **before Contact**. Contact stays as is. |
| D3 | Visitors write a public note (name + message). Everyone sees it. Each note shows date + time. |
| D4 | Notes go live **immediately** after passing automatic filters. No approval queue, no admin page. |
| D5 | Storage: **Upstash Redis** (already in the project). Deleting a bad note = Upstash dashboard. |
| D6 | UI reference: owner's screenshot. Left = form (Name, Comment, status message, Post button). Right = list with initials avatar, name, timestamp, "N Entries" badge. |
| D7 | Language button becomes a **row of flags** (🇬🇧 🇹🇭 now, 🇯🇵 later). Final phase adds `ja.json` + JP. |
| D8 | English headings inside TH mode are intentional. Do not "fix" them. |
| D9 | Add 2 certificates: Sea x OpenAI Codex Hackathon Thailand 2026 (`Thanakhon Oonklan.png`) and ASEAN Foundation AI Career Readiness, 21 Oct 2026 (`linkedin.jpg`). |

## 3. Visitor Notes design

- **API:** `POST /api/notes` (create), `GET /api/notes` (latest N, newest first).
- **Redis:** list `notes` (LPUSH + LTRIM to cap, e.g. 200). Each item is JSON `{id, name, text, createdAt}` with `createdAt` an ISO UTC string. Display in the visitor's locale, timezone Asia/Bangkok.
- **Spam / profanity filter (server-side, never trust the client):**
  1. Rate limit per IP: 3 notes/hour (reuse the atomic `SET NX EX` / single-script approach, not `INCR` then `EXPIRE`).
  2. Honeypot hidden field: if filled, silently drop.
  3. Length: name 1–40, text 1–500 after trim.
  4. Reject notes containing links (`http`, `www.`, common TLDs).
  5. Profanity list TH + EN in one editable file `src/lib/profanity.ts`. Normalise (lowercase, strip repeated chars/zero-width) before matching.
  6. Render as plain text only (React escapes). Never `dangerouslySetInnerHTML`.
  7. Same-text duplicate within 10 min from same IP → reject.
- **UI states:** idle, sending, success ("Your comment is now live."), error (rate limited / blocked word / too long), empty list.
- **Env:** reuses `UPSTASH_REDIS_REST_URL` / `_TOKEN`. `RESEND_API_KEY` and `NOTIFY_EMAIL` become unused → remove from Vercel and `.env.local`.
- **i18n:** section labels in EN/TH (JP added in the last phase).

## 4. Work order (by priority)

### P0: Do first
1. **Remove visitor tracking.** Delete `src/app/api/visitor/*`, `src/lib/visitor.ts` (keep only helpers that Notes reuses, move them), `src/hooks/useVisitorTracker.ts`, `src/components/VisitorTracker.tsx`, its export in `hooks/index.ts`, the `<VisitorTracker />` in `layout.tsx`, and the `fetch('/api/visitor/resume')` `onClick` in `About.tsx` and `Contact.tsx`. Uninstall `resend`. Resolves old issues #1, #2 (email part) and part of #13.
2. **Image weight.** Convert `Certificate-VocationalSkills.png` (10.3 MB) to webp ≤ 500 KB; compress the other PNGs (`Robotic` 1.1 MB, `Thanakhon Oonklan.png` 1.1 MB, project PNGs 0.5–0.7 MB). Switch `ProjectCaseStudy` main/thumbnail `<img>`/`motion.img` and `lightbox.tsx` to `next/image` or at least `loading="lazy"` + sized webp. The old file stays in git history; accept it, or rewrite history only if the owner wants.

### P1: Features requested
3. **Visitor Notes** (section 3) before Contact; add nav entry + `nav.visitor_notes` keys.
4. **Certificates:** add the 2 new entries to `data/certificates.ts`; make the About "certificates" stat count from `certificates.length` instead of hardcoded `7`. Note: LinkedIn cert spells the name "Thonakhon"; shown as-is unless the owner requests a corrected one.
5. **Flag language switcher** in `Navbar.tsx`, data-driven list so JP is one more entry. Needs `aria-label` + `aria-pressed` per flag. Windows does not render flag emoji, so use SVG flags (e.g. inline SVGs or `flag-icons`) instead of 🇹🇭 text.

### P2: Correctness / SEO
6. **SEO + sharing:** add `openGraph` + `twitter` metadata (title, description, image) in `layout.tsx` and `projects/layout.tsx`. Make the second Hero `<h1>` (spotlight layer) a `<span aria-hidden>`.
7. **GitHub calendar years** (`About.tsx:35`): derive from the current year instead of `[2026, 2025]`.
8. **Single source of truth:** `/projects` page has its own project list and Navbar hardcodes `#project-5`, `#experience-0`. Generate both from `data/projects.ts` / experience data so ids cannot drift.
9. **Email mismatch:** `SOCIAL_LINKS.email` (`thanakhon.oonklan@gmail.com`) vs `messages/*.json` (`thanakhonyocj@gmail.com`). Owner to confirm the correct one (see section 6).
10. **Hero re-render:** replace per-pointermove `setState` with CSS variables set via ref.

### P3: UX / a11y
11. Navbar anchor scroll should use Lenis `scrollTo` (verify in browser first; not yet confirmed as a bug).
12. Desktop dropdown opens on hover only → add keyboard/focus support.
13. Line QR modal: close on `Esc`, focus handling, `role="dialog"`.
14. Respect `prefers-reduced-motion` for Lenis/GSAP reveals.

### P4: Cleanup
15. Remove unused: `navItems` (`data/navigation.ts`), `SOCIAL_LINKS`/`PERSONAL_INFO` if still unused, dead `gsap-reveal` classes in Projects/Skills/Certificates/Contact, `ThemeProvider` `enableSystem` (site is dark-only).
16. "View All Projects" `<a href="/projects">` → `next/link`.
17. `package.json` name `portfolie-v1` → fix; align `eslint-config-next` with `next` (16.1.x).
18. Repo root notes (`agent.md`, `PLAN.md`, `thanakhon_profile_summary.md`, `SEO-SDLC-Name-Search-Only.md`): check whether the repo is public and whether these should stay.
19. Add a few tests for the new Notes API (filter + rate limit); the project currently has none.

### P5: Last phase
20. **Japanese (JP):** add `src/messages/ja.json`, extend `Locale` type + `LocaleProvider` + flag list (🇯🇵), JP font (e.g. Noto Sans JP) in `layout.tsx`.

## 5. Known limits / risks

- Public notes with no approval means something bad can appear briefly; mitigation is the filter + rate limit + a manual delete in the Upstash dashboard.
- Redis list capped at ~200; older notes drop off. Upgrade to a database if the owner wants permanent history.
- IP rate limiting is best-effort (shared IPs, VPNs).
- `next build` has not been run yet; run it after P0 and after each phase.
- Old audit items already resolved by D1: unauthenticated email spam, non-atomic email rate limit, ping heartbeat resends.

## 6. Waiting on the owner

- [ ] Which contact email is correct: `thanakhon.oonklan@gmail.com` or `thanakhonyocj@gmail.com`?
- [ ] Should the "Thonakhon" spelling on the LinkedIn certificate be kept?
- [ ] Are `agent.md`, `PLAN.md`, `thanakhon_profile_summary.md` OK to remain in a (possibly public) repo?
- [ ] Rewrite git history to drop the 10 MB PNG, or leave it?
- [ ] Profanity list: any words you specifically want blocked or allowed?
