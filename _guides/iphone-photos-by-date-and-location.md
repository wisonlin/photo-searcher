---
layout: page
appstore_link: "https://apps.apple.com/app/apple-store/id6450878015?pt=1551320&ct=ps_date_web_20261227&mt=8"
guide: 1
title: How to find iPhone photos by date and location
description: Search iPhone photos by city, shrink the search radius and find a missing shot by month. Try six sample photos, then combine a place, year and subject.
bridge_ja: true
place_practice:
  - key: city
    name: 35 km
    title: 5 photos near Seattle
    detail: The wheel is closest to the search center. Try 1 km to see which other photo was taken nearby.
    alt: Five results for Seattle, from a Ferris wheel 250 meters away to sunflowers 7.4 kilometers away.
  - key: radius-1
    name: 1 km
    title: 2 photos near the center
    detail: The iced coffee stays in view at 639 meters. Move out to 5 km to see the barista.
    alt: The Ferris wheel and the iced coffee remain when the Seattle radius is set to 1 km.
  - key: radius-5
    name: 5 km
    title: 4 photos within 5 km
    detail: The barista and the flowers on the counter are back. Try May 2024 to look for the pastries.
    alt: Four results near Seattle including the barista at 2.2 km and flowers on the counter at 4.3 km.
  - key: month
    name: May 2024
    title: All 6 photos, pastries included
    detail: Look at the bottom right. The pastry photo has a date but no GPS location. Searching by month brings it back.
    alt: All six photos taken in May 2024. The pastries at bottom right show only a date.
seattle_samples:
  - file: sample-wheel.jpg
    name: Wheel
    alt: Ferris wheel by the water
  - file: sample-coffee.jpg
    name: Coffee
    alt: Glass of iced coffee
  - file: sample-barista.jpg
    name: Barista
    alt: Barista making coffee
  - file: sample-flowers.jpg
    name: Flowers
    alt: Bouquet on the café counter
  - file: sample-sunflowers.jpg
    name: Sunflowers
    alt: Yellow sunflowers
  - file: sample-pastries.jpg
    name: Pastries
    alt: Pastries in the bakery
thumbnail: share
share_image: /assets/demo/seattle/sample-wheel.jpg
share_alt: The red and yellow Ferris wheel that stays in the Seattle results when the radius shrinks to one kilometer
share_card: summary
---
<section id="bridge" aria-labelledby="combine-the-clues">
  {% include chapter-store.html %}
  <div class="bridge-question">
    <h2 id="combine-the-clues">When did you take that bridge photo?</h2>
    <p>We searched all 565 sample photos with Pro for <strong>bridge in San Francisco 2020</strong>. Look for gold reflections next to dark rocks.</p>
  </div>
  <figure>
    <a class="phone" href="{{ '/assets/screens/bridge.webp' | relative_url }}" aria-label="Enlarge the ten sample search results">
      <img src="{{ '/assets/screens/bridge.webp' | relative_url }}" width="768" height="1670" loading="lazy" alt="Ten photos near San Francisco in 2020. The center shot in row three shows the Golden Gate Bridge reflecting gold on the water.">
    </a>
    <figcaption>iPhone simulator · Sample library</figcaption>
  </figure>
  <div class="bridge-answer">
    <details>
      <summary>Show the date</summary>
      <p><strong>May 22 at 10:55.</strong> Look in the middle of the third row. The shot above it has the sun on the horizon. This one has lights along the bridge.</p>
    </details>
    <p>Free search covers the newest 500 photos and videos you allow. All ten results here were older, so this search needed the one-time Pro unlock. <a href="{{ '/guides/search-older-iphone-photos/' | relative_url }}">Compare the same search with Free and Pro</a>.</p>
    <div class="bridge-store">
      <a href="{{ page.appstore_link | escape }}"><img src="{{ '/assets/appstore.png' | relative_url }}" width="158" height="54" alt="Download PhotoSearcher on the App Store"></a>
    </div>
    <a href="#bridge-ja" lang="ja">橋の写真を日本語で見る</a>
    <a href="#radius">Try the Seattle exercise ↑</a>
  </div>
</section>

## Try a scene, city and year on your iPhone

1. Pick a recent photo that shows a date and a map when you swipe up in Apple Photos. Make sure PhotoSearcher can see it.
2. In PhotoSearcher, type what’s in your picture, the city where you took it and the year. For the example above, we typed **bridge in San Francisco 2020**.
3. Check the heading for the city and year. The app uses the date and location to narrow the list, then ranks the pictures by how closely they match the scene. Tap a result to check its date.

Try the same pattern with something you shot recently, like **coffee in New York yesterday**. You can also start with **Last weekend** or one of the cities above the keyboard.

Did the party go past midnight? The next morning, try **fireworks last 2 days**. [See what “last night” leaves out]({{ '/guides/find-photos-taken-minutes-apart-iphone/#last-night' | relative_url }}).

If you’ve found one picture from the trip, tap the **calendar** beside its date. Choose **± 30 min** to [see what you took just before or after it]({{ '/guides/find-photos-taken-minutes-apart-iphone/' | relative_url }}).

Ready to send a few photos home? [Choose three from our weekend away]({{ '/guides/choose-photos-to-share-iphone/#choose-day' | relative_url }}) and swap one without deleting any originals.

## When a picture is missing

Drop one clue at a time. Try **bridge 2020** if the photo was taken outside the city or has no GPS data. Try **bridge in San Francisco** if the saved date might be different. The place filter uses where you stood, so a shot of San Francisco taken across the bay may fall outside the search area.

Only remember the month? [Compare three Decembers]({{ '/guides/iphone-photos-by-month/' | relative_url }}) by leaving the year out of **dog in December**.

First check that PhotoSearcher has [access to the pictures]({{ '/support/#selected-photos' | relative_url }}). Items beyond the most recent 500 by capture date need the one-time Pro unlock. Give your iPhone time to finish indexing.

If you know the exact spot, try [finding photos near an address]({{ '/guides/iphone-photos-near-an-address/' | relative_url }}).
