---
layout: page
appstore_link: "https://apps.apple.com/app/apple-store/id6450878015?pt=1551320&ct=ps_support_web_20261230&mt=8"
title: PhotoSearcher support
description: Get help with PhotoSearcher indexing, iCloud Photos, missing locations and restoring your one-time Pro purchase. Contact the developer for iPhone support.
---
<span lang="ja"><a hreflang="ja" href="{{ '/guides/iphone-photo-search-ja/' | relative_url }}">日本語ガイド</a> · <a hreflang="ja" href="{{ '/guides/iphone-photo-search-ja/#settings' | relative_url }}">写真が出てこないときの設定</a> · <a hreflang="ja" href="{{ '/guides/iphone-photo-search-ja/#size' | relative_url }}">アプリの容量</a></span>

For help, email [{{ site.email_address }}](mailto:{{ site.email_address }}). Include your iOS version, PhotoSearcher version and the steps that led to the issue. You don’t need to send personal photos, private searches or exact addresses.

## What if I remember the birthday but not the year?
{: #same-date }

In PhotoSearcher 2.8.14 or later, type **December 22** to find that date across years. Type **December 22 2025** to see only that day. [Compare the results with two sample videos]({{ '/guides/iphone-photos-same-date-across-years/' | relative_url }}). If an older year is missing, check the date in Photos and [which items you allowed](#selected-photos). Free search covers the latest 500 allowed photos and videos combined.

## Can I search while my photos are still indexing?
{: #first-search }

Yes. Type what you remember about a recent photo. You can search items that are ready. Leave the search open and PhotoSearcher will check again when the current scan finishes. Switching apps pauses indexing.

Tap the gear in **Library** → **Search index status**. [See what “120 / 500” means in a library of 10,000 items]({{ '/guides/private-photo-search-iphone/#first-search' | relative_url }}). <a lang="ja" hreflang="ja" href="{{ '/guides/iphone-photo-search-ja/#first-search' | relative_url }}">準備中に検索する方法を日本語で読む</a>

## Can I search with a screenshot from a chat?

Tap **Search by Photo** (or **By Photo**) and open **Screenshots**. Choose a screenshot and frame just the picture. Tap **Find Original** and compare the matches. The original must still be in your indexed library.

If the screenshot is missing, look in **All Media**. A saved copy from a friend may appear there. If it opens in **More Like This**, tap **Crop & Search**. After a crop search, tap **Search Full Photo** to use the entire image again.

If you can copy the image, tap **By Photo**, then the **clipboard icon** beside **Choose media**. [Try pasting a picture without saving it]({{ '/guides/search-iphone-photos-with-copied-image/#try' | relative_url }}).

[See the screenshot walkthrough]({{ '/guides/find-original-photo-from-crop-iphone/#chat-photo' | relative_url }}).

## Where did the picture I took in PhotoSearcher go?
{: #camera-reference }

When you take a picture inside PhotoSearcher, the app uses it for that search without saving it to Photos. If you crop the image and the only photo available for comparison is a weak match, PhotoSearcher shows **No close match**. Check that the original is in Photos and that PhotoSearcher can access it.

Here’s how to try it with a book you have nearby.

1. Take a picture of a book with the **Camera** app on your iPhone. Open that picture in **Photos** and take a screenshot.
2. Give PhotoSearcher [access to both the photo and its screenshot](#selected-photos). Open PhotoSearcher and wait for both to finish indexing.
3. Tap **Search by Photo** or **By Photo**, open **Screenshots**, then choose the screenshot. Frame the cover and tap **Find Original**.

Open the result and check the edges against the photo in **Photos**. If you’d rather use sample images, [try the two tram photos]({{ '/guides/find-original-photo-from-crop-iphone/#try-the-tram' | relative_url }}).

## Where is the photo I just saved on my iPhone?
{: #saved-today }

Open **Photos** → **Collections** → **Recently Saved**. A picture you saved today can keep an older capture date. In the [two-photo exercise]({{ '/guides/find-original-photo-from-crop-iphone/#try-the-tram' | relative_url }}), the wide shot is dated May 2022 and the close-up is dated December 2026.

<figure class="tram-proof">
  <a href="{{ '/assets/screens/tram-library-order.webp' | relative_url }}">
    <img src="{{ '/assets/screens/tram-library-order.webp' | relative_url }}" width="768" height="1670" loading="lazy" alt="In Library, the wide shot is first and the close-up is last. Eight photos separate the two trams.">
    By capture date
  </a>
  <a href="{{ '/assets/screens/tram-saved-order.webp' | relative_url }}">
    <img src="{{ '/assets/screens/tram-saved-order.webp' | relative_url }}" width="768" height="1670" loading="lazy" alt="In Recently Saved, both tram pictures appear together at the top left.">
    Recently Saved
  </a>
  <figcaption>We saved both tram pictures together in Safari. Here are the same ten AI-generated samples in the iPhone simulator. Tap either view to enlarge.</figcaption>
</figure>

- **Missing from Apple Photos?** In Safari, save the picture to Photos. A file in Downloads won’t appear in PhotoSearcher.
- **Visible in Photos but missing from PhotoSearcher?** [Check which photos you allowed](#selected-photos). When you first try the app you can allow just the two tram pictures.
- **Using Full Access?** The free search covers the latest 500 allowed photos and videos by capture date. Saving a copy today may leave it outside that range. Try a new photo and a cropped copy instead.

### How do I select just the pictures I saved?
{: #sort-by-added }

On first launch, tap **Choose Photo Access**, then choose limited access or **Select Photos**. In the iPhone picker, tap the menu at bottom left and choose **Added** if available. The pictures you just saved should now be together. Select the ones you want to allow and tap the blue checkmark.

<figure class="tram-proof">
  <a href="{{ '/assets/screens/tram-sort-added.webp' | relative_url }}">
    <img src="{{ '/assets/screens/tram-sort-added.webp' | relative_url }}" width="768" height="1670" loading="lazy" alt="In the iPhone picker, Added is at the top left of the menu beside Captured.">
    Choose Added
  </a>
  <a href="{{ '/assets/screens/tram-both-selected.webp' | relative_url }}">
    <img src="{{ '/assets/screens/tram-both-selected.webp' | relative_url }}" width="768" height="1670" loading="lazy" alt="Both trams are checked in the top row. Show Selected (2) appears at the bottom.">
    Check the selection
  </a>
  <figcaption>On the iOS 27.3 simulator, we checked for “Show Selected (2)” before confirming. Other iOS versions may look different.</figcaption>
</figure>

**Added** changes the order in this picker only. PhotoSearcher still counts your latest 500 allowed photos and videos by capture date. If you’ve already granted limited access, [edit your selection in Settings](#selected-photos).

## How do I choose which photos the app can search?
{: #selected-photos }

- **First time?** Tap **Choose Photo Access**, then choose limited access or **Select Photos**, depending on your iOS version. [Sort by Added](#sort-by-added) if available, select the pictures you need and confirm.
- **Already using Limited Access?** In PhotoSearcher 2.8.13 or later, open **Settings** → **Manage Selected Photos**. Keep the pictures you still need selected, add the others and confirm. If the library is empty, you can open the picker there too. [Still on 2.8.12?](#picker)
- **Photo access is off?** Tap **Open System Settings** in PhotoSearcher. You can also go to iPhone **Settings** → **Privacy & Security** → **Photos** → **PhotoSearcher** to change access.

**What if I don’t know which photo to allow?** Start with a small group from the trip or event you remember. If you’re using a screenshot as a reference, include it too. A screenshot alone gives the app nothing else to compare it with. You can [try this with three sample images]({{ '/guides/find-original-photo-from-crop-iphone/#try-chat' | relative_url }}) and keep your own pictures private.

In PhotoSearcher, tap the gear, then **Search index status** to check progress. If automatic indexing is off, tap **Update search index** in the gear menu. Even with Pro, the app can only search photos and videos you allow.

Could you find the photo yesterday? [See how one new video can move a photo outside the free 500]({{ '/guides/private-photo-search-iphone/#one-more' | relative_url }}). Rebuilding the index won’t change that limit.

[Compare the same search before and after adding one photo]({{ '/guides/iphone-photo-search-missing/' | relative_url }}). If Apple Photos is still indexing, [try the map first]({{ '/guides/iphone-photo-search-missing/#apple-photos' | relative_url }}).

## What if PhotoSearcher closes when I try to add photos?
{: #picker }

[Update PhotoSearcher]({{ page.appstore_link }}) to version 2.8.13 or later. We fixed a crash that could occur when you changed your selection inside the app. You can keep access limited.

If you’re still on 2.8.12, use iPhone **Settings** → **Privacy & Security** → **Photos** → **PhotoSearcher**. Edit your selection, confirm and reopen PhotoSearcher. Removing an item from your selection leaves it in Apple Photos. It will disappear from PhotoSearcher’s search results.

## Why does More Like This say “No other items in this search”?
{: #more-like-this }

The reference photo is left out of its own results. If it’s the only item you’ve allowed, [add another photo in PhotoSearcher](#selected-photos). Keep the first photo selected and add the original or another shot you want to compare.

Once indexing finishes, reopen the reference photo from **Library** and tap **More Like This**. You can [practice with two sample photos]({{ '/guides/find-original-photo-from-crop-iphone/#try-the-tram' | relative_url }}) without giving the app full access.

## I see similar photos. Where’s the one I wanted?
{: #similar-shot }

1. In **More Like This**, tap **Show all** if you see it. This brings back [weaker matches]({{ '/guides/find-similar-photos-iphone/#try-closest' | relative_url }}). Other filters still apply. Tap the sliders and check **Any time** and **Media Type → All Media**.
2. Look for the shot in Apple Photos. Check that you [gave the app access](#selected-photos) and [indexing has finished](#first-search).
3. Free search covers the latest 500 photos and videos you allow, counted together by capture date. If you allow just 20 old photos, all 20 are included. A one-time Pro purchase adds older items beyond 500. It can’t change photo permissions. [Already paid? Check your Pro status](#how-do-i-restore-pro).

Did you find the exact shot in the app? [Email the developer](mailto:{{ site.email_address }}?subject=PhotoSearcher%20%E2%80%94%20More%20Like%20This). A sentence about what worked or where you stopped is enough. Please leave out photos, screenshots and private search terms.

## Why didn’t “last night” find a photo I took after midnight?
{: #last-night }

In PhotoSearcher, **last night** covers yesterday from 5 p.m. through 11:59 p.m. A photo taken at 12:01 a.m. belongs to today. Try **last 2 days** to browse both dates, or add a subject such as **fireworks last 2 days**. [Compare the two searches]({{ '/guides/find-photos-taken-minutes-apart-iphone/#last-night' | relative_url }}).

## Why can’t I find an older photo?

Check photo access in iPhone Settings, then open PhotoSearcher settings to check indexing progress. Free search covers the most recent 500 photos and videos you allow, counted together by capture date. If you use iCloud Photos, some items may need to download before indexing can finish.

Try adding a year or place to your search. If PhotoSearcher shows a count of older photos, it means their capture details fit those filters. The photos might show different scenes. Pro unlocks indexing for your full accessible library with one purchase. Leave the search open after buying or restoring Pro to see results update automatically.

[See an example with 10 older photos]({{ '/guides/search-older-iphone-photos/' | relative_url }}).

## Can I see more than 80 matches?

Yes. In version 2.8.5 or later, keep scrolling to see every match in your indexed photos. If a shot is missing, clear the date or location filter and try again. A photo without GPS data won’t appear in a place search. [Learn about searching by place]({{ '/guides/iphone-photos-by-date-and-location/' | relative_url }}).

### Why does one photo have a map and another only a calendar?

The folded map (**View Address** in VoiceOver) appears when a photo has a location. If you only see the calendar, tap it and choose **±30 min** to check other shots from that time. [Compare two photos taken three minutes apart]({{ '/guides/iphone-photos-near-an-address/' | relative_url }}).

## How do I find another shot like one I have?

Tap **Search by Photo** in your library, then pick a picture. If you already have the picture open in PhotoSearcher, tap **More Like This**. [Watch the nine-second demo]({{ '/guides/find-similar-photos-iphone/' | relative_url }}).

## Why do unrelated photos show up?

By default, **More Like This** ranks the other indexed items by visual similarity. Even weak matches can appear. [See where the dog photos stop in a sample search]({{ '/guides/find-similar-photos-iphone/#ranked' | relative_url }}).

If **Closest** appears at the top right, tap it before selecting photos. Tap **Show all** to bring the other results back. Your photos stay in your library. [See the two views]({{ '/guides/find-similar-photos-iphone/#closest' | relative_url }}) or [check why the button may be missing]({{ '/guides/find-similar-photos-iphone/#why-no-closest' | relative_url }}).

For another shot taken a few minutes apart, open a photo from that moment and tap the calendar beside the date (**View That Day**). Choose **± 30 min** to see the half hour on either side of the shot, or **All Day** for the full day. When the 30-minute window crosses midnight, you’ll see both dates.

<h2 id="why-is-the-app-about-670-mb">How much space does PhotoSearcher need on iPhone?</h2>

For **2.8.14**, Apple estimates a **622 MB download** and **679 MB installed**. These are two stages of the same installation. Sizes vary slightly by iPhone.

Of that 679 MB, about **658 MB** goes to the models and data that match photos to images and words on your iPhone. Your [local search index]({{ '/privacypolicy/' | relative_url }}) takes extra space as you add photos and videos.

**Want to try it before installing?** [Narrow 15 matches down to six dog photos]({{ '/guides/find-similar-photos-iphone/' | relative_url }}?ps_from=size_preview#try-closest), then tap **Show all** to bring the other nine back. The preview uses sample images and never opens your photo library.

## Can I search videos?

Yes. Open a photo from the same scene, tap **More Like This**, then use the sliders to choose **Media Type** → **Videos**. PhotoSearcher compares video covers, so it can miss a scene that only appears later. [Watch the 24-second demo]({{ '/guides/find-video-by-cover-iphone/' | relative_url }}).

If you remember the month, enter it with the year, choose **Videos**, then tap the sliders again and choose **Oldest**. [See which December clip comes first]({{ '/guides/find-iphone-videos-by-month/' | relative_url }}).

To [sort videos by length]({{ '/guides/sort-iphone-videos-by-length/' | relative_url }}), choose **Videos** under **Media Type**, then reopen the sliders. **Longest first** and **Shortest first** use playback time.

If you remember the thumbnail, you can also describe it in the search box. [See the 12-second coffee example]({{ '/guides/find-video-by-cover-iphone/#coffee' | relative_url }}).

## What should I type if I only remember the scene? {#description}

Start with an object, then add a detail you can see. If **coffee** shows a barista, try **iced coffee** or **coffee by the water**. [Compare all three searches on the same six photos]({{ '/guides/search-camera-roll-with-ai/' | relative_url }}).

If you see the right subject in the wrong shot, describe where something is. In our [four sample photos]({{ '/press/#dog-photos' | relative_url }}), **dog with a yellow ball** put the jumping dog first. Adding **in its mouth** moved the photo of the dog carrying the ball from second to first.

Still missing the shot? [Check which photos you’ve allowed](#selected-photos). When we left the jump out of the selection, **dog jumping for a yellow ball** still showed two close matches. We added the jump, waited for indexing and ran the same search. The jump came first.

<details class="ranked-example" id="scene-phrases">
  <summary>Try the same photos in German or Swedish</summary>
  <p>Type one phrase at a time and tap it above the keyboard. In our test, the first phrase in each pair put the jump first. The second put the dog carrying the ball first. Both photos appeared in the closest group.</p>
  <p lang="de"><strong>Deutsch</strong><br>ein Hund, der nach einem Tennisball springt<br>ein Hund mit einem Tennisball im Maul</p>
  <p lang="sv"><strong>Svenska</strong><br>en hund som hoppar efter en tennisboll<br>en hund med en tennisboll i munnen</p>
</details>

## Can I search for words printed in a picture?

Yes. Tap the empty search field, choose **Text in Photos**, type a word you see in the picture and tap **Search**. Choose **Screenshots** for iPhone screenshots. Keep **All Photos** for photos of signs or images you saved from a chat. [Compare two searches on sample screenshots]({{ '/guides/search-iphone-screenshots-by-text/' | relative_url }}).

This tool reads local previews on your device. It skips images it can’t read and won’t fetch originals from iCloud. Free search covers the newest 500 photos and videos you allow, by capture date. Only still images are checked for text. A one-time purchase includes older items.

## What if the app reads my search as English? {#my-language}

For a visual search, type the phrase and tap the globe next to the matching suggestion **above the keyboard**. Choose **Match the scene in my language**. If you already see **No clear match**, tap **Edit Search** first. Use the normal search if you need a date or location filter.

[See the four steps in Spanish]({{ "/guides/buscar-fotos-por-descripcion-iphone/" | relative_url }}#idioma). In a test with six example images, the same words found the beach photo in fourth place with automatic detection and first place with the language option. Your results can vary.

## Why do I see only one photo from a burst? {#burst}

Open the burst in Apple Photos and tap **Burst** with its frame count to review every shot. PhotoSearcher may see only a representative photo and frames you’ve picked. If your shots are separate photos in the grid, [compare them in Smart Picks]({{ '/guides/choose-photos-to-share-iphone/#compare-shots' | relative_url }}).

## Where did my selected photos go? {#saved-album}

The bookmark at the top saves the words you typed. [See where to reopen a saved search]({{ '/guides/iphone-photos-by-month/#saved-search' | relative_url }}).

To keep photos from several searches together, touch and hold a result, then tap the square with the **down arrow** at the bottom. Look in Apple Photos under **Collections → Albums → PhotoSearcher**. In the Chinese interface the album is called **智慧搜图**.

Add your picks before starting the next search. [See the buttons and three picks from different years]({{ '/guides/iphone-photos-by-month/#album' | relative_url }}).

## Will Smart Picks delete the other photos?

No. The wand suggests up to nine photos. Compare similar shots, replace a suggestion or uncheck it. All originals stay in your library. [Choose one day or browse All dates]({{ '/guides/choose-photos-to-share-iphone/#choose-day' | relative_url }}) before you start editing your picks. [See how to change one pick]({{ '/guides/choose-photos-to-share-iphone/' | relative_url }}).

## How do I restore Pro?

Open **Settings** in PhotoSearcher and look at the first row.

- **Pro version unlocked** means Pro is already active. The restore button is hidden. If an older photo is missing, check [which items you allowed](#selected-photos) and [whether indexing has finished](#first-search).
- **Unlock Full Library (Pro)** means Pro isn’t active in the app. If you’ve already paid, make sure you’re signed in with the Apple Account you used to buy **Photo Search Pro**. Connect to the internet and tap **Restore Purchase** in PhotoSearcher settings. [Apple’s instructions for restoring purchases](https://support.apple.com/en-us/108096) explain what to do if that doesn’t work.

Trying two old photos? If those are the only items you allow, both are free to search. [Compare Free and Pro with a larger selection]({{ '/guides/search-older-iphone-photos/#free-question' | relative_url }}).

## Does search need a connection?

Image matching runs on your iPhone. If you use **Optimize iPhone Storage**, Photos may download previews while the search index is being built. [See what the first scan requests and how to try just two photos]({{ '/guides/private-photo-search-iphone/#icloud-indexing' | relative_url }}). Some place lookups and purchase restoration also need a connection.
