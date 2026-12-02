// 國二英文（翰林）：照大女兒的手寫講義出的考卷（2026-12-02）
// 講義照片：同資料夾 講義1_詢問交通工具.jpg、講義2_問路及指示方向.jpg
const MAP = `<svg viewBox="0 0 470 300" role="img" aria-label="Main Street 街道地圖">
<rect width="470" height="300" rx="14" fill="#FFFCF6"/>
<rect x="0" y="138" width="470" height="44" fill="#ECE6DA"/>
<rect x="185" y="0" width="40" height="300" fill="#ECE6DA"/>
<rect x="355" y="0" width="40" height="300" fill="#ECE6DA"/>
<text x="120" y="166" text-anchor="middle" font-size="15" font-weight="700" fill="#3E3A39">Main Street</text>
<text x="290" y="166" text-anchor="middle" font-size="15" font-weight="700" fill="#3E3A39">Main Street</text>
<text transform="translate(210,95) rotate(-90)" text-anchor="middle" font-size="15" font-weight="700" fill="#3E3A39">Park Road</text>
<text transform="translate(380,95) rotate(-90)" text-anchor="middle" font-size="15" font-weight="700" fill="#3E3A39">Lake Road</text>
<g stroke="#3E3A39" stroke-width="2">
<rect x="12" y="62" width="52" height="70" rx="6" fill="#F6D27A"/>
<rect x="68" y="62" width="54" height="70" rx="6" fill="#F2A497"/>
<rect x="126" y="62" width="54" height="70" rx="6" fill="#A8D3E6"/>
<rect x="12" y="188" width="168" height="90" rx="6" fill="#B9DAA5"/>
<rect x="231" y="62" width="118" height="70" rx="6" fill="#F6D27A"/>
<rect x="231" y="188" width="118" height="90" rx="6" fill="#F2A497"/>
<rect x="400" y="62" width="64" height="70" rx="6" fill="#A8D3E6"/>
<rect x="400" y="188" width="64" height="90" rx="6" fill="#B9DAA5"/>
</g>
<g font-size="15" font-weight="700" fill="#3E3A39" text-anchor="middle">
<text x="38" y="102">Bank</text><text x="95" y="102">Café</text><text x="153" y="102">Shop</text>
<text x="96" y="238">Park</text><text x="290" y="102">Library</text><text x="290" y="238">Hospital</text>
<text x="432" y="102">Hotel</text><text x="432" y="238">Museum</text>
</g>
<text x="14" y="30" font-size="15" font-weight="700" fill="#c8462f">★ You：往東走 →</text>
<text x="8" y="166" font-size="22" fill="#c8462f">★</text>
</svg>`;

const DIR = `<svg viewBox="0 0 470 190" role="img" aria-label="左右依行進方向決定">
<rect width="470" height="190" rx="14" fill="#FFFCF6"/>
<rect x="20" y="70" width="190" height="44" fill="#ECE6DA"/><rect x="260" y="70" width="190" height="44" fill="#ECE6DA"/>
<text x="115" y="30" text-anchor="middle" font-size="16" font-weight="700" fill="#3E3A39">往右走 →</text>
<text x="355" y="30" text-anchor="middle" font-size="16" font-weight="700" fill="#3E3A39">← 往左走</text>
<path d="M50 92 H180" stroke="#c8462f" stroke-width="4" marker-end="url(#a)"/><path d="M420 92 H290" stroke="#c8462f" stroke-width="4" marker-end="url(#a)"/>
<defs><marker id="a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#c8462f"/></marker></defs>
<text x="115" y="60" text-anchor="middle" font-size="15" fill="#3E3A39">上面＝on your left</text>
<text x="115" y="140" text-anchor="middle" font-size="15" fill="#3E3A39">下面＝on your right</text>
<text x="355" y="60" text-anchor="middle" font-size="15" fill="#3E3A39">上面＝on your right</text>
<text x="355" y="140" text-anchor="middle" font-size="15" fill="#3E3A39">下面＝on your left</text>
<text x="235" y="176" text-anchor="middle" font-size="15" font-weight="700" fill="#2f7a5f">同一棟樓，走的方向一反，左右就跟著反</text>
</svg>`;

const mapQ = (s2, o, a, e, tag = "段考挑戰") => ({ tag, s: "【題組・看地圖】你站在 ★，沿著 Main Street 往東（→）走。", src: MAP, s2, o, a, e });

