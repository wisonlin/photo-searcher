---
layout: walkthrough
guide: 3.95
demo_version: 2.8.13
title: Why can’t I find a photo I can see on my iPhone?
description: If iPhone Photos is still indexing, try the map. If a picture is missing from PhotoSearcher, check Limited Access. Compare one search before and after adding a photo.
thumbnail: share
share_card: summary
share_image: /assets/demo/shore/beach-03.jpg
share_alt: A wet golden retriever carrying a yellow ball out of the surf
appstore_link: "https://apps.apple.com/app/apple-store/id6450878015?pt=1551320&ct=ps_missing_web_20270101&mt=8"
lead: PhotoSearcher could search four pictures. The dog with the yellow ball was in a fifth. We added just that photo to our selection, then tried the same words again.
trial: Still waiting for Apple Photos to finish indexing?
trial_anchor: apple-photos
credit: Five AI-generated sample photos · Limited Access
steps:
  - label: Before
    file: access-without
    alt: Four pictures under Results to check. Two show dogs. Neither dog has a ball.
    caption: We searched for “dog with a yellow ball”. PhotoSearcher could see four photos. The one we wanted was outside that selection.
  - label: Settings
    file: access-manage
    alt: Under Index, Manage Selected Photos appears above Search index status.
    caption: In PhotoSearcher, tap the gear in Library, then Manage Selected Photos. We added just the beach shot and waited for the count to reach five.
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

1. In **Library**, read the count under the title. With Limited Access, the app can search only the items you allow.
2. If you don’t know exactly which photo you need, open **Settings → Manage Selected Photos** and select a small group from that outing. [Help with photo access]({{ '/support/#selected-photos' | relative_url }}).
3. In **Settings → Search index status**, check progress. When indexing finishes, try the same words again.

The newest **500 allowed photos and videos combined** are searchable for free, by capture date. Older items need a [one-time unlock]({{ '/guides/search-older-iphone-photos/' | relative_url }}). Paying won’t give the app permission to see another photo.

## What does the first result mean?
{: #ranked }

We also searched for [**birds** in those five photos]({{ '/assets/screens/access-absent.webp' | relative_url }}). A lighthouse came first. There were no birds in the set. “Ranked by similarity” tells you the order. A picture can come first even when the subject is missing.

If the photo is already in the index, try [adding one detail you remember]({{ '/guides/search-camera-roll-with-ai/' | relative_url }}) or [starting from another photo]({{ '/guides/find-similar-photos-iphone/' | relative_url }}).
