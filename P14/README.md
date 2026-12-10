# P14

Responsive layout using mobile-first CSS, media queries and flexible local images. Run Chrome DevTools → Lighthouse → Mobile → Analyze page load. Record the actual score and address reported issues until it reaches 80 or higher. No measured score is claimed.

[Browser demo](https://ayush-singhhh05.github.io/Web-Development-Lab/P14/)

## Mobile audit and optimization

Initial Chrome Lighthouse mobile audit (10 December 2026): Performance 77, Accessibility 100, Best Practices 96, SEO 91. Replaced the 1,216,524-byte hero PNG with an existing 37,342-byte project screenshot (approximately 97% smaller), added high image fetch priority, a local favicon and a meta description. Retest required to establish the new actual score; target 85+.

### Verified mobile retest — 10 December 2026

User-provided Chrome Lighthouse screenshot of the deployed P14 page at 16:31:56 shows Performance 100/100, Accessibility 100/100, Best Practices 100/100 and SEO 100/100. Performance improved by 23 points, exceeding both the college minimum of 80 and the optimization target of 85. These are results of a single observed audit, not a guarantee of future scores.

### Silver Smoke theme update

The subsequent visual update matches the original personal portfolio palette and metallic panel styling using lightweight CSS gradients, without importing large smoke textures. The previously recorded 100/100 scores apply to the pre-theme audit; a fresh Lighthouse run is needed to verify the current version.