module.exports = {
  id: "eng8a",
  title: "英文講義考卷：交通工具＋問路",
  icon: "🚌",
  kid: "大女兒",
  grade: "國二",
  subject: "英文",
  version: "翰林",
  range: "講義：詢問交通工具、問路及指示方向、go + Ving",
  exam: "照講義出的考卷",
  guide: { ava: "🧭", name: "導航學姊小芮" },
  art: "book",
  goal: 3,
  ranks: [[0, "🚶", "迷路小旅人"], [0.5, "🚲", "單車騎士"], [0.7, "🚌", "公車通"], [0.9, "🚄", "高鐵達人"], [1, "✈️", "環遊世界導遊"]],
  quizHow: "這份就是照你講義出的考卷：先「看懂」，再「課本」，最後「段考挑戰」（有看地圖題組）。答錯的會收進錯題本。",
  home: {
    intro: "嗨～你說想要照講義出一份考卷，我就照你那兩張手寫講義出了 30 題！想先複習就逛三站（每站最後有打字題），想直接考就按「⚔️ 闖關」。",
    cards: [
      {
        h: "🗺️ 這份考什麼（全照講義）",
        body: [
          { t: "tiles", v: [
            { em: "🚌", h: "詢問交通工具", p: "How do/does/did…？by／in a／on a／on foot；take、drive、ride、fly、sail" },
            { em: "📍", h: "問路及指示方向", p: "How do I get to…？Turn、Go along、Go straight、Cross；It's on the corner of、across from、next to、between" },
            { em: "⛺", h: "從事～活動", p: "go + Ving、go + 單數N + Ving（go mountain climbing）" },
          ] },
        ],
      },
      {
        h: "⏱️ 怎麼用",
        body: [{ t: "list", v: ["想直接考：按上面「⚔️ 闖關」，30 題約 15 分鐘", "考完看「📕 錯題」，回去對應那一站再看一次", "要複習再考：先逛三站，每站最後的打字題做完再闖關"] }],
      },
    ],
  },
  stations: [
    {
      id: "s1",
      nav: "🚌 交通工具",
      intro: "講義第 1 張：問別人「怎麼去」，回答有兩種講法——介系詞表達法和動詞表達法。最常考的是冠詞要不要加。",
      cards: [
        {
          h: "❓ 問句：How + do／does／did",
          body: [
            { t: "table", head: ["情況", "助動詞", "例句"], rows: [
              ["現在式，主詞不是第三人稱單數", "do", "How <b>do</b> you go to school?"],
              ["現在式，主詞是第三人稱單數", "does", "How <b>does</b> Jay go to school?"],
              ["過去式", "did", "How <b>did</b> they go to Tainan?"],
            ] },
            { t: "trap", v: "here／there／home 本身就是地方副詞，前面<b>不加 to</b>：go home、go there（不是 go to home）。" },
          ],
        },
        {
          h: "1️⃣ 介系詞表達法",
          body: [
            { t: "table", head: ["寫法", "交通工具前面", "例句"], rows: [
              ["by + 交通工具", "不加 a/an、the/this/that、所有格", "by bus、by bike、by MRT"],
              ["on foot", "（走路固定說法）", "I go to school <b>on foot</b>."],
              ["in a + 小型車", "car、taxi", "in a taxi、in my car"],
              ["on a + 大型車", "bus、train", "on a bus、on the train"],
            ] },
            { t: "chant", v: "by 後面光溜溜；小車鑽 in、大車站 on", sub: "一加 a／the／my，就不能用 by" },
            { t: "trap", v: "by my bike ✗ → by bike ✓ 或 on my bike ✓" },
          ],
        },
        {
          h: "2️⃣ 動詞表達法",
          body: [
            { t: "table", head: ["中文", "動詞（現在—過去）", "例句"], rows: [
              ["搭乘", "take — took", "I take <b>a</b> taxi to the hotel."],
              ["駕駛（車）", "drive — drove", "My dad drives a car to work."],
              ["騎", "ride — rode", "He rides a bike to school."],
              ["駕駛（飛機）", "fly — flew", "fly a plane"],
              ["駕駛（船）", "sail — sailed", "sail a boat"],
            ] },
            { t: "trap", v: "take a taxi <b>to</b> 地方，不是 take a taxi <b>go</b> to 地方（講義打 ✗ 的 go）。捷運要說 <b>the</b> MRT：take the MRT。" },
            { t: "vs", v: [
              { h: "drive 人 to 地方", p: "開車載某人去：Mom drives me to school." },
              { h: "fly／walk to 地方", p: "搭飛機去／走路去：We flew to Japan. I walk to school." },
            ] },
          ],
        },
        {
          h: "📝 考試會這樣問",
          body: [
            { t: "how", v: "在框框裡打一個英文字（大小寫都可以），按「對答案」。" },
            { t: "fill", id: "f1", q: "He goes to school ___ foot.", ans: ["on"], hint: "走路是固定說法", e: "on foot＝走路。不是 by foot。" },
            { t: "fill", id: "f2", q: "How ___ your sister go to school every day?", ans: ["does"], hint: "your sister 是第三人稱單數，現在式", e: "現在式＋第三人稱單數 → does。" },
            { t: "fill", id: "f3", q: "I ___ a taxi to the hotel yesterday.（搭乘）", ans: ["took"], hint: "yesterday → 過去式", e: "take 的過去式是 took。" },
            { t: "fill", id: "f4", q: "My mom goes to work ___ her car.", ans: ["in"], hint: "有 her，不能用 by；car 是小型車", e: "有所有格就不能用 by；小型車用 in → in her car。" },
          ],
        },
      ],
    },
    {
      id: "s2",
      nav: "📍 問路指路",
      intro: "講義第 2 張：別人問 How do I get to…?，你要會兩件事：(a) 怎麼走、(b) 它在哪裡。",
      cards: [
        {
          h: "(a) 怎麼走",
          body: [
            { t: "table", head: ["句型", "意思"], rows: [
              ["Turn right／left.", "右轉／左轉"],
              ["Turn right at + 地點（the traffic lights）", "在某地點右轉"],
              ["Turn left at the corner of A Road and B Road", "在 A 路和 B 路的轉角左轉"],
              ["Turn right on + 街道名", "右轉進某條街"],
              ["Go along／down + 街道名 (+ for 數字 block(s))", "沿著某街走（走幾個街區）"],
              ["Go straight (+ for 數字 block(s))", "直走（幾個街區）"],
              ["Cross the road／bridge", "過馬路／過橋"],
            ] },
            { t: "trap", v: "走幾個街區用 <b>for</b>：Go straight <b>for</b> two blocks. 一個街區 block，兩個以上 blocks。" },
          ],
        },
        {
          h: "(b) It's ～ 它在哪",
          body: [
            { t: "tiles", v: [
              { em: "↱", h: "on the corner of A Road and B Road", p: "在 A 路和 B 路的轉角" },
              { em: "👉", h: "on the right／on your right", p: "在右邊（依行進方向決定）" },
              { em: "↕️", h: "across from", p: "在…對面" },
              { em: "⚪⚫", h: "next to", p: "在…隔壁" },
              { em: "⚫⚪⚫", h: "between A and B", p: "在 A 和 B 之間" },
            ] },
            { t: "svg", v: DIR },
          ],
        },
        {
          h: "📝 考試會這樣問",
          body: [
            { t: "how", v: "在框框裡打一個英文字，按「對答案」。" },
            { t: "fill", id: "f5", q: "Go straight ___ two blocks.", ans: ["for"], hint: "走「幾個街區」前面那個字", e: "Go straight for + 數字 block(s)。" },
            { t: "fill", id: "f6", q: "The park is ___ from the school.（在學校對面）", ans: ["across"], hint: "___ from＝在…對面", e: "across from＝在…對面。" },
            { t: "fill", id: "f7", q: "The bank is ___ to the post office.（在郵局隔壁）", ans: ["next"], hint: "___ to＝在…隔壁", e: "next to＝在…隔壁。" },
            { t: "fill", id: "f8", q: "How do I get ___ the train station?", ans: ["to"], hint: "get ___ 地方＝抵達", e: "get to＋地方＝抵達某地。" },
          ],
        },
      ],
    },
    {
      id: "s3",
      nav: "⛺ go + Ving",
      intro: "講義最後一段：「去從事某活動」用 go + Ving。要記兩個「永遠不變」。",
      cards: [
        {
          h: "go + Ving",
          body: [
            { t: "vs", v: [
              { h: "1. go + Ving", p: "go 會變（goes、went、going），Ving 永遠不變：go camping、went swimming" },
              { h: "2. go + 單數N + Ving", p: "名詞要用單數，Ving 永遠不變：go mountain climbing（不是 mountains）" },
            ] },
            { t: "p", v: "例：Peggy enjoys <b>going</b> camping.（enjoy 後面接 Ving，所以 go 變 going）" },
            { t: "trap", v: "go to camping ✗（不加 to）；go mountains climbing ✗（名詞用單數）。" },
          ],
        },
        {
          h: "📝 考試會這樣問",
          body: [
            { t: "how", v: "在框框裡打一個英文字，按「對答案」。" },
            { t: "fill", id: "f9", q: "We went ___ last weekend.（fish）", ans: ["fishing"], hint: "go + Ving，Ving 不變", e: "went fishing：go 變過去式 went，fishing 不變。" },
            { t: "fill", id: "f10", q: "Peggy enjoys ___ camping.（go）", ans: ["going"], hint: "enjoy 後面接 Ving", e: "enjoy + Ving → going camping。" },
          ],
        },
      ],
    },
  ],
  flash: [
    ["by bus", "搭公車（by 後面不加冠詞）", "en-US"],
    ["on foot", "走路", "en-US"],
    ["in a taxi", "搭計程車（小型車用 in）", "en-US"],
    ["on a train", "搭火車（大型車用 on）", "en-US"],
    ["take the MRT", "搭捷運（MRT 前加 the）", "en-US"],
    ["take — took", "搭乘", "en-US"],
    ["drive — drove", "駕駛（車）；drive 人 to 地方＝開車載某人去", "en-US"],
    ["ride — rode", "騎", "en-US"],
    ["fly — flew", "駕駛飛機；搭飛機前往", "en-US"],
    ["get to", "抵達", "en-US"],
    ["Go along Main Street", "沿著 Main Street 走", "en-US"],
    ["Go straight for two blocks", "直走兩個街區", "en-US"],
    ["Cross the bridge", "過橋", "en-US"],
    ["on the corner of A Road and B Road", "在 A 路和 B 路的轉角", "en-US"],
    ["across from", "在…對面", "en-US"],
    ["next to", "在…隔壁", "en-US"],
    ["between A and B", "在 A 和 B 之間", "en-US"],
    ["on your right", "在你的右邊（依行進方向）", "en-US"],
    ["go mountain climbing", "去爬山（名詞單數）", "en-US"],
    ["enjoy going camping", "喜歡去露營（enjoy + Ving）", "en-US"],
  ],
  order: [
    { t: "排出問句", items: ["How", "does", "Jay", "go", "to", "school?"] },
    { t: "排出指路句", items: ["Go", "along", "Main Street", "for", "two", "blocks."] },
  ],
  quiz: [
    // ── 看懂（9）
    { tag: "看懂", s: "How ___ you go to school?", o: ["does", "do", "did", "are"], a: 1, e: "現在式、主詞 you → do。" },
    { tag: "看懂", s: "「我走路去學校。」I go to school ___.", o: ["by foot", "with foot", "by feet", "on foot"], a: 3, e: "走路固定說 on foot，不說 by foot。" },
    { tag: "看懂", s: "I go to the park ___ bus.", o: ["by", "in", "at", "with"], a: 0, e: "bus 前面沒有 a／the → by bus。" },
    { tag: "看懂", s: "「在紅綠燈右轉。」英文是：", o: ["Turn left at the traffic lights.", "Go straight at the traffic lights.", "Turn right at the traffic lights.", "Cross the traffic lights."], a: 2, e: "右轉 turn right，在某地點用 at。" },
    { tag: "看懂", s: "across from 的意思是：", o: ["在…對面", "在…隔壁", "在…之間", "在…轉角"], a: 0, e: "across from＝對面；next to＝隔壁；between＝之間。" },
    { tag: "看懂", s: "「去露營」英文是：", o: ["go camp", "go to camping", "going camp", "go camping"], a: 3, e: "go + Ving，不加 to → go camping。" },
    { tag: "看懂", s: "How do I get to the zoo? 裡的 get to 是什麼意思？", o: ["離開", "抵達", "拿到", "坐下"], a: 1, e: "get to＋地方＝抵達。" },
    { tag: "看懂", s: "The bank is ___ the school and the park.", o: ["next", "across", "between", "on"], a: 2, e: "between A and B＝在 A 和 B 之間。" },
    { tag: "看懂", s: "ride 的過去式是：", o: ["rided", "rode", "ridden", "rid"], a: 1, e: "ride — rode（講義表格）。" },
    // ── 課本（12）
    { tag: "課本", s: "How ___ your father go to work yesterday?", o: ["do", "does", "did", "is"], a: 2, e: "yesterday 是過去式 → did。" },
    { tag: "課本", s: "How ___ Amy go to school every day?", o: ["do", "does", "did", "is"], a: 1, e: "every day 現在式，Amy 第三人稱單數 → does。" },
    { tag: "課本", s: "She goes to the mall ___ her car.", o: ["in", "by", "on", "at"], a: 0, e: "有所有格 her 就不能用 by；car 是小型車 → in her car。" },
    { tag: "課本", s: "We go to Kaohsiung ___ the train.", o: ["by", "in", "at", "on"], a: 3, e: "有 the 不能用 by；train 是大型車 → on the train。" },
    { tag: "課本", s: "下列哪一句是<b>錯</b>的？", o: ["I go to school by bike.", "I go to school on my bike.", "I go to school by my bike.", "I ride my bike to school."], a: 2, e: "by 後面不能加所有格 my → by bike 或 on my bike。" },
    { tag: "課本", s: "Tom ___ a taxi to the hotel last night.", o: ["takes", "took", "take", "taking"], a: 1, e: "last night 過去式；take — took。" },
    { tag: "課本", s: "「媽媽每天早上開車載我去學校。」My mom ___ me to school every morning.", o: ["goes", "arrives", "drives", "comes"], a: 2, e: "drive 人 to 地方＝開車載某人去；主詞第三人稱單數 → drives。" },
    { tag: "課本", s: "Go along Main Street ___ two blocks.", o: ["in", "to", "at", "for"], a: 3, e: "走幾個街區用 for：for two blocks。" },
    { tag: "課本", s: "「右轉進 Park Road。」Turn right ___ Park Road.", o: ["on", "in", "to", "of"], a: 0, e: "Turn right／left on + 街道名。" },
    { tag: "課本", s: "The bookstore is ___ the corner of Lin Road and Sun Road.", o: ["in", "to", "on", "from"], a: 2, e: "It's on the corner of A Road and B Road＝在轉角。" },
    { tag: "課本", s: "Peggy enjoys ___ hiking.", o: ["going", "go", "goes", "went"], a: 0, e: "enjoy 後面接 Ving → going hiking。" },
    { tag: "課本", s: "Last Sunday we ___ mountain climbing.", o: ["go", "goes", "going", "went"], a: 3, e: "Last Sunday 過去式，go 要變 went；climbing 不變。" },
    // ── 段考挑戰（9）
    { tag: "段考挑戰", s: "下列哪一個寫法正確？", o: ["go mountains climbing", "go mountain climb", "go mountain climbing", "go to mountain climbing"], a: 2, e: "go + 單數N + Ving：名詞單數、Ving 不變、不加 to。" },
    { tag: "段考挑戰", s: "He goes to school by the bus. 這句哪裡要改？", o: ["goes 改成 go", "by the bus 改成 by bus", "to school 改成 to the school", "He 改成 His"], a: 1, e: "by 後面不加 the → by bus（也可以改成 on the bus）。" },
    { tag: "段考挑戰", s: "Jay goes to school by bike every morning.＝Jay ___ to school every morning.", o: ["rides bike", "takes a bike go", "goes a bike", "rides a bike"], a: 3, e: "動詞表達法：ride a bike to 地方；a 不能省，也不加 go。" },
    { tag: "段考挑戰", s: "I went to Japan by plane last year.＝I ___ to Japan last year.", o: ["flew", "flied", "drove", "sailed"], a: 0, e: "fly to 地方＝搭飛機前往；fly 的過去式是 flew。" },
    { tag: "段考挑戰", s: "下列哪一句正確？", o: ["She takes the MRT go to work.", "She takes MRT to work.", "She by the MRT to work.", "She takes the MRT to work."], a: 3, e: "take the MRT to 地方：MRT 前要 the，後面不加 go。" },
    mapQ("Where is the Park?", ["It's on your left.", "It's on your right.", "It's next to the Library.", "It's between the Bank and the Café."], 1, "往東走時，Main Street 南邊（地圖下方）在你的右手邊，所以公園 on your right。"),
    mapQ("The Hospital is ___ the Library.", ["next to", "between", "across from", "on the corner of"], 2, "Hospital 在 Main Street 南邊、Library 在北邊，隔著馬路 → across from。"),
    mapQ("The Café is between ___.", ["the Park and the Library", "the Hotel and the Museum", "the Bank and the Park", "the Bank and the Shop"], 3, "Café 左邊是 Bank、右邊是 Shop → between the Bank and the Shop。"),
    mapQ("A：Excuse me. How do I get to the Hotel?　B：___", [
      "Go along Main Street for two blocks. It's on the corner of Main Street and Lake Road, on your left.",
      "Go along Main Street for two blocks. It's on your right, across from the Library.",
      "Turn left on Park Road. It's next to the Library.",
      "Cross the bridge. It's between the Bank and the Shop.",
    ], 0, "沿 Main Street 走過兩個街區到 Lake Road，Hotel 在 Main Street 和 Lake Road 的轉角；往東走時北邊（上方）是左手邊 → on your left。"),
  ],
  sources: [{ t: "依大女兒的英文手寫講義（詢問交通工具、問路及指示方向）出題，題目皆為自編", u: "" }],
};
