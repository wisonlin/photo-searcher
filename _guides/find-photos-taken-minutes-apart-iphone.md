---
layout: walkthrough
guide: 0.65
demo_version: 2.8.12
trial: Try the four photos
trial_anchor: try-midnight
midnight_peer: /guides/midnight-iphone-ja/
title: How to find photos taken minutes apart on iPhone
description: Find the photo you took just before or after a shot you have. Try a two-minute jump from New Year’s fireworks back to the lighthouse on December 31.
thumbnail: fireworks
share_image: /assets/demo/midnight/gold.jpg
share_alt: Gold fireworks above a lighthouse on a winter night.
appstore_link: "https://apps.apple.com/app/apple-store/id6450878015?pt=1551320&ct=ps_midnight_web_20261230&mt=8"
lead: You have the fireworks at 12:01 a.m. You want the quiet lighthouse two minutes earlier. A search for January 1 misses it by one minute.
credit: Four AI-generated sample photos with example times
steps:
  - label: Start
    file: midnight-en-gold
    alt: The gold firework photo is open. Its capture time is Jan 1 at 00:01, with a calendar button on the right.
    caption: Open the photo you have in PhotoSearcher. Tap the little calendar to the right of the date.
  - label: All Day
    file: midnight-en-day
    alt: All Day shows one other photo from January 1, the pink fireworks at 00:04.
    caption: All Day shows the other shots from January 1. Only the pink fireworks appear.
  - label: ± 30 min
    file: midnight-en-near
    alt: The half-hour view shows both the lighthouse from December 31 on the left and pink fireworks from January 1 on the right.
    caption: Tap 00:01 ± 30 min. Both dates appear at the top. The lighthouse is on the left. Tap it and check the time below the photo.
---
Still looking for the fireworks? [Compare two searches for last night’s photos](#last-night).

## What if the photo was 31 minutes earlier? {#how-far-back-can-you-go}

{% include chapter-store.html %}

Start with the **12:01 a.m. fireworks** in PhotoSearcher. Tap the calendar, then **00:01 ± 30 min**. The lighthouse at 11:59 p.m. appears, but the hot chocolate at 11:30 p.m. misses the window by one minute.

Open the **lighthouse**. Tap the calendar (**View That Day** in VoiceOver) again, then **23:59 ± 30 min**. Now the hot chocolate is just 29 minutes away. Try the switch below.

{% include midnight-window.html %}

Came home with separate photos of artworks and wall labels? [Match a Monet painting to its label]({{ '/match-museum-photos/' | relative_url }}). The closest shot in time can be the wrong one.

Looking for the back of an item you listed? [Try the same steps on four backpack photos]({{ '/guides/find-product-photos-iphone/' | relative_url }}).

The window moves with the photo you open. On a longer night out, you can use another shot to go further back. The pictures need to be in the part of your library PhotoSearcher can search.

[Watch the 31-second demo]({{ '/watch/before-midnight/' | relative_url }}) to see the first jump. The video uses 2.8.10, which shows only the starting date in the heading. The screens here show both dates in 2.8.12.

## Why didn’t “last night” find the fireworks? {#last-night}

It’s January 1. Your 12:01 a.m. photo counts as today. Try **fireworks last 2 days** in PhotoSearcher to include yesterday and today.

**Last night** covers yesterday from 5 p.m. through 11:59 p.m. In our example, the only pictures left to rank are a lighthouse and a cup of hot chocolate.

<figure class="scope-example" id="compare-nights">
  <figcaption><strong>Compare the two searches</strong></figcaption>
  <details>
    <summary>
      <span class="scope-narrow">Try “fireworks last night”</span>
      <span class="scope-restore">Back to “fireworks last 2 days”</span>
    </summary>
    <a href="{{ '/assets/screens/after-night.webp' | relative_url }}"><img src="{{ '/assets/screens/after-night.webp' | relative_url }}" width="768" height="1670" loading="lazy" alt="The December 31 evening search shows the lighthouse and the hot chocolate. Neither fireworks photo falls in that time range."></a>
  </details>
  <a href="{{ '/assets/screens/after-both.webp' | relative_url }}"><img src="{{ '/assets/screens/after-both.webp' | relative_url }}" width="768" height="1670" loading="lazy" alt="With December 31 and January 1 included, pink fireworks at 12:04 a.m. come first, followed by the gold fireworks at 12:01 a.m."></a>
  <div class="scope-links">
    <a href="#try-midnight">Try the sample photos</a>
    <a href="{{ page.appstore_link | escape }}">App Store <span aria-hidden="true">↗</span></a>
  </div>
</figure>

We tried this on January 1, 2027 with six AI-generated photos and example dates on an iPhone simulator. For an older celebration, search by the date you took the photo.

## Try the midnight example {#try-midnight}

Save these four AI-generated photos to try [PhotoSearcher for iPhone]({{ page.appstore_link }}).

{% include midnight-photos.html handoff="midguide-qr" qr_size=159 %}

Check the capture times in [Recently Saved]({{ '/support/#saved-today' | relative_url }}) in Apple Photos. These downloads are dated December 31, 2025 and January 1, 2026. If all four show today’s date, try two of your own photos taken minutes apart.

[Allow access to just these four pictures]({{ '/support/#selected-photos' | relative_url }}). If they’re far apart in the iPhone picker, [sort by Added]({{ '/support/#sort-by-added' | relative_url }}). Once indexing finishes, search for **fireworks January 1, 2026**. Open the **gold fireworks** and try both views. Can you find the lighthouse first, then all three pictures around it?

The free search covers your latest 500 allowed photos and videos combined. [Older items]({{ '/guides/search-older-iphone-photos/' | relative_url }}) may need the one-time unlock. If you remember the city and year instead, try [searching by date and place]({{ '/guides/iphone-photos-by-date-and-location/' | relative_url }}).

You can also [find a video with no location]({{ '/guides/find-iphone-video-without-location/' | relative_url }}) if you took a photo a few minutes before or after filming.

[日本語で読む]({{ page.midnight_peer | relative_url }})
