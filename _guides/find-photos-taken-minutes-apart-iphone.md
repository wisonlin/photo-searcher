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
## How far back can you go?

You took a photo of your hot chocolate at 11:30 p.m. That’s **31 minutes** before the gold fireworks, just outside the half-hour view.

Open the lighthouse photo. Tap the calendar (**View That Day** in VoiceOver) again, then **23:59 ± 30 min**.

{% include midnight-window.html %}

The hot chocolate is now just **29 minutes** away. When you have a string of photos from the same outing, you can keep going this way. The time window starts from the photo you open.

[Watch the 31-second demo]({{ '/watch/before-midnight/' | relative_url }}) to see the first jump. The video uses 2.8.10, which shows only the starting date in the heading. The screens here show both dates in 2.8.12.

## Try the midnight example {#try-midnight}

Save these four AI-generated photos to try [PhotoSearcher for iPhone]({{ page.appstore_link }}).

{% include midnight-photos.html handoff="midguide-qr" qr_size=159 %}

Check the capture times in [Recently Saved]({{ '/support/#saved-today' | relative_url }}) in Apple Photos. If all four show today’s date, try two of your own photos taken minutes apart.

[Allow access to just these four pictures]({{ '/support/#selected-photos' | relative_url }}). If they’re far apart in the iPhone picker, [sort by Added]({{ '/support/#sort-by-added' | relative_url }}). Open the **gold fireworks** and try both views. Can you find the lighthouse first, then all three pictures around it?

The free search covers your latest 500 allowed photos and videos combined. [Older items]({{ '/guides/search-older-iphone-photos/' | relative_url }}) may need the one-time unlock. If you remember the city and year instead, try [searching by date and place]({{ '/guides/iphone-photos-by-date-and-location/' | relative_url }}).

You can also [find a video with no location]({{ '/guides/find-iphone-video-without-location/' | relative_url }}) if you took a photo a few minutes before or after filming.

[日本語で読む]({{ page.midnight_peer | relative_url }})
