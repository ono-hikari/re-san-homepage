# Re:San 宣伝用ホームページ

横須賀市東逸見町2-82-2 の喫茶 **Re:San** のプロモーション用Webサイトです。外国人のお客さまにも安心してご来店いただけるよう、英語表示を初期表示（右上 `EN / JP` で日本語切り替え可能）にし、公開中のモバイルメニュー（`https://re-san-menu.vercel.app/`）や Googleマップと連携しています。

## ファイル構成

- `index.html`: ホームページ本体（Hero / 外国人向け安心ポイント / 看板メニュー写真ギャラリー / 昼・夜の楽しみ方 / 3ステップ注文ガイド / アクセス＆地図）
- `styles.css`: PC・スマホ対応のレスポンシブデザイン
- `site-data.js`: 店舗住所・地図URL・メニューURL・営業時間／電話番号（任意表示）・看板メニュー設定
- `app.js`: 日英切り替え、住所コピー、メニューカードの描画
- `images/`: Re:San の実写真（16枚）

## カスタマイズ方法

`site-data.js` の以下を編集するだけで更新できます。

- **営業時間・電話番号・Instagram**: `hours` / `phone` / `instagram` の `enabled: true` に変更して値を入力
- **メニューURL**: `menuUrl`（現在は `https://re-san-menu.vercel.app/`）
- **看板メニュー紹介**: `signatureItems` 配列を編集
