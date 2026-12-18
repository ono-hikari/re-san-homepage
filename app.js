(function () {
  "use strict";

  const SITE = window.RESAN_SITE;

  const COPY = {
    en: {
      navSub: "YOKOSUKA KISSATEN",
      navHighlights: "Highlights",
      navDayNight: "Day & Night",
      navOrder: "How to Order",
      navAccess: "Access",
      navMenuBtn: "Menu",
      heroEyebrow: "YOKOSUKA, KANAGAWA · ENGLISH MENU AVAILABLE",
      heroTitle: "A Cozy Retro Japanese Kissaten by Day, Sizzling Cafe & Bar by Night.",
      heroLead:
        "Discover nostalgic Japanese café culture in Higashi-Hemi-cho, Yokosuka. From 5-color cream sodas, specialty No.13 coffee, and handmade pudding parfaits to sizzling iron-skillet plates, Yokosuka craft beer, and frozen cocktails.",
      badgeEnglish: "🌐 Full English Menu",
      badgeStaffJa: "🇯🇵 1-Tap Japanese Order Screen",
      badgeTakeout: "🥡 Takeout Friendly",
      heroMenuCta: "Explore Full Menu (EN / JP) →",
      heroMapCta: "📍 Location & Access",
      capCreamSoda: "5-Color Cream Soda · ¥680",
      capPudding: "Pudding Parfait · ¥750",
      capSkillet: "Skillet Omurice · ¥950",
      feat1Title: "Browse in English, Order in Japanese",
      feat1Desc:
        'No Japanese needed. Tap items in our English mobile menu and press "Show in Japanese" to show your exact order to our staff.',
      feat2Title: "Authentic Kissaten Classics",
      feat2Desc:
        "Enjoy Caravan & Specialty No.13 coffee, NINA'S Paris teas, thick-cut toasts, fluffy omurice, and firm custard pudding.",
      feat3Title: "Dine In or Takeout",
      feat3Desc:
        "Handmade pizzas, selected lunch plates (omurice, napolitan, pilaf), coffees, teas, and colorful cream sodas are available to go.",
      hlKicker: "SIGNATURE MENU",
      hlTitle: "Guest Favorites at Re:San",
      hlSub:
        "Real photos from our kitchen and café counter. Open our mobile menu to browse all 64 dishes & drinks with prices.",
      hlMenuCta: "Open Interactive Mobile Menu (64 Items) →",
      dnKicker: "DAY & NIGHT",
      dnTitle: "Two Atmospheres Under One Roof",
      dayPill: "☀️ DAYTIME KISSATEN",
      dayTitle: "Coffee, Toasts, Lunch & Parfaits",
      dayDesc:
        "Enjoy thick-cut toasts, hearty lunch plates with salad (Omurice, Napolitan, Doria, Pilaf), Caravan & No.13 coffee, and NINA'S Paris teas. Add a Drink Set for +¥250!",
      dayList: [
        "Lunch & Toast Plates (w/ Salad): ¥500–¥1,300",
        "Upgrade Lunch to Large (+¥150) / Extra Large (+¥300)",
        "Caravan Coffee ¥500 · Specialty No.13 ¥700"
      ],
      nightPill: "🌙 EVENING & BAR",
      nightTitle: "Sizzling Teppan Plates & Yokosuka Drinks",
      nightDesc:
        "Unwind at night with hot cast-iron Teppan Omurice & Napolitan, oven-baked Doria, local Yokosuka Craft Beer, Shochu, Hoppy, and frozen & dessert cocktails.",
      nightList: [
        "Night Skillet & Doria Menu: ¥850–¥1,400",
        "Yokosuka Craft Beer (IPA / Gold / Weizen): ¥880",
        "House Cocktails & Frozen Drinks: ¥850–¥950"
      ],
      ordKicker: "EASY ORDERING GUIDE",
      ordTitle: "Zero-Stress Ordering in 3 Steps",
      ordSub:
        "Our smartphone menu makes ordering smooth and accurate even if staff and guests speak different languages.",
      step1Title: "Switch Menu to English",
      step1Desc:
        "Open our mobile menu and tap JP / EN at the top right to browse every dish, drink, and set option in English.",
      step2Title: "Build Your Order Memo",
      step2Desc:
        "Tap items to choose Hot/Iced, portion size, dine-in or takeout, and add them to your Order Memo.",
      step3Title: 'Tap "Show in Japanese"',
      step3Desc:
        'Inside your Order Memo, tap "Show in Japanese" and show your screen to our staff—easy and mistake-free!',
      accKicker: "VISIT US",
      accTitle: "Access & Location",
      accDesc:
        "Located in Higashi-Hemi-cho, Yokosuka. Whether you are exploring Yokosuka or looking for a relaxing coffee and classic Japanese comfort food, stop by anytime.",
      addrEnLabel: "Address (English)",
      addrJaLabel: "Japanese Address (Show to Taxi Driver)",
      openMapsBtn: "Open in Google Maps",
      copyAddrBtn: "Copy Japanese Address",
      copiedToast: "Copied: 神奈川県横須賀市東逸見町2-82-2",
      footerMenuLink: "Mobile Menu",
      footerMapLink: "Google Maps"
    },
    ja: {
      navSub: "横須賀・喫茶店",
      navHighlights: "看板メニュー",
      navDayNight: "昼と夜",
      navOrder: "注文ガイド",
      navAccess: "アクセス",
      navMenuBtn: "メニュー",
      heroEyebrow: "神奈川県横須賀市東逸見町 · 英語メニュー完備",
      heroTitle: "昼は懐かしい純喫茶、夜は熱々鉄板＆カクテルが楽しめるお店。",
      heroLead:
        "横須賀市東逸見町の喫茶「Re:San」。5色のクリームソーダやNo.13スペシャルティ珈琲、自家製プリンパフェから、夜の鉄板メニュー・横須賀ビール・フローズンカクテルまで。海外からのお客さまも安心してご注文いただけます。",
      badgeEnglish: "🌐 英語メニュー対応",
      badgeStaffJa: "🇯🇵 注文メモの日本語表示対応",
      badgeTakeout: "🥡 テイクアウトOK",
      heroMenuCta: "モバイルメニューを見る（日/英） →",
      heroMapCta: "📍 アクセス・地図",
      capCreamSoda: "5色クリームソーダ・¥680",
      capPudding: "プリンパフェ・¥750",
      capSkillet: "鉄板オムライス・¥950",
      feat1Title: "英語で選んで、日本語で店員に見せられる",
      feat1Desc:
        "海外のお客さまは英語メニューで商品を選び、注文メモ画面の「日本語で表示」を押すだけでスタッフにそのまま注文を伝えられます。",
      feat2Title: "こだわりの喫茶店メニュー",
      feat2Desc:
        "Caravan・No.13珈琲豆、NINA'S PARISの紅茶、厚切りトースト、オムライス、固めプリンなど昔ながらの味を大切にしています。",
      feat3Title: "店内でもテイクアウトでも",
      feat3Desc:
        "手作りピザ、ランチ（ドリア除く）、珈琲・紅茶・クリームソーダなどはお持ち帰りにも対応しています。",
      hlKicker: "SIGNATURE MENU",
      hlTitle: "Re:San の人気・名物メニュー",
      hlSub:
        "全64品のメニューと価格・セット・大盛り対応などはモバイルメニューからご確認いただけます。",
      hlMenuCta: "モバイルメニューで全64品を見る →",
      dnKicker: "DAY & NIGHT",
      dnTitle: "昼と夜、ふたつの楽しみ方",
      dayPill: "☀️ 昼の喫茶メニュー",
      dayTitle: "珈琲・トースト・ランチ＆パフェ",
      dayDesc:
        "サラダ付きのランチ（オムライス・ナポリタン・ドリア・ピラフ）やトーストに、+¥250でドリンクセット、お得なデザートセットも付けられます。",
      dayList: [
        "ランチ・トースト（サラダ付き）：¥500〜¥1,300",
        "店内大盛り +¥150 ／ 特盛 +¥300",
        "Caravan珈琲 ¥500・No.13珈琲 ¥700"
      ],
      nightPill: "🌙 夜の鉄板・バーメニュー",
      nightTitle: "熱々鉄板メニュー＆横須賀ビール・カクテル",
      nightDesc:
        "スキレットで提供する鉄板オムライス・鉄板ナポリタン、焼きたてドリアとともに、横須賀ビールや焼酎、フローズンカクテルをどうぞ。",
      nightList: [
        "夜メニュー（鉄板・ドリア）：¥850〜¥1,400",
        "横須賀ビール（IPA・ゴールド・ヴァイツェン）：¥880",
        "オリジナル＆フローズンカクテル：¥850〜¥950"
      ],
      ordKicker: "EASY ORDERING GUIDE",
      ordTitle: "英語メニューでの簡単3ステップ注文",
      ordSub:
        "外国人のお客さまも、言葉の心配なくご注文いただける仕組みを用意しています。",
      step1Title: "1. 右上で EN（英語）に切り替え",
      step1Desc:
        "モバイルメニュー右上の「JP / EN」をタップすると、すべての料理・ドリンク・セット内容が英語になります。",
      step2Title: "2. 注文メモに追加",
      step2Desc:
        "サイズやホット/アイス、店内/テイクアウトを選んで「Add to Memo」を押します。",
      step3Title: "3. 「日本語で表示」を押して提示",
      step3Desc:
        "注文メモ内の「日本語で表示（Show in Japanese）」を押して店員に見せるだけでスムーズに注文できます。",
      accKicker: "VISIT US",
      accTitle: "店舗アクセス",
      accDesc:
        "神奈川県横須賀市東逸見町にある喫茶 Re:San。横須賀観光の合間や、落ち着いた夜の一杯にもお気軽にお立ち寄りください。",
      addrEnLabel: "英語表記（Address）",
      addrJaLabel: "住所（日本語）",
      openMapsBtn: "Googleマップで開く",
      copyAddrBtn: "住所をコピー",
      copiedToast: "住所をコピーしました：神奈川県横須賀市東逸見町2-82-2",
      footerMenuLink: "モバイルメニュー",
      footerMapLink: "Googleマップ"
    }
  };

  let lang = "en";

  const el = {
    langToggle: document.getElementById("langToggle"),
    showcaseGrid: document.getElementById("showcaseGrid"),
    dayList: document.getElementById("dayList"),
    nightList: document.getElementById("nightList"),
    extraMeta: document.getElementById("extraMeta"),
    copyAddrBtn: document.getElementById("copyAddrBtn"),
    openMapsBtn: document.getElementById("openMapsBtn"),
    footerMapLink: document.getElementById("footerMapLink"),
    navMenuBtn: document.getElementById("navMenuBtn"),
    heroMenuCta: document.getElementById("heroMenuCta"),
    hlMenuCta: document.getElementById("hlMenuCta"),
    footerMenuLink: document.getElementById("footerMenuLink"),
    addrEnValue: document.getElementById("addrEnValue"),
    addrJaValue: document.getElementById("addrJaValue"),
    footerAddr: document.getElementById("footerAddr"),
    mapIframe: document.getElementById("mapIframe"),
    toast: document.getElementById("toast")
  };

  function applyStaticCopy() {
    const c = COPY[lang];
    document.documentElement.lang = lang;

    const textIds = [
      "navSub", "navHighlights", "navDayNight", "navOrder", "navAccess", "navMenuBtn",
      "heroEyebrow", "heroTitle", "heroLead", "badgeEnglish", "badgeStaffJa", "badgeTakeout",
      "heroMenuCta", "heroMapCta", "capCreamSoda", "capPudding", "capSkillet",
      "feat1Title", "feat1Desc", "feat2Title", "feat2Desc", "feat3Title", "feat3Desc",
      "hlKicker", "hlTitle", "hlSub", "hlMenuCta",
      "dnKicker", "dnTitle", "dayPill", "dayTitle", "dayDesc", "nightPill", "nightTitle", "nightDesc",
      "ordKicker", "ordTitle", "ordSub", "step1Title", "step1Desc", "step2Title", "step2Desc", "step3Title", "step3Desc",
      "accKicker", "accTitle", "accDesc", "addrEnLabel", "addrJaLabel", "openMapsBtn", "copyAddrBtn",
      "footerMenuLink", "footerMapLink"
    ];

    textIds.forEach((id) => {
      const node = document.getElementById(id);
      if (node && c[id] !== undefined) node.textContent = c[id];
    });

    el.dayList.replaceChildren();
    c.dayList.forEach((txt) => {
      const li = document.createElement("li");
      li.textContent = txt;
      el.dayList.appendChild(li);
    });

    el.nightList.replaceChildren();
    c.nightList.forEach((txt) => {
      const li = document.createElement("li");
      li.textContent = txt;
      el.nightList.appendChild(li);
    });

    document.querySelectorAll("[data-lang]").forEach((opt) => {
      opt.classList.toggle("active", opt.dataset.lang === lang);
    });

    el.addrEnValue.textContent = SITE.address.en;
    el.addrJaValue.textContent = SITE.address.ja;
    el.footerAddr.textContent = lang === "en" ? SITE.address.en : SITE.address.ja;
    el.openMapsBtn.href = SITE.googleMapsUrl;
    el.footerMapLink.href = SITE.googleMapsUrl;
    el.mapIframe.src = SITE.googleMapsEmbedUrl;

    [el.navMenuBtn, el.heroMenuCta, el.hlMenuCta, el.footerMenuLink].forEach((a) => {
      if (a) a.href = SITE.menuUrl;
    });

    renderExtraMeta();
    renderShowcase();
  }

  function renderExtraMeta() {
    el.extraMeta.replaceChildren();
    if (SITE.hours && SITE.hours.enabled) {
      const p = document.createElement("p");
      p.textContent = (lang === "en" ? "Hours: " : "営業時間：") + SITE.hours[lang];
      el.extraMeta.appendChild(p);
    }
    if (SITE.phone && SITE.phone.enabled && SITE.phone.value) {
      const p = document.createElement("p");
      p.textContent = (lang === "en" ? "Tel: " : "電話番号：") + SITE.phone.value;
      el.extraMeta.appendChild(p);
    }
    if (SITE.instagram && SITE.instagram.enabled && SITE.instagram.url) {
      const a = document.createElement("a");
      a.href = SITE.instagram.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = `Instagram: ${SITE.instagram.handle}`;
      el.extraMeta.appendChild(a);
    }
  }

  function renderShowcase() {
    el.showcaseGrid.replaceChildren();
    SITE.signatureItems.forEach((item) => {
      const card = document.createElement("article");
      card.className = "showcase-card";

      const media = document.createElement("div");
      media.className = "showcase-media";
      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.title[lang];
      img.loading = "lazy";
      media.appendChild(img);

      const body = document.createElement("div");
      body.className = "showcase-body";

      const top = document.createElement("div");
      top.className = "showcase-top";

      const tag = document.createElement("span");
      tag.className = "showcase-tag";
      tag.textContent = item.tag[lang];

      const price = document.createElement("span");
      price.className = "showcase-price";
      price.textContent = typeof item.price === "string" ? item.price : item.price[lang];

      top.appendChild(tag);
      top.appendChild(price);

      const title = document.createElement("h3");
      title.className = "showcase-title";
      title.textContent = item.title[lang];

      const desc = document.createElement("p");
      desc.className = "showcase-desc";
      desc.textContent = item.desc[lang];

      body.appendChild(top);
      body.appendChild(title);
      body.appendChild(desc);

      card.appendChild(media);
      card.appendChild(body);
      el.showcaseGrid.appendChild(card);
    });
  }

  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.add("hidden"), 2200);
  }

  el.langToggle.addEventListener("click", () => {
    lang = lang === "en" ? "ja" : "en";
    applyStaticCopy();
  });

  el.copyAddrBtn.addEventListener("click", async () => {
    const addr = SITE.address.ja;
    try {
      await navigator.clipboard.writeText(addr);
      showToast(COPY[lang].copiedToast);
    } catch (e) {
      showToast(addr);
    }
  });

  applyStaticCopy();
})();
