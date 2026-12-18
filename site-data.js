/**
 * Re:San 宣伝ホームページ設定ファイル
 * --------------------------------------------------
 * 営業時間・電話番号・SNSリンク・メニューURLなどを
 * ここを書き換えるだけで簡単に更新できます。
 */

window.RESAN_SITE = {
  brand: "Re:San",
  menuUrl: "https://re-san-menu.vercel.app/",
  address: {
    ja: "神奈川県横須賀市東逸見町2-82-2",
    en: "2-82-2 Higashi-Hemi-cho, Yokosuka-shi, Kanagawa, Japan"
  },
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=%E7%A5%9E%E5%A5%88%E5%B7%9D%E7%9C%8C%E6%A8%AA%E9%A0%88%E8%B3%80%E5%B8%82%E6%9D%B1%E9%80%B8%E8%A6%8B%E7%94%BA2-82-2",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=%E7%A5%9E%E5%A5%88%E5%B7%9D%E7%9C%8C%E6%A8%AA%E9%A0%88%E8%B3%80%E5%B8%82%E6%9D%B1%E9%80%B8%E8%A6%8B%E7%94%BA2-82-2&t=&z=16&ie=UTF8&iwloc=&output=embed",

  // 営業時間や連絡先を表示したい場合は enabled: true にしてご記入ください
  hours: {
    enabled: false,
    en: "Open Daily / Hours here",
    ja: "営業時間をご記入ください"
  },
  phone: {
    enabled: false,
    value: ""
  },
  instagram: {
    enabled: false,
    handle: "@resan",
    url: ""
  },

  signatureItems: [
    {
      id: "cream-soda",
      image: "images/cream-soda.jpg",
      tag: { en: "Signature Drink", ja: "名物ドリンク" },
      title: { en: "5-Color Cream Soda", ja: "5色のクリームソーダ" },
      price: "¥680",
      desc: {
        en: "Vibrant retro Japanese cream sodas in Red, Yellow, Green, Blue, and Purple topped with vanilla ice cream and a cherry.",
        ja: "赤・黄・緑・青・紫の5色から選べるレトロなクリームソーダ。"
      }
    },
    {
      id: "pudding-parfait",
      image: "images/pudding-parfait.jpg",
      tag: { en: "House Dessert", ja: "自家製スイーツ" },
      title: { en: "Custard Pudding Parfait", ja: "プリンパフェ" },
      price: "¥750",
      desc: {
        en: "Firm retro custard pudding layered over handmade cookies and bittersweet caramel sauce. (Pudding only: ¥600)",
        ja: "手作りクッキーとほろ苦カラメルを重ねた王道パフェ。（プリンのみ ¥600）"
      }
    },
    {
      id: "omurice",
      image: "images/omurice.jpg",
      tag: { en: "Lunch Favorite", ja: "ランチ人気" },
      title: { en: "Fluffy Omurice", ja: "オムライス（サラダ付き）" },
      price: "¥850",
      desc: {
        en: "Butter-sautéed chicken rice wrapped in a soft, fluffy omelet. Served with fresh salad; Drink & Dessert sets available.",
        ja: "バター香るチキンライスをふわふわ卵で包んだ定番人気メニュー。"
      }
    },
    {
      id: "teppan-napolitan",
      image: "images/teppan-napolitan.jpg",
      tag: { en: "Night Skillet", ja: "夜・鉄板メニュー" },
      title: { en: "Sizzling Skillet Napolitan", ja: "鉄板ナポリタン" },
      price: "¥950",
      desc: {
        en: "Rich tomato ketchup spaghetti served piping hot on a cast-iron plate over golden egg.",
        ja: "熱々の鉄板に卵を敷いた、夜限定の濃厚ナポリタン。"
      }
    },
    {
      id: "mix-pizza",
      image: "images/mix-pizza.jpg",
      tag: { en: "Takeout OK", ja: "テイクアウトOK" },
      title: { en: "Handmade Mix Pizza", ja: "手作りミックスピザ" },
      price: "¥1,500",
      desc: {
        en: "Scratch-made pizza dough loaded with colorful vegetables and melted cheese. Honey Cheese & Curry Pizza also available.",
        ja: "生地から作った具沢山ピザ。ハニーチーズ・カレーピザもご用意。"
      }
    },
    {
      id: "coffee-jelly-float",
      image: "images/coffee-jelly-float.jpg",
      tag: { en: "Cafe Classic", ja: "純喫茶スイーツ" },
      title: { en: "Coffee Jelly Float", ja: "コーヒーゼリーフロート" },
      price: "¥680",
      desc: {
        en: "Deep-roasted house coffee jelly crowned with rich vanilla ice cream.",
        ja: "ほろ苦い自家製コーヒーゼリーに濃厚バニラアイスを添えて。"
      }
    },
    {
      id: "cocktails",
      image: "images/frozen-mango.jpg",
      tag: { en: "Evening Bar", ja: "夜カクテル" },
      title: { en: "Frozen & Dessert Cocktails", ja: "フローズン＆デザートカクテル" },
      price: "¥850–¥950",
      desc: {
        en: "Frozen Mango, Strawberry Un Jour, Banana Rum Benini, and Yokosuka Craft Beers (¥880) for a relaxed evening.",
        ja: "フローズンマンゴーや苺のアンジュール、横須賀ビール（¥880）も楽しめます。"
      }
    },
    {
      id: "sumomo",
      image: "images/sumomo-cream-soda.jpg",
      tag: { en: "Plum Special", ja: "すももドリンク" },
      title: { en: "Pickled Plum Soda & Float", ja: "すももクリームソーダ／ソーダ" },
      price: { en: "Ask staff", ja: "店頭にて" },
      desc: {
        en: "Sweet-tart house-pickled plum syrup drinks—refreshing as a soda, cream float, or alcoholic sour.",
        ja: "シロップ漬けすももの爽やかな甘酸っぱさ。サワー（お酒）もご用意。"
      }
    }
  ]
};
