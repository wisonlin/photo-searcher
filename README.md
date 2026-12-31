# PhotoSearcher for iPhone

Have a small crop in a chat and want the wider shot? PhotoSearcher searches the photos and videos you allow on your iPhone. The original needs to be in that library.

[Try the search with two sample photos](https://wisonlin.github.io/photo-searcher/guides/find-original-photo-from-crop-iphone/#try-the-tram). Save the square crop and the full street scene, then give PhotoSearcher access to just those two. Look for the blue tiles beside the yellow tram. Both samples fit in the free tier.

You can also [try More Like This with three dog photos](https://wisonlin.github.io/photo-searcher/guides/find-similar-photos-iphone/#try-three) or [find a video by its cover](https://wisonlin.github.io/photo-searcher/guides/find-video-by-cover-iphone/).

## Website source

The [published English website](https://wisonlin.github.io/photo-searcher/) uses GitHub Pages and Jekyll. The Pages source is the root of the master branch of wisonlin/photo-searcher. The checkout may still have the older MageTechStudio repository as origin. Confirm the destination before pushing.

## Editing

- Keep essential text and the download link available without JavaScript. The sample selector opens the corresponding image if scripting is off.
- [The midnight video](https://wisonlin.github.io/photo-searcher/watch/before-midnight/) uses four 2.8.10 simulator screens and the same four photos as the [written exercise](https://wisonlin.github.io/photo-searcher/guides/find-photos-taken-minutes-apart-iphone/#try-midnight). Both include `midnight-photos.html`. Keep their Apple campaign names separate. Preserve the WebVTT timings, dated poster, direct video chapter links and the accurate 2.8.10 date caveat. Guide and film buttons identify the page. They cannot confirm playback or identify the visitor.
- Edit the default Apple campaign link in `_config.yml` and the examples in `_data/examples.yml`. A guide can set `appstore_link` in its front matter for both download buttons. Keep the app and provider IDs unchanged. Only the campaign token varies.
- The home page, video and active guides share one [Safari Smart App Banner campaign](https://developer.apple.com/help/app-store-connect-analytics/acquisition/campaign-links/) in `safari_banner_campaign`. Keep this value static. Page buttons retain their own campaign links. The banner cannot identify the referring site or individual guide.
- The screenshot walkthrough and the home page use the recorded 2.8.8 demo with AI-generated sample photos. The older trip example remains in the changelog and Free/Pro comparison.
- Test an incoming directory link with `?ps_from=tinylaunch`. Known directory names are carried to the next page and select a fixed Apple campaign name. Unknown values and visits without JavaScript keep the existing per-page links. Retain the original campaign date for each source. Match additions in `assets/directory.js` with the Finder acquisition report. The active guide links identify the page on which a visitor chose to download, regardless of their search engine. A recognized directory takes precedence.
- The home page links the dog demo to the matching three-image chat exercise at `?ps_from=home_chat#try-chat`. A known incoming source takes precedence. With scripts off, the anchor still opens the exercise and the App Store buttons use the guide’s regular campaign. A shared exercise URL can carry the same tag.
- The QR beside the two tram images opens the same English exercise at `?ps_from=tram_qr#try-the-tram`. Its per-path campaign applies on the receiving device with scripts enabled. Without scripts the regular guide links still work. The source computer does not pass an identity, a previous campaign or a referrer. The matrix is a static SVG with a four-module white margin. Verify a browser screenshot decodes to the exact canonical exercise URL before publishing changes.
- The midnight walkthrough, the midnight video and the sharing exercise have separate desktop QR links to their own sample sections. Keep the code outside `[data-samples]` so it cannot enter the iPhone share sheet. The three source names are `midguide_qr`, `midfilm_qr` and `picks_qr`. These URLs identify the exercise link only. They do not measure scans or identify the visitor.
- The video cover and Smart Picks guides use the walkthrough layout. Use the radio buttons to compare steps with scripts off. The 2.8.10 examples for video, Smart Picks, similar photos and the tram crop use a dedicated iPhone simulator. Start with an empty library and import only the curated sets. Check all rows, compare thumbnails and transitions for stock simulator photos and test patterns. Keep the app's real ordering and describe the result shown.
- On December 29, 2026 the owner withdrew sketch search from promotion. Keep the previous URL as a correction for readers of earlier links. The retired page has no download buttons or tracking script and stays out of navigation and the sitemap.
- The Spanish screenshot guide uses the 2.8.9 simulator sequence in `assets/picker-289`. Its English counterpart links back to it. Keep the guide's default Apple campaign separate from the tagged Pinterest visit (`?ps_from=pin_recorte`).
- The English and Spanish chat exercise uses one simulated message and two generated beach photos. Keep all three JPEGs in `assets/demo/ball` unchanged, including capture times. The 12:08 shot is the original. The 12:07 jump is a different photo. The calendar omits the open photo. Try the handoff by saving all three from Safari, then opening the message in All Media. Each exercise needs its own `data-exercise` scope and a distinct status ID. Keep the single-image fallback and preserve the original English, Spanish and Pinterest campaign tags.
- Add English search guides to `_guides` using the existing front matter. Jekyll builds the guide links and sitemap from the collection.
- The screenshots come from a simulator running the actual app with a curated demo library. Capture dates and locations were set for reproducible searches. Keep personal photos and private search data out of the site.
- The Japanese guide and the English similarity example use the same 16-photo run in 2.8.10. Keep the complete first screen (`retriever-ranked.webp`) alongside the six-photo exercise so visitors can see the weaker matches. These are observations from one search.

## Local build

Run `bundle install` and `bundle exec jekyll build --baseurl /photo-searcher`. GitHub Pages supplies the repository path in production. The canonical URL is set separately so alternate hosts point to the same public site.

Check the home page, guides, support, privacy, release notes and sitemap. Verify that every download link points to App Store ID 6450878015 and that the photo examples and all three links work with and without JavaScript. The original landing page template is credited in LICENSE.
