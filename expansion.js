// Season 2 Expansion: Chapter 2 Episodes (Deeper Local Life) & Hong Kong Night Mode (香港夜景)
// Audited against standard Hong Kong LSHK Jyutping

const HK_EXPANSION = {
  // Extra vocabulary merged into CANTONESE_DATA.basicsDict so EVERY word is clickable!
  extraBasics: {
    "茶走": { zh: "茶走", jp: "caa4 zau2", en: "Milk tea with condensed milk (no sugar)", type: "HK Café Slang", note: "Classic cha chaan teng secret code! Creamy, rich, and beloved by HK locals." },
    "菠蘿油": { zh: "菠蘿油", jp: "bo1 lo4 jau4", en: "Pineapple bun with cold butter slab", type: "HK Classic Food", note: "Crispy sweet crust + thick cold butter melting inside. Must-try in HK!" },
    "走冰": { zh: "走冰", jp: "zau2 bing1", en: "No ice", type: "Café Slang", note: "走 (zau2) in HK cafés means 'hold / remove' (e.g. 走冰 no ice, 走甜 no sugar)." },
    "週末": { zh: "週末", jp: "zau1 mut6", en: "Weekend", type: "Time Basic", note: "週末去邊度玩呀？ = Where are you going to hang out this weekend?" },
    "行山": { zh: "行山", jp: "haang4 saan1", en: "Go hiking", type: "HK Lifestyle", note: "Hong Kongers LOVE hiking—over 70% of HK is green hills and trails!" },
    "天氣": { zh: "天氣", jp: "tin1 hei3", en: "Weather", type: "Small Talk", note: "今日天氣好好喎 = The weather is really nice today!" },
    "好熟": { zh: "好熟", jp: "hou2 suk6", en: "Very ripe / very familiar", type: "Adjective", note: "Means 'ripe' for fruit, 'cooked' for food, or 'familiar' for people/places!" },
    "揀": { zh: "揀", jp: "gaan2", en: "Choose / pick out", type: "Verb", note: "Everyday Cantonese verb for picking/choosing (instead of 選)." },
    "顏色": { zh: "顏色", jp: "ngaan4 sik1", en: "Color", type: "Shopping", note: "有冇其他顏色呀？ = Do you have other colors?" },
    "其他": { zh: "其他", jp: "kei4 taa1", en: "Other / another", type: "Essential Basic", note: "Super useful when shopping or ordering!" },
    "試身室": { zh: "試身室", jp: "si3 san1 sat1", en: "Fitting room", type: "Shopping", note: "試 (si3) = try, 身 (san1) = body, 室 (sat1) = room." },
    "幻彩詠香江": { zh: "幻彩詠香江", jp: "waan6 coi2 wing6 hoeng1 gong1", en: "A Symphony of Lights (8pm harbour show)", type: "HK Nightlife", note: "Free nightly light & music show across Victoria Harbour skyscrapers at 8:00 PM!" },
    "八點": { zh: "八點", jp: "baat3 dim2", en: "8 o'clock", type: "Time Basic", note: "點 (dim2) = o'clock in Cantonese." },
    "廟街": { zh: "廟街", jp: "miu2 gaai1", en: "Temple Street", type: "HK Nightlife", note: "Hong Kong's famous glowing night market in Yau Ma Tei!" },
    "夜市": { zh: "夜市", jp: "je6 si5", en: "Night market", type: "HK Nightlife", note: "夜 (je6) = night, 市 (si5) = market." },
    "手信": { zh: "手信", jp: "sau2 seon3", en: "Souvenirs / local gifts", type: "Travel", note: "Hong Kong Cantonese for travel souvenirs & gifts for friends." },
    "大排檔": { zh: "大排檔", jp: "daai6 paai4 dong3", en: "Dai Pai Dong (open-air street eatery)", type: "HK Nightlife", note: "Iconic HK open-air street food stalls famous for fiery wok hei (鑊氣)!" },
    "干炒牛河": { zh: "干炒牛河", jp: "gon1 caau2 ngau4 ho2", en: "Beef Chow Fun (dry-fried beef noodles)", type: "HK Classic Food", note: "The ultimate test of a Cantonese wok chef!" },
    "唔辣": { zh: "唔辣", jp: "m4 laat6", en: "Not spicy", type: "Food Basic", note: "少辣 (siu2 laat6) = mild spicy, 唔辣 (m4 laat6) = not spicy." },
    "甜品": { zh: "甜品", jp: "tim4 ban2", en: "Dessert", type: "HK Nightlife", note: "Late-night dessert runs (食糖水 sik6 tong4 seoi2) are a huge HK tradition!" },
    "楊枝甘露": { zh: "楊枝甘露", jp: "joeng4 zi1 gam1 lou6", en: "Mango Pomelo Sago", type: "HK Classic Food", note: "Invented in Hong Kong! Chilled mango puree, pomelo pulp, and sago pearls." },
    "芝麻糊": { zh: "芝麻糊", jp: "zi1 maa4 wu4", en: "Warm black sesame soup", type: "HK Classic Food", note: "Silky, nutty, roasted black sesame dessert soup—cozy at night." },
    "的士": { zh: "的士", jp: "dik1 si2", en: "Taxi", type: "HK Transit", note: "Loanword from 'taxi'! Red taxis cover HK Island & Kowloon." },
    "過海": { zh: "過海", jp: "gwo3 hoi2", en: "Cross the harbour (HK Island ↔ Kowloon)", type: "HK Transit", note: "Essential word when hailing a HK taxi!" },
    "前面有落": { zh: "前面有落", jp: "cin4 min6 jau5 lok6", en: "Stop right ahead, please! (getting off)", type: "HK Transit", note: "Classic phrase for both HK minibuses AND taxis when you're arriving!" },
    "唔使找": { zh: "唔使找", jp: "m4 sai2 zaau2", en: "Keep the change", type: "Essential Basic", note: "Polite phrase when paying cash in a taxi or café." }
  },

  // CHAPTER 2 EPISODES (unlock per location once Chapter 1 is completed!)
  chapter2Scenes: {
    teahouse: {
      title: "Ch. 2 · Weekend Dim Sum & Hiking Chat",
      scene: [
        {
          id: "t2_1",
          npcZh: "又見到你喎！今日週末天氣好好，食完點心去邊度玩呀？",
          npcJp: "jau6 gin3 dou2 nei5 wo3! gam1 jat6 zau1 mut6 tin1 hei3 hou2 hou2, sik6 jyun4 dim2 sam1 heoi3 bin1 dou6 waan2 aa3?",
          npcEn: "Great to see you again! The weekend weather is so nice—where are you heading after dim sum?",
          replies: [
            { zh: "早晨梅姐！我想去太平山頂行山呀。", jp: "zou2 san4 mui4 ze2! ngo5 soeng2 heoi3 taai3 ping4 saan1 deng2 haang4 saan1 aa3.", en: "Morning Auntie Mei! I want to go hiking at The Peak.", next: "t2_2" },
            { zh: "今日想去海邊吹下海風囉！", jp: "gam1 jat6 soeng2 heoi3 hoi2 bin1 ceoi1 haa5 hoi2 fung1 lo1!", en: "Today I want to go enjoy the sea breeze by the waterfront!", next: "t2_2" }
          ]
        },
        {
          id: "t2_2",
          npcZh: "好正喎！行山前記得食飽啲，今日嘅蝦餃特別新鮮㗎！",
          npcJp: "hou2 zeng3 wo3! haang4 saan1 cin4 gei3 dak1 sik6 baau2 di1, gam1 jat6 ge3 haa1 gaau2 dak6 bit6 san1 sin1 gaa3!",
          npcEn: "Awesome! Remember to eat well before hiking—today's har gow is extra fresh!",
          replies: [
            { zh: "好呀！唔該再嚟一籠蝦餃啦，多謝梅姐！", jp: "hou2 aa3! m4 goi1 zoi3 lai4 jat1 lung4 haa1 gaau2 laa3, do1 ze6 mui4 ze2!", en: "Sure! One more basket of har gow please, thanks Auntie Mei!", next: "END" }
          ]
        }
      ]
    },
    cafe: {
      title: "Ch. 2 · Secret HK Café Slang (茶走 & 菠蘿油)",
      scene: [
        {
          id: "c2_1",
          npcZh: "熟客嚟啦！今日唔飲凍奶茶，想唔想試下「茶走」同新鮮出爐嘅菠蘿油呀？",
          npcJp: "suk6 haak3 lai4 laa3! gam1 jat6 m4 jam2 dung3 naai5 caa4, soeng2 m4 soeng2 si3 haa5 caa4 zau2 tung4 san1 sin1 ceot1 lou4 ge3 bo1 lo4 jau4 aa3?",
          npcEn: "Our regular is here! Instead of iced milk tea today, wanna try 'caa4 zau2' and a fresh-out-of-the-oven pineapple butter bun?",
          replies: [
            { zh: "茶走係咩嚟㗎？聽落好似好好食喎！", jp: "caa4 zau2 hai6 me1 lai4 gaa3? teng1 lok6 hou2 ci5 hou2 hou2 sik6 wo3!", en: "What is 'caa4 zau2'? Sounds super delicious!", next: "c2_2" },
            { zh: "好呀！一杯熱茶走，加一個菠蘿油啦！", jp: "hou2 aa3! jat1 bui1 jit6 caa4 zau2, gaa1 jat1 go3 bo1 lo4 jau4 laa3!", en: "Yes! One hot caa4 zau2 plus one pineapple butter bun please!", next: "c2_2" }
          ]
        },
        {
          id: "c2_2",
          npcZh: "茶走即係奶茶走糖加煉奶，香滑到不得了㗎！即刻幫你整！",
          npcJp: "caa4 zau2 zik1 hai6 naai5 caa4 zau2 tong4 gaa1 lin6 naai5, hoeng1 waat6 dou3 bat1 dak1 liu5 gaa3! zik1 hak1 bong1 nei5 zing2!",
          npcEn: "Caa4 zau2 is milk tea with no sugar plus condensed milk—unbelievably smooth! Making it for you right away!",
          replies: [
            { zh: "多謝明哥！我又學識一個香港人術語啦！", jp: "do1 ze6 ming4 go1! ngo5 jau6 hok6 sik1 jat1 go3 hoeng1 gong2 jan4 seot6 jyu5 laa3!", en: "Thanks Boss Ming! I learned another Hong Konger phrase!", next: "END" }
          ]
        }
      ]
    },
    market: {
      title: "Ch. 2 · Picking Ripe Fruit Like a Local",
      scene: [
        {
          id: "m2_1",
          npcZh: "今日想買生果即刻食，定係擺多兩日先食呀？我可以幫你揀喎！",
          npcJp: "gam1 jat6 soeng2 maai5 saang1 gwo2 zik1 hak1 sik6, ding6 hai6 baai2 do1 loeng5 jat6 sin1 sik6 aa3? ngo5 ho2 ji5 bong1 nei5 gaan2 wo3!",
          npcEn: "Do you want fruit to eat right away, or keep for a couple days? I can help pick for you!",
          replies: [
            { zh: "唔該強叔！我想今晚食，幫我揀兩個好熟嘅芒果啦。", jp: "m4 goi1 koeng4 suk1! ngo5 soeng2 gam1 maan5 sik6, bong1 ngo5 gaan2 loeng5 go3 hou2 suk6 ge3 mong1 gwo2 laa3.", en: "Thanks Uncle Keung! I want to eat tonight—help me pick two ripe mangoes please.", next: "m2_2" }
          ]
        },
        {
          id: "m2_2",
          npcZh: "呢兩個又香又甜，今晚食啱啱好㗎！",
          npcJp: "ni1 loeng5 go3 jau6 hoeng1 jau6 tim4, gam1 maan5 sik6 ngaam1 ngaam1 hou2 gaa3!",
          npcEn: "These two are fragrant and sweet—perfect for eating tonight!",
          replies: [
            { zh: "唔該晒強叔！今晚一定好好食喎！", jp: "m4 goi1 saai3 koeng4 suk1! gam1 maan5 jat1 ding6 hou2 hou2 sik6 wo3!", en: "Thank you so much Uncle Keung! They'll definitely be delicious tonight!", next: "END" }
          ]
        }
      ]
    },
    shop: {
      title: "Ch. 2 · Asking for Colors & Fitting Room",
      scene: [
        {
          id: "sh2_1",
          npcZh: "呢件新款好襯你喎！想唔想睇下其他顏色呀？",
          npcJp: "ni1 gin6 san1 fun2 hou2 can3 nei5 wo3! soeng2 m4 soeng2 tai2 haa5 kei4 taa1 ngaan4 sik1 aa3?",
          npcEn: "This new arrival really suits you! Would you like to see other colors?",
          replies: [
            { zh: "好呀！請問有冇其他顏色，同埋試身室喺邊度呀？", jp: "hou2 aa3! cing2 man6 jau5 mou5 kei4 taa1 ngaan4 sik1, tung4 maai4 si3 san1 sat1 hai2 bin1 dou6 aa3?", en: "Yes! Do you have other colors, and where is the fitting room?", next: "sh2_2" }
          ]
        },
        {
          id: "sh2_2",
          npcZh: "仲有藍色同白色㗎，試身室喺後面直行轉右就見到囉！",
          npcJp: "zung6 jau5 laam4 sik1 tung4 baak6 sik1 gaa3, si3 san1 sat1 hai2 hau6 min6 zik6 haang4 zyun3 jau6 zau6 gin3 dou2 lo1!",
          npcEn: "We also have blue and white—the fitting room is straight back and to the right!",
          replies: [
            { zh: "唔該晒你！我試下先啦！", jp: "m4 goi1 saai3 nei5! ngo5 si3 haa5 sin1 laa3!", en: "Thank you so much! I'll try it on first!", next: "END" }
          ]
        }
      ]
    },
    harbour: {
      title: "Ch. 2 · 8 PM Symphony of Lights (幻彩詠香江)",
      scene: [
        {
          id: "h2_1",
          npcZh: "今晚八點維港有「幻彩詠香江」燈光匯演喎，你留唔留低睇呀？",
          npcJp: "gam1 maan5 baat3 dim2 wai4 gong2 jau5 waan6 coi2 wing6 hoeng1 gong1 dang1 gwong1 wui6 jin2 wo3, nei5 lau4 m4 lau4 dai1 tai2 aa3?",
          npcEn: "Tonight at 8 PM Victoria Harbour has the 'Symphony of Lights' show—are you staying to watch?",
          replies: [
            { zh: "梗係睇啦！請問喺邊度睇風景最靚呀？", jp: "gang2 hai6 tai2 laa3! cing2 man6 hai2 bin1 dou6 tai2 fung1 ging2 zeoi3 leng3 aa3?", en: "Of course I'll watch! Where is the prettiest spot to see the view?", next: "h2_2" }
          ]
        },
        {
          id: "h2_2",
          npcZh: "搭天星小輪過海去尖沙咀海濱睇，全香港最靚㗎啦！",
          npcJp: "daap3 tin1 sing1 siu2 leon4 gwo3 hoi2 heoi3 zim1 saa1 zeoi2 hoi2 ban1 tai2, cyun4 hoeng1 gong2 zeoi3 leng3 gaa3 laa3!",
          npcEn: "Take the Star Ferry across to the TST waterfront—it's the prettiest view in all of Hong Kong!",
          replies: [
            { zh: "多謝德叔！今晚香港夜景一定好正喎！", jp: "do1 ze6 dak1 suk1! gam1 maan5 hoeng1 gong2 je6 ging2 jat1 ding6 hou2 zeng3 wo3!", en: "Thanks Uncle Tak! Tonight's Hong Kong night view will be awesome!", next: "END" }
          ]
        }
      ]
    }
  },

  // HONG KONG NIGHT MODE (香港夜景) — 4 Glowing After-Dark Districts & Locations!
  nightDistricts: [
    {
      id: "night_temple",
      nameZh: "廟街夜市", nameJp: "miu2 gaai1 je6 si5", nameEn: "Temple Street Night Market", region: "Yau Ma Tei · Kowloon",
      x: 47, y: 41,
      vibe: "Glowing Red Lanterns, Street Stalls & Retro Neon",
      mustSee: "Temple Street Archway, Souvenir Stalls, Fortune Tellers, Street Singers",
      transit: "🚇 MTR Jordan Exit A or Yau Ma Tei Exit C (Best after 7 PM!)",
      localFood: "煲仔飯 (bou1 zai2 faan6, claypot rice) · 煎釀三寶 (zin1 joeng6 saam1 bou2)"
    },
    {
      id: "night_daipaidong",
      nameZh: "深水埗大排檔", nameJp: "sam1 seoi2 bou2 daai6 paai4 dong3", nameEn: "Dai Pai Dong Street Wok", region: "Sham Shui Po · Kowloon",
      x: 38, y: 24,
      vibe: "Fiery Wok Hei, Folding Tables & Lively Midnight Diners",
      mustSee: "Oi Man Sang (愛文生), Keung Kee, Open-Air Wok Chefs in Action",
      transit: "🚇 MTR Sham Shui Po Exit A2 (10-min walk)",
      localFood: "干炒牛河 (gon1 caau2 ngau4 ho2) · 避風塘炒蟹 (bei6 fung1 tong4 caau2 haai5)"
    },
    {
      id: "night_dessert",
      nameZh: "銅鑼灣甜品街", nameJp: "tung4 lo4 waan1 tim4 ban2 gaai1", nameEn: "Late-Night Dessert Street", region: "Causeway Bay · HK Island",
      x: 63, y: 67,
      vibe: "Sweet Midnight Tong Sui (糖水) Hangout Under Neon Lights",
      mustSee: "Classic HK Tong Sui Shops, Late-Night Shopping, Midnight Tram",
      transit: "🚇 MTR Causeway Bay Exit F / 🚃 Night Tram",
      localFood: "楊枝甘露 (joeng4 zi1 gam1 lou6) · 芝麻糊 (zi1 maa4 wu4)"
    },
    {
      id: "night_taxi",
      nameZh: "中環的士站", nameJp: "zung1 waan4 dik1 si2 zaam6", nameEn: "Central Red Taxi Stand", region: "Central → Harbour Tunnel",
      x: 42, y: 66,
      vibe: "Cruising Past Glowing Skyscrapers Through the Harbour Tunnel",
      mustSee: "Central Skyline at Night, Cross-Harbour Tunnel, Iconic Red Taxis",
      transit: "🚕 Iconic HK Red Taxi (紅色的士 hung4 sik1 dik1 si2)",
      localFood: "宵夜 (siu1 je6, late-night supper) after a night out!"
    }
  ],

  nightLocations: [
    {
      id: "night_market_chat", districtId: "night_temple", isNight: true,
      name: "廟街夜市", nameJp: "miu2 gaai1 je6 si5",
      enName: "Temple Street Night Market", npcName: "發叔 (Uncle Fat · Stall Owner)", emoji: "🏮",
      desc: "Red lanterns sway over Temple Street! Browse Hong Kong souvenirs (手信) and practice friendly night-market bargaining.",
      tags: ["夜市 Night Market", "手信 Souvenirs", "平啲 Cheaper"],
      scene: [
        {
          id: "nm1",
          npcZh: "夜晚好呀！嚟廟街夜市睇下啦，買啲香港手信返去送俾朋友囉！",
          npcJp: "je6 maan5 hou2 aa3! lai4 miu2 gaai1 je6 si5 tai2 haa5 laa3, maai5 di1 hoeng1 gong2 sau2 seon3 faan1 heoi3 sung3 bei2 pang4 jau5 lo1!",
          npcEn: "Good evening! Come browse Temple Street Night Market—buy some HK souvenirs for your friends!",
          replies: [
            { zh: "呢個天星小輪鎖匙扣好靚喎！幾多錢呀？", jp: "ni1 go3 tin1 sing1 siu2 leon4 so2 si4 kau3 hou2 leng3 wo3! gei2 do1 cin2 aa3?", en: "This Star Ferry keychain is so cute! How much is it?", next: "nm2" },
            { zh: "好呀！我想買啲香港手信，呢個幾多錢呀？", jp: "hou2 aa3! ngo5 soeng2 maai5 di1 hoeng1 gong2 sau2 seon3, ni1 go3 gei2 do1 cin2 aa3?", en: "Sure! I want to buy HK souvenirs—how much is this one?", next: "nm2" }
          ]
        },
        {
          id: "nm2",
          npcZh: "四十蚊一個，買三個一百蚊囉，好抵㗎！",
          npcJp: "sei3 sap6 man1 jat1 go3, maai5 saam1 go3 jat1 baak3 man1 lo1, hou2 dai2 gaa3!",
          npcEn: "40 dollars for one, or 3 for 100 dollars—great deal!",
          replies: [
            { zh: "好呀，我要三個啦！用八達通得唔得呀？", jp: "hou2 aa3, ngo5 jiu3 saam1 go3 laa3! jung6 baat3 daat6 tung1 dak1 m4 dak1 aa3?", en: "Deal, I'll take three! Can I use Octopus Card?", next: "END" }
          ]
        }
      ]
    },
    {
      id: "night_daipaidong_chat", districtId: "night_daipaidong", isNight: true,
      name: "深水埗大排檔", nameJp: "sam1 seoi2 bou2 daai6 paai4 dong3",
      enName: "Open-Air Dai Pai Dong", npcName: "華哥 (Chef Wah · Wok Master)", emoji: "🔥",
      desc: "Flames leap from a seasoned wok under the stars! Order classic Beef Chow Fun (干炒牛河) and customize spice level.",
      tags: ["大排檔 Dai Pai Dong", "干炒牛河", "唔辣 Not Spicy"],
      scene: [
        {
          id: "dp1",
          npcZh: "坐低啦！大排檔最出名係干炒牛河，食唔食辣㗎？",
          npcJp: "co5 dai1 laa3! daai6 paai4 dong3 zeoi3 ceot1 meng2 hai6 gon1 caau2 ngau4 ho2, sik6 m4 sik6 laat6 gaa3?",
          npcEn: "Have a seat! Our Dai Pai Dong is most famous for Beef Chow Fun—do you eat spicy?",
          replies: [
            { zh: "唔該華哥，要一碟干炒牛河，唔辣呀！", jp: "m4 goi1 waa4 go1, jiu3 jat1 dip6 gon1 caau2 ngau4 ho2, m4 laat6 aa3!", en: "Chef Wah, one plate of Beef Chow Fun, not spicy please!", next: "dp2" }
          ]
        },
        {
          id: "dp2",
          npcZh: "冇問題！夠晒鑊氣㗎，飲唔飲杯凍奶茶走冰呀？",
          npcJp: "mou5 man6 tai4! gau3 saai3 wok6 hei3 gaa3, jam2 m4 jam2 bui1 dung3 naai5 caa4 zau2 bing1 aa3?",
          npcEn: "No problem! Loaded with wok hei—want an iced milk tea with no ice?",
          replies: [
            { zh: "好正喎！要一杯凍奶茶走冰少甜啦，唔該晒！", jp: "hou2 zeng3 wo3! jiu3 jat1 bui1 dung3 naai5 caa4 zau2 bing1 siu2 tim4 laa3, m4 goi1 saai3!", en: "Awesome! One iced milk tea, no ice, less sweet please, thanks so much!", next: "END" }
          ]
        }
      ]
    },
    {
      id: "night_dessert_chat", districtId: "night_dessert", isNight: true,
      name: "玲記甜品舖", nameJp: "ling4 gei3 tim4 ban2 pou3",
      enName: "Late-Night Dessert Shop (糖水)", npcName: "玲姐 (Sister Ling)", emoji: "🥭",
      desc: "Midnight dessert run in Causeway Bay! Choose between chilled Mango Pomelo Sago (楊枝甘露) and warm Black Sesame Soup (芝麻糊).",
      tags: ["甜品 Dessert", "楊枝甘露", "芝麻糊"],
      scene: [
        {
          id: "ds1",
          npcZh: "夜晚食碗甜品最舒服㗎啦！要凍嘅楊枝甘露，定係熱嘅芝麻糊呀？",
          npcJp: "je6 maan5 sik6 wun2 tim4 ban2 zeoi3 syu1 fuk6 gaa3 laa3! jiu3 dung3 ge3 joeng4 zi1 gam1 lou6, ding6 hai6 jit6 ge3 zi1 maa4 wu4 aa3?",
          npcEn: "A bowl of dessert at night is the coziest! Want chilled Mango Pomelo Sago or hot Black Sesame Soup?",
          replies: [
            { zh: "唔該玲姐，我要一碗楊枝甘露，少甜呀！", jp: "m4 goi1 ling4 ze2, ngo5 jiu3 jat1 wun2 joeng4 zi1 gam1 lou6, siu2 tim4 aa3!", en: "Sister Ling, one bowl of Mango Pomelo Sago, less sweet please!", next: "ds2" },
            { zh: "我想試下熱嘅芝麻糊呀，好似好香喎！", jp: "ngo5 soeng2 si3 haa5 jit6 ge3 zi1 maa4 wu4 aa3, hou2 ci5 hou2 hoeng1 wo3!", en: "I'd love to try hot Black Sesame Soup, it smells so fragrant!", next: "ds2" }
          ]
        },
        {
          id: "ds2",
          npcZh: "即刻拎俾你，慢慢食呀！",
          npcJp: "zik1 hak1 ling1 bei2 nei5, maan6 maan2 sik6 aa3!",
          npcEn: "Bringing it right over—enjoy slowly!",
          replies: [
            { zh: "唔該晒玲姐！好好食喎！", jp: "m4 goi1 saai3 ling4 ze2! hou2 hou2 sik6 wo3!", en: "Thank you so much Sister Ling! So delicious!", next: "END" }
          ]
        }
      ]
    },
    {
      id: "night_taxi_chat", districtId: "night_taxi", isNight: true,
      name: "紅色的士", nameJp: "hung4 sik1 dik1 si2",
      enName: "Red Taxi Ride Home", npcName: "基哥 (Driver Kei)", emoji: "🚕",
      desc: "Hop into an iconic Hong Kong red taxi at night! Ask if he crosses the harbour (過海) and tell him where to pull over.",
      tags: ["的士 Taxi", "過海 Cross Harbour", "前面有落"],
      scene: [
        {
          id: "tx1",
          npcZh: "上車啦！請問去邊度呀？",
          npcJp: "soeng5 ce1 laa3! cing2 man6 heoi3 bin1 dou6 aa3?",
          npcEn: "Hop in! Where are we heading?",
          replies: [
            { zh: "唔該司機，過海去尖沙咀得唔得呀？", jp: "m4 goi1 si1 gei1, gwo3 hoi2 heoi3 zim1 saa1 zeoi2 dak1 m4 dak1 aa3?", en: "Excuse me driver, can we cross the harbour to Tsim Sha Tsui?", next: "tx2" }
          ]
        },
        {
          id: "tx2",
          npcZh: "梗係得啦！行海底隧道好快到㗎，轉頭就見到前面啦。",
          npcJp: "gang2 hai6 dak1 laa3! haang4 hoi2 dai2 seoi6 dou6 hou2 faai3 dou3 gaa3, zyun3 tau4 zau6 gin3 dou2 cin4 min6 laa3.",
          npcEn: "Of course! Going through the harbour tunnel is super fast—we're almost right there ahead.",
          replies: [
            { zh: "唔該，前面有落！俾一百蚊，唔使找啦！", jp: "m4 goi1, cin4 min6 jau5 lok6! bei2 jat1 baak3 man1, m4 sai2 zaau2 laa3!", en: "Stop right ahead please! Here's $100, keep the change!", next: "END" }
          ]
        }
      ]
    }
  ]
};

// Merge extra vocabulary into CANTONESE_DATA.basicsDict immediately on load
if (typeof CANTONESE_DATA !== "undefined" && CANTONESE_DATA.basicsDict) {
  Object.assign(CANTONESE_DATA.basicsDict, HK_EXPANSION.extraBasics);
}
