// Comprehensive LSHK Hong Kong Jyutping Sound Chart (6 Tones, 19 Initials, All Finals)
// Every entry includes sound tips and real Cantonese words for audio & speaking practice.

const JYUTPING_CHART = {
  tones: [
    {
      code: "Tone 1", contour: "55 · High Flat ━━━", tip: "High, steady, bright pitch — like holding a high note.",
      words: [
        { zh: "詩", jp: "si1", en: "poem" },
        { zh: "蝦餃", jp: "haa1 gaau2", en: "har gow" },
        { zh: "唔該", jp: "m4 goi1", en: "excuse me / thanks" },
        { zh: "湯", jp: "tong1", en: "soup" },
        { zh: "香港", jp: "hoeng1 gong2", en: "Hong Kong" },
        { zh: "新鮮", jp: "san1 sin1", en: "fresh" },
        { zh: "一杯", jp: "jat1 bui1", en: "one cup" },
        { zh: "咖啡", jp: "gaa3 fe1", en: "coffee" },
        { zh: "天星小輪", jp: "tin1 sing1 siu2 leon4", en: "Star Ferry" }
      ]
    },
    {
      code: "Tone 2", contour: "25 · High Rising ╱", tip: "Rises sharply upward — like asking 'What?!' in English.",
      words: [
        { zh: "史", jp: "si2", en: "history" },
        { zh: "早晨", jp: "zou2 san4", en: "good morning" },
        { zh: "飲茶", jp: "jam2 caa4", en: "yum cha" },
        { zh: "好食", jp: "hou2 sik6", en: "delicious" },
        { zh: "幾多錢", jp: "gei2 do1 cin2", en: "how much?" },
        { zh: "點心", jp: "dim2 sam1", en: "dim sum" },
        { zh: "少甜", jp: "siu2 tim4", en: "less sweet" },
        { zh: "影相", jp: "jing2 soeng2", en: "take a photo" },
        { zh: "廣東話", jp: "gwong2 dung1 waa2", en: "Cantonese" }
      ]
    },
    {
      code: "Tone 3", contour: "33 · Mid Flat ───", tip: "Relaxed, neutral middle pitch — neither high nor low.",
      words: [
        { zh: "試", jp: "si3", en: "to try" },
        { zh: "凍奶茶", jp: "dung3 naai5 caa4", en: "iced milk tea" },
        { zh: "好正㗎", jp: "hou2 zeng3 gaa3", en: "really awesome!" },
        { zh: "去", jp: "heoi3", en: "to go" },
        { zh: "細碼", jp: "sai3 maa5", en: "small size" },
        { zh: "八達通", jp: "baat3 daat6 tung1", en: "Octopus Card" },
        { zh: "轉右", jp: "zyun3 jau6", en: "turn right" },
        { zh: "下次見", jp: "haa6 ci3 gin3", en: "see you next time" },
        { zh: "好靚", jp: "hou2 leng3", en: "very pretty" }
      ]
    },
    {
      code: "Tone 4", contour: "21 · Low Falling ╲", tip: "Starts low and gently drops to the very bottom of your voice.",
      words: [
        { zh: "時", jp: "si4", en: "time" },
        { zh: "茶樓", jp: "caa4 lau4", en: "tea house" },
        { zh: "埋單", jp: "maai4 daan1", en: "check / bill" },
        { zh: "平啲", jp: "peng4 di1", en: "cheaper" },
        { zh: "糖", jp: "tong4", en: "sugar / candy" },
        { zh: "中環", jp: "zung1 waan4", en: "Central" },
        { zh: "維港", jp: "wai4 gong2", en: "Victoria Harbour" },
        { zh: "直行", jp: "zik6 haang4", en: "walk straight" },
        { zh: "魚", jp: "jyu4", en: "fish" }
      ]
    },
    {
      code: "Tone 5", contour: "23 · Low Rising ╱ (low)", tip: "Starts low, lifts gently upward (gentler than Tone 2).",
      words: [
        { zh: "市", jp: "si5", en: "market / city" },
        { zh: "我哋", jp: "ngo5 dei6", en: "we / us" },
        { zh: "買", jp: "maai5", en: "to buy" },
        { zh: "你", jp: "nei5", en: "you" },
        { zh: "兩位", jp: "loeng5 wai2", en: "two people" },
        { zh: "有冇", jp: "jau5 mou5", en: "do you have?" },
        { zh: "坐", jp: "co5", en: "sit" },
        { zh: "好近", jp: "hou2 kan5", en: "very close" },
        { zh: "每日", jp: "mui5 jat6", en: "every day" }
      ]
    },
    {
      code: "Tone 6", contour: "22 · Low Flat ___", tip: "Steady, low, calm pitch — stays flat without dropping.",
      words: [
        { zh: "事", jp: "si6", en: "matter / thing" },
        { zh: "係咪", jp: "hai6 mai6", en: "is it / right?" },
        { zh: "賣", jp: "maai6", en: "to sell" },
        { zh: "多謝", jp: "do1 ze6", en: "thank you" },
        { zh: "食飽", jp: "sik6 baau2", en: "eaten full" },
        { zh: "慢慢", jp: "maan6 maan2", en: "slowly" },
        { zh: "粵語", jp: "jyut6 jyu5", en: "Cantonese" },
        { zh: "旺角", jp: "wong6 gok3", en: "Mong Kok" },
        { zh: "大佛", jp: "daai6 fat6", en: "Big Buddha" }
      ]
    }
  ],

  initials: [
    { code: "b", tip: "Unaspirated 'p' (no puff of air), like s-p-y.", words: [{ zh: "杯", jp: "bui1", en: "cup" }, { zh: "八達通", jp: "baat3 daat6 tung1", en: "Octopus Card" }] },
    { code: "p", tip: "Strong puff of air, like 'p-ie'.", words: [{ zh: "普洱", jp: "pou2 nei2", en: "Pu-erh tea" }, { zh: "平啲", jp: "peng4 di1", en: "cheaper" }] },
    { code: "m", tip: "Like English 'm' in 'me'.", words: [{ zh: "買", jp: "maai5", en: "buy" }, { zh: "埋單", jp: "maai4 daan1", en: "bill" }] },
    { code: "f", tip: "Like English 'f' in 'fun'.", words: [{ zh: "風景", jp: "fung1 ging2", en: "scenery" }, { zh: "附近", jp: "fu6 gan6", en: "nearby" }] },
    { code: "d", tip: "Unaspirated 't' (no puff), like s-t-ar.", words: [{ zh: "點心", jp: "dim2 sam1", en: "dim sum" }, { zh: "多謝", jp: "do1 ze6", en: "thank you" }] },
    { code: "t", tip: "Strong puff of air, like 't-ea'.", words: [{ zh: "甜", jp: "tim4", en: "sweet" }, { zh: "湯", jp: "tong1", en: "soup" }] },
    { code: "n", tip: "Like English 'n' (many HK locals merge n → l).", words: [{ zh: "你", jp: "nei5", en: "you" }, { zh: "奶茶", jp: "naai5 caa4", en: "milk tea" }] },
    { code: "l", tip: "Like English 'l' in 'low'.", words: [{ zh: "籠", jp: "lung4", en: "steamer basket" }, { zh: "好靚", jp: "hou2 leng3", en: "pretty" }] },
    { code: "g", tip: "Unaspirated 'k' (no puff), like s-k-y.", words: [{ zh: "幾多錢", jp: "gei2 do1 cin2", en: "how much?" }, { zh: "港鐵", jp: "gong2 tit3", en: "MTR" }] },
    { code: "k", tip: "Strong puff of air, like 'k-ey'.", words: [{ zh: "佢", jp: "keoi5", en: "he / she" }, { zh: "強叔", jp: "koeng4 suk1", en: "Uncle Keung" }] },
    { code: "ng", tip: "⚠️ Like 'ng' in 'sing' at the START of a word! (Often dropped in casual HK speech.)", words: [{ zh: "我", jp: "ngo5", en: "I / me" }, { zh: "昂坪", jp: "ngong5 ping4", en: "Ngong Ping" }] },
    { code: "h", tip: "Like English 'h' in 'hi'.", words: [{ zh: "好食", jp: "hou2 sik6", en: "delicious" }, { zh: "香港", jp: "hoeng1 gong2", en: "Hong Kong" }] },
    { code: "gw", tip: "Rounded 'g+w' (no puff), like s-qu-are.", words: [{ zh: "廣東話", jp: "gwong2 dung1 waa2", en: "Cantonese" }, { zh: "芒果", jp: "mong1 gwo2", en: "mango" }] },
    { code: "kw", tip: "Rounded 'k+w' with puff, like qu-een.", words: [{ zh: "裙", jp: "kwan4", en: "skirt" }, { zh: "跨", jp: "kwaa1", en: "stride" }] },
    { code: "w", tip: "Like English 'w' in 'we'.", words: [{ zh: "位", jp: "wai2", en: "seat / person" }, { zh: "維港", jp: "wai4 gong2", en: "Victoria Harbour" }] },
    { code: "z", tip: "⚠️ Unaspirated 'dz/ts' (like ca-ts, no puff) — NOT English 'z'!", words: [{ zh: "早晨", jp: "zou2 san4", en: "good morning" }, { zh: "直行", jp: "zik6 haang4", en: "walk straight" }] },
    { code: "c", tip: "⚠️ Aspirated 'ts' with a strong puff — NOT English 'k'!", words: [{ zh: "茶", jp: "caa4", en: "tea" }, { zh: "請問", jp: "cing2 man6", en: "may I ask" }] },
    { code: "s", tip: "Like English 's' in 'see'.", words: [{ zh: "燒賣", jp: "siu1 maai2", en: "siu mai" }, { zh: "少甜", jp: "siu2 tim4", en: "less sweet" }] },
    { code: "j", tip: "⚠️ #1 Trap! ALWAYS pronounced like English 'y' in 'yes'!", words: [{ zh: "一", jp: "jat1", en: "one" }, { zh: "飲茶", jp: "jam2 caa4", en: "yum cha" }] }
  ],

  vowels: [
    { code: "aa", tip: "Long open 'ah' (as in f-a-ther). Hold it longer than 'a'!", words: [{ zh: "茶", jp: "caa4", en: "tea" }, { zh: "蝦", jp: "haa1", en: "shrimp" }, { zh: "啦", jp: "laa3", en: "particle" }] },
    { code: "aai", tip: "Long 'ah-ee' (like 'eye', wide open mouth).", words: [{ zh: "買", jp: "maai5", en: "buy" }, { zh: "埋單", jp: "maai4 daan1", en: "bill" }, { zh: "拜拜", jp: "baai1 baai3", en: "bye-bye" }] },
    { code: "ai", tip: "Short quick 'uh-ee' — noticeably shorter than 'aai'!", words: [{ zh: "係", jp: "hai6", en: "is / yes" }, { zh: "一位", jp: "jat1 wai2", en: "one person" }, { zh: "細碼", jp: "sai3 maa5", en: "small size" }] },
    { code: "aau", tip: "Long 'ah-oo' (like 'cow' with wide mouth).", words: [{ zh: "蝦餃", jp: "haa1 gaau2", en: "har gow" }, { zh: "食飽", jp: "sik6 baau2", en: "full" }, { zh: "炒", jp: "caau2", en: "stir-fry" }] },
    { code: "au", tip: "Short quick 'uh-oo' — much shorter than 'aau'!", words: [{ zh: "就夠", jp: "zau6 gau3", en: "enough" }, { zh: "茶樓", jp: "caa4 lau4", en: "tea house" }, { zh: "加油", jp: "gaa1 jau2", en: "keep going" }] },
    { code: "e", tip: "Open 'eh' as in 'b-e-d'.", words: [{ zh: "咩", jp: "me1", en: "what / really?!" }, { zh: "梅姐", jp: "mui4 ze2", en: "Auntie Mei" }, { zh: "多謝", jp: "do1 ze6", en: "thanks" }] },
    { code: "ei", tip: "Like 'ay' in 'h-ey'.", words: [{ zh: "幾多", jp: "gei2 do1", en: "how many/much" }, { zh: "你", jp: "nei5", en: "you" }, { zh: "俾錢", jp: "bei2 cin2", en: "pay" }] },
    { code: "eu", tip: "Colloquial 'eh-oo' glide.", words: [{ zh: "掉", jp: "deu6", en: "throw away" }] },
    { code: "i", tip: "Like 'ee' in 's-ee'.", words: [{ zh: "詩", jp: "si1", en: "poem" }, { zh: "平啲", jp: "peng4 di1", en: "cheaper" }, { zh: "試下", jp: "si3 haa5", en: "try" }] },
    { code: "iu", tip: "Smooth 'ee-oo' glide (like 'ewe').", words: [{ zh: "燒賣", jp: "siu1 maai2", en: "siu mai" }, { zh: "少甜", jp: "siu2 tim4", en: "less sweet" }, { zh: "要", jp: "jiu3", en: "want" }] },
    { code: "o", tip: "Rounded 'aw' as in 'l-aw'.", words: [{ zh: "多", jp: "do1", en: "many" }, { zh: "坐", jp: "co5", en: "sit" }, { zh: "芒果", jp: "mong1 gwo2", en: "mango" }] },
    { code: "oi", tip: "Like 'oy' in 'b-oy'.", words: [{ zh: "唔該", jp: "m4 goi1", en: "excuse me" }, { zh: "海風", jp: "hoi2 fung1", en: "sea breeze" }, { zh: "過海", jp: "gwo3 hoi2", en: "cross harbour" }] },
    { code: "ou", tip: "Like 'o' in 'g-o' (rounded lips).", words: [{ zh: "好", jp: "hou2", en: "good" }, { zh: "早晨", jp: "zou2 san4", en: "morning" }, { zh: "普洱", jp: "pou2 nei2", en: "Pu-erh" }] },
    { code: "u", tip: "Like 'oo' in 'f-oo-d'.", words: [{ zh: "夫", jp: "fu1", en: "husband" }, { zh: "苦", jp: "fu2", en: "bitter" }, { zh: "附近", jp: "fu6 gan6", en: "nearby" }] },
    { code: "ui", tip: "Rounded 'oo-ee' glide.", words: [{ zh: "一杯", jp: "jat1 bui1", en: "one cup" }, { zh: "每日", jp: "mui5 jat6", en: "every day" }, { zh: "攰", jp: "gui6", en: "tired" }] },
    { code: "oe", tip: "Say 'eh' with rounded lips (like French 'deux').", words: [{ zh: "靴", jp: "hoe1", en: "boots" }, { zh: "鋸", jp: "goe3", en: "saw" }] },
    { code: "eoi", tip: "Short rounded 'uh-ee' glide — super common in HK!", words: [{ zh: "深水埗", jp: "sam1 seoi2 bou2", en: "Sham Shui Po" }, { zh: "去", jp: "heoi3", en: "go" }, { zh: "靚女", jp: "leng3 neoi2", en: "pretty girl" }] },
    { code: "yu", tip: "Say 'ee' with tightly rounded lips (Mandarin ü / French u).", words: [{ zh: "魚", jp: "jyu4", en: "fish" }, { zh: "書", jp: "syu1", en: "book" }, { zh: "赤柱", jp: "cek3 cyu5", en: "Stanley" }] }
  ],

  nasals: [
    { code: "aam", tip: "Long 'ah' + close lips firmly on '-m'!", words: [{ zh: "三十", jp: "saam1 sap6", en: "thirty" }, { zh: "纜車", jp: "laam6 ce1", en: "cable car" }] },
    { code: "am", tip: "Short 'uh' + close lips firmly on '-m'!", words: [{ zh: "飲茶", jp: "jam2 caa4", en: "yum cha" }, { zh: "點心", jp: "dim2 sam1", en: "dim sum" }, { zh: "今日", jp: "gam1 jat6", en: "today" }] },
    { code: "aan", tip: "Long 'ah' + tongue up on '-n'.", words: [{ zh: "埋單", jp: "maai4 daan1", en: "bill" }, { zh: "慢慢", jp: "maan6 maan2", en: "slowly" }, { zh: "中環", jp: "zung1 waan4", en: "Central" }] },
    { code: "an", tip: "Short 'uh' + '-n' (shorter than 'aan'!).", words: [{ zh: "早晨", jp: "zou2 san4", en: "morning" }, { zh: "三十蚊", jp: "saam1 sap6 man1", en: "30 dollars" }, { zh: "好近", jp: "hou2 kan5", en: "very close" }] },
    { code: "aang", tip: "Long 'ah' + back-of-tongue '-ng'.", words: [{ zh: "直行", jp: "zik6 haang4", en: "walk straight" }, { zh: "生果", jp: "saang1 gwo2", en: "fruit" }] },
    { code: "ang", tip: "Short 'uh' + '-ng'.", words: [{ zh: "梗係", jp: "gang2 hai6", en: "of course" }, { zh: "山頂", jp: "saan1 deng2", en: "The Peak" }] },
    { code: "eng", tip: "Open 'eh' + '-ng' (very common in spoken HK Cantonese!).", words: [{ zh: "平啲", jp: "peng4 di1", en: "cheaper" }, { zh: "好靚", jp: "hou2 leng3", en: "pretty" }, { zh: "好正", jp: "hou2 zeng3", en: "awesome" }] },
    { code: "im", tip: "'ee' + close lips on '-m'!", words: [{ zh: "少甜", jp: "siu2 tim4", en: "less sweet" }, { zh: "點心", jp: "dim2 sam1", en: "dim sum" }, { zh: "小店", jp: "siu2 dim3", en: "small shop" }] },
    { code: "in", tip: "'ee' + '-n'.", words: [{ zh: "幾多錢", jp: "gei2 do1 cin2", en: "how much" }, { zh: "新鮮", jp: "san1 sin1", en: "fresh" }, { zh: "下次見", jp: "haa6 ci3 gin3", en: "see you next time" }] },
    { code: "ing", tip: "Short 'i' (like s-i-t) + '-ng'.", words: [{ zh: "明哥", jp: "ming4 go1", en: "Boss Ming" }, { zh: "影相", jp: "jing2 soeng2", en: "take photo" }, { zh: "請問", jp: "cing2 man6", en: "may I ask" }] },
    { code: "on", tip: "Rounded 'aw' + '-n'.", words: [{ zh: "乾", jp: "gon1", en: "dry" }, { zh: "看", jp: "hon3", en: "look" }] },
    { code: "ong", tip: "Rounded 'aw' + '-ng'.", words: [{ zh: "香港", jp: "hoeng1 gong2", en: "Hong Kong" }, { zh: "湯", jp: "tong1", en: "soup" }, { zh: "旺角", jp: "wong6 gok3", en: "Mong Kok" }] },
    { code: "un", tip: "'oo' + '-n'.", words: [{ zh: "門", jp: "mun4", en: "door" }, { zh: "歡迎", jp: "fun1 jing4", en: "welcome" }] },
    { code: "ung", tip: "Short 'oo' (like b-oo-k) + '-ng'.", words: [{ zh: "一籠", jp: "jat1 lung4", en: "one basket" }, { zh: "凍奶茶", jp: "dung3 naai5 caa4", en: "iced milk tea" }, { zh: "八達通", jp: "baat3 daat6 tung1", en: "Octopus" }] },
    { code: "oeng", tip: "Rounded 'oe' + '-ng' — classic Cantonese sound!", words: [{ zh: "兩位", jp: "loeng5 wai2", en: "two people" }, { zh: "好香", jp: "hou2 hoeng1", en: "fragrant" }, { zh: "影相", jp: "jing2 soeng2", en: "photo" }] },
    { code: "eon", tip: "Short rounded 'eo' + '-n'.", words: [{ zh: "天星小輪", jp: "tin1 sing1 siu2 leon4", en: "Star Ferry" }, { zh: "信", jp: "seon3", en: "believe / letter" }] },
    { code: "yun", tip: "Rounded 'yu' + '-n'.", words: [{ zh: "轉右", jp: "zyun3 jau6", en: "turn right" }, { zh: "飲完", jp: "jam2 jyun4", en: "finished drinking" }, { zh: "好遠", jp: "hou2 jyun5", en: "very far" }] },
    { code: "m / ng", tip: "Syllabic nasals! Hum 'm' or 'ng' all by itself as a whole word.", words: [{ zh: "唔該", jp: "m4 goi1", en: "excuse me" }, { zh: "五", jp: "ng5", en: "five" }] }
  ],

  checked: [
    { code: "aap / ap", tip: "Close lips sharply on '-p' — DO NOT puff air out!", words: [{ zh: "搭港鐵", jp: "daap3 gong2 tit3", en: "take MTR" }, { zh: "三十", jp: "saam1 sap6", en: "thirty" }, { zh: "唔使急", jp: "m4 sai2 gap1", en: "no rush" }] },
    { code: "aat / at", tip: "Touch tongue to ridge on '-t' and stop cleanly!", words: [{ zh: "八達通", jp: "baat3 daat6 tung1", en: "Octopus Card" }, { zh: "一位", jp: "jat1 wai2", en: "one person" }, { zh: "今日", jp: "gam1 jat6", en: "today" }] },
    { code: "aak / ak", tip: "Stop at the back of throat on '-k' (unreleased)!", words: [{ zh: "一百蚊", jp: "jat1 baak3 man1", en: "100 dollars" }, { zh: "得唔得", jp: "dak1 m4 dak1", en: "is it okay?" }] },
    { code: "ek", tip: "Open 'eh' + unreleased '-k'.", words: [{ zh: "赤柱", jp: "cek3 cyu5", en: "Stanley" }, { zh: "一隻", jp: "jat1 zek3", en: "one (animal/cup)" }] },
    { code: "ip / it / ik", tip: "High 'i' + crisp unreleased '-p / -t / -k'.", words: [{ zh: "熱", jp: "jit6", en: "hot" }, { zh: "港鐵", jp: "gong2 tit3", en: "MTR" }, { zh: "好好食", jp: "hou2 hou2 sik6", en: "delicious" }] },
    { code: "ot / ok", tip: "Rounded 'aw' + unreleased '-t / -k'.", words: [{ zh: "旺角", jp: "wong6 gok3", en: "Mong Kok" }, { zh: "學緊", jp: "hok6 gan2", en: "learning" }, { zh: "渴", jp: "hot3", en: "thirsty" }] },
    { code: "ut / uk", tip: "'oo' + unreleased '-t / -k'.", words: [{ zh: "舒服", jp: "syu1 fuk6", en: "comfortable" }, { zh: "強叔", jp: "koeng4 suk1", en: "Uncle Keung" }, { zh: "生活", jp: "sang1 wut6", en: "life" }] },
    { code: "oek / eot", tip: "Rounded 'oe/eo' + unreleased '-k / -t'.", words: [{ zh: "腳", jp: "goek3", en: "foot" }, { zh: "出面", jp: "ceot1 min6", en: "outside" }] },
    { code: "yut", tip: "Rounded 'yu' + unreleased '-t' — the sound of 粵 (Cantonese)!", words: [{ zh: "粵語", jp: "jyut6 jyu5", en: "Cantonese language" }, { zh: "月", jp: "jyut6", en: "moon / month" }, { zh: "雪", jp: "syut3", en: "snow" }] }
  ]
};
