# Detailed Implementation Prompt

Copy the prompt below and attach the original reference image to the implementation task. The [implementation plan](hero-redesign-plan.md) records the repository findings, draft copy, and acceptance checks.

~~~text
TASK

Redesign the home Hero for Thanakhon Portfolio. Use the attached reference image as the 100% visual target for desktop font appearance, typographic hierarchy, and text placement. Keep Thanakhon’s portrait and first name in that composition, with editable English personal copy based on the reference. Remove the navbar completely. Add a single Light / Dark theme that applies across the website, including /projects.

Keep project content out of the Hero. Use the reference’s personal introduction, caption, Current News, and quote blocks. Leave project details and links in their existing sections. The owner will replace the placeholder copy later.

Work in the existing Next.js App Router project. Reuse its Tailwind CSS, GSAP, Lenis, next-themes, and i18next setup. Start by reading src/components/sections/Hero.tsx, src/app/page.tsx, src/app/projects/page.tsx, src/providers/ThemeProvider.tsx, src/app/globals.css, and src/messages/en.json. Inspect the attached reference alongside the current Hero before choosing type or dimensions.

1. MATCH THE ATTACHED IMAGE 100% FOR TYPE AND DESKTOP TEXT PLACEMENT

Use the attached image as the authoritative visual guide. Match the display type, handwritten script, supporting serif type, tracking, line spacing, weight, size relationships, alignment, and whitespace. Place each group at the same relative position inside the frame as its counterpart in the reference. Compare baseline and block positions against the picture at a similar aspect ratio, around 1366 × 720.

Use the original face where a verified font source is available. When the exact family cannot be established from the image, compare the actual letterforms and tune the closest available face. For the main title, start with Bodoni Moda and Instrument Serif as candidates. Compare cap height, stroke contrast, hairline serifs, letter widths, and overall word shape. For the signature, test a connected script such as Allura and compare its slant, stroke weight, and baseline with the reference. Record the final font families and any visible differences in the handoff. The 100% visual target applies even when the family names in the screenshot are unknown.

Build the wordmark and all copy as live text. Apply font variables only where needed. Keep the existing site typography for the other sections. Allow the localized supporting copy to use the existing Thai and Japanese glyph coverage.

2. BUILD THE HERO IN THE REFERENCE COMPOSITION

Draw a single thin rectangular frame with square corners. On desktop, start with about 24 px of inset on the left, top, and right, then adjust by comparison with the reference. Add the short and long vertical strokes that descend from the upper-right frame edge. Remove the old concentric circles, pink pointer spotlight, and outline-wordmark styles from the Hero.

Use these starting positions as percentages of the inner frame. Fine-tune them against the attached image after rendering the actual text and portrait.

- Upper left, around x 5% and y 4%. Place the compact language selector in the narrow column beside the intro. Set “SELF INTRODUCTION” in bold serif. Use “Like the pizza everyone looks forward to, I hope you’ll look forward to seeing me too. Hi, I’m Thanakhon!” as the English adaptation of the reference’s playful opening. Fit the paragraph into the same narrow text block beneath the heading.
- Upper right, around x 72% and y 13%. Set “[City], [Date]” in slanted script over a smaller bold “A Personal Note” line. Keep both as editable placeholders. Put the Light / Dark button next to this group with enough space for the corner ornament and the button’s focus ring.
- Left above the main name, around x 4% and y 28%. Set “FRONTEND DEVELOPER” in widely tracked uppercase. Keep it clearly readable and keep the vertical gap to the wordmark comparable to the small line in the reference.
- Middle, around y 36–62%. Place “THANAKHON” in a single uppercase, solid, high-contrast serif H1. The wordmark nearly spans the frame from left to right. Position the portrait on top of its middle letters while preserving several legible letters on each side. Fit the actual glyph widths inside the frame.
- Right below the wordmark, around x 75% and y 62%. Set “Thanakhon” in flowing handwritten script. Place it in front of the background type and near the right end of the name. Use the first name only in both display layers. Hide the duplicate signature text from assistive technology.
- Lower left, around x 5% and y 75%. Set “Current News !!” as a bold italic serif heading. Follow with the draft personal update “A little update from everyday life. There’s more to share soon.” Set it in small serif over about two lines. Match the reference’s compact, inset caption alignment.
- Lower right, around x 67% and y 79%. Set “The Question Is:” in bold upright serif. Follow with the reference’s line “It’s not impossible, it’s just hard” and set a smaller “— [Quote credit]” at the right. Keep the heading, quote and credit on separate text lines. Treat the credit as an editable placeholder.
- Right edge, around y 70–91%. Use a vertically oriented, spaced “SCROLL” label and thin rule. Make the cue a real link to #about.

