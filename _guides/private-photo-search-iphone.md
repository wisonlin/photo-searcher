---
layout: page
appstore_link: "https://apps.apple.com/app/apple-store/id6450878015?pt=1551320&ct=ps_privacy_web_20261227&mt=8"
guide: 4
index_example: true
title: How to search iPhone photos without uploading your library
description: Try a private search with two sample photos. See when PhotoSearcher may need iCloud downloads if you use Optimize iPhone Storage.
thumbnail: tram
share_image: /assets/demo/tram.jpg
share_alt: The full photo of a yellow tram beside blue tiles, one of the two pictures used for the limited access exercise
screen: tram-pair
alt: PhotoSearcher shows 2 items indexed. The tram fills more of the thumbnail on the left.
caption: The two photos look square in Library. Open the closer view of the tram first.
---
PhotoSearcher builds a search index on your iPhone. You can search your camera roll without creating a PhotoSearcher account or sending your library to a photo search service.

Have a large library? [Start searching during the first scan](#first-search) or [see what happens when you add a video](#one-more).

## Try it with just two photos
{: #two-photos }

You can try a search without sharing any personal photos. Save [both tram samples]({{ '/guides/find-original-photo-from-crop-iphone/#try-the-tram' | relative_url }}) to Photos. One is a close crop of the other.

1. On first open, tap **Choose Photo Access**, then **Select Photos** in the iPhone prompt. Choose just the two tram pictures and confirm. Wording may vary by iOS version.
2. In **Library**, wait for **2 items indexed**. Open the one where the tram looks bigger.
3. Tap **More Like This**, then open the result. Look for the blue tiles on the left.

Both photos fit in the free tier. If you’ve already granted limited access, [edit your selection in Settings]({{ '/support/#selected-photos' | relative_url }}).

## Can I search before all 10,000 photos are ready?
{: #first-search }

Yes. Try typing a scene from a recent photo, such as **a dog on the beach**. PhotoSearcher can show matches from items it has already indexed. Leave the search open and it will check again when the current scan finishes.

In **Library**, tap the gear → **Search index status**. Suppose you allow 10,000 photos and videos and see **Indexed 120 / 500** on the free plan.

- **120** items are ready to search. The rest of the 500 may include items that still need a preview from iCloud.
- **500** is the free limit, counting photos and videos together by capture date, newest first. The other 9,500 appear under **Older items (Pro)**. Waiting longer won’t add them to free search.

The time depends on your iPhone and which previews need downloading. Keep PhotoSearcher on screen while it works. Switching apps pauses the scan. For a small first test, [allow just the two tram photos](#two-photos).

{% include one-more.html %}

## Do I need to rebuild the index for new photos?
{: #update-index }

No. A regular update checks which items are in range and reuses the entries it already has. For the new video above, that leaves just one cover to index.

1. If you use Limited Access, [include the new item in your selection]({{ '/support/#selected-photos' | relative_url }}).
2. In **Library**, tap the gear. If **Automatic indexing** is off, tap **Update search index**. Otherwise, open **Search index status** to check progress.
3. Keep PhotoSearcher open while it works. For a video, try a detail you see on [its cover]({{ '/guides/find-video-by-cover-iphone/' | relative_url }}).

**Rebuild search index** clears the local index and starts over. It keeps the same access and free limit. A [one-time Pro purchase]({{ '/guides/search-older-iphone-photos/' | relative_url }}) includes older items you allow.

## Does PhotoSearcher need every full-size iCloud original?
{: #icloud-indexing }

No. The search index uses small previews. PhotoSearcher checks for previews already on your iPhone first. If Photos says it needs iCloud for some of them, PhotoSearcher automatically requests those previews again with network access.

If you use [Optimize iPhone Storage](https://support.apple.com/en-us/108782), this can use data before you open a result. For a small test, select just the two samples above. For a large library, start on Wi-Fi.

The one-time Pro purchase includes older items within the access you grant. [Check which photos you’ve allowed]({{ '/support/#selected-photos' | relative_url }}) before deciding whether you need Pro.

## When else might I need a connection?

- **Viewing a result.** Opening a full photo or playing a video can require another download from iCloud.
- **Looking up a place.** Many city names work locally. If a place needs an Apple Maps lookup, the app sends the place name. Address searches can send the address you type.
- **Checking an address.** Tapping the [folded map beside the calendar]({{ '/guides/iphone-photos-near-an-address/' | relative_url }}) sends that photo’s coordinates to Apple Maps for an address. VoiceOver calls the button **View Address**.

Your photo index and the comparison of each photo’s coordinates with the chosen area stay on your iPhone.

## Review photo access

In iPhone Settings, open **Privacy & Security**, then **Photos** and choose **PhotoSearcher** to review access. If you limit the selection, a picture outside it won’t appear in a search. [Read our privacy policy]({{ '/privacypolicy/' | relative_url }}).
