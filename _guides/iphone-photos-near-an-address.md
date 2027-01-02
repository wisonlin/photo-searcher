---
layout: page
appstore_link: "https://apps.apple.com/app/apple-store/id6450878015?pt=1551320&ct=ps_nearby_web_20261227&mt=8"
guide: 2
title: How to find an address from an iPhone photo
description: Check the map in Apple Photos. If the photo has no location, see how a second shot taken three minutes earlier can help you work out where you were.
thumbnail: coffee
share_image: /assets/photos/coffee.webp
share_alt: A blue cup and saucer from the coffee search example
share_card: summary
screen: coffee
alt: A latte in a blue cup at the top right of the results for coffee in New York.
caption: The blue cup is at the top right. Dates and locations in this sample library are for the demo.
place_anchor: photo-map
place_sample_link: /guides/find-job-photos-by-address/#visit-samples
place_intro: Two shots, three minutes apart.
place_prompt: Which photo has a map beside the time?
place_practice:
  - key: barista
    name: Barista · 21:10
    screen: /assets/screens/visit-barista.webp
    title: Look for the folded map.
    detail: It’s beside the calendar. Tap it in PhotoSearcher to ask Apple Maps for an address.
    alt: The barista at 21:10 near Seattle. The calendar and folded map are both visible beside the time.
  - key: pastries
    name: Pastries · 21:13
    screen: /assets/visit/pastries.png
    title: Just the calendar?
    detail: This shot has no location. Check the barista photo from 21:10 for a clue.
    alt: The pastries at 21:13. Only the calendar appears beside the time.
---
## Check the photo on your iPhone

In Apple Photos, open the picture and swipe up. If you see a map, [tap it to check the spot](https://support.apple.com/guide/iphone/browse-photos-and-videos-by-location-iph390138909/ios). The pin shows the camera’s recorded position. If you photographed a café from across the street, the pin may be on the opposite sidewalk.

## If the photo has no map

Look at the time. In our example the pastry photo has no location, but the barista photo taken three minutes earlier does.

In PhotoSearcher, open a shot from that visit. Tap the **calendar** beside the time and choose **±30 min** to look through the other shots. Check a picture that has a map. A nearby time is a clue. It cannot tell you for sure where the first photo was taken.

## Start with the photo

1. Open your picture in PhotoSearcher. If all you remember is a blue cup on a trip to New York, try **coffee in New York**.
2. Tap the **folded map** beside the calendar. VoiceOver calls it **View Address**. PhotoSearcher sends that photo’s coordinates to Apple Maps to look up the address.
3. Choose **Open in Apple Maps** to check the spot. The address is an estimate of where you stood. If several businesses share it, check which one is the café.

[How PhotoSearcher uses Apple Maps]({{ '/guides/private-photo-search-iphone/' | relative_url }})

## Have the address and want the photo?

It’s your last night in the apartment. You want to see what the living room looked like the day you got the keys.

1. Tap the search field and choose **Search by Address**.
2. Enter the street address and city, or paste the coordinates. Check the map pin and choose the matching location.
3. Photos with locations within **300 meters** of the pin appear closest first. Switch to **Oldest** to look through the earliest shots in the results. [Try sorting three visits by date]({{ '/guides/find-job-photos-by-address/' | relative_url }}).

If you’ve taken hundreds of photos since then, [check what Free and Pro can search]({{ '/guides/search-older-iphone-photos/' | relative_url }}). The free search covers the latest 500 photos and videos you allow, counted together.

## Why a photo might fall outside the search

The distance is measured from the camera position recorded in the photo. A skyline photographed from a ferry may be miles from the landmark in the picture. A screenshot or shared copy might have no location at all. Try [a visual description]({{ '/guides/search-camera-roll-with-ai/' | relative_url }}) if there’s no GPS data.
