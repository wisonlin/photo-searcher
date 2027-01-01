---
layout: walkthrough
guide: 0.66
lang: ja
midnight_peer: /guides/find-photos-taken-minutes-apart-iphone/
title: 年越し花火の2分前に撮った写真をiPhoneで探す
description: 1月1日0時1分の花火から、12月31日23時59分の灯台へ。日付をまたいで撮った写真を、PhotoSearcherの「前後30分」でたどる方法です。
thumbnail: fireworks
share_image: /assets/demo/midnight/gold.jpg
share_alt: 海辺の灯台の上に広がる金色の花火。
appstore_link: "https://apps.apple.com/app/apple-store/id6450878015?pt=1551320&ct=ps_midnight_ja_web_20261231&mt=8"
lead: 花火の写真は見つかった。でも、その直前に撮った灯台が見当たらない。たった2分の差で、撮影日が大みそかと元日に分かれていました。
trial: 写真4枚で試す
trial_anchor: try-midnight
demo_version: 2.8.12
credit: AIで作った写真4枚に、撮影日時を設定しました。
steps:
  - label: 花火
    file: midnight-ja-gold
    alt: 金色の花火の下に1月1日0時1分と表示され、右にカレンダーがあります。
    caption: PhotoSearcherで金色の花火を開き、撮影日時の右にあるカレンダーをタップします。
  - label: 終日
    file: midnight-ja-day
    alt: 1月1日のほかの写真は、0時4分のピンクの花火1枚です。
    caption: 「終日」に出てくるのは、同じ日に撮ったほかの写真や動画です。ここではピンクの花火だけが見えます。
  - label: 前後30分
    file: midnight-ja-near
    alt: 12月31日と1月1日の両方が表示され、左に灯台、右にピンクの花火が並びます。
    caption: 「0:01の前後30分」に切り替えると、左に前日の灯台が現れます。開いて撮影時刻を見てみましょう。
---

## もう少し前に撮った写真も探すには？

花火を待ちながら飲んだココアの写真は、23時30分に撮りました。金色の花火からは31分前。あと1分の差で、一覧には出てきません。

そこで、**灯台の写真**を開いてもう一度カレンダーをタップし、「**23:59の前後30分**」を選びます。

{% include midnight-window.html %}

灯台からは29分前なので、今度はココアが左に出てきます。旅行先で夜遅くに撮った写真を探すときも、覚えている1枚から前後にたどれます。

## 写真4枚で試す {#try-midnight}

{% include chapter-store.html %}

{% include midnight-photos.html handoff="midja-qr" qr_size=147 %}

1. iPhoneの「写真」で、金色の花火が1月1日、灯台が12月31日になっているか確認します。保存した日付や時刻に変わっていたら、数分おきに撮った手元の写真でも試せます。
2. [PhotoSearcher]({{ page.appstore_link }})で[この4枚だけにアクセスを許可]({{ '/guides/iphone-photo-search-ja/#settings' | relative_url }})し、検索の準備が終わるのを待ちます。
3. 金色の花火を開き、カレンダーで「終日」と「前後30分」を見比べます。次に灯台から同じ操作をしてみてください。

無料で検索できるのは、許可した写真と動画のうち撮影日時が新しい順に合計500件までです。それ以前の写真を探すには、買い切りのProが必要です。

[旅行の写真を3枚に絞って家族に送る]({{ '/guides/choose-photos-to-share-iphone-ja/' | relative_url }}) · [English guide]({{ page.midnight_peer | relative_url }})
