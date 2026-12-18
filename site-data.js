/**
 * Re:San 宣伝ホームページ設定ファイル
 * --------------------------------------------------
 * おすすめ順（1. オムライス / 2. 自家製プリン / 3. サイフォン珈琲 / 4. クリームソーダ）
 * および夜営業日（水・木・土・隔週日曜）を設定しています。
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

  nightSchedule: {
    enabled: true,
    en: "Night Menu Open: Wed, Thu, Sat & every other Sun",
    ja: "夜の営業日：水・木・土・隔週日曜"
  },

  // 営業時間・電話番号・Instagramを表示したい場合は enabled: true にしてご記入ください
  hours: {
    enabled: false,
    en: "",
    ja: ""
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
      id: "omurice",
      image: "images/omurice.jpg",
      tag: { en: "#1 Recommended", ja: "おすすめ No.1" },
      title: { en: "Fluffy Omurice", ja: "特製オムライス（サラダ付き）" },
      price: "¥850",
      desc: {
        en: "Our #1 signature dish! Butter-sautéed chicken rice wrapped in a soft, fluffy omelet. Available for dine-in or takeout.",
        ja: "当店一番のおすすめ！バター香るチキンライスをふわふわ卵で包んだ看板メニュー。"
      }
    },
    {
      id: "pudding-parfait",
      image: "images/pudding-parfait.jpg",
      tag: { en: "#2 Recommended", ja: "おすすめ No.2" },
      title: { en: "Homemade Custard Pudding", ja: "自家製プリン／プリンパフェ" },
      price: "¥600 / ¥750",
      desc: {
        en: "House-made firm retro custard pudding. Enjoy it simple (¥600) or layered as a Pudding Parfait with handmade cookies & caramel (¥750).",
        ja: "自家製の固めプリン。プリン単品（¥600）でも、手作りクッキーとほろ苦カラメルのパフェ（¥750）でも。"
      }
    },
    {
      id: "siphon-coffee",
      image: "images/siphon-coffee.jpg",
      tag: { en: "#3 Recommended", ja: "おすすめ No.3" },
      title: { en: "Siphon-Brewed Coffee", ja: "サイフォンで淹れる珈琲" },
      price: "¥500–¥700",
      desc: {
        en: "Aromatic coffee brewed fresh in a classic glass siphon—choose Caravan blends (¥500) or Specialty Beans No.13 (¥700).",
        ja: "ガラスサイフォンで丁寧に抽出する香り高い一杯。Caravan（¥500）やNo.13スペシャルティ（¥700）をご用意。"
      }
    },
    {
      id: "cream-soda",
      image: "images/cream-soda.jpg",
      tag: { en: "#4 Recommended", ja: "おすすめ No.4" },
      title: { en: "5-Color Retro Cream Soda", ja: "5色のクリームソーダ" },
      price: "¥680",
      desc: {
        en: "Nostalgic Japanese cream sodas in Red, Yellow, Green, Blue, or Purple topped with vanilla ice cream and a cherry.",
        ja: "赤・黄・緑・青・紫から選べるレトロでフォトジェニックなクリームソーダ。"
      }
    },
    {
      id: "teppan-napolitan",
      image: "images/teppan-napolitan.jpg",
      tag: { en: "Night Skillet", ja: "夜・鉄板メニュー" },
      title: { en: "Sizzling Skillet Napolitan", ja: "鉄板ナポリタン" },
      price: "¥950",
      desc: {
        en: "Served piping hot on a cast-iron plate over golden egg—available on Night Menu days (Wed, Thu, Sat & every other Sun).",
        ja: "水・木・土・隔週日曜の夜に楽しめる、熱々鉄板の濃厚ナポリタン。"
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
      tag: { en: "Cafe Dessert", ja: "喫茶スイーツ" },
      title: { en: "Coffee Jelly Float", ja: "コーヒーゼリーフロート" },
      price: "¥680",
      desc: {
        en: "Deep-roasted house coffee jelly crowned with rich vanilla ice cream (Coffee Jelly ¥600).",
        ja: "ほろ苦い自家製コーヒーゼリーに濃厚バニラアイスを添えて。"
      }
    },
    {
      id: "doria",
      image: "images/doria.jpg",
      tag: { en: "Hot Gratin", ja: "焼きたてドリア" },
      title: { en: "Baked Chicken Rice Doria", ja: "熱々ドリア" },
      price: "¥1,100–¥1,400",
      desc: {
        en: "Chicken rice baked golden with creamy white sauce and melted cheese. Seafood and Curry Doria also available.",
        ja: "チキンライスに濃厚クリームソースとチーズをのせてオーブンで焼き上げました。"
      }
    }
  ]
};