Use the portrait as the most prominent element. Start with public/images/profile/profile-3.jpg. Its actual data has transparency, and about 22.5% of the image canvas above the subject is empty. Make an optimized Hero WebP with alpha by trimming the transparent canvas. Keep a small buffer around hair and fingers and preserve the original asset where it already has other consumers. Use next/image with the derivative’s actual dimensions and viewport-appropriate sizes. Keep the portrait visible from the first paint. Place the head near the upper frame, the body at the lower frame, and the hand clear of text and controls. Size the visible silhouette against the frame during the visual comparison.

3. REMOVE THE NAVBAR COMPLETELY

Remove the Navbar imports and renders from both src/app/page.tsx and src/app/projects/page.tsx. Remove the fixed or sticky navigation UI, desktop links row, mobile hamburger and drawer, navigation backdrop, and top spacing reserved for the old component. Clean up navbar-only code, exports, and styles once their consumers are gone.

Place the language and theme buttons inside the Hero composition. On /projects, place the same compact controls inline with the archive title and keep the existing Back to Home link in the page content. Keep the controls visually independent of any header bar. Scroll leads to About from the Hero. View All Projects stays in the Projects section below the Hero.

4. KEEP THE ENGLISH COPY EDITABLE

Enter the supplied English text in the existing hero translation group in src/messages/en.json. Give the intro heading and body, role, city and date, personal note, news heading and body, quote heading and body, quote credit, and scroll label separate editable keys. Update the TH and JA dictionaries to match the new keys and preserve language switching. Keep “THANAKHON” and the handwritten “Thanakhon” recognizable across locales.

Use a real anchor to #about for the Scroll cue. Integrate with existing Lenis behavior where necessary while preserving the hash destination, keyboard activation, and native scrolling as a fallback. Give the portrait descriptive alt text, mark ornamental lines as decorative, and use visible focus styles for all controls.

5. APPLY LIGHT / DARK ACROSS THE ENTIRE SITE

Use a reusable theme button with the existing ThemeProvider and next-themes state. Use Light for an unset preference. Set the Light main canvas to #EEEEEE with primary ink #111111. Set the Dark main canvas to #111111 with primary ink #EEEEEE. Persist the user’s choice between / and /projects and across reloads.

Define semantic values for page and section surfaces, foreground and muted copy, controls, borders, focus, and overlays. Replace fixed UI colors where they break the opposite mode. Check globals.css, layout.tsx, WavyBackground, the home sections, the Visitor Notes form and status states, the GitHub contribution calendar, project cards, the /projects archive, the language menu, and the Lightbox. Keep image, logo, and flag colors true to their source files.

Make the theme button keyboard accessible with a descriptive name and state. Keep its dimensions stable during hydration and ensure the initial page colors follow the saved preference.

6. ANIMATE WITH GSAP

Reuse registerGSAP() and a scoped useGSAP timeline. Build a single entrance of roughly 700–900 ms. Start with the frame and background wordmark, settle the already-visible portrait using a small transform, then reveal the intro and lower copy in a short stagger. Keep the layout stable during the entrance. Use ScrollTrigger to fade the scroll cue after the user leaves the Hero. Clean up the timeline and triggers on unmount. Under prefers-reduced-motion, show the complete composition immediately and keep the links usable. Preserve the current entrance state when the theme or language changes.

7. MAKE THE FRAME AND TYPE RESPONSIVE

At desktop widths, retain the reference’s corner anchors, title baseline, portrait overlap, and text scale relationships. On a tablet, reduce sizes and spacing together. At phone widths, keep the intro and buttons above the portrait, keep the wordmark behind it, and stack the two lower text blocks in reading order. Move the scroll cue to a horizontal position near the bottom and let the framed section grow with the content. Keep the title inside the frame, the face and hand clear, and the controls reachable in both themes and all supported languages.

8. VERIFY THE RESULT

- Compare the rendered Hero with the attached screenshot at 1366 × 720 and 1440 × 800. Measure the frame, the type baselines, the letter and line spacing, each block’s anchors, and the portrait and signature overlaps. Tune any visible mismatches.
- Check widths of 768, 390 and 320 px. Verify the wordmark and portrait remain legible, all links and controls fit, and the page has zero horizontal overflow.
- Verify zero navbar instances, hamburger menus, drawers, or reserved navigation gaps on / and /projects.
- Open each route in Light and Dark. Toggle on both routes, navigate between them, reload, and verify the saved theme. Check section surfaces, archive rows, dialogs, calendars, forms, and focus styles.
- Verify the Hero contains only the reference-style personal copy, the name and role, and the language, theme, and Scroll controls. Switch between EN, TH and JA. Test keyboard navigation and the Scroll link to #about. Confirm the existing View All Projects and Back to Home links still work from their respective sections. Repeat with reduced motion enabled.
- Run npm run lint, npm test, and npm run build. Report the files changed, the final fonts and portrait crop, checks performed, and any remaining differences from the reference.
~~~
