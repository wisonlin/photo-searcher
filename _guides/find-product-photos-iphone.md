---
layout: walkthrough
guide: 0.65
demo_version: 2.8.13
title: Find another product photo on your iPhone
description: A buyer wants to see the back of a bag. Start with the front photo in PhotoSearcher and look through pictures taken within 30 minutes of it.
lead: You shot two bags the same morning. A buyer wants to see the straps on the blue one. Start with the front photo in PhotoSearcher.
trial: Save the four sample photos
trial_anchor: try-the-bags
thumbnail: share
share_image: /assets/demo/bags/blue-front.jpg
share_alt: A navy canvas backpack with a bright orange front pocket.
appstore_link: "https://apps.apple.com/app/apple-store/id6450878015?pt=1551320&ct=ps_bags_web_20270102&mt=8"
credit: AI-generated sample photos with example times
preview:
  source: upfynd
  intro: A buyer asks, “Can I see the straps?”
  prompt: Find the back view from the same shoot
  summary: Two backpacks, one morning. Open the blue one and tap the calendar. Which photos fall within half an hour?
  action: See which straps matched
steps:
  - label: Front
    path: /assets/demo/bags/front.webp
    alt: Front view of the blue backpack with an orange pocket. Next to the capture time of 10:12 is a calendar button.
    caption: Tap the calendar next to 10:12. Use the time on the original photo, even if the buyer sent you a screenshot today.
  - label: All Day
    path: /assets/demo/bags/session.webp
    alt: Three other photos on December 9. The blue back at 10:16, the green front at 11:04 and the green back at 11:08.
    caption: All Day shows three other photos. Two show straps. Which pair did you shoot just after the front pocket?
  - label: ± 30 min
    path: /assets/demo/bags/near.webp
    alt: The 30-minute view has one photo, showing orange straps on a blue bag.
    caption: Tap 10:12 ± 30 min. That leaves one photo here. Open it to check the color and the time.
  - label: Back
    path: /assets/demo/bags/straps.webp
    alt: Back of a blue backpack with orange straps, taken at 10:16.
    caption: Orange straps on blue canvas, four minutes after the front view. The green bag came later.
---
## Try it with the green bag {#try-the-bags}

{% include chapter-store.html %}

You can give PhotoSearcher access to just these four samples. Search is free for your newest 500 allowed photos and videos combined, by capture date. Older items take a one-time purchase.

{% include save-samples.html count=4 button="Open the four photos to save" %}

<div class="shore-trio midnight-set" data-samples>
  <figure>
    <img src="{{ '/assets/demo/bags/blue-front.jpg' | relative_url }}" width="623" height="623" alt="Blue backpack with an orange front pocket" loading="lazy">
    <figcaption>10:12 · Front</figcaption>
  </figure>
  <figure>
    <img src="{{ '/assets/demo/bags/blue-back.jpg' | relative_url }}" width="623" height="623" alt="Blue backpack with orange straps" loading="lazy">
    <figcaption>10:16 · Back</figcaption>
  </figure>
  <figure>
    <img src="{{ '/assets/demo/bags/green-front.jpg' | relative_url }}" width="623" height="623" alt="Green backpack with a tan pocket" loading="lazy">
    <figcaption>11:04 · Front</figcaption>
  </figure>
  <figure>
    <img src="{{ '/assets/demo/bags/green-back.jpg' | relative_url }}" width="623" height="623" alt="Green backpack with tan straps" loading="lazy">
    <figcaption>11:08 · Back</figcaption>
  </figure>
</div>

Open the **green** bag with the tan pocket. Tap the calendar, then **± 30 min**. Which photo is left if these are the only four in your library?

<details class="scope-example">
  <summary>Check your answer</summary>
  <p>The tan straps at 11:08. Both blue shots fall outside the window around 11:04. If you photographed both colors minutes apart, check the fabric and trim before sharing.</p>
</details>

These four examples use December 9, 2026. Your phone may show different local times. If the saved copies all show today’s date, try the screen tabs above or use two photos from your own shoot.

## What if you only remember the pocket?

We searched for **blue backpack with an orange pocket** in a library of ten sample photos. The back came first. The pocket was second. Open a few candidates and check the details before you send one.

<figure class="scope-example">
  <a href="{{ '/assets/demo/bags/pocket.webp' | relative_url }}"><img src="{{ '/assets/demo/bags/pocket.webp' | relative_url }}" width="768" height="1670" alt="PhotoSearcher shows six candidates. The orange straps come first and the front pocket comes second." loading="lazy"></a>
  <figcaption>PhotoSearcher 2.8.13 on an iPhone simulator. Your results may differ.</figcaption>
</figure>

Only have the buyer’s screenshot? [Frame the item in the message]({{ '/guides/find-original-photo-from-crop-iphone/#try-chat' | relative_url }}) and look for the original in the photos you’ve allowed. If the shoot ran longer, switch to **All Day** or [start from a later photo]({{ '/guides/find-photos-taken-minutes-apart-iphone/#how-far-back-can-you-go' | relative_url }}).
