---
layout: walkthrough
guide: 0.61
demo_version: 2.8.12
title: Find iPhone videos by month
description: Find iPhone videos by month, compare two clips and add your pick to an album before switching months. Try it with two short Yellowstone videos.
thumbnail: bison
share_image: /assets/yellowstone/snow-still.webp
share_alt: A bison pushes snow aside with its head at Yellowstone.
appstore_link: "https://apps.apple.com/app/apple-store/id6450878015?pt=1551320&ct=ps_firstclip_web_20270101&mt=8"
lead: Which bison clip came first in December 2025? Tap Videos, then Oldest to check. Or play both and choose one.
pick_tasks:
  - [one-clip, Pick one clip, Play both videos]
  - [length, Find a short clip, Spot six seconds]
month_clips:
  - [snow, Dec 7, "0:08", A bison pushes snow aside]
  - [graze, Dec 26, "0:06", A bison grazes in tall grass]
credit: NPS / Neal Herbert · Dates set for this example
steps:
  - label: Month
    file: first-clip-month
    alt: December 26 and 7 have durations. December 20 and 2 are still photos.
    caption: Look for a play symbol and a duration. Choose Videos above to hide the still photos.
  - label: Videos
    file: first-clip-videos
    alt: The six-second clip from December 26 appears before the eight-second clip from December 7.
    caption: The December 26 clip is first here. Choose Oldest to put the earlier date first.
  - label: Oldest
    file: first-clip-oldest
    alt: December 7 comes first, with an eight-second video of a bison in the snow.
    caption: The first video was December 7. The December 2 thumbnail is a still photo.
---
## Find the first clip from a trip

In [Apple Photos](https://support.apple.com/guide/iphone/search-for-photos-and-videos-iph392d77d5f/ios), search for the month and include **Video** to narrow the results.

For an oldest-first list in PhotoSearcher, check that your [index covers the month]({{ '/guides/search-older-iphone-photos/' | relative_url }}). You can search the latest 500 photos and videos you allow for free. Older items need a one-time purchase.

1. Type **December 2025** in PhotoSearcher, or use the month and year of your trip.
2. Tap the sliders at the top right. Choose [**Media Type** → **Videos**]({{ '/assets/screens/first-clip-menu.webp' | relative_url }}).
3. Tap the sliders again and choose [**Oldest**]({{ '/assets/screens/first-clip-order.webp' | relative_url }}). Open the first clip and tap play.

## Pick one clip from each month
{: #one-clip style="scroll-margin-top:18px"}

{% assign park = '/assets/yellowstone/' | relative_url %}
<fieldset class="month-choice">
  <legend>Play both silent clips. Which moment would you send a friend?</legend>
  <div class="clip-grid">
    {% for clip in page.month_clips %}
    <div>
      <a href="{{ park }}{{ clip[0] }}.mp4" aria-label="Play {{ clip[1] }}, {{ clip[2] }}. {{ clip[3] }}." data-title="{{ clip[1] }} · {{ clip[3] }}">
        <img src="{{ park }}{{ clip[0] }}-frame.webp" width="620" height="348" loading="lazy" alt="">
        <span aria-hidden="true">▶ {{ clip[2] }}</span>
      </a>
      <label><input type="radio" name="month-pick" value="{{ clip[0] }}"> {{ clip[1] }}</label>
    </div>
    {% endfor %}
  </div>
  <p class="clip-note">Tap a date to pick a clip or switch to the other one. Your choice stays on this page.</p>
  {% include clip-player.html %}
</fieldset>

{% include download.html %}

### Keep your picks together on iPhone

1. Search a month and year. Choose **Videos** and play two clips. You choose the video yourself. Smart Picks works with photos only.
2. In the results, touch and hold your favorite. Tap the **square with the down arrow** at the bottom. [See the button on a photo]({{ '/assets/demo/month/album.webp' | relative_url }}).
3. Wait for the **PhotoSearcher** album name to appear. Repeat for another month. In Apple Photos, open **Albums → PhotoSearcher** to see your picks together. Earlier picks may be there too.

## Which clip was six seconds long?
{: #length style="scroll-margin-top:18px"}

Search **December 2025** and choose **Videos**. Look for **0:06** on the two thumbnails below.

Have more than two clips? In PhotoSearcher 2.8.14 or later, tap the sliders and choose **Shortest first**. [Compare both ways to sort by length]({{ '/guides/sort-iphone-videos-by-length/' | relative_url }}).

<a href="{{ '/assets/screens/first-clip-videos.webp' | relative_url }}" style="display:block;width:min(100%,352px);border-radius:12px;overflow:hidden">
  <img src="{{ '/assets/screens/first-clip-videos.webp' | relative_url }}" alt="Open full results. December 26 shows 0:06 above the grass. December 7 shows 0:08 above the snow." style="display:block;width:150%;max-width:none;height:auto;aspect-ratio:3/1;object-fit:cover;object-position:left 20.45%">
</a>

<div class="tram-check" style="margin-top:12px">
  <details name="clip-date">
    <summary>December 7</summary>
    <p>The snowy clip shows <strong>0:08</strong>. Try the other date.</p>
  </details>
  <details name="clip-date">
    <summary>December 26</summary>
    <p>Yes. Look for <strong>0:06</strong> on the grass thumbnail. <a href="{{ '/assets/yellowstone/graze.mp4' | relative_url }}">Play the six-second clip</a> to check the scene. It has no sound.</p>
  </details>
</div>

[Try a month in PhotoSearcher on iPhone]({{ page.appstore_link }}). The newest 500 photos and videos you allow are free. Older items need a one-time purchase.

The time is a clue to playback length. Two clips of the same length can take up different amounts of storage.

## Which clip came first?

The [December 7 video]({{ '/assets/screens/first-clip-detail.webp' | relative_url }}) shows a bison sweeping snow aside with its head. The December 26 clip shows it grazing in grass.

<video width="640" height="360" style="display:block;width:100%;height:auto;border-radius:12px" controls playsinline muted preload="none" aria-label="A bison pushes snow aside. Eight seconds without sound." poster="{{ '/assets/yellowstone/snow-frame.webp' | relative_url }}" src="{{ '/assets/yellowstone/snow.mp4' | relative_url }}"></video>

[Open the eight-second clip]({{ '/assets/yellowstone/snow.mp4' | relative_url }}) (silent)

We set dates on three photos and three videos from [Yellowstone National Park]({{ '/guides/find-video-by-cover-iphone/#bison-sources' | relative_url }}) in a test library. Two items were from December 2024, so the 2025 search left them out. The dates belong to the demo library. Saving these files to your phone may give them different dates.

## Still missing the clip?

Check the date saved in Photos. If a copy has a different date, try [starting with a photo from the same scene]({{ '/guides/find-video-by-cover-iphone/' | relative_url }}). If the year is a guess, [try just the month]({{ '/guides/iphone-photos-by-month/' | relative_url }}).

## Try it with two clips

Pick a recent month when you took at least two videos. In Apple Photos, check which one came first and note its length. Now try the three steps above in PhotoSearcher. Does the first clip have the same date and length?

[Email the developers about your result](mailto:{{ site.email_address }}?subject=PhotoSearcher%20first%20clip). A sentence about what worked or where you got stuck is enough. Please keep your photos, videos and exact dates private.
