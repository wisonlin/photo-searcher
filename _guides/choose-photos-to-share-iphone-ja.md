---
layout: walkthrough
lang: ja
guide: 0.85
title: 旅行の写真を家族に3枚だけ送るなら？
description: iPhoneで撮影日を選び、その日の写真を3枚に絞る手順を紹介します。海辺の旅の写真を使って、アプリを入れる前に選んでみましょう。
lead: 丘に咲く花、テラスのコーヒー、波打ち際を走る犬。海辺で過ごした一日を、どの3枚で伝えますか？
trial: 9枚から自分で選んでみる
trial_anchor: pick-three
thumbnail: coffee
share_image: /assets/screens/picks-ja-three.webp
share_alt: 12月14日の候補のうち、花畑、コーヒー、海辺の犬の3枚にチェックを入れた画面。
appstore_link: "https://apps.apple.com/app/apple-store/id6450878015?pt=1551320&ct=ps_picks_ja_web_20261231&mt=8"
demo_version: 2.8.12
credit: AIで作った写真32枚に、2日分の撮影日時を設定しました。
coast:
  - key: beach
    name: 12月14日
    label: 海辺の一日
    note: 私は花畑、コーヒー、海辺を走る犬を選びました。夕焼けを入れるなら、どれを外しますか？
    photos:
      - [coast/beach-12, 丘一面のオレンジ色の花, flowers]
      - [coast/beach-04, テラスで飲むコーヒー, coffee]
      - [shore/beach-13, 波打ち際を走る犬, dog]
      - [coast/beach-06, ブルーベリーのパンケーキ]
      - [coast/beach-02, 市場のチューリップ]
      - [coast/beach-11, 見上げたヤシの木と青空]
      - [coast/beach-07, 夕日の海を進むヨット]
      - [coast/beach-09, ピンクの壁と自転車]
      - [coast/beach-01, 崖から見下ろした海]
  - key: cafe
    name: 12月15日
    label: カフェで過ごした朝
    note: 私はカフェのテラス、コーヒーをいれる人、海辺のアイスコーヒーを選びました。あなたならどの3枚を選びますか？
    photos:
      - [coast/cafe-09, カフェの前のひまわり]
      - [coast/cafe-15, 海辺のカフェのテラス, place]
      - [coast/cafe-13, かごに入ったオレンジ]
      - [coast/cafe-03, コーヒーをいれる人, action]
      - [coast/cafe-11, 海へ向かうサーファーの二人]
      - [coast/cafe-06, 海辺のアイスコーヒー, detail]
      - [coast/cafe-05, パン屋の焼きたてのパン]
      - [coast/cafe-01, カフェのカウンターの花]
      - [coast/cafe-14, 赤いディスクをくわえた犬]
steps:
  - label: 1. 開く
    file: picks-ja-start
    alt: ライブラリの右上に、歯車と画像検索の間にある魔法の杖のアイコン。
    caption: 「ライブラリ」で写真を選ばずに、右上の杖のアイコンをタップします。
  - label: 2. 日付
    file: picks-ja-other
    alt: おすすめの写真で12月14日を選び、16枚から9枚にチェックが付いた画面。
    caption: 最初に開いたのは12月15日。海辺に行ったのは前日なので、12月14日に切り替えました。
  - label: 3. 絞る
    file: picks-ja-three
    alt: 上段の3枚だけにチェックが付き、画面下に「3枚を共有」と表示されている。
    caption: 送らない写真のチェックを外します。下のボタンが「3枚を共有」になったら、選んだ写真をもう一度確認します。
  - label: 4. 戻る
    file: picks-ja-confirm
    alt: 選択をやり直すかどうかの確認画面。「キャンセル」と「日付を変更」の2つのボタン。
    caption: 日付を変えようとしても「キャンセル」を押せば、選んだ3枚はそのままです。「日付を変更」を押すと選び直せます。
---
## あなたならどの3枚？ {#pick-three}

写真をタップすると選択から外れ、もう一度タップすると戻ります。ここではサンプルを使うので、自分の写真は変わりません。

{% include coast.html %}

## 自分のiPhoneで試すには

1. [App StoreからPhotoSearcherをダウンロード]({{ page.appstore_link }})。旅行の写真だけで試す場合は、最初に「写真へのアクセスを選択」をタップし、旅行の写真を数枚選んでください。
2. 「ライブラリ」で杖のアイコンをタップし、「おすすめの写真」を開きます。日付が並んでいれば、見たい日を選びます。旅行中の別の日も一緒に見たいときは「**すべての日付**」を選んでください。
3. 似た写真が重なっていたら、写真をタップして見比べます。チェックを外しても元の写真は残ります。送りたい枚数を確認してから共有先を選べます。

おすすめは最大9枚です。日付の候補や枚数は写真によって変わります。動画は選ばれません。無料で検索できるのは、許可した写真と動画のうち撮影日時が新しい順に合計500件までです。それ以前の項目は買い切りのProで検索できます。

## 2枚に絞ったのに、ライブラリでは3枚のまま？ {#share-count}

「ライブラリ」で選んだ3枚は、見比べるための候補です。そこから2枚だけ送りたいときは、「おすすめの写真」で1枚のチェックを外し、その画面の下にある「**2枚を共有**」をタップします。「ライブラリ」に戻ると、最初の3枚にチェックが付いたままです。

写真の順番が変わることもあります。開発チームがiPhoneシミュレータで2.8.13を試したところ、右端で眠っていた犬の写真が「おすすめの写真」では真ん中に移りました。チェックを外す前に写真を確かめてください。

[英語版の2つの画面を見比べる]({{ '/guides/choose-photos-to-share-iphone/#share-count' | relative_url }})

## 杖のアイコンが見つからないとき {#wand}

「ライブラリ」に写真が2枚以上表示されると、右上に杖のアイコンが出ます。写真1枚と動画1本では表示されません。3枚を選びたいときは、たとえば旅先の風景、食事、家族の写真を含めてみてください。

一部の写真だけを許可している場合は、PhotoSearcher 2.8.13の「**設定**」→「**検索できる写真を変更**」で、最初の写真を残したまま必要な写真を追加します。フルアクセスは不要です。[追加した写真が表示されないときの確認手順]({{ '/guides/iphone-photo-search-ja/#settings' | relative_url }})

[日本語の検索結果と設定画面を見る]({{ '/press/#ja-screens' | relative_url }})

[日付をまたいで撮った写真を探す]({{ '/guides/midnight-iphone-ja/' | relative_url }}) · [似た写真や同じ時間帯の写真を探す方法]({{ '/guides/iphone-photo-search-ja/' | relative_url }}) · [English guide]({{ '/guides/choose-photos-to-share-iphone/' | relative_url }})
