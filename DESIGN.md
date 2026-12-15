# Little Knocks design system (locked)

The full style guide lives in the Little Knocks Style Guide. This file records the decisions that are deliberate, so design tools and reviewers don't undo them.

## Locked decisions

- **Colour:** stark white pages, the logo's navy (#1E2A5C) for type and a few dark blocks, greys for secondary text. Red (#D7262E) is for Book a quote and form submit buttons, plus the status line text at the top of every page. No off-white, no gradients on surfaces, no second accent.
- **Type:** one family, Inter Tight. Headlines are large, tight and weight 500. Body text is 17px minimum.
- **Two-tone headlines:** a headline may end with a phrase in grey (the `.tone` class). No italics.
- **Spaced-capital labels:** kept on purpose, used sparingly. They echo "ACCIDENT REPAIR CENTRE" in the logo. Four words at most.
- **No middle-dot strings.** Use commas, words or a thin divider.
- **No pill above the hero headline.**
- **Inset frame:** heroes and navy bands sit inside the page with a 16px margin and 24px corners. The header is a solid navy pill, the same on every page.
- **One dark block at each end** of a page, with at most one navy band between. The closing Book a quote prompt sits on white.
- **Photos:** shot in-house, no stock. An even black overlay (58% on the current hero photo), set by measuring contrast behind the text. Team portraits in black and white.
- **One red button in view.** The phone book bar hides while another Book a quote button or the footer is on screen.

## Rules every page meets

- Every colour and font goes through a token in `src/styles/tokens.css`.
- Visible keyboard focus on everything interactive; reduced-motion fallbacks.
- No sideways scrolling on phones.
- The home hero's headline and button are visible without scrolling at 1280 × 800.
- No invented numbers, testimonials or logos. Missing facts are `[placeholders]`.
- Text contrast at least 4.5:1, or 3:1 for text 24px and larger.
