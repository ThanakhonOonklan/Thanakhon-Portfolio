# Hero Revision Prompt

Copy the prompt below and attach the three reference images. This prompt applies to the Hero already implemented in commit `8ee9ce3`.

~~~text
Revise the existing home-page Hero in Thanakhon Portfolio. Start with src/components/sections/Hero.tsx and src/styles/hero.css. This is a focused revision of the current composition. Keep the large portrait, signature, personal introduction, caption, news and quote blocks, and GSAP entrance. Keep the Hero free of project content and keep the page free of a navbar.

REFERENCE IMAGES

1. Use the framed Marsha portrait for frame inset, stroke weight, corner-line lengths, and relative placement. Apply those measurements to the current Thanakhon composition.
2. Use the earlier portfolio screenshot and the Git history for the original background wordmark. The open Next.js development menu in that screenshot is a preview overlay.
3. Use the red display lettering in the Renando reference for the color gradient. Apply its red-to-black treatment to the THANAKHON glyphs.

1. RESTORE THE ORIGINAL ANTON WORDMARK AND HOVER

- Replace Bodoni Moda on the background H1 with the app’s existing Anton font, loaded as --font-anton in src/app/layout.tsx. Use the original Anton weight. Render only THANAKHON in uppercase and keep it behind the portrait.
- Recover the original pointer-following spotlight from 8ee9ce3^:src/components/sections/Hero.tsx. The old code uses a radial mask and CSS coordinate variables. Adapt that behavior to the current Hero structure.
- Make THANAKHON broad and tall enough to fill the middle band. Aim for approximately 90–94% of the inner frame width at the reference aspect ratio. Measure the visible glyphs after Anton loads. Tune font size and tracking for the shorter name and the condensed font. Keep visible letters on both sides of the portrait and fit the wordmark on one line across breakpoints.
- Give the wordmark a red-to-black vertical fill at rest. Start with a bright red such as #E64C50 at the top, deep red #A22630 through the middle, and near-black #0E0B10 at the base. Adjust the stops against the third reference. Clip the gradient to the letters and keep the rest of the Hero canvas on its existing theme color. Keep the wordmark legible in both themes, using a subtle edge if the darkest region blends into the dark canvas.
- On hover-capable pointers, reveal a brighter treatment only near the cursor and fade it smoothly on pointer exit. Keep the base title and the spotlight copy aligned through one shared set of font size, line-height, tracking, position, and transform rules. Animate the common wrapper in GSAP and mark the overlay aria-hidden so there is one semantic H1.
- Update pointer coordinates through a DOM ref and CSS custom properties. Compute them relative to the wordmark wrapper so the mask follows the cursor after resizing and scrolling. Keep the overlay pointer-events: none and below the portrait. Touch users should see the complete resting gradient. Skip pointer tracking under reduced motion and keep the title visible on initial render.

2. MATCH THE FRAME AND CORNER STROKES TO THE FIRST REFERENCE

- The current .hero-frame uses a 1 px stroke, an inset of 24 px on three sides, and no bottom edge. Bring it closer to the reference with a square-cornered frame around all four sides. At the reference viewport of about 1229 × 676, start with a 23–25 px inset and a visible 2 px stroke. Scale these values across viewports and let the portrait interrupt the bottom line where it crosses the frame in the reference.
- Resize and re-space the vertical upper-right ornament. The reference’s eight strokes occupy a group about 145 px wide, with the longest dropping roughly 98 px from the top edge. Approximate stroke lengths from left to right at the reference size are 15, 38, 86, 60, 45, 98, 52, and 26 px. Use these as visual calibration, with about 2 px stroke thickness. A responsive equivalent for the group is about 12% of the inner frame width and a maximum drop of about 16% of its height. Anchor the strokes to the top line and keep the smallest gap near the right edge consistent with the reference.
- Preserve the thin right-edge Scroll rule and make its length and contrast readable beside the label. Compare the actual strokes and whitespace at 1229 × 676 and a larger desktop viewport before finalizing the sizes. Scale the corner ornament down on mobile so it clears the intro and caption.

3. SET FRONTEND DEVELOPER IN INTER

- Use the existing Inter font variable, --font-inter, for the role label. Remove hero-serif from that element so the Hero serif rule does not override it. Keep the visible text FRONTEND DEVELOPER, positioned above the left side of the wordmark. Use uppercase, a medium-to-semibold weight, and deliberate tracking. Check readable spacing on mobile and in all three locales.

4. MOVE THE LANGUAGE AND THEME CONTROLS OUT OF THE HERO

- Unmount LanguageSwitcher and ThemeToggle from Hero.tsx for now. Remove their Hero imports and collapse any wrapper space they occupied. Keep the intro and handwritten caption aligned to their intended positions after removing the controls.
- Use the existing controls on /projects as the access point for language and theme. Keep the shared providers and saved preferences working so either change still applies to the home page. The current revision needs no replacement controls inside the Hero.

ACCEPTANCE CHECKS

- At 1229 × 676 and 1440 × 800, compare the four frame edges and all eight corner strokes against the first reference. Check that the portrait overlaps the wordmark and continues through the bottom frame edge where intended.
- Confirm in browser computed styles that the H1 uses Anton and FRONTEND DEVELOPER uses Inter. Verify that the red-to-black gradient follows the letterforms and the pointer spotlight aligns with the text without shifting the layout.
- Verify pointer entry and exit, scroll and resize behavior, touch fallback, reduced motion, and a one-line wordmark at 390 and 320 px. Confirm there is one H1 and that the Scroll link still reaches About.
- Confirm there are zero language or theme controls inside the Hero. Change both settings from /projects and revisit the home page to verify their effects. Check the wordmark and the frame in both themes.
- Run the existing lint, test, and build checks. Summarize the changed files, the final desktop frame measurements, and any visual differences still visible against the references.
~~~
