---
layout: walkthrough
guide: 0.83
demo_version: 2.8.12
title: Batch resize and number photos on iPhone
description: Pick photos in the order you want, make smaller JPEG copies and save them to Files. Check the names and dimensions on two photos from Grand Teton.
thumbnail: teton
share_image: /assets/teton/Teton-002.jpg
share_alt: The Teton Range across a bend in the Snake River in autumn.
appstore_link: "https://apps.apple.com/app/apple-store/id6450878015?pt=1551320&ct=ps_batch_web_20270101&mt=8"
lead: The park road came second in our library. We wanted it first in a trip report, so we picked it first. It became Teton-001.jpg.
trial: Choose which photo gets 001
trial_anchor: order
credit: Grand Teton National Park · A. Falgoust and M. Nall
start_step: 3
steps:
  - label: Pick
    file: teton-choose
    alt: Two photos in Library. The river is on the left and the road is on the right. The bottom left button says 2 selected.
    caption: In Library, touch and hold the road, then tap the river. Tap 2 selected at the bottom left.
  - label: Order
    file: teton-order
    alt: The road from May 2022 is Photo 1. The river from September 2024 is Photo 2.
    caption: Check that the road is Photo 1. Tap Batch Export at the top left.
  - label: Size
    file: teton-copies
    alt: JPEG, 1,600 px and Teton are selected. Two copies are ready. The first is 1067 by 1600 and the second is 1600 by 1067.
    caption: We changed Photo to Teton and tapped Generate copies. Once both were ready, we tapped Share or Save Files.
  - label: Files
    file: teton-browse
    alt: The Files app shows Teton-001 at 591 KB and Teton-002 at 699 KB in On My iPhone.
    caption: Open Files, tap Browse and open the folder you chose. We saved both JPEGs in On My iPhone.
---
## Which photo should go first? {#order}

Tap a photo to give it the first number. This preview changes the names on this page only.

<fieldset class="file-pair">
  <legend>Start with the road or the river</legend>
  <input type="radio" id="road-first" name="first-photo" checked>
  <label for="road-first">
    <img src="{{ '/assets/teton/road.webp' | relative_url }}" width="287" height="430" alt="Snowy mountains seen from the park road">
    <strong>Road</strong>
    <span class="road-leads">Teton-001.jpg</span>
    <span class="river-leads">Teton-002.jpg</span>
    <small>1067 × 1600 px</small>
  </label>
  <input type="radio" id="river-first" name="first-photo">
  <label for="river-first">
    <img src="{{ '/assets/teton/bend.webp' | relative_url }}" width="568" height="379" alt="The mountains reflected in a bend in the river">
    <strong>River</strong>
    <span class="road-leads">Teton-002.jpg</span>
    <span class="river-leads">Teton-001.jpg</span>
    <small>1600 × 1067 px</small>
  </label>
</fieldset>

The number changes with your selection order. The size follows the shape of the photo. With a 1,600 px limit, the portrait is 1,600 pixels tall and the landscape is 1,600 pixels wide. Smaller photos stay at their original size.

## Save numbered JPEGs to Files

1. In PhotoSearcher, find your still photos in **Library**. Touch and hold the first, then tap the rest in order.
2. Tap the selected count at the bottom left. Check **Photo 1** and **Photo 2**, then tap **Batch Export**.
3. Choose **JPEG** and a maximum long edge. Replace **Photo** with a short name for the trip. Check the filenames in the preview and tap **Generate copies**.
4. Check how many files are ready. Tap **Share or Save Files** → [**Save to Files**]({{ '/assets/screens/teton-system.webp' | relative_url }}). Choose a folder, then tap [**Save**]({{ '/assets/screens/teton-location.webp' | relative_url }}).

**Can’t see them in Recents?** That happened in our test. Open **Files** → **Browse** and go to the folder you chose. Sort by **Name** to see the numbers in order.

## Open the files from our test

We picked the road first in PhotoSearcher 2.8.12 on the iPhone simulator. Open either JPEG to check the exported copy.

- [Teton-001.jpg · Road · 591 KB]({{ '/assets/teton/Teton-001.jpg' | relative_url }}) · original 3648 × 5472 px
- [Teton-002.jpg · River · 699 KB]({{ '/assets/teton/Teton-002.jpg' | relative_url }}) · original 3504 × 2336 px

Both originals stayed in Apple Photos at their original dimensions. Keep them for full resolution and camera details. File sizes vary, even with the same pixel limit.

Photos courtesy of the National Park Service via Wikimedia Commons. [Teton Park Road](https://commons.wikimedia.org/wiki/File:Views_Along_the_Teton_Park_Road_in_Spring_%2852113356845%29.jpg) by A. Falgoust and [Oxbow Bend](https://commons.wikimedia.org/wiki/File:Oxbow_Bend_Fall_%2854485677673%29.jpg) by M. Nall.

## Try two photos of your own

Choose two recent photos and select the newer one last. Did the older photo get 001? [Tell the developers where you got stuck](mailto:{{ site.email_address }}?subject=PhotoSearcher%20numbered%20copies). A few words are enough. Keep your pictures and filenames private.

Still choosing what to send? [Compare similar shots and pick your favorites]({{ '/guides/choose-photos-to-share-iphone/#compare-shots' | relative_url }}).
