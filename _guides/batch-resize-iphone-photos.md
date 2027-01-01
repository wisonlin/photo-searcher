---
layout: walkthrough
guide: 0.83
demo_version: 2.8.12
pixel_check: true
title: Batch resize and number photos on iPhone
description: Check which iPhone photo sizes fit a width, height or long edge limit. Try a free pixel calculator, then batch resize and number JPEG copies in order.
thumbnail: teton
share_image: /assets/teton/Teton-002.jpg
share_alt: The Teton Range across a bend in the Snake River in autumn.
appstore_link: "https://apps.apple.com/app/apple-store/id6450878015?pt=1551320&ct=ps_batch_web_20270101&mt=8"
lead: The road and the river both have a 1,600 px long edge. Only one fits a form that allows images up to 1,600 px wide and 1,200 px tall.
trial: Try two sizes with real JPEGs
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
    caption: This 1,600 px test made the road 400 px too tall for the form. To fit both photos, choose 1,200 px. Name the batch Teton, tap Generate copies, then Share or Save Files.
  - label: Files
    file: teton-browse
    alt: The Files app shows Teton-001 at 591 KB and Teton-002 at 699 KB in On My iPhone.
    caption: Open Files, tap Browse and open the folder you chose. We saved both JPEGs in On My iPhone.
---
<div class="size-brand" id="order">
  <a href="{{ '/' | relative_url }}"><img src="{{ '/assets/icon.png' | relative_url }}" width="30" height="30" alt="">PhotoSearcher</a>
  <a href="{{ page.appstore_link | escape }}" class="get" aria-label="Get PhotoSearcher on the App Store">App Store <span aria-hidden="true">↗</span></a>
</div>

## Will both photos fit? {#fit}

Up to **1,600 px wide × 1,200 px tall**.

<fieldset class="size-check">
  <legend>Maximum long edge</legend>
  <input id="size-1600" type="radio" name="edge" checked aria-describedby="result-1600">
  <label for="size-1600">1,600 px</label>
  <input id="size-1200" type="radio" name="edge" aria-describedby="result-1200">
  <label for="size-1200">1,200 px</label>
  <fieldset class="file-pair">
    <legend>Tap a photo to give it 001</legend>
    <input type="radio" id="road-first" name="first-photo" checked>
    <label for="road-first">
      <img src="{{ '/assets/teton/road.webp' | relative_url }}" width="287" height="430" alt="Snowy mountains seen from the park road">
      <strong>Road</strong>
      <span class="road-leads">Teton-001.jpg</span>
      <span class="river-leads">Teton-002.jpg</span>
      <small class="long-copy">1067 × 1600 px</small>
      <small class="short-copy">800 × 1200 px</small>
    </label>
    <input type="radio" id="river-first" name="first-photo">
    <label for="river-first">
      <img src="{{ '/assets/teton/bend.webp' | relative_url }}" width="568" height="379" alt="The mountains reflected in a bend in the river">
      <strong>River</strong>
      <span class="road-leads">Teton-002.jpg</span>
      <span class="river-leads">Teton-001.jpg</span>
      <small class="long-copy">1600 × 1067 px</small>
      <small class="short-copy">1200 × 800 px</small>
    </label>
    <div class="size-result long-copy" id="result-1600">The road is <strong>400 px too tall</strong>.</div>
    <div class="size-result short-copy" id="result-1200"><strong>Both fit.</strong> The road is 1,200 px tall.</div>
    {% assign widths = '1600,1200' | split: ',' %}
    {% for width in widths %}
      {% if width == '1600' %}{% assign variant = 'long-copy' %}{% assign folder = '/assets/teton/' %}{% else %}{% assign variant = 'short-copy' %}{% assign folder = '/assets/teton/1200/' %}{% endif %}
      <div class="test-jpegs road-leads {{ variant }}">
        <a href="{{ folder | append: 'Teton-001.jpg' | relative_url }}" aria-label="Open road JPEG, Teton-001.jpg">Open road JPEG</a>
        <a href="{{ folder | append: 'Teton-002.jpg' | relative_url }}" aria-label="Open river JPEG, Teton-002.jpg">Open river JPEG</a>
      </div>
      <div class="test-jpegs river-leads {{ variant }}">
        <a href="{{ folder | append: 'river-first/Teton-002.jpg' | relative_url }}" aria-label="Open road JPEG, Teton-002.jpg">Open road JPEG</a>
        <a href="{{ folder | append: 'river-first/Teton-001.jpg' | relative_url }}" aria-label="Open river JPEG, Teton-001.jpg">Open river JPEG</a>
      </div>
    {% endfor %}
  </fieldset>
</fieldset>

[Have a file size limit like 2 MB?](#file-size) Check the size of each JPEG.

[Check one photo](#pixels) or [compare two photos]({{ '/photo-size-calculator/' | relative_url }}).

**Does the upload form say “at least 1,200 × 800”?** A portrait copy at 1,067 × 1,600 px is tall enough but 133 px too narrow. [Check both minimum dimensions]({{ '/photo-size-calculator/' | relative_url }}?rule=minimum).

**Want to keep the larger river photo?** Export it at 1,600 px, then export the road separately at 1,200 px. Use a different prefix for each batch because numbering starts at 001 each time.

These are actual JPEGs from PhotoSearcher on the iPhone simulator. We tried both selection orders at 1,600 px in 2.8.12 and at 1,200 px in 2.8.13. The photo we picked first got **001** every time.

{% include pixel-check.html %}

## Save numbered JPEGs to Files {#export}

1. In PhotoSearcher, find your still photos in **Library**. Touch and hold the first, then tap the rest in order.
2. Tap the selected count at the bottom left. Check **Photo 1** and **Photo 2**, then tap **Batch Export**.
3. Choose **JPEG** and a maximum long edge. Replace **Photo** with a short name for the trip. Check the filenames in the preview and tap **Generate copies**.
4. Check how many files are ready. Tap **Share or Save Files** → [**Save to Files**]({{ '/assets/screens/teton-system.webp' | relative_url }}). Choose a folder, then tap [**Save**]({{ '/assets/screens/teton-location.webp' | relative_url }}).

**Can’t see them in Recents?** That happened in our test. Open **Files** → **Browse** and go to the folder you chose. Sort by **Name** to see the numbers in order.

{% include jpeg-limits.html %}

## How small were the copies?

For the larger pair we set a 1,600 px limit on the longer side. Smaller photos stay at their original size.

- **Road** went from 3648 × 5472 to 1067 × 1600 px (591 KB).
- **River** went from 3504 × 2336 to 1600 × 1067 px (699 KB).

Both originals stayed in Apple Photos at their original dimensions. Keep them for full resolution and camera details. File sizes vary, even with the same pixel limit.

Photos courtesy of the National Park Service via Wikimedia Commons. [Teton Park Road](https://commons.wikimedia.org/wiki/File:Views_Along_the_Teton_Park_Road_in_Spring_%2852113356845%29.jpg) by A. Falgoust and [Oxbow Bend](https://commons.wikimedia.org/wiki/File:Oxbow_Bend_Fall_%2854485677673%29.jpg) by M. Nall.

## Try two photos of your own

Pick two recent photos, starting with the one you want first. Could you tell which one would get 001 before tapping **Generate copies**? [Tell the developers what you saw](mailto:{{ site.email_address }}?subject=PhotoSearcher%20numbered%20copies). A few words are enough. Keep your pictures and filenames private.

Still choosing what to send? [Compare similar shots and pick your favorites]({{ '/guides/choose-photos-to-share-iphone/#compare-shots' | relative_url }}).
