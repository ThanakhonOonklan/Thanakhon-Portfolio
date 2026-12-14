# Thanakhon Portfolio Hero Redesign Plan

The attached image is the 100% visual target for the desktop Hero’s typography and text placement. Use Thanakhon’s portrait and editable English placeholders for the personal introduction, caption, news, and quote. Keep project content in the existing Projects section and archive. The navbar is removed from both `/` and `/projects`. Light and Dark apply across the website.

[Open the detailed implementation prompt](hero-redesign-prompt.md)

## What the repository already provides

| Area | Finding |
| --- | --- |
| [Current Hero](../src/components/sections/Hero.tsx) | The portrait already overlaps a background wordmark. The current wordmark uses outlined Anton, shows the full name, and has a pink pointer spotlight. The new Hero uses a solid, high-contrast serif wordmark and a separate signature. |
| [Original portrait](../public/images/profile/profile-3.jpg) | The file contains a 976 × 1313 transparent PNG despite its extension. About 22.5% of the canvas above the subject is transparent. Trimming that space makes it easier to scale the visible portrait and align the head near the frame. |
| [Home](../src/app/page.tsx) and [project archive](../src/app/projects/page.tsx) | Both currently render the shared Navbar. Removing it also removes their language control, so place that control in the pages’ content. The existing projects link and Back to Home link provide a route between pages. |
| [Theme provider](../src/providers/ThemeProvider.tsx) and [global styles](../src/app/globals.css) | The app already uses `next-themes` and a root class. Several surfaces and controls still use fixed colors for a dark background, including the archive and the GitHub contribution calendar. |

## Match the attached image

Use the image as the source of truth for type appearance, baseline positions, alignment, relative scale, spacing, overlap, and whitespace. Start with the screenshot’s roughly 1.88:1 composition and measure positions inside the frame. The percentages below are starting anchors for the visual comparison.

| Reference position | Editable English copy and treatment |
| --- | --- |
| Upper left, near x 5%, y 4% | Place the compact language selector in the narrow column beside **SELF INTRODUCTION**. Under the heading, set the English adaptation of the reference’s opening in small serif. **Like the pizza everyone looks forward to, I hope you’ll look forward to seeing me too. Hi, I’m Thanakhon!** |
| Upper right, near x 72%, y 13% | Set **[City], [Date]** in slanted script and **A Personal Note** in compact bold serif beneath it. Place the theme button nearby and keep the descending line ornament at the upper-right frame corner. |
| Left above the wordmark, near x 4%, y 28% | Set **FRONTEND DEVELOPER** in widely tracked uppercase. Give it the same separation from the wordmark as the small line in the reference. |
| Across the middle, around y 36–62% | Set **THANAKHON** as one solid high-contrast serif H1. It spans almost the entire inner frame. The portrait covers the middle letters while the ends remain legible. |
| Right beneath the wordmark, near x 75%, y 62% | Set **Thanakhon** in a flowing signature font. Align it under the right end of the wordmark as a foreground layer. |
| Lower left, near x 5%, y 75% | Set **Current News !!** in bold italic serif. Place **A little update from everyday life. There’s more to share soon.** beneath it in smaller serif over about two lines. |
| Lower right, near x 67%, y 79% | Set **The Question Is:** in bold upright serif and keep the reference’s line **It’s not impossible, it’s just hard** beneath it. Put the small editable attribution **— [Quote credit]** toward the right edge. |
| Right edge, around y 70–91% | Place a spaced vertical **SCROLL** label and a thin rule. Link the cue to `#about`. |

Exact font family names are unverified from the attached raster image. Match the letterforms visually. Start by comparing Bodoni Moda and Instrument Serif for the wordmark and Allura for the signature. Match the screenshot’s contrast between thick stems and hairline serifs, capital height, tracking, and signature slant before choosing the final fonts.

## Implementation sequence

1. **Remove the navbar.** Remove the shared Navbar from both route entry points. Remove the desktop nav, mobile hamburger, drawer, and any spacing reserved for that component. Keep the existing archive Back to Home link. Place the theme and language buttons inline with the archive title and within the Hero composition on the home page.
2. **Build the Hero composition.** Use a thin square-cornered frame and a layered grid. The wordmark sits behind the portrait. The signature, copy and controls sit above it. Use font variables scoped to Hero typography and one semantic H1. Give the language and theme controls their own compact positions within the composition.
3. **Prepare the portrait.** Trim the transparent canvas to make a Hero-specific WebP with alpha. Keep the source photo for its existing uses. Give `next/image` real dimensions and responsive `sizes`. Keep the face close to the top frame and the body anchored at the bottom, with the hand fully visible.
4. **Make copy easy to edit.** Put the English sample copy from the table in the existing `hero` translation group. Give the city and date, personal note, news, quote, and attribution separate keys. Keep the current EN, TH and JA locale support and allow room for longer translations. Use a real `#about` link for the Scroll cue.
5. **Apply the theme across both routes.** Reuse the existing provider and one reusable theme button. Start new visitors in Light mode, with a `#EEEEEE` main canvas and `#111111` ink. Use `#111111` and `#EEEEEE` in Dark mode. Persist the selected theme across navigation and reloads. Move fixed UI colors to semantic tokens, including controls, page chrome, the contribution calendar, note form, project rows, and gallery overlays.
6. **Add GSAP motion.** Use a scoped timeline through the existing GSAP setup. Animate the frame and wordmark, settle the portrait with a small transform, and reveal the copy. Keep the portrait visible from first paint. Use ScrollTrigger to fade the scroll cue and respect reduced motion. Theme and locale changes keep the current animation state.
7. **Adapt the composition to narrow screens.** Scale the desktop grid and portrait on tablets. On phones, keep the intro and controls at the top, the name behind the portrait, and the two lower copy blocks in reading order. Let the frame grow to fit and place the scroll cue horizontally.

## Acceptance checks

- Compare the Hero side by side with the attached image at 1366 × 720 and 1440 × 800. Confirm the type style, spacing, baselines, corner positions, portrait scale, wordmark overlap, and signature position.
- Review widths of 768, 390 and 320 pixels in EN, TH and JA. Check the wordmark, face, hand, focus states, and all controls for clipping and overflow.
- Confirm both routes render without a navbar, hamburger menu, drawer, or reserved header gap. Check the archive and returning home through the existing links.
- Change theme on both routes, navigate between them, and reload. Check the page surfaces, labels, forms, calendar, and project archive in each mode.
- Verify the Hero contains only the reference-style personal copy, the name and role, and the language, theme, and Scroll controls. Test keyboard activation, reduced motion, and the Scroll link to `#about`. Run `npm run lint`, `npm test`, and `npm run build`.
