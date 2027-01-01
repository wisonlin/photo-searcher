---
layout: walkthrough
guide: 3.95
demo_version: 2.8.13
title: Why can’t I find a photo I can see on my iPhone?
description: Try the map while Apple Photos is indexing. If a photo is missing in PhotoSearcher, use five sample pictures to check Limited Access without sharing your own photos.
thumbnail: share
share_card: summary
share_image: /assets/demo/shore/beach-03.jpg
share_alt: A wet golden retriever carrying a yellow ball out of the surf
appstore_link: "https://apps.apple.com/app/apple-store/id6450878015?pt=1551320&ct=ps_missing_web_20270101&mt=8"
lead: The dog with the yellow ball was in Apple Photos all along. PhotoSearcher could see only the other four pictures. Here’s what changed when we added just one photo.
pick_tasks:
  - [apple-photos, Apple Photos, Still indexing?]
  - [check-access, PhotoSearcher, Check access]
  - [try-five, Try 5 samples, Keep access limited]
  - [ranked, Wrong result?, Why a bird search failed]
credit: Five AI-generated sample photos · Limited Access
steps:
  - label: Before
    file: access-without
    alt: Four pictures under Results to check. Two show dogs. Neither dog has a ball.
    caption: We searched for “dog with a yellow ball”. PhotoSearcher could see four photos. The one we wanted was outside that selection.
  - label: Settings
    file: access-manage
    alt: Under Index, Manage Selected Photos appears above Search index status.
    caption: In PhotoSearcher 2.8.13 we used Manage Selected Photos to add the beach shot. On 2.8.12, change access in iPhone Settings.
  - label: After
    file: access-with
    alt: The dog running out of the water with a yellow ball is first. All four other photos are still below it.
    caption: Same words, one more photo. The dog with the ball came first in this set. The other four photos stayed in More results.
---

## While Apple Photos is indexing
{: #apple-photos }

**Remember where you saw the bird?** In Photos, open **Library → Sort & Filter → Show Map**. Zoom in on the park and tap the stack. [Apple’s map](https://support.apple.com/guide/iphone/browse-photos-and-videos-by-location-iph390138909/ios) only shows shots that have location data.

**Looking for a cat or dog?** If the People album says “Finding People…”, detection is still running. [Apple says pet detection](https://support.apple.com/en-us/105081) can take a few days. Leave the iPhone locked and connected to power. Follow any Wi-Fi prompt on your phone.

PhotoSearcher builds its own index on your device. It can’t speed up Apple’s indexing or recover a deleted photo.

## What can PhotoSearcher see?
{: #check-access }

1. In PhotoSearcher’s **Library**, check the count under the title. With Limited Access, only the items you choose are visible.
2. On your iPhone, open **Settings → Privacy & Security → Photos → PhotoSearcher**. Keep your earlier picks and add a few shots from the outing. [On 2.8.12, use iPhone Settings to avoid a crash]({{ '/support/#picker' | relative_url }}). In 2.8.13 or later, you can also tap the gear in Library, then **Manage Selected Photos**.
3. Back in PhotoSearcher, tap the gear → **Search index status**. When indexing finishes, try the same words again. [More help with access and indexing]({{ '/support/#selected-photos' | relative_url }}).

The newest **500 allowed photos and videos combined** are searchable for free, by capture date. Older items need a [one-time unlock]({{ '/guides/search-older-iphone-photos/' | relative_url }}). Paying won’t give the app permission to see another photo.

## Try the search with five sample photos
{: #try-five }

Save all five AI-generated samples in Apple Photos. You can keep your own photos private.

<div class="access-set" data-samples>
  <figure>
    <figcaption>Choose these four first</figcaption>
    <img src="{{ '/assets/demo/midnight/cocoa.jpg' | relative_url }}" width="619" height="619" loading="lazy" alt="Hot chocolate with marshmallows">
    <img src="{{ '/assets/demo/midnight/lighthouse.jpg' | relative_url }}" width="619" height="619" loading="lazy" alt="Lighthouse at night">
    <img src="{{ '/assets/demo/shore/beach-15.jpg' | relative_url }}" width="306" height="306" loading="lazy" alt="Puppy wearing a red bandana">
    <img src="{{ '/assets/demo/shore/beach-08.jpg' | relative_url }}" width="306" height="306" loading="lazy" alt="Sleeping dog">
  </figure>
  <figure>
    <figcaption>Add later</figcaption>
    <img src="{{ '/assets/demo/shore/beach-03.jpg' | relative_url }}" width="306" height="306" loading="lazy" alt="Dog carrying a yellow ball out of the water">
  </figure>
</div>

{% include save-samples.html count=5 button="Open 5 samples to save" %}

1. On first launch, give [PhotoSearcher on iPhone]({{ page.appstore_link }}) Limited Access. Select the cocoa, lighthouse, puppy and sleeping dog. Leave the beach photo unchecked. Can’t find the samples? [Sort by Added]({{ '/support/#sort-by-added' | relative_url }}) if available.
2. When all four are indexed, search for **dog with a yellow ball**. Which picture comes first?
3. [Add the beach photo to your selection](#check-access). Wait for the count to reach five and repeat the search. In our test, the beach photo moved to the top.

Already using the app? Keep your existing selection. Your count and results may differ. [Tell us what came up first](mailto:{{ site.email_address }}?subject=PhotoSearcher%20five%20samples) before and after adding the fifth picture. A few words are enough. Keep your photos private.

## What does the first result mean?
{: #ranked }

We also searched for [**birds** in those five photos]({{ '/assets/screens/access-absent.webp' | relative_url }}). A lighthouse came first. There were no birds in the set. “Ranked by similarity” tells you the order. A picture can come first even when the subject is missing.

If the photo is already in the index, try [adding one detail you remember]({{ '/guides/search-camera-roll-with-ai/' | relative_url }}) or [starting from another photo]({{ '/guides/find-similar-photos-iphone/' | relative_url }}).
