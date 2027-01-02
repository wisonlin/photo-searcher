---
layout: walkthrough
guide: 0.62
wide: true
start_step: 2
time_handoff: true
demo_version: 2.8.12
title: How to find an iPhone video with no location
description: Use a photo you took minutes before filming. Follow a five-step iPhone Duo example to find a video without GPS in your own photo library.
thumbnail: bison
share_image: /assets/yellowstone/graze-still.webp
share_alt: A bison grazes in tall grass at Yellowstone.
appstore_link: "https://apps.apple.com/app/apple-store/id6450878015?pt=1551320&ct=ps_nogps_web_20261231&mt=8"
lead: The photo from your trip has a map pin. The video you took two minutes later doesn’t. Open the photo and use its time to find the clip.
trial: Compare two clips and check the location
trial_anchor: field
credit: Duo cover display · Yellowstone footage · Dates and map pins set for this example
steps:
  - label: City
    file: trail-city
    alt: Searching for in Bozeman shows three photos near Bozeman. None has a video badge.
    caption: We searched for “in Bozeman”. Only the three photos had locations. Open the grazing bison on the left.
  - label: Photo
    file: trail-anchor
    alt: A grazing bison at 06:12 on May 12. A calendar icon sits beside the time.
    caption: Open the 06:12 photo. Tap the calendar next to the time to see the whole day.
  - label: Day
    file: trail-day
    alt: Three other items on May 12, including videos at 06:14 and 08:40.
    caption: All Day brings back two videos and another photo. Which clip went with the early shot?
  - label: ±30m
    file: trail-near
    alt: The 30-minute window leaves a single six-second video of the bison.
    caption: Choose the 30-minute window. Only the six-second video is left.
  - label: Play
    file: trail-found
    alt: A video at 06:14 with a play button over the grazing bison.
    caption: Open the clip and press play to check it. We played it on the Duo simulator’s cover display.
---

<figure class="sample-handoff trip-handoff">
  <img width="147" height="147" src="{{ '/assets/yellowstone/nearby.svg' | relative_url }}" alt="QR code for this guide on wisonlin.github.io">
  <figcaption><strong>Try this on your iPhone</strong>Scan with Camera to open the guide. No photo upload needed.</figcaption>
</figure>

[Watch the six-second clip from this example (silent)]({{ '/assets/yellowstone/graze.mp4' | relative_url }})

## Try it with your own trip

**In Apple Photos**, check when you took the photo. Sort your Library by **Date Captured** and look near that time for a thumbnail with a duration. This works best with the original capture times.

**In PhotoSearcher**, start with the photo to see a shorter list. Both items must be in your indexed library. The newest 500 photos and videos you allow are free to search. [Older items]({{ '/guides/search-older-iphone-photos/' | relative_url }}) need a one-time unlock.

1. Open the photo. If you need to find it first, search for the city, like **in Bozeman**.
2. Tap the **calendar** beside the photo’s time. **All Day** shows the other shots from that date, including ones without a map pin.
3. Choose **± 30 min** to see the half hour on either side of the photo. Look for a duration on a thumbnail, then open it and press play. An iCloud clip may need to download first.

<div class="trip-notes" markdown="1">

## What if the city gives you a weak match?

On our iPhone 17 Pro simulator, [**Bozeman**]({{ '/assets/screens/trail-word.webp' | relative_url }}) ranked all six items by how they looked and showed “No clear match”. With [**in Bozeman**]({{ '/assets/screens/trail-in.webp' | relative_url }}), we saw “Near Bozeman (5.3 km)” and the three photos with map pins.

If neither item has a pin, try [describing the video cover]({{ '/guides/find-video-by-cover-iphone/' | relative_url }}). If a copy has a different time, the 30-minute window can miss it. Try **All Day** or check the date saved in Apple Photos.

## How we checked

We used three photos and three silent clips on iPhone Duo and iPhone 17 Pro simulators. The [public-domain footage and stills]({{ '/guides/find-video-by-cover-iphone/#bison-sources' | relative_url }}) come from Yellowstone National Park. We set example times on all six items and placed pins near Bozeman on just the photos. Those details exist only in the test library.

</div>

{% include field-clips.html %}
