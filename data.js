// Cantonese Curriculum, 9 Real Hong Kong Districts (3 Unlock Tiers), Full Clickable Word Dictionary
// Audited against standard Hong Kong LSHK Jyutping

const CANTONESE_DATA = {
  // Comprehensive dictionary so EVERY key word & particle in every dialogue is clickable!
  basicsDict: {
    // Greetings & Politeness
    "早晨": { zh: "早晨", jp: "zou2 san4", en: "Good morning", type: "Greeting", note: "Warm morning greeting used with neighbors, waiters, and shopkeepers." },
    "你好": { zh: "你好", jp: "nei5 hou2", en: "Hello", type: "Greeting", note: "Standard polite greeting (Tone 5 + Tone 2)." },
    "唔該": { zh: "唔該", jp: "m4 goi1", en: "Excuse me / Thank you (for a service)", type: "Essential Basic", note: "Use 唔該 (m4 goi1) for favors, service, or getting attention. Use 多謝 (do1 ze6) for gifts/compliments!" },
    "唔該晒": { zh: "唔該晒", jp: "m4 goi1 saai3", en: "Thank you very much (for help/service)", type: "Essential Basic", note: "Adding 晒 (saai3) means 'completely / so much'." },
    "多謝": { zh: "多謝", jp: "do1 ze6", en: "Thank you (for a gift or compliment)", type: "Essential Basic", note: "Use 多謝 when receiving a gift, discount, or compliment!" },
    "請問": { zh: "請問", jp: "cing2 man6", en: "Excuse me, may I ask...", type: "Polite Starter", note: "Polite way to ask a stranger for directions or info." },
    "歡迎光臨": { zh: "歡迎光臨", jp: "fun1 jing4 gwong1 lam4", en: "Welcome (to our shop)!", type: "Shop Greeting", note: "What shopkeepers warmly say when you walk in." },
    "拜拜": { zh: "拜拜", jp: "baai1 baai3", en: "Bye-bye", type: "Greeting", note: "Super common casual goodbye in Hong Kong!" },
    "下次見": { zh: "下次見", jp: "haa6 ci3 gin3", en: "See you next time", type: "Greeting", note: "下次 (haa6 ci3) = next time, 見 (gin3) = see." },
    "加油": { zh: "加油", jp: "gaa1 jau2", en: "Keep it up! / You got this!", type: "Encouragement", note: "Literally 'add oil' — HK's favorite phrase of encouragement." },

    // Core Pronouns & Connectors
    "我": { zh: "我", jp: "ngo5", en: "I / me", type: "Pronoun", note: "Tone 5 (low rising). Plural 'we' is 我哋 (ngo5 dei6)." },
    "我哋": { zh: "我哋", jp: "ngo5 dei6", en: "We / us", type: "Pronoun", note: "哋 (dei6) makes pronouns plural: 我哋 (we), 你哋 (you all), 佢哋 (they)." },
    "你": { zh: "你", jp: "nei5", en: "You", type: "Pronoun", note: "Tone 5 (low rising)." },
    "呢個": { zh: "呢個", jp: "ni1 go3", en: "This one", type: "Essential Basic", note: "呢 (ni1) = this, 個 (go3) = general classifier." },
    "呢件": { zh: "呢件", jp: "ni1 gin6", en: "This piece (of clothing)", type: "Classifier", note: "件 (gin6) is the classifier for tops, jackets, and items of clothing." },
    "呢邊": { zh: "呢邊", jp: "ni1 bin1", en: "This side / over here", type: "Location", note: "呢邊 (over here), 嗰邊 (go2 bin1, over there)." },
    "呢度": { zh: "呢度", jp: "ni1 dou6", en: "Here (this place)", type: "Location", note: "Super frequent! 嗰度 (go2 dou6) = there." },
    "今日": { zh: "今日", jp: "gam1 jat6", en: "Today", type: "Time Basic", note: "聽日 (ting1 jat6) = tomorrow, 尋日 (cam4 jat6) = yesterday." },
    "每日": { zh: "每日", jp: "mui5 jat6", en: "Every day", type: "Time Basic", note: "每 (mui5) = every, 日 (jat6) = day." },
    "成日": { zh: "成日", jp: "sing4 jat6", en: "All the time / frequently", type: "Time Basic", note: "Literally 'whole day', used in HK Cantonese to mean 'always / often'." },
    "下次": { zh: "下次", jp: "haa6 ci3", en: "Next time", type: "Time Basic", note: "下 (haa6) = next, 次 (ci3) = time/occurrence." },
    "係": { zh: "係", jp: "hai6", en: "Is / yes / to be", type: "Core Verb", note: "Cantonese uses 係 (hai6) instead of Mandarin 是." },
    "係咪": { zh: "係咪", jp: "hai6 mai6", en: "Is it...? / Right?", type: "Question Pattern", note: "Short for 係唔係 (hai6 m4 hai6). One of the most useful question tags!" },
    "真係": { zh: "真係", jp: "zan1 hai6", en: "Really / truly", type: "Adverb", note: "Pair with 咩 (me1) for 'Really?!': 真係咩？ (zan1 hai6 me1?)." },
    "梗係": { zh: "梗係", jp: "gang2 hai6", en: "Of course!", type: "Conversation Glue", note: "Very natural HK Cantonese for 'of course / definitely!'." },
    "好似": { zh: "好似", jp: "hou2 ci5", en: "Seems like / looks like", type: "Conversation Glue", note: "Great conversation connector for softening opinions." },
    "有冇": { zh: "有冇", jp: "jau5 mou5", en: "Do you have...? / Is there...?", type: "Question Pattern", note: "Tone 5 (jau5, have) + Tone 5 (mou5, not have)." },
    "冇問題": { zh: "冇問題", jp: "mou5 man6 tai4", en: "No problem!", type: "Essential Basic", note: "冇 (mou5) = don't have, 問題 (man6 tai4) = problem." },
    "得唔得": { zh: "得唔得", jp: "dak1 m4 dak1", en: "Is it okay / possible?", type: "Question Pattern", note: "A-not-A question! 得 (dak1) = okay/can." },
    "要唔要": { zh: "要唔要", jp: "jiu3 m4 jiu3", en: "Do you want...?", type: "Question Pattern", note: "A-not-A pattern using 要 (jiu3, want)." },
    "唔使急": { zh: "唔使急", jp: "m4 sai2 gap1", en: "No need to rush", type: "Essential Basic", note: "唔使 (m4 sai2) = no need / don't have to." },
    "就夠": { zh: "就夠", jp: "zau6 gau3", en: "Will be enough", type: "Essential Basic", note: "夠 (gau3) = enough." },

    // Food, Tea House & Café
    "飲茶": { zh: "飲茶", jp: "jam2 caa4", en: "Yum Cha (dim sum & tea)", type: "HK Culture", note: "Literally 'drink tea' — Hong Kong's beloved dim sum tradition." },
    "幾多位": { zh: "幾多位", jp: "gei2 do1 wai2", en: "How many people (for a table)?", type: "Restaurant", note: "位 (wai2) is the polite classifier for guests/seats." },
    "一位": { zh: "一位", jp: "jat1 wai2", en: "Table for one", type: "Restaurant", note: "Swap 一 for 兩 (loeng5) for two: 兩位 (loeng5 wai2)." },
    "兩位": { zh: "兩位", jp: "loeng5 wai2", en: "Table for two", type: "Restaurant", note: "Always use 兩 (loeng5), not 二 (ji6), before classifiers!" },
    "飲咩茶": { zh: "飲咩茶", jp: "jam2 me1 caa4", en: "What tea would you like?", type: "Tea House", note: "飲 (jam2) = drink, 咩 (me1) = what, 茶 (caa4) = tea." },
    "飲乜": { zh: "飲乜", jp: "jam2 mat1", en: "Drink what?", type: "Café Slang", note: "乜 (mat1) is a super casual spoken form of 'what'." },
    "普洱": { zh: "普洱", jp: "pou2 nei2", en: "Pu-erh tea", type: "Dim Sum", note: "Classic dark dim sum tea; pronounced pou2 nei2 in HK Cantonese." },
    "好香": { zh: "好香", jp: "hou2 hoeng1", en: "Very fragrant / smells great", type: "Adjective", note: "好 (hou2) before an adjective means 'very'!" },
    "點心": { zh: "點心", jp: "dim2 sam1", en: "Dim sum", type: "Dim Sum", note: "Literally 'touch the heart' (dim2 sam1)." },
    "一籠": { zh: "一籠", jp: "jat1 lung4", en: "One steamer basket", type: "Classifier", note: "籠 (lung4, Tone 4) is the classifier for bamboo dim sum baskets." },
    "蝦餃": { zh: "蝦餃", jp: "haa1 gaau2", en: "Har Gow (shrimp dumplings)", type: "Dim Sum", note: "Tone 1 haa1 + Tone 2 gaau2." },
    "燒賣": { zh: "燒賣", jp: "siu1 maai2", en: "Siu Mai (pork & shrimp dumplings)", type: "Dim Sum", note: "Notice 賣 is Tone 2 (maai2) in Siu Mai!" },
    "慢慢食": { zh: "慢慢食", jp: "maan6 maan2 sik6", en: "Enjoy your meal / take your time eating", type: "Restaurant", note: "Reduplicated 慢慢 is pronounced maan6 maan2 in HK Cantonese." },
    "食飽": { zh: "食飽", jp: "sik6 baau2", en: "Eaten until full", type: "Restaurant", note: "食 (sik6) = eat, 飽 (baau2) = full." },
    "好好食": { zh: "好好食", jp: "hou2 hou2 sik6", en: "So delicious!", type: "Compliment", note: "好食 (hou2 sik6) = delicious; doubling 好 makes it extra enthusiastic!" },
    "埋單": { zh: "埋單", jp: "maai4 daan1", en: "Check / bill please", type: "Restaurant", note: "Say 唔該，埋單！(m4 goi1, maai4 daan1) to ask for the bill." },
    "凍奶茶": { zh: "凍奶茶", jp: "dung3 naai5 caa4", en: "Iced Hong Kong milk tea", type: "Café", note: "凍 (dung3) = iced, 熱 (jit6) = hot." },
    "一杯": { zh: "一杯", jp: "jat1 bui1", en: "One cup / glass", type: "Classifier", note: "杯 (bui1) is the classifier for cups and glasses." },
    "少甜": { zh: "少甜", jp: "siu2 tim4", en: "Less sweet", type: "Café", note: "Also: 走甜 (zau2 tim4) = no sugar, 走冰 (zau2 bing1) = no ice." },
    "好正": { zh: "好正", jp: "hou2 zeng3", en: "Awesome / top-notch!", type: "HK Slang", note: "正 (zeng3) is pure Hong Kong Cantonese for 'amazing / delicious / awesome'!" },
    "靚仔靚女": { zh: "靚仔靚女", jp: "leng3 zai2 leng3 neoi2", en: "Handsome / pretty (friendly HK greeting)", type: "HK Culture", note: "HK café bosses & market aunties call almost everyone 靚仔 / 靚女!" },
    "海鮮": { zh: "海鮮", jp: "hoi2 sin1", en: "Seafood", type: "Food", note: "Sai Kung is famous for fresh waterfront seafood (海鮮 hoi2 sin1)." },

    // Shopping, Market & Money
    "芒果": { zh: "芒果", jp: "mong1 gwo2", en: "Mango", type: "Fruit", note: "Loanword from 'mango' + 果 (gwo2, fruit)." },
    "好甜": { zh: "好甜", jp: "hou2 tim4", en: "Very sweet", type: "Adjective", note: "甜 (tim4, Tone 4) = sweet." },
    "好新鮮": { zh: "好新鮮", jp: "hou2 san1 sin1", en: "Very fresh", type: "Adjective", note: "新鮮 (san1 sin1) = fresh." },
    "幾多錢": { zh: "幾多錢", jp: "gei2 do1 cin2", en: "How much money?", type: "Shopping", note: "Tone 2 (gei2) + Tone 1 (do1) + Tone 2 (cin2)." },
    "三十蚊": { zh: "三十蚊", jp: "saam1 sap6 man1", en: "30 Hong Kong dollars", type: "Money", note: "蚊 (man1) is spoken Cantonese for dollars (HKD)!" },
    "廿五蚊": { zh: "廿五蚊", jp: "jaa6 ng5 man1", en: "25 Hong Kong dollars", type: "Money", note: "廿 (jaa6) is the everyday HK way to say 'twenty' (instead of 二十)!" },
    "一百蚊": { zh: "一百蚊", jp: "jat1 baak3 man1", en: "100 Hong Kong dollars", type: "Money", note: "百 (baak3) = hundred." },
    "兩個": { zh: "兩個", jp: "loeng5 go3", en: "Two (of them)", type: "Numbers", note: "兩 (loeng5) + general classifier 個 (go3)." },
    "平啲": { zh: "平啲", jp: "peng4 di1", en: "A bit cheaper", type: "Shopping", note: "平 (peng4) = cheap, 啲 (di1) = a bit more." },
    "細碼": { zh: "細碼", jp: "sai3 maa5", en: "Small size", type: "Shopping", note: "細碼 (small), 中碼 (zung1 maa5, medium), 大碼 (daai6 maa5, large)." },
    "好靚": { zh: "好靚", jp: "hou2 leng3", en: "Very pretty / beautiful", type: "Adjective", note: "Works for clothes, views, and people!" },
    "八達通": { zh: "八達通", jp: "baat3 daat6 tung1", en: "Octopus Card", type: "HK Culture", note: "Hong Kong's iconic tap-to-pay card for transit, shops, and cafés." },
    "俾錢": { zh: "俾錢", jp: "bei2 cin2", en: "To pay money", type: "Shopping", note: "俾 (bei2) = give/pay, 錢 (cin2) = money." },
    "隨便睇下": { zh: "隨便睇下", jp: "ceoi4 bin2 tai2 haa5", en: "Feel free to browse", type: "Shopping", note: "隨便 (ceoi4 bin2) = feel free, 睇下 (tai2 haa5) = take a look." },

    // Actions, Directions & Hong Kong Landmarks
    "試下": { zh: "試下", jp: "si3 haa5", en: "Give it a try", type: "Verb", note: "Verb + 下 (haa5) makes any action casual and low-pressure." },
    "睇下": { zh: "睇下", jp: "tai2 haa5", en: "Take a look", type: "Verb", note: "睇 (tai2) = look/watch." },
    "坐": { zh: "坐", jp: "co5", en: "Sit / take (transport)", type: "Verb", note: "Tone 5 (low rising)." },
    "講廣東話": { zh: "講廣東話", jp: "gong2 gwong2 dung1 waa2", en: "Speak Cantonese", type: "Language", note: "講 (gong2) = speak, 廣東話 (gwong2 dung1 waa2) = Cantonese." },
    "香港人": { zh: "香港人", jp: "hoeng1 gong2 jan4", en: "Hong Konger", type: "HK Culture", note: "香港 (hoeng1 gong2) + 人 (jan4, person)." },
    "練": { zh: "練", jp: "lin6", en: "Practice / train", type: "Verb", note: "Short for 練習 (lin6 zaap6)." },
    "廿分鐘": { zh: "廿分鐘", jp: "jaa6 fan1 zung1", en: "20 minutes", type: "Time Basic", note: "Your daily goal! 廿 (jaa6) = 20, 分鐘 (fan1 zung1) = minutes." },
    "學緊": { zh: "學緊", jp: "hok6 gan2", en: "Currently learning", type: "Grammar", note: "Verb + 緊 (gan2) = '-ing' (ongoing action in Cantonese!)." },
    "基礎": { zh: "基礎", jp: "gei1 co2", en: "Basics / foundation", type: "Vocab", note: "Tone 1 (gei1) + Tone 2 (co2)." },
    "搵緊路": { zh: "搵緊路", jp: "wan2 gan2 lou6", en: "Looking for directions", type: "Street", note: "搵 (wan2) = look for, 緊 (gan2) = -ing, 路 (lou6) = road/way." },
    "點行": { zh: "點行", jp: "dim2 haang4", en: "How do I walk there?", type: "Directions", note: "點 (dim2) = how, 行 (haang4) = walk." },
    "直行": { zh: "直行", jp: "zik6 haang4", en: "Walk straight ahead", type: "Directions", note: "直 (zik6) = straight, 行 (haang4) = walk." },
    "轉右": { zh: "轉右", jp: "zyun3 jau6", en: "Turn right", type: "Directions", note: "Turn left is 轉左 (zyun3 zo2)." },
    "好近": { zh: "好近", jp: "hou2 kan5", en: "Very close / nearby", type: "Directions", note: "Opposite: 好遠 (hou2 jyun5, very far)." },
    "附近": { zh: "附近", jp: "fu6 gan6", en: "Nearby / around here", type: "Directions", note: "Great for asking what's nearby!" },
    "港鐵": { zh: "港鐵", jp: "gong2 tit3", en: "MTR (Hong Kong subway)", type: "HK Transit", note: "Take the MTR = 搭港鐵 (daap3 gong2 tit3)." },
    "天星小輪": { zh: "天星小輪", jp: "tin1 sing1 siu2 leon4", en: "Star Ferry", type: "HK Landmark", note: "Iconic ferry across Victoria Harbour between TST and Central." },
    "維港": { zh: "維港", jp: "wai4 gong2", en: "Victoria Harbour", type: "HK Landmark", note: "Short for 維多利亞港 (wai4 do1 lei6 aa3 gong2)." },
    "風景": { zh: "風景", jp: "fung1 ging2", en: "Scenery / view", type: "Travel", note: "風景好靚 (fung1 ging2 hou2 leng3) = The view is gorgeous!" },
    "影相": { zh: "影相", jp: "jing2 soeng2", en: "Take a photo", type: "Travel", note: "影 (jing2) = shoot/capture, 相 (soeng2) = photo." },
    "幫我": { zh: "幫我", jp: "bong1 ngo5", en: "Help me", type: "Essential Basic", note: "唔該幫我影張相呀! = Excuse me, could you help take a photo for me?" },
    "纜車": { zh: "纜車", jp: "laam6 ce1", en: "Cable car / Peak Tram", type: "HK Transit", note: "Used for both 山頂纜車 (Peak Tram) and 昂坪纜車 (Ngong Ping Cable Car)." },
    "大佛": { zh: "大佛", jp: "daai6 fat6", en: "Big Buddha (Tian Tan Buddha)", type: "HK Landmark", note: "Iconic bronze Buddha statue on Lantau Island." },
    "海風": { zh: "海風", jp: "hoi2 fung1", en: "Sea breeze", type: "Nature", note: "吹海風 (ceoi1 hoi2 fung1) = enjoy the sea breeze." },
    "舒服": { zh: "舒服", jp: "syu1 fuk6", en: "Comfortable / relaxing", type: "Adjective", note: "Tone 1 (syu1) + Tone 6 (fuk6)." },

    // Sentence-Final Particles
    "呀": { zh: "呀", jp: "aa3", en: "(Softening particle)", type: "Particle", note: "Makes questions and statements sound warm, polite, and natural." },
    "啦": { zh: "啦", jp: "laa3", en: "(Friendly suggestion / wrapping up)", type: "Particle", note: "Adds a warm, casual 'okay / please / let's go with that' feeling." },
    "喎": { zh: "喎", jp: "wo3", en: "(Noticing / pleasant surprise)", type: "Particle", note: "Used when pointing something out or reacting with warm surprise." },
    "㗎": { zh: "㗎", jp: "gaa3", en: "(Warm emphasis / 'it really is!')", type: "Particle", note: "Fusion of 嘅 (ge3) + 呀 (aa3). Reassures or emphasizes warmly." },
    "嘅": { zh: "嘅", jp: "ge3", en: "(Possessive / mild certainty)", type: "Particle", note: "Possessive ('my' = 我嘅) or gentle assertive ending." },
    "咩": { zh: "咩", jp: "me1", en: "(Surprised question — 'really?!')", type: "Particle", note: "Turns a statement into a playful, surprised 'Really?!'." },
    "嘛": { zh: "嘛", jp: "maa3", en: "(Friendly explanation — 'you see')", type: "Particle", note: "Softens an explanation ('well, obviously...')." },
    "囉": { zh: "囉", jp: "lo1", en: "(Matter-of-fact — 'that's that!')", type: "Particle", note: "Casual, friendly particle when concluding something obvious." }
  },

  // 9 Real Hong Kong Districts across 3 Unlock Tiers (3 -> unlocks next 3 -> unlocks final 3!)
  districts: [
    // TIER 1: Kowloon Starter Route (Unlocked immediately)
    {
      id: "ssp", tier: 1, requiredChats: 0,
      nameZh: "深水埗", nameJp: "sam1 seoi2 bou2", nameEn: "Sham Shui Po", region: "Kowloon",
      x: 42, y: 24,
      vibe: "Old-School Dim Sum, Wet Markets & Street Craft",
      mustSee: "Cheung Kee Tea Houses, Pei Ho Street Wet Market, Apliu Street Electronics",
      transit: "🚇 MTR Tsuen Wan Line (Red) — Sham Shui Po Exit B2",
      localFood: "飲茶點心 (jam2 caa4 dim2 sam1) · 腸粉 (coeng2 fan2, rice noodle rolls)"
    },
    {
      id: "mk", tier: 1, requiredChats: 0,
      nameZh: "旺角", nameJp: "wong6 gok3", nameEn: "Mong Kok", region: "Kowloon",
      x: 48, y: 38,
      vibe: "Bustling Neon Streets, Cha Chaan Tengs & Markets",
      mustSee: "Ladies' Market, Sneaker Street, Goldfish Market, Nathan Road",
      transit: "🚇 MTR Tsuen Wan / Kwun Tong Line — Mong Kok Station",
      localFood: "凍奶茶 (dung3 naai5 caa4) · 菠蘿油 (bo1 lo4 jau4, pineapple bun w/ butter)"
    },
    {
      id: "tst", tier: 1, requiredChats: 0,
      nameZh: "尖沙咀", nameJp: "zim1 saa1 zeoi2", nameEn: "Tsim Sha Tsui", region: "Kowloon",
      x: 49, y: 50,
      vibe: "Iconic Victoria Harbour Promenade & Star Ferry Pier",
      mustSee: "Avenue of Stars, Clock Tower, K11 MUSEA, Harbour Skyline",
      transit: "🚇 MTR Tsuen Wan Line — TST Exit E / ⛴️ Star Ferry",
      localFood: "雞蛋仔 (gai1 daan2 zai2, egg waffles) · 港式蛋撻 (daan6 taat1, egg tarts)"
    },

    // TIER 2: Hong Kong Island (Unlocks after completing 3 scenes!)
    {
      id: "central", tier: 2, requiredChats: 3,
      nameZh: "中環", nameJp: "zung1 waan4", nameEn: "Central", region: "Hong Kong Island",
      x: 44, y: 65,
      vibe: "Historic Piers, Mid-Levels Escalator & Skyline",
      mustSee: "Central Star Ferry Pier, Tai Kwun Heritage Arts, Mid-Levels Escalator",
      transit: "⛴️ Star Ferry from TST (8 min!) or 🚇 MTR Island / Tsuen Wan Line",
      localFood: "雲吞麵 (wan4 tan1 min6, wonton noodles) · 絲襪奶茶 (si1 mat6 naai5 caa4)"
    },
    {
      id: "cwb", tier: 2, requiredChats: 3,
      nameZh: "銅鑼灣", nameJp: "tung4 lo4 waan1", nameEn: "Causeway Bay", region: "Hong Kong Island",
      x: 60, y: 66,
      vibe: "Energetic Shopping Hub & Double-Decker Trams",
      mustSee: "Times Square, Fashion Walk, Victoria Park, Riding the 叮叮 Tram",
      transit: "🚇 MTR Island Line (Blue) — Causeway Bay / 🚃 HK Tramways",
      localFood: "楊枝甘露 (joeng4 zi1 gam1 lou6, mango pomelo sago) · 魚蛋 (jyu4 daan2)"
    },
    {
      id: "peak", tier: 2, requiredChats: 3,
      nameZh: "太平山頂", nameJp: "taai3 ping4 saan1 deng2", nameEn: "The Peak", region: "Hong Kong Island",
      x: 37, y: 74,
      vibe: "Breathtaking 360° Panoramic Views Above Hong Kong",
      mustSee: "Peak Tram (since 1888), Lugard Road Sunset Walk, Sky Terrace 428",
      transit: "🚞 Peak Tram from Garden Road (Central) or Bus 15",
      localFood: "山頂下午茶 (haa6 ng5 caa4, afternoon tea with a skyline view)"
    },

    // TIER 3: Islands & Coastal Escapes (Unlocks after completing 6 scenes!)
    {
      id: "lantau", tier: 3, requiredChats: 6,
      nameZh: "大嶼山", nameJp: "daai6 jyu4 saan1", nameEn: "Lantau Island", region: "Outlying Islands",
      x: 15, y: 58,
      vibe: "Mountain Cable Cars, Big Buddha & Stilt Fishing Village",
      mustSee: "Ngong Ping 360 Cable Car, Tian Tan Big Buddha, Tai O Stilt Village",
      transit: "🚇 MTR Tung Chung Line (Orange) → 🚡 Ngong Ping 360 Cable Car",
      localFood: "山水豆腐花 (saan1 seoi2 dau6 fu6 faa1, silky mountain-water tofu pudding)"
    },
    {
      id: "stanley", tier: 3, requiredChats: 6,
      nameZh: "赤柱", nameJp: "cek3 cyu5", nameEn: "Stanley", region: "South HK Island",
      x: 59, y: 86,
      vibe: "Breezy Seaside Promenade, Beach & Open-Air Market",
      mustSee: "Stanley Market, Murray House, Blake Pier, St. Stephen's Beach",
      transit: "🚌 Scenic double-decker Bus 6 / 6X / 260 from Central Exchange Square",
      localFood: "海邊西多士 (sai1 do1 si2, HK French toast) · 凍檸茶 (dung3 ning4 caa4)"
    },
    {
      id: "saikung", tier: 3, requiredChats: 6,
      nameZh: "西貢", nameJp: "sai1 gung3", nameEn: "Sai Kung", region: "New Territories East",
      x: 80, y: 30,
      vibe: "Hong Kong's Back Garden — Seafood Pier & Island Hopping",
      mustSee: "Sai Kung Seafood Street, Sampan Boats, Sharp Island & Geopark",
      transit: "🚇 MTR Choi Hung / Hang Hau → 🚐 Green Minibus 1A / 101M",
      localFood: "清蒸海鮮 (cing1 zing1 hoi2 sin1, steamed fresh seafood) · 菠蘿包 (bo1 lo4 baau1)"
    }
  ],

  locations: [
    // TIER 1 LOCATIONS
    {
      id: "teahouse", districtId: "ssp", tier: 1,
      name: "祥記茶樓", nameJp: "coeng4 gei3 caa4 lau4",
      enName: "Cheung Kee Tea House (飲茶)", npcName: "梅姐 (Auntie Mei)", emoji: "🫖",
      desc: "Steam rises from bamboo baskets in Sham Shui Po. Practice morning greetings, ordering tea & dim sum, and asking for the bill.",
      tags: ["飲茶 jam2 caa4", "Classifiers (位, 籠)", "Particles: 呀, 啦"],
      scene: [
        {
          id: "t1", npcZh: "早晨！幾多位呀？", npcJp: "zou2 san4! gei2 do1 wai2 aa3?", npcEn: "Good morning! How many people?",
          replies: [
            { zh: "早晨！唔該，一位呀。", jp: "zou2 san4! m4 goi1, jat1 wai2 aa3.", en: "Good morning! Table for one, please.", next: "t2" },
            { zh: "唔該，兩位呀！", jp: "m4 goi1, loeng5 wai2 aa3!", en: "Excuse me, two people please!", next: "t2" }
          ]
        },
        {
          id: "t2", npcZh: "好呀，呢邊坐！今日飲咩茶呀？", npcJp: "hou2 aa3, ni1 bin1 co5! gam1 jat6 jam2 me1 caa4 aa3?", npcEn: "Sure, sit right here! What tea would you like today?",
          replies: [
            { zh: "唔該，要普洱啦。", jp: "m4 goi1, jiu3 pou2 nei2 laa3.", en: "Pu-erh tea please (casual & warm).", next: "t3" },
            { zh: "我想試下普洱呀。", jp: "ngo5 soeng2 si3 haa5 pou2 nei2 aa3.", en: "I'd like to give Pu-erh a try.", next: "t3" }
          ]
        },
        {
          id: "t3", npcZh: "普洱好香㗎！點心要唔要一籠蝦餃同燒賣呀？", npcJp: "pou2 nei2 hou2 hoeng1 gaa3! dim2 sam1 jiu3 m4 jiu3 jat1 lung4 haa1 gaau2 tung4 siu1 maai2 aa3?", npcEn: "Pu-erh is super fragrant! For dim sum, would you like a basket of har gow and siu mai?",
          replies: [
            { zh: "好呀！要一籠蝦餃同一籠燒賣啦。", jp: "hou2 aa3! jiu3 jat1 lung4 haa1 gaau2 tung4 jat1 lung4 siu1 maai2 laa3.", en: "Yes! One basket of har gow and one basket of siu mai, please.", next: "t4" },
            { zh: "要一籠蝦餃就夠啦，唔該！", jp: "jiu3 jat1 lung4 haa1 gaau2 zau6 gau3 laa3, m4 goi1!", en: "Just one basket of har gow is enough, thanks!", next: "t4" }
          ]
        },
        {
          id: "t4", npcZh: "慢慢食呀！食飽叫我埋單就得囉。", npcJp: "maan6 maan2 sik6 aa3! sik6 baau2 giu3 ngo5 maai4 daan1 zau6 dak1 lo1.", npcEn: "Take your time eating! When you're full, just call me for the bill.",
          replies: [
            { zh: "唔該晒梅姐！好好食喎！", jp: "m4 goi1 saai3 mui4 ze2! hou2 hou2 sik6 wo3!", en: "Thank you so much Auntie Mei! It's so delicious!", next: "END" }
          ]
        }
      ]
    },
    {
      id: "market", districtId: "ssp", tier: 1,
      name: "街市生果檔", nameJp: "gaai1 si5 saang1 gwo2 dong3",
      enName: "Wet Market Fruit Stall", npcName: "強叔 (Uncle Keung)", emoji: "🥭",
      desc: "Red lamps glow over fresh mangoes in Sham Shui Po's wet market. Ask prices and practice friendly HK haggling.",
      tags: ["Prices (幾多錢)", "Bargaining (平啲)", "Particles: 嘛, 囉"],
      scene: [
        {
          id: "m1", npcZh: "嚟睇下啦！啲芒果今日好甜㗎，試下啦！", npcJp: "lai4 tai2 haa5 laa3! di1 mong1 gwo2 gam1 jat6 hou2 tim4 gaa3, si3 haa5 laa3!", npcEn: "Come take a look! The mangoes are super sweet today, give one a try!",
          replies: [
            { zh: "強叔，呢個芒果幾多錢呀？", jp: "koeng4 suk1, ni1 go3 mong1 gwo2 gei2 do1 cin2 aa3?", en: "Uncle Keung, how much is this mango?", next: "m2" },
            { zh: "好似好新鮮喎！幾多錢呀？", jp: "hou2 ci5 hou2 san1 sin1 wo3! gei2 do1 cin2 aa3?", en: "They look so fresh! How much are they?", next: "m2" }
          ]
        },
        {
          id: "m2", npcZh: "三十蚊兩個囉，新鮮到貨嘛！", npcJp: "saam1 sap6 man1 loeng5 go3 lo1, san1 sin1 dou3 fo3 maa3!", npcEn: "30 dollars for two, since they just arrived fresh!",
          replies: [
            { zh: "平啲得唔得呀？我成日嚟買㗎！", jp: "peng4 di1 dak1 m4 dak1 aa3? ngo5 sing4 jat6 lai4 maai5 gaa3!", en: "Could it be a bit cheaper? I buy here all the time!", next: "m3" },
            { zh: "好啦，我要兩個啦，唔該！", jp: "hou2 laa3, ngo5 jiu3 loeng5 go3 laa3, m4 goi1!", en: "Okay, I'll take two, thanks!", next: "m3" }
          ]
        },
        {
          id: "m3", npcZh: "好啦好啦，收你廿五蚊啦！下次再嚟喎！", npcJp: "hou2 laa3 hou2 laa3, sau1 nei5 jaa6 ng5 man1 laa3! haa6 ci3 zoi3 lai4 wo3!", npcEn: "Alright alright, 25 dollars for you! Come back next time!",
          replies: [
            { zh: "多謝強叔！下次見啦！", jp: "do1 ze6 koeng4 suk1! haa6 ci3 gin3 laa3!", en: "Thank you Uncle Keung! See you next time!", next: "END" }
          ]
        }
      ]
    },
    {
      id: "cafe", districtId: "mk", tier: 1,
      name: "阿明茶餐廳", nameJp: "aa3 ming4 caa4 caan1 teng1",
      enName: "Ah Ming's Cha Chaan Teng (餐廳)", npcName: "明哥 (Boss Ming)", emoji: "🧋",
      desc: "Classic Mong Kok café! Customize your iced milk tea like a local and catch Boss Ming's expressive particles.",
      tags: ["茶餐廳", "少甜 / 凍奶茶", "Particles: 喎, 㗎, 咩"],
      scene: [
        {
          id: "c1", npcZh: "靚仔靚女，今日飲乜呀？我哋啲凍奶茶好正㗎！", npcJp: "leng3 zai2 leng3 neoi2, gam1 jat6 jam2 mat1 aa3? ngo5 dei6 di1 dung3 naai5 caa4 hou2 zeng3 gaa3!", npcEn: "Hey friend, what are you drinking today? Our iced milk tea is awesome!",
          replies: [
            { zh: "唔該，一杯凍奶茶，少甜呀。", jp: "m4 goi1, jat1 bui1 dung3 naai5 caa4, siu2 tim4 aa3.", en: "One iced milk tea, less sweet please.", next: "c2" },
            { zh: "真係好正咩？咁我試下凍奶茶啦！", jp: "zan1 hai6 hou2 zeng3 me1? gam2 ngo5 si3 haa5 dung3 naai5 caa4 laa3!", en: "Is it really that good?! Then I'll try an iced milk tea!", next: "c2" }
          ]
        },
        {
          id: "c2", npcZh: "冇問題！你講廣東話講得好似香港人喎！", npcJp: "mou5 man6 tai4! nei5 gong2 gwong2 dung1 waa2 gong2 dak1 hou2 ci5 hoeng1 gong2 jan4 wo3!", npcEn: "No problem! You speak Cantonese just like a Hong Konger!",
          replies: [
            { zh: "係咩？我每日練廿分鐘㗎！", jp: "hai6 me1? ngo5 mui5 jat6 lin6 jaa6 fan1 zung1 gaa3!", en: "Really?! I practice 20 minutes every day!", next: "c3" },
            { zh: "多謝明哥！我仲學緊基礎呀。", jp: "do1 ze6 ming4 go1! ngo5 zung6 hok6 gan2 gei1 co2 aa3.", en: "Thanks Boss Ming! I'm still learning the basics.", next: "c3" }
          ]
        },
        {
          id: "c3", npcZh: "繼續加油啦！飲完慢慢坐，唔使急嘅。", npcJp: "gai3 zuk6 gaa1 jau2 laa3! jam2 jyun4 maan6 maan2 co5, m4 sai2 gap1 ge3.", npcEn: "Keep it up! Take your time after drinking, no rush at all.",
          replies: [
            { zh: "好呀！唔該晒，埋單！", jp: "hou2 aa3! m4 goi1 saai3, maai4 daan1!", en: "Sure! Thank you so much, bill please!", next: "END" }
          ]
        }
      ]
    },
    {
      id: "street", districtId: "mk", tier: 1,
      name: "旺角街頭", nameJp: "wong6 gok3 gaai1 tau4",
      enName: "Mong Kok Street Corner", npcName: "阿榮 (Ah Wing · Local Passerby)", emoji: "🚶",
      desc: "Chat with a friendly Hong Konger on Nathan Road! Ask for directions to the MTR station.",
      tags: ["Street Chat", "Directions (點行, 直行)", "港鐵 MTR"],
      scene: [
        {
          id: "s1", npcZh: "你好呀！係咪搵緊路呀？", npcJp: "nei5 hou2 aa3! hai6 mai6 wan2 gan2 lou6 aa3?", npcEn: "Hello! Are you looking for directions?",
          replies: [
            { zh: "唔該，請問港鐵站點行呀？", jp: "m4 goi1, cing2 man6 gong2 tit3 zaam6 dim2 haang4 aa3?", en: "Excuse me, may I ask how to walk to the MTR station?", next: "s2" },
            { zh: "係呀！請問呢度附近有冇茶樓呀？", jp: "hai6 aa3! cing2 man6 ni1 dou6 fu6 gan6 jau5 mou5 caa4 lau4 aa3?", en: "Yes! May I ask if there's a tea house nearby?", next: "s2" }
          ]
        },
        {
          id: "s2", npcZh: "好近㗎！前面直行，轉右就見到囉。", npcJp: "hou2 kan5 gaa3! cin4 min6 zik6 haang4, zyun3 jau6 zau6 gin3 dou2 lo1.", npcEn: "It's super close! Walk straight ahead, turn right and you'll see it.",
          replies: [
            { zh: "直行再轉右，係咪呀？唔該晒你！", jp: "zik6 haang4 zoi3 zyun3 jau6, hai6 mai6 aa3? m4 goi1 saai3 nei5!", en: "Straight ahead then turn right, right? Thank you so much!", next: "END" }
          ]
        }
      ]
    },
    {
      id: "tst_promenade", districtId: "tst", tier: 1,
      name: "尖沙咀海濱", nameJp: "zim1 saa1 zeoi2 hoi2 ban1",
      enName: "Tsim Sha Tsui Waterfront", npcName: "阿欣 (Yan · Street Photographer)", emoji: "🌃",
      desc: "Stroll along the Avenue of Stars looking across Victoria Harbour. Practice asking someone to help take a photo!",
      tags: ["維港 Harbour", "影相 Taking Photos", "幫我 Help Me"],
      scene: [
        {
          id: "tst1", npcZh: "今日維港風景好靚喎！你嚟香港旅行呀？", npcJp: "gam1 jat6 wai4 gong2 fung1 ging2 hou2 leng3 wo3! nei5 lai4 hoeng1 gong2 leoi5 hang4 aa3?", npcEn: "Victoria Harbour looks gorgeous today! Are you visiting Hong Kong?",
          replies: [
            { zh: "係呀！唔該你，可唔可以幫我影相呀？", jp: "hai6 aa3! m4 goi1 nei5, ho2 m4 ho2 ji5 bong1 ngo5 jing2 soeng2 aa3?", en: "Yes! Excuse me, could you help take a photo for me?", next: "tst2" }
          ]
        },
        {
          id: "tst2", npcZh: "梗係得啦！企呢邊影，後面維港好靚㗎！", npcJp: "gang2 hai6 dak1 laa3! kei5 ni1 bin1 jing2, hau6 min6 wai4 gong2 hou2 leng3 gaa3!", npcEn: "Of course! Stand over here—Victoria Harbour behind you looks amazing!",
          replies: [
            { zh: "唔該晒你呀！好正喎！", jp: "m4 goi1 saai3 nei5 aa3! hou2 zeng3 wo3!", en: "Thank you so much! That's awesome!", next: "END" }
          ]
        }
      ]
    },

    // TIER 2 LOCATIONS (Hong Kong Island — Unlocks after 3 completed scenes!)
    {
      id: "harbour", districtId: "central", tier: 2,
      name: "中環碼頭", nameJp: "zung1 waan4 maa5 tau4",
      enName: "Central Star Ferry Pier", npcName: "德叔 (Uncle Tak · Pier Regular)", emoji: "⛴️",
      desc: "Cross the harbour to Central! Chat with Uncle Tak about riding the Star Ferry and using your Octopus Card.",
      tags: ["天星小輪 Star Ferry", "八達通 Octopus", "海風 Sea Breeze"],
      scene: [
        {
          id: "h1", npcZh: "今日維港風景好靚喎！你係咪搭天星小輪過海呀？", npcJp: "gam1 jat6 wai4 gong2 fung1 ging2 hou2 leng3 wo3! nei5 hai6 mai6 daap3 tin1 sing1 siu2 leon4 gwo3 hoi2 aa3?", npcEn: "Victoria Harbour looks gorgeous today! Are you taking the Star Ferry across?",
          replies: [
            { zh: "係呀！搭天星小輪用八達通得唔得㗎？", jp: "hai6 aa3! daap3 tin1 sing1 siu2 leon4 jung6 baat3 daat6 tung1 dak1 m4 dak1 gaa3?", en: "Yes! Can I use Octopus Card to ride the Star Ferry?", next: "h2" }
          ]
        },
        {
          id: "h2", npcZh: "梗係得啦！平又舒服嘛，上去吹下海風囉！", npcJp: "gang2 hai6 dak1 laa3! peng4 jau6 syu1 fuk6 maa3, soeng5 heoi3 ceoi1 haa5 hoi2 fung1 lo1!", npcEn: "Of course! It's cheap and comfy, go up and enjoy the sea breeze!",
          replies: [
            { zh: "好正喎！多謝德叔，拜拜啦！", jp: "hou2 zeng3 wo3! do1 ze6 dak1 suk1, baai1 baai3 laa3!", en: "Awesome! Thank you Uncle Tak, bye-bye!", next: "END" }
          ]
        }
      ]
    },
    {
      id: "shop", districtId: "cwb", tier: 2,
      name: "銅鑼灣小店", nameJp: "tung4 lo4 waan1 siu2 dim3",
      enName: "Causeway Bay Local Shop", npcName: "小芳 (Siu Fong · Shopkeeper)", emoji: "🛍️",
      desc: "Browse Causeway Bay's lively shops! Ask for sizes, prices, and pay smoothly with Octopus Card.",
      tags: ["Shopping", "有冇 (Do you have)", "八達通 Octopus"],
      scene: [
        {
          id: "sh1", npcZh: "歡迎光臨！隨便睇下啦，搵緊啲咩呀？", npcJp: "fun1 jing4 gwong1 lam4! ceoi4 bin2 tai2 haa5 laa3, wan2 gan2 di1 me1 aa3?", npcEn: "Welcome! Feel free to browse, what are you looking for?",
          replies: [
            { zh: "唔該，請問呢件有冇細碼呀？", jp: "m4 goi1, cing2 man6 ni1 gin6 jau5 mou5 sai3 maa5 aa3?", en: "Excuse me, do you have this one in a small size?", next: "sh2" },
            { zh: "呢個好靚喎！請問幾多錢呀？", jp: "ni1 go3 hou2 leng3 wo3! cing2 man6 gei2 do1 cin2 aa3?", en: "This one is so pretty! May I ask how much it is?", next: "sh2" }
          ]
        },
        {
          id: "sh2", npcZh: "有呀，一百蚊㗎！呢度可以用八達通喎。", npcJp: "jau5 aa3, jat1 baak3 man1 gaa3! ni1 dou6 ho2 ji5 jung6 baat3 daat6 tung1 wo3.", npcEn: "Yes we do, it's 100 dollars! You can use Octopus Card here too.",
          replies: [
            { zh: "好呀，我用八達通俾錢啦，唔該！", jp: "hou2 aa3, ngo5 jung6 baat3 daat6 tung1 bei2 cin2 laa3, m4 goi1!", en: "Great, I'll pay with Octopus Card please, thanks!", next: "END" }
          ]
        }
      ]
    },
    {
      id: "peak_tram", districtId: "peak", tier: 2,
      name: "山頂纜車站", nameJp: "saan1 deng2 laam6 ce1 zaam6",
      enName: "The Peak Tram & Lookout", npcName: "陳生 (Mr. Chan · Hiker)", emoji: "🚞",
      desc: "Ride the historic Peak Tram up Victoria Peak and chat with a local hiker about the sunset view.",
      tags: ["纜車 Peak Tram", "風景 View", "影相 Photos"],
      scene: [
        {
          id: "pk1", npcZh: "你係咪第一次搭纜車上嚟山頂呀？", npcJp: "nei5 hai6 mai6 dai6 jat1 ci3 daap3 laam6 ce1 soeng5 lai4 saan1 deng2 aa3?", npcEn: "Is this your first time taking the Peak Tram up to The Peak?",
          replies: [
            { zh: "係呀！呢度風景真係好靚喎！", jp: "hai6 aa3! ni1 dou6 fung1 ging2 zan1 hai6 hou2 leng3 wo3!", en: "Yes! The view here is truly gorgeous!", next: "pk2" }
          ]
        },
        {
          id: "pk2", npcZh: "黃昏仲靚㗎！慢慢睇下，唔使急嘅。", npcJp: "wong4 fan1 zung6 leng3 gaa3! maan6 maan2 tai2 haa5, m4 sai2 gap1 ge3.", npcEn: "It's even prettier at sunset! Take your time looking around, no rush.",
          replies: [
            { zh: "多謝你呀！我影相先啦！", jp: "do1 ze6 nei5 aa3! ngo5 jing2 soeng2 sin1 laa3!", en: "Thank you! I'll take some photos first!", next: "END" }
          ]
        }
      ]
    },

    // TIER 3 LOCATIONS (Islands & Coast — Unlocks after 6 completed scenes!)
    {
      id: "lantau_buddha", districtId: "lantau", tier: 3,
      name: "昂坪大佛", nameJp: "ngong5 ping4 daai6 fat6",
      enName: "Ngong Ping & Big Buddha", npcName: "林太 (Mrs. Lam · Tea Stall)", emoji: "🚠",
      desc: "Glide over Lantau's green mountains by cable car to visit the Tian Tan Big Buddha and try warm mountain tofu pudding.",
      tags: ["纜車 Cable Car", "大佛 Big Buddha", "試下 Try It"],
      scene: [
        {
          id: "lt1", npcZh: "行完上大佛攰唔攰呀？試下我哋啲豆腐花啦，好甜㗎！", npcJp: "haang4 jyun4 soeng5 daai6 fat6 gui6 m4 gui6 aa3? si3 haa5 ngo5 dei6 di1 dau6 fu6 faa1 laa3, hou2 tim4 gaa3!", npcEn: "Tired after walking up to the Big Buddha? Try our tofu pudding, it's so sweet!",
          replies: [
            { zh: "好呀！唔該，我想試下啦！", jp: "hou2 aa3! m4 goi1, ngo5 soeng2 si3 haa5 laa3!", en: "Yes! Please, I'd love to try it!", next: "END" }
          ]
        }
      ]
    },
    {
      id: "stanley_market", districtId: "stanley", tier: 3,
      name: "赤柱海濱市集", nameJp: "cek3 cyu5 hoi2 ban1 si5 zaap6",
      enName: "Stanley Seaside Market", npcName: "Ben哥 (Brother Ben · Café)", emoji: "🏖️",
      desc: "Relax by the sunny south side of Hong Kong Island—sea breeze, open-air stalls, and chilled HK cafés.",
      tags: ["海風 Sea Breeze", "舒服 Relaxing", "凍奶茶"],
      scene: [
        {
          id: "st1", npcZh: "赤柱今日吹海風好舒服喎！要唔要坐低飲杯凍奶茶呀？", npcJp: "cek3 cyu5 gam1 jat6 ceoi1 hoi2 fung1 hou2 syu1 fuk6 wo3! jiu3 m4 jiu3 co5 dai1 jam2 bui1 dung3 naai5 caa4 aa3?", npcEn: "The sea breeze in Stanley is so relaxing today! Want to sit down for an iced milk tea?",
          replies: [
            { zh: "好呀！唔該，一杯凍奶茶，少甜啦！", jp: "hou2 aa3! m4 goi1, jat1 bui1 dung3 naai5 caa4, siu2 tim4 laa3!", en: "Yes! One iced milk tea, less sweet please!", next: "END" }
          ]
        }
      ]
    },
    {
      id: "saikung_pier", districtId: "saikung", tier: 3,
      name: "西貢海鮮街", nameJp: "sai1 gung3 hoi2 sin1 gaai1",
      enName: "Sai Kung Seafood Pier", npcName: "海叔 (Uncle Hoi · Fisherman)", emoji: "🦞",
      desc: "Explore 'Hong Kong's Back Garden'—fresh seafood boats along the pier and crystal-clear island coves.",
      tags: ["海鮮 Seafood", "好新鮮 Fresh", "幾多錢"],
      scene: [
        {
          id: "sk1", npcZh: "嚟睇下啦！今日啲海鮮好新鮮㗎！", npcJp: "lai4 tai2 haa5 laa3! gam1 jat6 di1 hoi2 sin1 hou2 san1 sin1 gaa3!", npcEn: "Come take a look! Today's seafood is super fresh!",
          replies: [
            { zh: "好似好正喎！請問幾多錢呀？", jp: "hou2 ci5 hou2 zeng3 wo3! cing2 man6 gei2 do1 cin2 aa3?", en: "Looks awesome! May I ask how much it is?", next: "END" }
          ]
        }
      ]
    }
  ],

  toneFamilies: [
    {
      family: "The Classic 'si' 6-Tone Ladder (詩史試時市事)",
      items: [
        { zh: "詩", jp: "si1", tone: 1, en: "poem", contour: "High Flat (55) ━━━" },
        { zh: "史", jp: "si2", tone: 2, en: "history", contour: "High Rising (25) ╱" },
        { zh: "試", jp: "si3", tone: 3, en: "to try", contour: "Mid Flat (33) ───" },
        { zh: "時", jp: "si4", tone: 4, en: "time", contour: "Low Falling (21) ╲" },
        { zh: "市", jp: "si5", tone: 5, en: "market / city", contour: "Low Rising (23) ╱ (low)" },
        { zh: "事", jp: "si6", tone: 6, en: "matter / thing", contour: "Low Flat (22) ___" }
      ]
    },
    {
      family: "High-Frequency 'maai' Set (埋 vs 買 vs 賣)",
      items: [
        { zh: "埋", jp: "maai4", tone: 4, en: "close / settle (埋單)", contour: "Low Falling (21) ╲" },
        { zh: "買", jp: "maai5", tone: 5, en: "to buy", contour: "Low Rising (23) ╱ (low)" },
        { zh: "賣", jp: "maai6", tone: 6, en: "to sell", contour: "Low Flat (22) ___" }
      ]
    },
    {
      family: "Everyday 'fu' Set (夫苦富扶父)",
      items: [
        { zh: "夫", jp: "fu1", tone: 1, en: "husband", contour: "High Flat (55) ━━━" },
        { zh: "苦", jp: "fu2", tone: 2, en: "bitter", contour: "High Rising (25) ╱" },
        { zh: "富", jp: "fu3", tone: 3, en: "rich", contour: "Mid Flat (33) ───" },
        { zh: "扶", jp: "fu4", tone: 4, en: "to support", contour: "Low Falling (21) ╲" },
        { zh: "父", jp: "fu6", tone: 6, en: "father", contour: "Low Flat (22) ___" }
      ]
    },
    {
      family: "Food & Drink Tones (湯 vs 燙 vs 糖)",
      items: [
        { zh: "湯", jp: "tong1", tone: 1, en: "soup", contour: "High Flat (55) ━━━" },
        { zh: "燙", jp: "tong3", tone: 3, en: "scalding hot", contour: "Mid Flat (33) ───" },
        { zh: "糖", jp: "tong4", tone: 4, en: "sugar / candy", contour: "Low Falling (21) ╲" }
      ]
    }
  ],

  particleScenarios: [
    {
      vibe: "Warm & Friendly Request",
      situation: "You're ordering Pu-erh tea from Auntie Mei. Add the particle that softens your order into a friendly, casual 'please / let's go with that'.",
      baseZh: "唔該，要普洱", baseJp: "m4 goi1, jiu3 pou2 nei2", baseEn: "Excuse me, Pu-erh tea...",
      answer: "啦",
      choices: [
        { zh: "啦", jp: "laa3", desc: "Warm suggestion / casual request" },
        { zh: "咩", jp: "me1", desc: "Surprised disbelief ('Really?!')" },
        { zh: "嘛", jp: "maa3", desc: "Explaining ('well, obviously...')" }
      ],
      explanation: "啦 (laa3) is the go-to particle for ordering food or making friendly suggestions!"
    },
    {
      vibe: "Surprised Disbelief ('Really?!')",
      situation: "Boss Ming says your Cantonese sounds just like a Hong Kong local! React with playful surprise: 'Really?!'",
      baseZh: "真係", baseJp: "zan1 hai6", baseEn: "Really...",
      answer: "咩",
      choices: [
        { zh: "咩", jp: "me1", desc: "Surprised question ('Really?!')" },
        { zh: "囉", jp: "lo1", desc: "Matter-of-fact ('obviously')" },
        { zh: "啦", jp: "laa3", desc: "Friendly suggestion" }
      ],
      explanation: "咩 (me1, Tone 1) at the end of a sentence turns it into a surprised, playful 'Really?!' (真係咩？)."
    },
    {
      vibe: "Pleasant Realization / Noticing",
      situation: "You take a bite of Auntie Mei's har gow and realize it's WAY tastier than expected.",
      baseZh: "好好食", baseJp: "hou2 hou2 sik6", baseEn: "So delicious...",
      answer: "喎",
      choices: [
        { zh: "喎", jp: "wo3", desc: "Noticing / pleasant surprise" },
        { zh: "咩", jp: "me1", desc: "Disbelieving question" },
        { zh: "嘛", jp: "maa3", desc: "Justifying / explaining" }
      ],
      explanation: "喎 (wo3) adds warmth and discovery — locals use it constantly when complimenting food or views!"
    },
    {
      vibe: "Reassuring Fact ('It really is!')",
      situation: "Boss Ming reassures you that his iced milk tea is genuinely top-notch.",
      baseZh: "我哋啲凍奶茶好正", baseJp: "ngo5 dei6 di1 dung3 naai5 caa4 hou2 zeng3", baseEn: "Our iced milk tea is awesome...",
      answer: "㗎",
      choices: [
        { zh: "㗎", jp: "gaa3", desc: "Warm emphasis / reassurance" },
        { zh: "咩", jp: "me1", desc: "Surprised question" },
        { zh: "啦", jp: "laa3", desc: "Urging / wrapping up" }
      ],
      explanation: "㗎 (gaa3, Tone 3 — fusion of 嘅 ge3 + 呀 aa3) reassures the listener: 'Trust me, it really is!'"
    },
    {
      vibe: "Friendly Explanation ('Well, you see...')",
      situation: "Uncle Keung explains why the mangoes cost $30: 'They just arrived fresh, you see!'",
      baseZh: "新鮮到貨", baseJp: "san1 sin1 dou3 fo3", baseEn: "Freshly arrived stock...",
      answer: "嘛",
      choices: [
        { zh: "嘛", jp: "maa3", desc: "Friendly reason ('you see / obviously')" },
        { zh: "咩", jp: "me1", desc: "Surprised disbelief" },
        { zh: "呀", jp: "aa3", desc: "General softener" }
      ],
      explanation: "嘛 (maa3) signals 'here's the obvious/friendly reason' — super natural in everyday Cantonese."
    },
    {
      vibe: "Softening a Question",
      situation: "You want to ask Uncle Keung 'How much is this?' without sounding abrupt.",
      baseZh: "呢個幾多錢", baseJp: "ni1 go3 gei2 do1 cin2", baseEn: "How much is this...",
      answer: "呀",
      choices: [
        { zh: "呀", jp: "aa3", desc: "Gentle, polite question softener" },
        { zh: "嘛", jp: "maa3", desc: "Explaining a reason" },
        { zh: "囉", jp: "lo1", desc: "Concluding ('that's that')" }
      ],
      explanation: "呀 (aa3) is the Swiss Army knife of Cantonese politeness — adding it to questions immediately makes you sound warm."
    }
  ]
};
