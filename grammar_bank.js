// ===========================================================================
// grammar_bank.js — 「圖書館」大單元的參考內容 + 代名詞變化練習模組的題庫
// v4.20.0(改動G+H)新增。刻意獨立成自己的檔案(跟 word_bank.js/theme_bank.js
// 同一種模式):純資料、沒有邏輯，之後要調整文法說明文字、增減動詞，不需要碰
// app.js,也不需要重新 esbuild。
//
// 這份資料同時餵給兩個功能：
//   1. 圖書館畫面裡的靜態參考表(字母表/發音規則/代名詞/所有格/反身代名詞)
//   2. 「代名詞變化練習」三層練習模組的題目來源(CONJUGATION_VERBS 等)
// 兩邊共用同一份 paradigm 資料，是刻意的設計——避免同樣的「yo/tú/él...」
// 這組資料在兩個地方各存一份，以後改動需要兩邊同步、容易漏改。
// ===========================================================================

const SPANISH_ALPHABET = [
  { letter: "A", name: "a", tip: "類似注音「ㄚ」" },
  { letter: "B", name: "be", tip: "類似中文「波」，比英文 b 輕" },
  { letter: "C", name: "ce", tip: "西班牙本土咬舌唸「th」，拉美/南部唸「思」；接 a/o/u 唸「克」" },
  // v4.21.0(改動I): 補上原本漏掉的 CH、LL——這兩個是西文傳統字母表裡
  // 「字母(大寫)」欄位就有的獨立字母(西文共 29 個字母)，原本的
  // SPANISH_ALPHABET 只有 27 筆、跳過了這兩個。
  { letter: "CH", name: "che", tip: "類似注音「ㄑ」的半氣半音" },
  { letter: "D", name: "de", tip: "類似「德」；字尾時發輕音甚至不發音" },
  { letter: "E", name: "e", tip: "類似注音「ㄝ」" },
  { letter: "F", name: "efe", tip: "跟英文 f 一樣" },
  { letter: "G", name: "ge", tip: "接 e/i 唸喉音「喝」，接 a/o/u 唸「哥」" },
  { letter: "H", name: "hache", tip: "永遠不發音" },
  { letter: "I", name: "i", tip: "類似注音「一」" },
  { letter: "J", name: "jota", tip: "永遠唸喉音「喝」，舌根出力、有振動感" },
  { letter: "K", name: "ka", tip: "跟英文 k 一樣(外來字才用)" },
  { letter: "L", name: "ele", tip: "跟英文 l 一樣" },
  { letter: "LL", name: "elle", tip: "多數地區發音同 y，類似「耶」(受 Yeísmo 現象影響)" },
  { letter: "M", name: "eme", tip: "跟英文 m 一樣" },
  { letter: "N", name: "ene", tip: "跟英文 n 一樣" },
  { letter: "Ñ", name: "eñe", tip: "鼻音，類似「妞」，比 N 鼻音重" },
  { letter: "O", name: "o", tip: "類似注音「ㄛ」" },
  { letter: "P", name: "pe", tip: "類似「波」，比英文 p 輕" },
  { letter: "Q", name: "cu", tip: "只跟 ue/ui 連用，u 不發音，唸「克」" },
  { letter: "R", name: "erre", tip: "字中單一r輕彈舌，字首或rr要打舌顫音" },
  { letter: "S", name: "ese", tip: "跟英文 s 一樣" },
  { letter: "T", name: "te", tip: "類似「特」，比英文 t 輕、不送氣" },
  { letter: "U", name: "u", tip: "類似注音「ㄨ」" },
  { letter: "V", name: "uve", tip: "多數地區唸法跟 B 很接近，不咬唇齒" },
  { letter: "W", name: "uve doble", tip: "外來字才用" },
  { letter: "X", name: "equis", tip: "跟英文 x 一樣" },
  { letter: "Y", name: "ye / i griega", tip: "單獨當「和」用時唸類似「衣」；當子音時發音接近 ll" },
  { letter: "Z", name: "zeta", tip: "西班牙本土唸 th，拉美唸「思」" },
];

// v4.21.0(改動I): 「子音規則」——比 PRONUNCIATION_RULES 更詳細、逐字母的
// 子音發音規則表，取材自課本「子音」章節(共17條，B到R)。跟 PRONUNCIATION_
// RULES 的差異：PRONUNCIATION_RULES 是挑重點、給初學者的精簡版；這份是
// 逐字母查閱用的完整參考表，兩者內容有重疊但用途不同，故意分開放。
const CONSONANT_RULES = [
  { letter: "B", body: "屬於雙唇音，依其在單字中所在的位置，會有發音上的些微差異。" },
  {
    letter: "C",
    body: "依其所接續之字母，有不同的發音。ca、co、cu 以及 c+其他子音時唸 [ka]；ce、ci 唸 [ce]，但因地區不同而有差異——西班牙南部、中南美洲習慣發 yes 的 [s]。",
  },
  { letter: "CH", body: "類似注音「ㄑ」的半氣半音。" },
  {
    letter: "D",
    body: "依其在單字中的位置而有不同的發音。位於字尾時，發音與 thank you 的 [θ] 以及西文 c+e、i 時的 c 相同。舌尖微突於上下牙齒間，發音時牙齒輕咬，僅將氣送出而不發音。由於此時的 [d] 為氣音，所以在口語化的會話中，甚至不發音。",
  },
  { letter: "F", body: "發音與英文 for 的 [f] 相同。" },
  {
    letter: "G",
    body: "依其所接續之字母，有不同的發音。在 a、o、u 以及其他子音前：與英文 go [g] 相同。g+ue、g+ui 時：u 不發音，g 的發音同上；但若為 güe、güi，則 ü 要發音(這種字在西文中較為少見)。在 e、i 之前：[ge]，由舌頭後方施力發音，感覺有口水跟隨舌頭後方振動。",
  },
  { letter: "H", body: "在西文中完全不發音。" },
  { letter: "J", body: "類似英文 hi 的 [h]。由舌頭後方施力，發音時感覺有口水跟隨舌頭後方振動。" },
  {
    letter: "K",
    body: "與英文 key 的 [k] 相同但去除氣音，意即與西文「c+a、o、u、其他子音」時的 c 相同。K 屬於外來字母，因此在西文單字中並不常見，以外來字為主。",
  },
  { letter: "L", body: "類似注音 [ㄌ]。當 l 出現在字中或字尾時，把頂在上牙齦的舌尖停頓一會兒，以加強此發音。" },
  {
    letter: "LL",
    body: "代表西文獨特之處的字母之一，其發音也隨著地區的不同而有所差異。主要發音與英文的 [y] 相似。在現代西語中，ll 與 y 在絕大多數地區發音完全相同(受 Yeísmo 語言現象影響)；在南美洲的阿根廷與烏拉圭等地，ll 會發成類似英文 sh 的音。",
  },
  { letter: "M", body: "發音與英文 man 的 [m] 相同。" },
  { letter: "N", body: "發音與英文 no 的 [n] 相同。當 n 在字中時，發音類似英文 sing 的 [ŋ]。" },
  { letter: "Ñ", body: "也是特別的西文字母之一。發音類似西文 [ni]。Ñ 的鼻音比 N 還重。" },
  { letter: "P", body: "類似注音 [ㄅ]。" },
  { letter: "Q", body: "在西文中只接 ue、ui，u 不發音。q 與 c+a、o、u 以及 c+其他子音時發音相同。" },
  {
    letter: "R",
    body: "依其在單字中位置不同而有不同的發音。在字首、rr 以及在 l、n、s 之後：發打舌音，舌尖輕頂上牙齦，發音時吐氣使舌尖連續振動，初學者可含口水、將頭仰上練習。其他情況：r 發捲舌音，舌頭捲起，發音時舌尖輕碰上顎後彈回，自然發音即可，跟打舌的 r 比較起來，這時的 r 發音較短。",
  },
];

const PRONUNCIATION_RULES = [
  {
    title: "母音只有一個唸法",
    body: "a / e / i / o / u 每個母音永遠固定唸同一個音，不會像英文一樣隨單字改變，是西文相對好上手的地方。",
    examples: ["casa", "mesa", "libro"],
  },
  {
    title: "h 永遠不發音",
    body: "看到 h 直接跳過就好，完全不發音。",
    examples: ["hola", "hermano", "hasta"],
  },
  {
    title: "ll 的發音",
    body: "唸法接近中文「壓/呀」，不同地區口音會有差異，但都不是英文的 L 音。",
    examples: ["llamar", "llover", "pollo"],
  },
  {
    title: "ñ 是獨立的一個字母",
    body: "上面的波浪符號不能省略，唸鼻音，類似「妞」，跟 n 是完全不同的音。",
    examples: ["niño", "español", "mañana"],
  },
  {
    title: "c 的兩種唸法",
    body: "後面接 e 或 i 時唸類似「思」；接 a、o、u 時唸「克」。",
    examples: ["cielo(思)", "cinco(思)", "casa(克)"],
  },
  {
    title: "g 的兩種唸法",
    body: "後面接 e 或 i 時唸喉音「喝」；接 a、o、u 時唸「哥」。",
    examples: ["general(喝)", "gimnasio(喝)", "gato(哥)"],
  },
  {
    title: "j 永遠是喉音",
    body: "不管接什麼母音都唸喉音「喝」，比英文的 h 更用力。",
    examples: ["jugar", "trabajo", "jamón"],
  },
  {
    title: "qu 的 u 不發音",
    body: "qu 只跟 e、i 連用，整組唸「克」，u 是啞音。",
    examples: ["qué", "quién", "aquí"],
  },
  {
    title: "r 的單顫音 vs 雙顫音",
    body: "字中間單一個 r 是輕輕彈舌一次；字首的 r，或連續兩個 rr，要打舌顫音（連續彈舌）。",
    examples: ["pero(輕彈)", "perro(顫音)", "rojo(顫音)"],
  },
  {
    title: "重音規則",
    body: "以母音、n 或 s 結尾的字，重音在倒數第二音節；以其他子音結尾的字，重音在最後一個音節；只要單字上面有標重音符號(´)，一律以標示的位置為準，例外優先。",
    examples: ["casa(倒數第二)", "hotel(最後)", "café(依標示)"],
  },
];

// v4.21.0(改動J): 「母音與雙三母音」——強弱母音組合、三母音結構、以及
// 「雙母音看起來像但其實要拆開(Hiato)」的例外情況，取材自課本「雙母音／
// 三母音」章節。
const DIPHTHONG_RULES = [
  {
    title: "強母音與弱母音",
    body: "a、e、o 是強母音，i、u 是弱母音。強弱之分不影響發音，只影響重音規則的應用。強母音+弱母音、或弱母音+強母音，可以組成 12 種雙母音。",
    examples: ["ai / ia", "ei / ie", "oi / io", "au / ua", "eu / ue", "ou / uo"],
  },
  {
    title: "弱母音+弱母音",
    body: "兩個弱母音(i、u)相鄰時，一樣算雙母音，共有 2 種組合。",
    examples: ["iu", "ui"],
  },
  {
    title: "三母音",
    body: "由「弱母音+強母音+弱母音」組成，發音時必須一氣呵成，重音落在中間的強母音上。三母音在西文中並不常用，多半見於動詞變化第二人稱複數(vosotros)。這幾種組合出現在字尾時，uai 一律變成 uay 的形式，uei 一律變成 uey 的形式。",
    examples: ["iai", "iei", "uai / uay", "uei / uey"],
  },
  {
    title: "雙母音、三母音同一音節，不分開",
    body: "劃分音節時，雙母音或三母音視為同一個音節，不能拆開。",
    examples: ["ai-re(空氣)", "ciu-dad(城市)", "U-ru-guay(烏拉圭)"],
  },
  {
    title: "例外：Hiato，要拆成不同音節",
    body: "當兩個母音都是強母音，或是「強母音+弱母音」但重音落在弱母音上時，這種組合不算雙母音、叫做 Hiato，劃分音節時要拆開。",
    examples: ["i-de-a(主意)", "dí-a(日子；白天)"],
  },
];

// v4.21.0(改動J): 「音節劃分」——5 種切分規則 + 例外，取材自課本「音節」
// 章節。音節是西語發音的基本單位，這份表是查閱用的完整規則，練習單字
// 直接放進 examples。
const SYLLABLE_RULES = [
  {
    title: "子音+母音(最基本規則)",
    body: "每個音節都會有一個母音或一組雙母音。ch、ll、rr 雖然是由兩個字母組成，但發音上仍是一個字音，劃分音節時不拆開。",
    examples: ["pi-so(屋；樓)", "mú-si-ca(音樂)", "co-che(車子)", "si-lla(椅子)"],
  },
  {
    title: "母音+子音+母音",
    body: "子音通常與接續之母音構成一音節：單一子音介於兩個母音之間時，跟後面的母音一起構成一個音節。",
    examples: ["u-so(使用)", "o-lla(鍋子)", "i-ló-gi-co(不合邏輯的)"],
  },
  {
    title: "母音+子音+子音+母音",
    body: "當兩個子音介於母音間，第一個子音與前接母音為一音節，後面的子音與另一個母音為一音節。",
    examples: ["cul-tu-ra(文化)", "mar-tes(星期二)", "res-pi-ro(呼吸)"],
  },
  {
    title: "例外：第二個子音是 l 或 r",
    body: "但當第二個子音為 l 或 r 時，這兩個子音要與後接母音構成一個音節，不拆開。",
    examples: ["co-bro(收款)", "pú-bli-co(公共的)", "a-tre-vi-do(大膽的)"],
  },
  {
    title: "三個子音介於母音之間",
    body: "前兩個子音與前接母音為一音節，最後一個子音則與後接母音為一音節。",
    examples: ["ins-ti-tu-to(學院)", "ins-tin-to(本能)", "ins-ta-la-ción(設施)"],
  },
  {
    title: "例外：最後一個子音是 l 或 r",
    body: "當最後一個子音為 l 或 r 時，後面兩個子音要與後接母音一起構成一個音節。",
    examples: ["som-bre-ro(帽子)", "con-flic-to(衝突)", "sor-pre-sa(驚喜)"],
  },
  {
    title: "四個子音介於母音之間",
    body: "前兩個子音與前接母音為一音節，後兩個子音與後接母音為一音節。",
    examples: ["ins-truc-ción(指導)"],
  },
];

// v4.21.0(改動J): 「語調與連音」——音節等時性、3 種連音規則、標點符號
// 語氣升降，取材自課本「語調」章節。
const INTONATION_RULES = [
  {
    title: "音節等時性",
    body: "西語是音節語言，念的不是字、是音節，會有連音。每個音節唸起來輕重差不多、時間幾乎一樣長；多於一個音節的字都有一個重音，這個重音不會拖長音，也不會改變其他音節的節拍。",
    examples: [],
  },
  {
    title: "連音①：子音+母音+子音",
    body: "字跟字中間不會停頓。前一個字字尾的子音，會跟下一個字開頭的母音連在一起唸。",
    examples: ["Mis amigos → Mi-sa-mi-gos", "López Obrador → Ló-pe-zo-ra-dor"],
  },
  {
    title: "連音②：母音+母音",
    body: "前一個字字尾的母音跟下一個字開頭的母音相鄰時：如果是「弱母音+強母音」會連成雙母音(算同一個音節)；如果是「強母音+強母音」則算 Hiato(仍是兩個音節)。",
    examples: ["Mi amigo → Mia-mi-go(ia 為雙母音，同一音節)", "Haga el favor → Ha-gael-fa-vor(ae 為 Hiato，仍是兩個音節)"],
  },
  {
    title: "連音③：兩個相同的母音",
    body: "前一個字字尾跟下一個字開頭是同一個母音時，會合併成一個音節唸。",
    examples: ["Es casi imposible → Es-ca-sim-po-si-ble"],
  },
  {
    title: "疑問句：語氣上揚",
    body: "看到問號，句子的語氣從開始唸到最後一定要往上揚。",
    examples: ["¿Te gusta la paella?(你喜歡海鮮飯嗎？)"],
  },
  {
    title: "肯定句：先升、持平、再降",
    body: "肯定句的音調變化，從一開始唸到最後一定是：開始緩緩上升，中間持平，後面下降。",
    examples: ["A ti te gusta la paella.(你喜歡海鮮飯。)"],
  },
  {
    title: "驚嘆句：起伏感特別重",
    body: "在有驚嘆號的句子裡，說話的上下起伏感會特別明顯。",
    examples: ["¡Cómo es posible que no te guste la paella!(你怎麼可能不喜歡海鮮飯！)"],
  },
];

// 人稱代名詞——與 SINGLE_STAGE_THEMES 的 "pronombres" 主題單字不同，這裡是文法
// 角色的參考表(主格/所有格/反身/間接受語一次對照)，不是單字卡。
const SUBJECT_PRONOUNS = [
  { key: "yo", es: "yo", zh: "我" },
  { key: "tu", es: "tú", zh: "你 / 妳" },
  { key: "el", es: "él / ella / usted", zh: "他 / 她 / 您" },
  { key: "nosotros", es: "nosotros / nosotras", zh: "我們" },
  { key: "vosotros", es: "vosotros / vosotras", zh: "你們（西班牙用法，拉美多半改用 ustedes）" },
  { key: "ellos", es: "ellos / ellas / ustedes", zh: "他們 / 她們 / 您們" },
];

// 所有格(前位、非重讀短形式)——每個人稱只列基本(陽性單數)形式，方便對照與
// 練習；完整陰陽性/單複數變化(nuestro/nuestra/nuestros/nuestras...)先不在
// 這個參考表跟練習題庫裡展開，避免一次塞太多組合，之後有需要可以再擴充。
const POSSESSIVE_ADJECTIVES = [
  { key: "yo", pronoun: "yo", base: "mi", note: "mi / mis" },
  { key: "tu", pronoun: "tú", base: "tu", note: "tu / tus" },
  { key: "el", pronoun: "él/ella/usted", base: "su", note: "su / sus" },
  { key: "nosotros", pronoun: "nosotros", base: "nuestro", note: "nuestro/a/os/as" },
  { key: "vosotros", pronoun: "vosotros", base: "vuestro", note: "vuestro/a/os/as" },
  { key: "ellos", pronoun: "ellos/ellas/ustedes", base: "su", note: "su / sus" },
];

const REFLEXIVE_PRONOUNS = [
  { key: "yo", pronoun: "yo", reflexive: "me" },
  { key: "tu", pronoun: "tú", reflexive: "te" },
  { key: "el", pronoun: "él/ella/usted", reflexive: "se" },
  { key: "nosotros", pronoun: "nosotros", reflexive: "nos" },
  { key: "vosotros", pronoun: "vosotros", reflexive: "os" },
  { key: "ellos", pronoun: "ellos/ellas/ustedes", reflexive: "se" },
];

const INDIRECT_OBJECT_PRONOUNS = [
  { key: "yo", pronoun: "yo", io: "me" },
  { key: "tu", pronoun: "tú", io: "te" },
  { key: "el", pronoun: "él/ella/usted", io: "le" },
  { key: "nosotros", pronoun: "nosotros", io: "nos" },
  { key: "vosotros", pronoun: "vosotros", io: "os" },
  { key: "ellos", pronoun: "ellos/ellas/ustedes", io: "les" },
];

const QUESTION_WORDS = [
  { es: "qué", zh: "什麼" },
  { es: "quién / quiénes", zh: "誰" },
  { es: "dónde", zh: "哪裡" },
  { es: "cuándo", zh: "何時" },
  { es: "cómo", zh: "如何" },
  { es: "cuál / cuáles", zh: "哪一個" },
  { es: "cuánto/a/os/as", zh: "多少" },
  { es: "por qué", zh: "為什麼" },
];

// 疑問詞情境練習(H2 第三層用)：中文情境句 + 正確疑問詞(對應 QUESTION_WORDS
// 的 es 值，判分時取空白前唯一單字比對，例如 "por qué" 直接整串比對)。
const QUESTION_WORD_PRACTICE = [
  { zh: "你在做___？（問事情）", answer: "qué" },
  { zh: "___是那個戴眼鏡的人？（問身分）", answer: "quién" },
  { zh: "你家在___？", answer: "dónde" },
  { zh: "___要出發？（問時間）", answer: "cuándo" },
  { zh: "你___稱呼你的老師？（問方式）", answer: "cómo" },
  { zh: "這兩件裡你要___一件？", answer: "cuál" },
  { zh: "這個___錢？", answer: "cuánto" },
  { zh: "你___要學西班牙文？（問原因）", answer: "por qué" },
];

// H2 練習模組用的動詞資料庫——現在式(presente de indicativo)。刻意只收錄
// 現在式，不含過去式/未來式等其他時態，把第一版練習模組的範圍收在「主詞代
// 名詞 + 現在式變化」這個最基礎、最常用的組合上。常規 -ar/-er/-ir 各挑一個
// 當範例，其餘是最高頻的不規則動詞，加一個反身動詞(llamarse)搭配反身代名詞
// 一起練。forms 的 key 對應 SUBJECT_PRONOUNS 的 key。
const CONJUGATION_VERBS = [
  {
    es: "hablar", zh: "說、講", type: "規則 -ar 動詞",
    forms: { yo: "hablo", tu: "hablas", el: "habla", nosotros: "hablamos", vosotros: "habláis", ellos: "hablan" },
  },
  {
    es: "comer", zh: "吃", type: "規則 -er 動詞",
    forms: { yo: "como", tu: "comes", el: "come", nosotros: "comemos", vosotros: "coméis", ellos: "comen" },
  },
  {
    es: "vivir", zh: "住、生活", type: "規則 -ir 動詞",
    forms: { yo: "vivo", tu: "vives", el: "vive", nosotros: "vivimos", vosotros: "vivís", ellos: "viven" },
  },
  {
    es: "ser", zh: "是（本質、身分）", type: "不規則動詞",
    forms: { yo: "soy", tu: "eres", el: "es", nosotros: "somos", vosotros: "sois", ellos: "son" },
  },
  {
    es: "estar", zh: "是（狀態、位置）", type: "不規則動詞",
    forms: { yo: "estoy", tu: "estás", el: "está", nosotros: "estamos", vosotros: "estáis", ellos: "están" },
  },
  {
    es: "tener", zh: "擁有", type: "不規則動詞",
    forms: { yo: "tengo", tu: "tienes", el: "tiene", nosotros: "tenemos", vosotros: "tenéis", ellos: "tienen" },
  },
  {
    es: "ir", zh: "去", type: "不規則動詞",
    forms: { yo: "voy", tu: "vas", el: "va", nosotros: "vamos", vosotros: "vais", ellos: "van" },
  },
  {
    es: "hacer", zh: "做、製作", type: "不規則動詞",
    forms: { yo: "hago", tu: "haces", el: "hace", nosotros: "hacemos", vosotros: "hacéis", ellos: "hacen" },
  },
  {
    es: "poder", zh: "能夠", type: "不規則動詞",
    forms: { yo: "puedo", tu: "puedes", el: "puede", nosotros: "podemos", vosotros: "podéis", ellos: "pueden" },
  },
  {
    es: "querer", zh: "想要", type: "不規則動詞",
    forms: { yo: "quiero", tu: "quieres", el: "quiere", nosotros: "queremos", vosotros: "queréis", ellos: "quieren" },
  },
  {
    es: "decir", zh: "說（陳述）", type: "不規則動詞",
    forms: { yo: "digo", tu: "dices", el: "dice", nosotros: "decimos", vosotros: "decís", ellos: "dicen" },
  },
  {
    es: "llamarse", zh: "名叫（反身動詞）", type: "反身動詞",
    forms: { yo: "me llamo", tu: "te llamas", el: "se llama", nosotros: "nos llamamos", vosotros: "os llamáis", ellos: "se llaman" },
  },
];

// ===========================================================================
// v4.23.0: 圖書館「文法規則」卡片(第三排 pill)。四組都用跟 PRONUNCIATION_RULES
// 一樣的 { title, body, examples } 格式，由 app.js 裡同一個通用渲染函式顯示——
// 之後要加新的文法卡，只要在這裡新增一個陣列 + 在 LIBRARY_TOPICS 加一行設定。
// ===========================================================================

const GRAMMAR_SER_ESTAR = [
  {
    title: "口訣：ser 是「是什麼」，estar 是「怎麼樣、在哪裡」",
    body: "ser 描述本質、不太會變的事；estar 描述當下的狀態、會變的事，以及位置。",
    examples: ["Soy profesora.(我是老師)", "Estoy cansada.(我現在很累)"],
  },
  {
    title: "用 ser 的情況",
    body: "身分、職業、國籍、個性、外貌、材質、所有權、日期、星期、時間。",
    examples: ["Soy taiwanesa.", "Hoy es lunes.", "Son las siete y media.", "Esos son mis libros."],
  },
  {
    title: "用 estar 的情況",
    body: "情緒、身體狀況、位置、進行中的動作(estar + -ando/-iendo)、動作完成後的狀態(estar + 過去分詞)。",
    examples: ["Estoy contenta.", "Mi hermano está enfermo.", "Luis está haciendo los deberes.", "Los niños están sentados."],
  },
  {
    title: "易錯①：位置一律用 estar，就算永遠不會動",
    body: "城市、國家、建築物的位置都用 estar。但「是首都」是身分，用 ser。",
    examples: ["Lima está en Perú.", "Lima es la capital de Perú.", "El hotel está en la plaza."],
  },
  {
    title: "易錯②：說時間用 son，只有一點用 es",
    body: "時間後面的數字是複數，所以動詞跟著用複數 son；一點(la una)才用單數 es。",
    examples: ["Son las once y media.", "Es la una."],
  },
  {
    title: "易錯③：同一個形容詞，ser / estar 意思不同",
    body: "rico：es rico(有錢) / está rico(好吃)。bueno：es bueno(品質好、人好) / está bueno(好吃)。guapo：es guapa(本來就漂亮) / está guapa(今天特別漂亮)。listo：es listo(聰明) / está listo(準備好了)。aburrido：es aburrido(很無聊的人或事) / está aburrido(感到無聊)。",
    examples: ["Felipe es rico.", "La paella está rica."],
  },
  {
    title: "變化表",
    body: "ser：soy, eres, es, somos, sois, son。estar：estoy, estás, está, estamos, estáis, están。",
    examples: [],
  },
];

const GRAMMAR_REFLEXIVE = [
  {
    title: "什麼是反身動詞",
    body: "做動作的人＝承受動作的人。原形結尾有 -se(lavarse、levantarse)，變位時把 -se 換成跟主詞對應的反身代名詞，放在動詞前面。",
    examples: ["lavar(洗東西) → lavarse(洗自己)"],
  },
  {
    title: "公式：反身代名詞 + 一般變位",
    body: "yo me / tú te / él・ella・usted se / nosotros nos / vosotros os / ellos・ustedes se。動詞本身照一般規則變位。",
    examples: ["me lavo", "te lavas", "se lava", "nos lavamos", "os laváis", "se lavan"],
  },
  {
    title: "變根動詞要特別記",
    body: "常用反身動詞裡有幾個是變根動詞，nosotros 和 vosotros 不變根。",
    examples: ["acostarse → me acuesto", "despertarse → me despierto", "vestirse → me visto", "sentarse → me siento", "divertirse → me divierto"],
  },
  {
    title: "身體部位用定冠詞，不用所有格",
    body: "反身代名詞已經說明是「自己的」，所以身體部位前面用 el/la/los/las。",
    examples: ["Me lavo las manos.(不說 mis manos)", "Se cepilla los dientes."],
  },
  {
    title: "原形和命令句：代名詞接在動詞後面",
    body: "跟原形動詞一起用時，代名詞可以接在原形後面；肯定命令句則一定接在後面。",
    examples: ["Voy a ducharme.", "¡Siéntate!", "¡Levántate ya!"],
  },
  {
    title: "加不加 se，意思不同",
    body: "沒有 se 是對別人或東西做；有 se 是對自己做。",
    examples: ["Lavo el coche.(洗車) / Me lavo.(洗澡)", "Acuesto al bebé.(哄寶寶睡) / Me acuesto.(我去睡)"],
  },
  {
    title: "小提醒：desayunar 不是反身動詞",
    body: "desayunar(吃早餐)、cenar(吃晚餐)、comer 一般不加 se。講義上的 nos desayunamos 不是標準說法，說 desayunamos 就好。",
    examples: ["Desayunamos a las ocho."],
  },
];

const GRAMMAR_PARTICIPLE = [
  {
    title: "動詞變形容詞：過去分詞",
    body: "-ar 動詞 → -ado；-er / -ir 動詞 → -ido。當形容詞用時，要跟名詞的陰陽性、單複數一致(-o / -a / -os / -as)。",
    examples: ["cansar → cansado", "ocupar → ocupado", "aburrir → aburrido", "La silla está ocupada.", "Estamos cansadas."],
  },
  {
    title: "動作 → 狀態：反身動詞 + estar",
    body: "反身動詞描述「做這個動作」，estar + 過去分詞描述「動作完成後的狀態」。",
    examples: ["Me siento.(我坐下) → Estoy sentada.(我坐著)", "Me visto. → Estoy vestido.", "Me acuesto. → Estoy acostado."],
  },
  {
    title: "情緒和身體狀態最常用",
    body: "這類形容詞大多搭配 estar，因為描述的是會變的狀態。",
    examples: ["Estoy preocupado.", "El perro está asustado.", "Estoy cansada.", "El profesor está concentrado."],
  },
  {
    title: "不規則的過去分詞",
    body: "少數常用動詞的過去分詞不照 -ado / -ido 規則，要另外記。",
    examples: ["abrir → abierto", "despertar → despierto(狀態)", "escribir → escrito", "hacer → hecho", "romper → roto", "ver → visto", "poner → puesto", "volver → vuelto", "decir → dicho", "morir → muerto"],
  },
];

const GRAMMAR_NATIONALITY = [
  {
    title: "兩種說法：來自哪裡 / 是哪國人",
    body: "ser de + 國名(來自)，或 ser + 國籍形容詞(是…人)。國籍、語言都用 ser，因為是身分。",
    examples: ["Soy de Taiwán.", "Soy taiwanesa."],
  },
  {
    title: "國名大寫，國籍和語言小寫",
    body: "這點跟英文不同：只有國名大寫，國籍形容詞和語言都小寫。",
    examples: ["España → español", "Japón → japonés"],
  },
  {
    title: "變化①：-o 結尾改 -a",
    body: "最常見的類型。",
    examples: ["mexicano / mexicana", "italiano / italiana", "chino / china"],
  },
  {
    title: "變化②：子音結尾加 -a，並拿掉重音符號",
    body: "-és、-án 結尾的字，陰性加 -a 之後重音位置自然落在倒數第二音節，所以不用再寫重音符號。複數也一樣拿掉：franceses、alemanes。",
    examples: ["francés / francesa", "alemán / alemana", "japonés / japonesa", "español / española"],
  },
  {
    title: "變化③：陰陽同形",
    body: "-e、-a、-í 結尾的國籍形容詞不分陰陽性，只改冠詞。",
    examples: ["canadiense", "estadounidense", "costarricense", "belga", "marroquí", "israelí"],
  },
  {
    title: "語言＝ el + 陽性形",
    body: "語言一律是陽性名詞，用陽性形加冠詞 el。注意國籍不等於語言：巴西說 portugués，墨西哥說 español。",
    examples: ["el español", "el chino", "el japonés", "Hablo inglés.(說某語言時常省略冠詞)"],
  },
  {
    title: "英國：三個層次",
    body: "Reino Unido(聯合王國)＝整個國家，國籍 británico/a。Gran Bretaña(大不列顛)＝英格蘭＋蘇格蘭＋威爾斯，不含北愛爾蘭，國籍也用 británico/a。Inglaterra 只是英格蘭，國籍 inglés/a。蘇格蘭人 escocés/a、威爾斯人 galés/a 不一定喜歡被叫 inglés。語言一律是 el inglés。",
    examples: ["Londres es la capital del Reino Unido.", "Soy escocés, no inglés."],
  },
  {
    title: "美國：用 estadounidense 最安全",
    body: "estadounidense 最正式、陰陽同形。americano/a 在西班牙很常用，但在拉丁美洲 América 指整個美洲，他們也是 americanos，所以可能聽起來把美洲據為己有。norteamericano/a 也常見，但技術上也包含加拿大和墨西哥。國名可寫 (los) Estados Unidos，縮寫 EE. UU.。",
    examples: ["Mi jefe es estadounidense."],
  },
];

// ===========================================================================
// v4.23.0: ser / estar 填空題庫(之後「ser/estar 12 選 1」題型使用)。
// 選項設計：ser 的 6 個變位 + estar 的 6 個變位，共 12 個按鈕，一次同時練
// 「該用哪個動詞」跟「主詞對應哪個變位」。每題答案唯一；刻意避開 ser/estar
// 都通的句子(例如 El café es/está bueno)。reason 是答對/答錯後顯示的解析。
// 題目來源：課堂講義 + 補充題(國籍、反身動作後的狀態等這次新增的內容)。
// ===========================================================================
const SER_ESTAR_PRACTICE = [
  { sentence: "Yo ___ profesora de español.", gloss: "我 ___ 老師 的 西班牙文", answer: "soy", zh: "我是西班牙文老師。", reason: "職業 → ser" },
  { sentence: "María ___ cansada hoy.", gloss: "人名 ___ 累的 今天", answer: "está", zh: "María 今天很累。", reason: "暫時的身體狀態 → estar" },
  { sentence: "Argelia ___ un país africano.", gloss: "阿爾及利亞 ___ 一個 國家 非洲的", answer: "es", zh: "阿爾及利亞是非洲國家。", reason: "身分、本質 → ser" },
  { sentence: "Nosotros ___ en clase.", gloss: "我們 ___ 在…裡 課堂", answer: "estamos", zh: "我們在上課。", reason: "位置 → estar" },
  { sentence: "Mi hermano ___ muy simpático.", gloss: "我的 哥哥 ___ 很 親切的", answer: "es", zh: "我哥哥人很好。", reason: "個性 → ser" },
  { sentence: "Hoy ___ lunes.", gloss: "今天 ___ 星期一", answer: "es", zh: "今天星期一。", reason: "星期、日期 → ser" },
  { sentence: "Los alumnos ___ contentos.", gloss: "這些 學生 ___ 開心的", answer: "están", zh: "學生們很開心。", reason: "情緒 → estar" },
  { sentence: "Madrid ___ la capital de España.", gloss: "馬德里 ___ 這個 首都 的 西班牙", answer: "es", zh: "馬德里是西班牙的首都。", reason: "「是首都」是身分 → ser" },
  { sentence: "El café ___ caliente.", gloss: "這杯 咖啡 ___ 熱的", answer: "está", zh: "咖啡是熱的。", reason: "會變的狀態(會變涼)→ estar" },
  { sentence: "Mis amigos ___ en casa.", gloss: "我的 朋友們 ___ 在…裡 家", answer: "están", zh: "我的朋友們在家。", reason: "位置 → estar" },
  { sentence: "El invierno ___ una estación del año.", gloss: "（冠詞） 冬天 ___ 一個 季節 的 一年", answer: "es", zh: "冬天是一年中的一個季節。", reason: "定義、本質 → ser" },
  { sentence: "Mi hermana ___ enferma hoy.", gloss: "我的 姊姊 ___ 生病的 今天", answer: "está", zh: "我姊姊今天生病了。", reason: "身體狀況 → estar" },
  { sentence: "La bicicleta roja ___ de mi amigo.", gloss: "這台 腳踏車 紅色的 ___ 屬於 我的 朋友", answer: "es", zh: "那台紅色腳踏車是我朋友的。", reason: "所有權 → ser" },
  { sentence: "Los platos ___ encima de la mesa.", gloss: "這些 盤子 ___ 在…上面*2 這張 桌子", answer: "están", zh: "盤子在桌上。", reason: "位置 → estar" },
  { sentence: "Mi cumpleaños ___ el 9 de junio.", gloss: "我的 生日 ___ 9日*2 的 六月", answer: "es", zh: "我的生日是六月九日。", reason: "日期 → ser" },
  { sentence: "Mi padre ___ haciendo la comida.", gloss: "我的 爸爸 ___ 做 這份 飯菜", answer: "está", zh: "我爸爸正在做飯。", reason: "進行中的動作(estar + -ando/-iendo)→ estar" },
  { sentence: "¿Todavía ___ las once y media?", gloss: "還 ___ 十一點*2 又 半？", answer: "son", zh: "還是十一點半嗎？", reason: "時間 → ser，而且要用複數 son" },
  { sentence: "¿Por qué ___ agachado tú?", gloss: "為什麼*2 ___ 彎著腰的 你？", answer: "estás", zh: "你為什麼彎著腰？", reason: "姿勢、動作後的狀態 → estar" },
  { sentence: "Tengo que madrugar porque ___ panadero.", gloss: "我必須*2 早起 因為 ___ 麵包師傅", answer: "soy", zh: "我得早起，因為我是麵包師傅。", reason: "職業 → ser" },
  { sentence: "Te lo agradezco, tú ___ muy amable.", gloss: "對你 這件事 我感謝 你 ___ 很 親切的", answer: "eres", zh: "謝謝你，你人真好。", reason: "個性 → ser" },
  { sentence: "Hoy ___ triste porque no puedo ir a la fiesta.", gloss: "今天 ___ 難過的 因為 不 我能 去 到 這場 派對", answer: "estoy", zh: "我今天很難過，因為不能去派對。", reason: "情緒 → estar" },
  { sentence: "San Valentín ___ el 14 de febrero.", gloss: "情人節*2 ___ 14日*2 的 二月", answer: "es", zh: "情人節是二月十四日。", reason: "日期 → ser" },
  { sentence: "Este queso ___ francés.", gloss: "這個 起司 ___ 法國的", answer: "es", zh: "這個起司是法國的。", reason: "來源、國籍 → ser" },
  { sentence: "Esta camiseta es muy bonita, pero hoy ___ sucia.", gloss: "這件 T恤 是 很 好看的 但是 今天 ___ 髒的", answer: "está", zh: "這件T恤很好看，但今天是髒的。", reason: "暫時的狀態 → estar" },
  { sentence: "Silvia y yo ___ tumbadas porque estamos muy cansadas.", gloss: "人名 和 我 ___ 躺著的 因為 我們處於 很 累的", answer: "estamos", zh: "Silvia 和我躺著，因為我們很累。", reason: "姿勢 → estar；Silvia y yo = nosotras" },
  { sentence: "¿Esas llaves no ___ tuyas?", gloss: "那些 鑰匙 不 ___ 你的？", answer: "son", zh: "那些鑰匙不是你的嗎？", reason: "所有權 → ser；主詞是 esas llaves(複數)" },
  { sentence: "¿A qué ___ jugando vosotros?", gloss: "什麼*2 ___ 玩 你們？", answer: "estáis", zh: "你們在玩什麼？", reason: "進行中的動作 → estar" },
  { sentence: "Mi hermano y yo ___ alemanes.", gloss: "我的 哥哥 和 我 ___ 德國人", answer: "somos", zh: "我哥哥和我是德國人。", reason: "國籍 → ser；mi hermano y yo = nosotros" },
  { sentence: "Vosotros ___ los más jóvenes.", gloss: "你們 ___ 這些 最 年輕的", answer: "sois", zh: "你們是最年輕的。", reason: "本質特徵 → ser" },
  { sentence: "La mesa ___ cuadrada.", gloss: "這張 桌子 ___ 方形的", answer: "es", zh: "桌子是方的。", reason: "形狀、外觀 → ser" },
  { sentence: "La mesa ___ limpia.", gloss: "這張 桌子 ___ 乾淨的", answer: "está", zh: "桌子是乾淨的。", reason: "會變的狀態 → estar" },
  { sentence: "Nosotros ___ en Italia.", gloss: "我們 ___ 在…裡 義大利", answer: "estamos", zh: "我們在義大利。", reason: "位置 → estar" },
  { sentence: "Nosotros ___ italianos.", gloss: "我們 ___ 義大利人", answer: "somos", zh: "我們是義大利人。", reason: "國籍 → ser" },
  { sentence: "Claudia ___ guapa.", gloss: "人名 ___ 漂亮的", answer: "es", zh: "Claudia 長得很漂亮。", reason: "外貌 → ser" },
  { sentence: "Claudia ___ resfriada.", gloss: "人名 ___ 感冒的", answer: "está", zh: "Claudia 感冒了。", reason: "身體狀況 → estar" },
  { sentence: "Felipe Castro ___ rico.", gloss: "人名*2 ___ 有錢的", answer: "es", zh: "Felipe Castro 很有錢。", reason: "ser rico = 有錢" },
  { sentence: "Felipe Castro ___ en California.", gloss: "人名*2 ___ 在…裡 加州", answer: "está", zh: "Felipe Castro 在加州。", reason: "位置 → estar" },
  { sentence: "Lima ___ en Perú.", gloss: "利馬 ___ 在…裡 秘魯", answer: "está", zh: "利馬在秘魯。", reason: "城市的位置也用 estar" },
  { sentence: "El profesor ___ delgado.", gloss: "這位 老師 ___ 瘦的", answer: "es", zh: "老師很瘦。", reason: "外貌 → ser" },
  { sentence: "El profesor ___ concentrado.", gloss: "這位 老師 ___ 專注的", answer: "está", zh: "老師很專注。", reason: "當下的狀態 → estar" },
  { sentence: "El hotel ___ en la plaza.", gloss: "這間 飯店 ___ 在…裡 這座 廣場", answer: "está", zh: "飯店在廣場上。", reason: "位置 → estar" },
  { sentence: "El hotel ___ muy elegante.", gloss: "這間 飯店 ___ 很 高雅的", answer: "es", zh: "這間飯店很高雅。", reason: "特徵 → ser" },
  { sentence: "El ejercicio ___ fácil.", gloss: "這個 練習 ___ 簡單的", answer: "es", zh: "這個練習很簡單。", reason: "特徵 → ser" },
  { sentence: "El ejercicio ___ en el libro.", gloss: "這個 練習 ___ 在…裡 這本 書", answer: "está", zh: "這個練習在書裡。", reason: "位置 → estar" },
  { sentence: "La silla ___ ocupada.", gloss: "這張 椅子 ___ 被占用的", answer: "está", zh: "椅子有人坐了。", reason: "暫時的狀態 → estar" },
  { sentence: "La silla ___ roja.", gloss: "這張 椅子 ___ 紅色的", answer: "es", zh: "椅子是紅色的。", reason: "顏色(本身的特徵)→ ser" },
  { sentence: "Ellos ___ alemanes.", gloss: "他們 ___ 德國人", answer: "son", zh: "他們是德國人。", reason: "國籍 → ser" },
  { sentence: "Ellos ___ en Alemania.", gloss: "他們 ___ 在…裡 德國", answer: "están", zh: "他們在德國。", reason: "位置 → estar" },
  { sentence: "Yo ___ preocupado.", gloss: "我 ___ 擔心的", answer: "estoy", zh: "我很擔心。", reason: "情緒 → estar" },
  { sentence: "Yo ___ rubio.", gloss: "我 ___ 金髮的", answer: "soy", zh: "我是金髮。", reason: "外貌 → ser" },
  { sentence: "Yo ___ de Taiwán.", gloss: "我 ___ 來自 台灣", answer: "soy", zh: "我來自台灣。", reason: "ser de = 來自哪裡(出身)" },
  { sentence: "Tú ___ japonesa, ¿verdad?", gloss: "妳 ___ 日本人 對吧？", answer: "eres", zh: "妳是日本人，對吧？", reason: "國籍 → ser" },
  { sentence: "Mi amiga ___ brasileña, pero vive en Lisboa.", gloss: "我的 朋友 ___ 巴西人 但是 她住 在…裡 里斯本", answer: "es", zh: "我朋友是巴西人，但住在里斯本。", reason: "國籍 → ser" },
  { sentence: "Ustedes ___ canadienses.", gloss: "您們 ___ 加拿大人", answer: "son", zh: "您們是加拿大人。", reason: "國籍 → ser；ustedes 用第三人稱複數" },
  { sentence: "Es tarde y los niños ya ___ acostados.", gloss: "是 晚的 而且 這些 孩子 已經 ___ 躺下的", answer: "están", zh: "很晚了，孩子們已經躺下睡了。", reason: "動作完成後的狀態(estar + 過去分詞)" },
  { sentence: "¿Tú ya ___ vestida? Nos vamos.", gloss: "妳 已經 ___ 穿好衣服的？ 我們 要走了", answer: "estás", zh: "妳穿好衣服了嗎？我們要走了。", reason: "動作完成後的狀態 → estar" },
  { sentence: "Son las dos de la mañana y yo todavía ___ despierta.", gloss: "是 兩點*2 的 這個 凌晨 而 我 還 ___ 醒著的", answer: "estoy", zh: "凌晨兩點了，我還醒著。", reason: "狀態 → estar(despierto 是不規則形)" },
  { sentence: "Esta paella ___ muy rica.", gloss: "這份 海鮮飯 ___ 很 好吃的", answer: "está", zh: "這份海鮮飯很好吃。", reason: "estar rico = 好吃(ser rico 是有錢)" },
  { sentence: "La tienda ___ cerrada los domingos.", gloss: "這家 商店 ___ 關門的 每個 星期天", answer: "está", zh: "這家店星期天關門。", reason: "開關狀態 → estar" },
  { sentence: "Vosotros ___ muy cansados después del viaje.", gloss: "你們 ___ 很 累的 在…之後 這趟 旅行", answer: "estáis", zh: "你們旅行後很累。", reason: "暫時的狀態 → estar" },
  { sentence: "Nosotras ___ hermanas gemelas.", gloss: "我們 ___ 姊妹 雙胞胎的", answer: "somos", zh: "我們是雙胞胎姊妹。", reason: "身分、關係 → ser" },
  { sentence: "Es la una y el museo ___ abierto.", gloss: "是 一點*2 而 這間 博物館 ___ 開著的", answer: "está", zh: "現在一點，博物館開著。", reason: "開關狀態 → estar" },
];

// v4.23.0: 代名詞變化練習新增的反身動詞(全部是講義上的常用字，含三個變根動詞)。
// 用 push 加進上面的 CONJUGATION_VERBS,這樣原本陣列裡的資料完全不用動。
CONJUGATION_VERBS.push(
  {
    es: "levantarse", zh: "起床（反身動詞）", type: "反身動詞",
    forms: { yo: "me levanto", tu: "te levantas", el: "se levanta", nosotros: "nos levantamos", vosotros: "os levantáis", ellos: "se levantan" },
  },
  {
    es: "ducharse", zh: "淋浴（反身動詞）", type: "反身動詞",
    forms: { yo: "me ducho", tu: "te duchas", el: "se ducha", nosotros: "nos duchamos", vosotros: "os ducháis", ellos: "se duchan" },
  },
  {
    es: "acostarse", zh: "上床睡覺（反身＋變根 o→ue）", type: "反身動詞",
    forms: { yo: "me acuesto", tu: "te acuestas", el: "se acuesta", nosotros: "nos acostamos", vosotros: "os acostáis", ellos: "se acuestan" },
  },
  {
    es: "vestirse", zh: "穿衣服（反身＋變根 e→i）", type: "反身動詞",
    forms: { yo: "me visto", tu: "te vistes", el: "se viste", nosotros: "nos vestimos", vosotros: "os vestís", ellos: "se visten" },
  },
  {
    es: "sentarse", zh: "坐下（反身＋變根 e→ie）", type: "反身動詞",
    forms: { yo: "me siento", tu: "te sientas", el: "se sienta", nosotros: "nos sentamos", vosotros: "os sentáis", ellos: "se sientan" },
  }
);

// ===========================================================================
// v4.25.0: 冠詞(Los artículos)——圖書館「文法規則」第三排的規則卡 + 冠詞練習題庫。
// 內容整理自課堂簡報〈西班牙文冠詞 Los artículos〉,原始來源：SoulTripAdventure
// 西班牙文冠詞指南(A1–A2) soultripadventure.com/zh/xibanyayu-yufa/a1-spanish-articles/
// ===========================================================================
const GRAMMAR_ARTICLES = [
  {
    title: "冠詞總整理：四種形式 + 中性 lo",
    body: "定冠詞 el / la / los / las(那個／那些)。不定冠詞 un / una / unos / unas(一個／一些)。中性冠詞 lo 不接名詞，用來表達抽象概念。零冠詞：特定句型中不加冠詞。",
    examples: ["el libro / la casa / los gatos / las mesas", "un libro / una casa / unos gatos / unas mesas"],
  },
  {
    title: "定冠詞：對方知道你在說哪一個",
    body: "現場可辨識、雙方都知道是哪個、泛指整個類別，或前文已經提過(第一次 un / una → 第二次 el / la)。gustar 句型裡被喜歡的東西也要加定冠詞。",
    examples: ["Abre la puerta, por favor.", "Los gatos son independientes.", "Compré un libro. El libro habla de Barcelona.", "Me gusta la paella."],
  },
  {
    title: "不定冠詞：第一次提到、尚未特定",
    body: "un / una 表示「一個、某個」；unos / unas 表示「一些、幾個」，加在數字前表示「大約」。hay(有)介紹新東西時搭配不定冠詞。",
    examples: ["Necesito un diccionario.", "Compré unas camisetas.", "Llegaré en unos 20 minutos.", "Hay un gato en el jardín."],
  },
  {
    title: "零冠詞：什麼時候可以不加",
    body: "ser + 職業／身份分類通常不加冠詞；但職業後面加上形容詞評價時要用 un / una。不可數名詞表示「一些」時可不加。不要把中文「不用冠詞」的句構直接搬到西班牙文。",
    examples: ["Es profesora.", "Es una profesora excelente.", "Hay leche en la nevera."],
  },
  {
    title: "例外：el agua(名詞仍是陰性)",
    body: "以重讀 /a/ 或 /ha/ 開頭的陰性單數名詞，前面用 el(或 un)。但名詞本身仍是陰性：形容詞、指示詞都用陰性。複數恢復 las。",
    examples: ["el agua fría / esta agua", "el águila、el hacha、el alma、el aula", "las aguas、las águilas、las aulas"],
  },
  {
    title: "中性冠詞 lo:把形容詞變成抽象概念",
    body: "lo 不接一般名詞，常用來指抽象事物、事情的本質，或加強語氣(lo + 形容詞／副詞 + que)。lo 不是陽性單數冠詞。",
    examples: ["Lo importante es practicar.", "No entiendo lo sucedido.", "No sabes lo bien que canta.", "✗ lo libro → ✓ el libro"],
  },
  {
    title: "al / del:必學縮合",
    body: "a + el = al;de + el = del。只有 el 會縮合，la / los / las 不縮合。地名本身帶大寫 El 時通常不縮合。",
    examples: ["Voy al centro.", "Vengo del trabajo.", "Vamos a la playa.", "Viajé a El Cairo."],
  },
  {
    title: "5 秒判斷流程",
    body: "① 對方知道你指哪個嗎？→ el / la / los / las。② 第一次提到、尚未特定？→ un / una / unos / unas。③ ser + 職業／身份分類？→ 通常不加。④ 特殊形式？→ 檢查 el agua、lo、al / del。",
    examples: [],
  },
];

// 冠詞練習題庫。type:"fill" = 填空選擇(options 由畫面打亂順序);type:"tf" = 判斷句子對錯
// (ok 為正確與否，錯句附 fix 正確寫法)。cat 是規則分類(結果畫面依分類顯示答對率)。
// ARTICLE_NONE 代表「不加冠詞」選項。
const ARTICLE_NONE = "不加";
const ARTICLE_CATS = {
  def: "定冠詞",
  indef: "不定冠詞",
  zero: "零冠詞",
  agua: "el agua 例外",
  lo: "中性 lo",
  contr: "al / del 縮合",
};
const ARTICLES_PRACTICE = [
  // 定冠詞
  { type: "fill", cat: "def", sentence: "Abre ___ ventana, por favor.", gloss: "打開 ___ 窗戶 請*2", zh: "請打開(那扇)窗戶。", answer: "la", options: ["la", "una", "el"], reason: "現場那扇窗，雙方都知道是哪一扇 → 定冠詞。ventana 是陰性。" },
  { type: "fill", cat: "def", sentence: "¿Dónde está ___ baño?", gloss: "哪裡 位於 ___ 洗手間？", zh: "(這裡的)洗手間在哪?", answer: "el", options: ["el", "un", "la"], reason: "指這個地點的那間洗手間，是特定的 → el。" },
  { type: "fill", cat: "def", sentence: "___ perros son leales.", gloss: "___ 狗 是 忠誠的", zh: "狗是忠誠的動物。", answer: "Los", options: ["Los", "Unos", "Lo"], reason: "泛指整個類別(所有的狗)→ 定冠詞複數。" },
  { type: "fill", cat: "def", sentence: "Me gusta ___ paella.", gloss: "對我 令人喜歡 ___ 海鮮飯", zh: "我喜歡西班牙海鮮飯。", answer: "la", options: ["la", "una", ARTICLE_NONE], reason: "gustar 句型裡被喜歡的東西泛指一整類，冠詞不能省略。" },
  { type: "fill", cat: "def", sentence: "Compré un libro. ___ libro habla de Madrid.", gloss: "我買了 一本 書 ___ 書 談 關於 馬德里", zh: "我買了一本書。這本書在講馬德里。", answer: "El", options: ["El", "Un", "Lo"], reason: "第一次 un,再次提及就變成已知 → el。" },
  { type: "fill", cat: "def", sentence: "Conocí a una chica. ___ chica es de Sevilla.", gloss: "我認識了 （對象） 一個 女生 ___ 女生 是 來自 塞維亞", zh: "我認識了一個女生。這個女生是塞維亞人。", answer: "La", options: ["La", "Una", "Lo"], reason: "再提及規則：una → la。" },
  { type: "fill", cat: "def", sentence: "Pásame ___ sal, por favor.", gloss: "遞給我 ___ 鹽 請*2", zh: "請把(桌上的)鹽遞給我。", answer: "la", options: ["la", "una", "el"], reason: "桌上那罐鹽，雙方都知道是哪個 → la。sal 是陰性。" },
  { type: "fill", cat: "def", sentence: "___ manzanas son buenas para la salud.", gloss: "___ 蘋果 是 好的 對於 （冠詞） 健康", zh: "蘋果對健康很好。", answer: "Las", options: ["Las", "Unas", "Los"], reason: "泛指整個類別 → 定冠詞；manzana 陰性複數 → las。" },
  { type: "tf", cat: "def", sentence: "Me gusta paella.", zh: "我喜歡海鮮飯。", ok: false, fix: "Me gusta la paella.", reason: "中文不用冠詞，但西文這裡不能省。別把中文句構直接搬過去。" },
  // 不定冠詞
  { type: "fill", cat: "indef", sentence: "Necesito ___ diccionario.", gloss: "我需要 ___ 字典", zh: "我需要一本字典(哪本都行)。", answer: "un", options: ["un", "el", "una"], reason: "第一次提到、不特定 → un。" },
  { type: "fill", cat: "indef", sentence: "Busco ___ farmacia.", gloss: "我在找 ___ 藥局", zh: "我在找一間藥局。", answer: "una", options: ["una", "la", "un"], reason: "還沒指定哪一間 → una。farmacia 陰性。" },
  { type: "fill", cat: "indef", sentence: "Compré ___ camisetas en el mercado.", gloss: "我買了 ___ T恤 在…裡 這個 市場", zh: "我在市場買了幾件 T 恤。", answer: "unas", options: ["unas", "unos", "las"], reason: "unos / unas 表示「一些、幾個」；camiseta 陰性 → unas。" },
  { type: "fill", cat: "indef", sentence: "Llegaré en ___ diez minutos.", gloss: "我會到 在…之後 ___ 十 分鐘", zh: "我大約 10 分鐘後到。", answer: "unos", options: ["unos", "unas", "los"], reason: "unos + 數字 = 大約。minuto 陽性 → unos。" },
  { type: "fill", cat: "indef", sentence: "Hay ___ gato en el jardín.", gloss: "有 ___ 貓 在…裡 這個 院子", zh: "院子裡有一隻貓。", answer: "un", options: ["un", "el", ARTICLE_NONE], reason: "hay 用來介紹新出現的東西 → 搭配不定冠詞，不用 el。" },
  { type: "fill", cat: "indef", sentence: "Tengo ___ pregunta.", gloss: "我有 ___ 問題", zh: "我有一個問題。", answer: "una", options: ["una", "la", "un"], reason: "第一次提到 → una。pregunta 陰性。" },
  { type: "fill", cat: "indef", sentence: "Ayer vi ___ película. La película era muy buena.", gloss: "昨天 我看了 ___ 電影 那部 電影 是 很 好的", zh: "昨天我看了一部電影。那部電影很好看。", answer: "una", options: ["una", "la", "un"], reason: "先 una(第一次),後 la(再提及)。" },
  // 零冠詞
  { type: "fill", cat: "zero", sentence: "Mi madre es ___ enfermera.", gloss: "我的 媽媽 是 ___ 護理師", zh: "我媽媽是護理師。", answer: ARTICLE_NONE, options: [ARTICLE_NONE, "una", "la"], reason: "ser + 職業分類 → 通常不加冠詞。" },
  { type: "fill", cat: "zero", sentence: "Juan es ___ ingeniero.", gloss: "人名 是 ___ 工程師", zh: "Juan 是工程師。", answer: ARTICLE_NONE, options: [ARTICLE_NONE, "un", "el"], reason: "ser + 職業分類 → 零冠詞。" },
  { type: "fill", cat: "zero", sentence: "Juan es ___ ingeniero excelente.", gloss: "人名 是 ___ 工程師 優秀的", zh: "Juan 是一位很優秀的工程師。", answer: "un", options: ["un", ARTICLE_NONE, "el"], reason: "職業加上形容詞評價(excelente)時，就要用 un / una。" },
  { type: "fill", cat: "zero", sentence: "Hay ___ leche en la nevera.", gloss: "有 ___ 牛奶 在…裡 這個 冰箱", zh: "冰箱裡有牛奶。", answer: ARTICLE_NONE, options: [ARTICLE_NONE, "la", "una"], reason: "不可數名詞表示「一些」的語境 → 可不加冠詞。" },
  { type: "tf", cat: "zero", sentence: "Es una profesora.", zh: "她是老師。(單純說職業)", ok: false, fix: "Es profesora.", reason: "單純講職業分類用零冠詞；若要帶評價(una profesora muy buena)才加 una。" },
  { type: "tf", cat: "zero", sentence: "Mi padre es médico.", zh: "我爸爸是醫生。", ok: true, reason: "ser + 職業分類，零冠詞，正確。" },
  // el agua
  { type: "fill", cat: "agua", sentence: "___ agua está muy fría.", gloss: "___ 水 處於 很 冰的", zh: "水很冰。", answer: "El", options: ["El", "La", "Lo"], reason: "重讀 /a/ 開頭的陰性單數名詞，前面用 el。" },
  { type: "fill", cat: "agua", sentence: "El agua está muy ___.", gloss: "（冠詞） 水 處於 很 ___", zh: "水很冰。", answer: "fría", options: ["fría", "frío"], reason: "冠詞用 el,但 agua 本質仍是陰性 → 形容詞用 fría。" },
  { type: "fill", cat: "agua", sentence: "___ agua es potable.", gloss: "___ 水 是 可飲用的", zh: "這水可以喝。", answer: "Esta", options: ["Esta", "Este"], reason: "指示詞跟著名詞真正的性別走：agua 陰性 → esta。" },
  { type: "fill", cat: "agua", sentence: "Vi ___ águila en la montaña.", gloss: "我看到 ___ 老鷹 在…裡 這座 山", zh: "我在山上看到一隻老鷹。", answer: "un", options: ["un", "una", "el"], reason: "重讀 /a/ 開頭的陰性名詞，不定冠詞也常用 un。" },
  { type: "fill", cat: "agua", sentence: "___ aulas de esta escuela son grandes.", gloss: "___ 教室 的 這所 學校 是 大的", zh: "這所學校的教室很大。", answer: "Las", options: ["Las", "Los", "El"], reason: "複數恢復一般陰性冠詞 → las aulas。" },
  { type: "fill", cat: "agua", sentence: "Corta la madera con ___ hacha.", gloss: "劈開 這塊 木頭 用 ___ 斧頭", zh: "用斧頭劈木頭。", answer: "el", options: ["el", "la", "lo"], reason: "hacha 以重讀 /ha/ 開頭(h 不發音)→ el hacha。" },
  { type: "tf", cat: "agua", sentence: "Este agua está limpia.", zh: "這水很乾淨。", ok: false, fix: "Esta agua está limpia.", reason: "el 只是冠詞的特殊形式，指示詞仍用陰性 esta。" },
  { type: "tf", cat: "agua", sentence: "Las águilas vuelan alto.", zh: "老鷹飛得很高。", ok: true, reason: "複數恢復 las,正確。" },
  { type: "tf", cat: "agua", sentence: "El agua frío no me gusta.", zh: "我不喜歡冷水。", ok: false, fix: "El agua fría no me gusta.", reason: "形容詞要跟陰性名詞一致 → fría。" },
  // lo
  { type: "fill", cat: "lo", sentence: "___ importante es practicar.", gloss: "___ 重要的 是 練習", zh: "重要的是練習。", answer: "Lo", options: ["Lo", "El", "La"], reason: "lo + 形容詞 → 把形容詞變成抽象概念「…的事」。" },
  { type: "fill", cat: "lo", sentence: "___ bueno de vivir aquí es el clima.", gloss: "___ 好的 的 居住 這裡 是 （冠詞） 氣候", zh: "住這裡的好處是氣候。", answer: "Lo", options: ["Lo", "El", "Un"], reason: "lo bueno = 好的部分、好處，抽象概念。" },
  { type: "fill", cat: "lo", sentence: "No sabes ___ bien que canta.", gloss: "不 你知道 ___ 好 （引導子句） 她唱歌", zh: "你不知道她唱得有多好。", answer: "lo", options: ["lo", "el", "la"], reason: "lo + 形容詞／副詞 + que → 加強語氣「有多…」。" },
  { type: "fill", cat: "lo", sentence: "___ libro es interesante.", gloss: "___ 書 是 有趣的", zh: "這本書很有趣。", answer: "El", options: ["El", "Lo", "La"], reason: "lo 不接一般名詞；libro 是陽性名詞 → el。" },
  { type: "tf", cat: "lo", sentence: "Lo libro es interesante.", zh: "這本書很有趣。", ok: false, fix: "El libro es interesante.", reason: "lo 是中性形式，不是陽性冠詞，不能接名詞。" },
  { type: "tf", cat: "lo", sentence: "No entiendo lo sucedido.", zh: "我不理解發生的事。", ok: true, reason: "lo + 過去分詞 →「所發生的事」，正確。" },
  // al / del
  { type: "fill", cat: "contr", sentence: "Voy ___ centro.", gloss: "我去 ___ 市中心", zh: "我去市中心。", answer: "al", options: ["al", "a el", "a la"], reason: "a + el 一定縮合成 al。" },
  { type: "fill", cat: "contr", sentence: "Vengo ___ trabajo.", gloss: "我來 ___ 工作", zh: "我下班回來。", answer: "del", options: ["del", "de el", "de la"], reason: "de + el 一定縮合成 del。" },
  { type: "fill", cat: "contr", sentence: "Vamos ___ playa.", gloss: "我們去 ___ 海邊", zh: "我們去海邊吧。", answer: "a la", options: ["a la", "al", "a el"], reason: "只有 el 會縮合；la 不縮合 → a la。" },
  { type: "fill", cat: "contr", sentence: "Es la casa ___ profesor.", gloss: "是 這個 家 ___ 老師", zh: "這是老師的家。", answer: "del", options: ["del", "de el", "de la"], reason: "de + el profesor → del profesor。" },
  { type: "fill", cat: "contr", sentence: "Salgo ___ cine a las nueve.", gloss: "我出來 ___ 電影院 在 九點*2", zh: "我九點從電影院出來。", answer: "del", options: ["del", "al", "de el"], reason: "salir de(從…出來)+ el cine → del cine。" },
  { type: "fill", cat: "contr", sentence: "Viajé ___ Cairo.", gloss: "我旅行了 ___ 開羅", zh: "我去了開羅。", answer: "a El", options: ["a El", "al", "a la"], reason: "地名本身帶大寫 El(El Cairo)時，通常不縮合。" },
  { type: "tf", cat: "contr", sentence: "Voy a el parque.", zh: "我去公園。", ok: false, fix: "Voy al parque.", reason: "a + el 要縮合成 al。" },
  { type: "tf", cat: "contr", sentence: "Mis abuelos son de El Salvador.", zh: "我的祖父母來自薩爾瓦多。", ok: true, reason: "國名本身含 El,不縮合成 del,正確。" },
  { type: "tf", cat: "contr", sentence: "Vuelvo de la oficina.", zh: "我從辦公室回來。", ok: true, reason: "la 不會縮合，de la 正確。" },
];

// ===========================================================================
// v4.26.0: 形容詞與一致性(Los adjetivos / concordancia)——圖書館「文法規則」第三排的
// 規則卡 + 一致性練習題庫。內容整理自課堂講義〈Gramática Visual 03/20〉España con Silvy
// (A1–A2「Los adjetivos calificativos」、B1–B2「Posición del adjetivo y cambio de
// significado」)與課堂練習卷(指示詞、所有格 Actividad 23–27)。
// 註：講義所有格框寫「nuestra/nuestras → para nosotras」不正確，這裡依正確規則整理：
// nuestro/a 跟「被擁有的東西」一致，跟擁有者性別無關。
// ===========================================================================
const GRAMMAR_ADJECTIVES = [
  {
    title: "一致性總原則(concordancia)",
    body: "形容詞、指示詞、所有格都要跟名詞的「性別 + 單複數」一致。先看名詞是陽性還是陰性、單數還是複數，再決定修飾它的字長什麼樣子。",
    examples: ["el coche rojo → los coches rojos", "la casa blanca → las casas blancas", "un chico simpático → unas chicas simpáticas"],
  },
  {
    title: "性別變化:-o 改 -a,-e 和子音通常不變",
    body: "-o 結尾的陰性改成 -a。-e 結尾、子音結尾(包含顏色 azul、verde)陰陽同形。例外要記：國籍子音結尾陰性要加 -a(español → española、francés → francesa,重音符號拿掉);-or 結尾形容人也加 -a(trabajador → trabajadora)。",
    examples: ["alto / alta", "un chico inteligente / una chica inteligente", "un profesor español / una profesora española"],
  },
  {
    title: "單複數：母音加 -s,子音加 -es",
    body: "母音結尾加 -s;子音結尾加 -es;z 結尾改成 -ces。男女混合的一群人用陽性複數。",
    examples: ["bonito → bonitos、grande → grandes", "fácil → fáciles、azul → azules", "feliz → felices", "mi hermano y mi hermana son altos"],
  },
  {
    title: "位置：通常放名詞後面",
    body: "形容詞一般放在名詞後面(描述特徵)。放前面多半是表達評價、強調。國籍、顏色、形狀、分類這四類固定放後面。",
    examples: ["una casa grande(描述)/ una preciosa casa(評價)", "una profesora española、un vestido rojo、una mesa redonda、un problema económico"],
  },
  {
    title: "放前放後意思不同(要硬背)",
    body: "viejo:前 = 認識很久的，後 = 年紀大的。grande:前(gran)= 偉大的，後 = 高大的。pobre:前 = 可憐的，後 = 沒錢的。simple:前 = 只是，後 = 簡單的。cierto:前 = 某個，後 = 真實的。antiguo:前 = 以前的，後 = 古老的。nuevo:前 = 另一個(新換的),後 = 全新的。",
    examples: ["un viejo amigo / un amigo viejo", "un gran hombre / un hombre grande", "cierta noticia / una noticia cierta"],
  },
  {
    title: "字尾省略(apócope)",
    body: "bueno、malo、primero、tercero 放在「陽性單數」名詞前面要去掉 -o(buen、mal、primer、tercer);陰性或放後面都不省略。grande 放在單數名詞前面，陰陽性都變成 gran。",
    examples: ["un buen amigo / una buena idea", "el primer día / la primera vez", "un gran hombre / una gran oportunidad", "un chico bueno(放後面不省略)"],
  },
  {
    title: "指示詞：este / ese / aquel",
    body: "este 系列 = 這(離我近);ese 系列 = 那(離你近、中距離);aquel 系列 = 那(離兩個人都遠)。每組四種形式，跟名詞一致。esto / eso / aquello 是中性代名詞，不能直接接名詞。",
    examples: ["este libro / esta mesa / estos alumnos / estas mochilas", "ese coche / esa casa / esos chicos / esas flores", "aquel árbol / aquella montaña / aquellos edificios / aquellas estrellas"],
  },
  {
    title: "所有格：跟「被擁有的東西」一致",
    body: "mi / tu / su 只看單複數(mi libro → mis libros)。nuestro / vuestro 有四種形式，性別跟著「東西」走，不是跟著擁有者：一群女生說「我們的社區」還是 nuestro barrio。所有格 tu 沒有重音(tú 才是「你」)。su / sus 可以是他、她、您、他們的。",
    examples: ["nuestra casa、nuestros coches", "vuestro coche、vuestra clase", "Ellos tienen dos hermanos → sus hermanos"],
  },
  {
    title: "5 秒判斷流程",
    body: "① 名詞是陽性還是陰性？② 單數還是複數？③ 形容詞結尾是 -o、-e 還是子音(國籍、-or 例外)?④ 放在名詞前面嗎？→ 檢查 buen / gran 省略，以及意思會不會變。",
    examples: ["✗ una casa bonito → ✓ una casa bonita", "✗ los coches rojo → ✓ los coches rojos"],
  },
];

// 一致性練習題庫。type:"fill" = 填空選擇(options 由畫面打亂順序);type:"tf" = 判斷句子對錯
// (ok 為正確與否，錯句附 fix);type:"mean" = 看句子選中文意思(options 為中文)。
// cat 是規則分類(結果畫面依分類顯示答對率)。
const AGREE_CATS = {
  gen: "形容詞性別",
  num: "形容詞單複數",
  dem: "指示詞",
  pos: "所有格",
  apo: "字尾省略",
  place: "位置與意思",
};
const AGREE_PRACTICE = [
  // 形容詞性別
  { type: "fill", cat: "gen", sentence: "La casa es ___.", gloss: "這間 房子 是 ___", zh: "房子很漂亮。", answer: "bonita", options: ["bonito", "bonita", "bonitos", "bonitas"], reason: "casa 是陰性單數,-o 結尾的形容詞改成 -a。" },
  { type: "fill", cat: "gen", sentence: "Mi hermano es muy ___.", gloss: "我的 哥哥 是 很 ___", zh: "我哥哥很高。", answer: "alto", options: ["alto", "alta", "altos", "altas"], reason: "hermano 是陽性單數 → alto。" },
  { type: "fill", cat: "gen", sentence: "Es una película ___.", gloss: "是 一部 電影 ___", zh: "這是一部有趣的電影。", answer: "interesante", options: ["interesante", "interesanta", "interesantes"], reason: "-e 結尾陰陽同形，沒有 interesanta 這個字。" },
  { type: "fill", cat: "gen", sentence: "Llevo una camisa ___.", gloss: "我穿著 一件 襯衫 ___", zh: "我穿一件綠色襯衫。", answer: "verde", options: ["verde", "verda", "verdes"], reason: "verde 是 -e 結尾，陰陽同形。" },
  { type: "fill", cat: "gen", sentence: "Tengo una mesa ___.", gloss: "我有 一張 桌子 ___", zh: "我有一張藍色的桌子。", answer: "azul", options: ["azul", "azula", "azules"], reason: "子音結尾的顏色陰陽同形。" },
  { type: "fill", cat: "gen", sentence: "Es una profesora ___.", gloss: "是 一位 老師 ___", zh: "她是一位西班牙籍老師。", answer: "española", options: ["español", "española", "españoles"], reason: "例外：國籍子音結尾，陰性要加 -a → española。" },
  { type: "fill", cat: "gen", sentence: "Mi madre es muy ___.", gloss: "我的 媽媽 是 很 ___", zh: "我媽媽很勤奮。", answer: "trabajadora", options: ["trabajador", "trabajadora", "trabajadores"], reason: "例外:-or 結尾形容人，陰性加 -a → trabajadora。" },
  { type: "fill", cat: "gen", sentence: "La puerta está ___.", gloss: "這扇 門 處於 ___", zh: "門開著。", answer: "abierta", options: ["abierto", "abierta", "abiertos", "abiertas"], reason: "跟 estar 搭配也一樣要一致：puerta 陰性單數 → abierta。" },
  { type: "tf", cat: "gen", sentence: "Una casa bonito.", zh: "一間漂亮的房子。", ok: false, fix: "Una casa bonita.", reason: "casa 陰性 → bonita。" },
  { type: "tf", cat: "gen", sentence: "Una chica inteligente.", zh: "一個聰明的女生。", ok: true, reason: "inteligente 是 -e 結尾，陰陽同形，正確。" },
  { type: "tf", cat: "gen", sentence: "Es una mujer francés.", zh: "她是一位法國女性。", ok: false, fix: "Es una mujer francesa.", reason: "國籍 -és 結尾，陰性是 -esa,而且重音符號拿掉。" },
  // 形容詞單複數
  { type: "fill", cat: "num", sentence: "Los coches son ___.", gloss: "這些 車 是 ___", zh: "那些車是紅色的。", answer: "rojos", options: ["rojo", "roja", "rojos", "rojas"], reason: "coches 陽性複數 → rojos。" },
  { type: "fill", cat: "num", sentence: "Unas casas ___.", gloss: "幾間 房子 ___", zh: "幾間白色的房子。", answer: "blancas", options: ["blanco", "blanca", "blancos", "blancas"], reason: "casas 陰性複數 → blancas。" },
  { type: "fill", cat: "num", sentence: "Los libros son ___.", gloss: "這些 書 是 ___", zh: "這些書很有趣。", answer: "interesantes", options: ["interesante", "interesantes", "interesantos"], reason: "母音結尾加 -s,而且 -e 不變性別。" },
  { type: "fill", cat: "num", sentence: "Las preguntas son ___.", gloss: "這些 問題 是 ___", zh: "問題很簡單。", answer: "fáciles", options: ["fácil", "fáciles", "fácils"], reason: "子音結尾加 -es → fáciles。" },
  { type: "fill", cat: "num", sentence: "Tiene los ojos ___.", gloss: "他有 這些 眼睛 ___", zh: "他有一雙藍眼睛。", answer: "azules", options: ["azul", "azules", "azuls"], reason: "子音結尾加 -es → azules。" },
  { type: "fill", cat: "num", sentence: "Las chicas son ___.", gloss: "這些 女孩 是 ___", zh: "女孩們很快樂。", answer: "felices", options: ["feliz", "felizes", "felices"], reason: "z 結尾的複數要改成 -ces。" },
  { type: "fill", cat: "num", sentence: "Los niños están ___.", gloss: "這些 孩子 處於 ___", zh: "孩子們很開心。", answer: "contentos", options: ["contento", "contentos", "contentas"], reason: "niños 陽性複數 → contentos。" },
  { type: "fill", cat: "num", sentence: "Mi hermano y mi hermana son ___.", gloss: "我的 哥哥 和 我的 姊姊 是 ___", zh: "我哥哥和我姊姊都很高。", answer: "altos", options: ["alto", "altos", "altas"], reason: "男女混合的一群人 → 陽性複數。" },
  { type: "fill", cat: "num", sentence: "Tengo un coche ___.", gloss: "我有 一台 車 ___", zh: "我有一台藍色的車。", answer: "azul", options: ["azul", "azules"], reason: "coche 是單數，不用加 -es。" },
  { type: "tf", cat: "num", sentence: "Los coches rojo.", zh: "紅色的車子(複數)。", ok: false, fix: "Los coches rojos.", reason: "名詞複數，形容詞也要複數。" },
  { type: "tf", cat: "num", sentence: "Unas chicas simpáticas.", zh: "幾個親切的女生。", ok: true, reason: "陰性複數，一致，正確。" },
  { type: "tf", cat: "num", sentence: "Unos libros interesante.", zh: "幾本有趣的書。", ok: false, fix: "Unos libros interesantes.", reason: "libros 複數 → interesantes。" },
  // 指示詞
  { type: "fill", cat: "dem", sentence: "___ libro es mío.", gloss: "___ 書 是 我的", zh: "這本書是我的。", answer: "Este", options: ["Este", "Esta", "Estos", "Estas"], reason: "離我近 → este 系列；libro 陽性單數 → este。" },
  { type: "fill", cat: "dem", sentence: "___ mochilas son nuevas.", gloss: "___ 背包 是 新的", zh: "這些背包是新的。", answer: "Estas", options: ["Este", "Esta", "Estos", "Estas"], reason: "mochilas 陰性複數 → estas。" },
  { type: "fill", cat: "dem", sentence: "Me gusta ___ camisa que llevo.", gloss: "對我 令人喜歡 ___ 襯衫 （引導子句） 我穿著", zh: "我喜歡我身上穿的這件襯衫。", answer: "esta", options: ["esta", "esa", "aquella"], reason: "在我身上、離我最近 → este 系列。" },
  { type: "fill", cat: "dem", sentence: "¿Cuánto cuesta ___ coche?", gloss: "多少 要花 ___ 車？", zh: "(你旁邊)那台車多少錢?", answer: "ese", options: ["ese", "esa", "esos", "esas"], reason: "離對方近 → ese 系列；coche 陽性單數 → ese。" },
  { type: "fill", cat: "dem", sentence: "___ flores son preciosas.", gloss: "___ 花 是 漂亮的", zh: "(你那邊)那些花好漂亮。", answer: "Esas", options: ["Ese", "Esa", "Esos", "Esas"], reason: "flores 陰性複數 → esas。" },
  { type: "fill", cat: "dem", sentence: "___ montaña es muy alta.", gloss: "___ 山 是 很 高的", zh: "(遠處)那座山很高。", answer: "Aquella", options: ["Aquel", "Aquella", "Aquellos", "Aquellas"], reason: "很遠 → aquel 系列；montaña 陰性單數 → aquella。" },
  { type: "fill", cat: "dem", sentence: "¿Ves ___ árbol?", gloss: "你看到 ___ 樹？", zh: "你看到遠處那棵樹嗎?", answer: "aquel", options: ["aquel", "aquello", "aquella"], reason: "陽性單數是 aquel;aquello 是中性代名詞，不能接名詞。" },
  { type: "fill", cat: "dem", sentence: "___ edificios son antiguos.", gloss: "___ 建築 是 古老的", zh: "(遠處)那些建築很古老。", answer: "Aquellos", options: ["Aquel", "Aquella", "Aquellos", "Aquellas"], reason: "edificios 陽性複數 → aquellos。" },
  { type: "tf", cat: "dem", sentence: "Esto libro es interesante.", zh: "這本書很有趣。", ok: false, fix: "Este libro es interesante.", reason: "esto 是中性代名詞，不能接名詞；陽性單數用 este。" },
  { type: "tf", cat: "dem", sentence: "Esa casa es grande.", zh: "那間房子很大。", ok: true, reason: "casa 陰性單數 → esa,正確。" },
  // 所有格
  { type: "fill", cat: "pos", sentence: "Yo tengo un libro. Es ___ libro.", gloss: "我 有 一本 書 是 ___ 書", zh: "我有一本書。是我的書。", answer: "mi", options: ["mi", "mis", "tu", "su"], reason: "yo → mi;libro 單數 → mi。" },
  { type: "fill", cat: "pos", sentence: "Tú tienes una mochila. Es ___ mochila.", gloss: "你 有 一個 背包 是 ___ 背包", zh: "你有一個背包。是你的背包。", answer: "tu", options: ["tu", "tú", "tus", "su"], reason: "所有格 tu 沒有重音；有重音的 tú 是代名詞「你」。" },
  { type: "fill", cat: "pos", sentence: "María tiene un perro. Es ___ perro.", gloss: "人名 有 一隻 狗 是 ___ 狗", zh: "María 有一隻狗。是她的狗。", answer: "su", options: ["su", "sus", "tu", "mi"], reason: "她 → su;perro 單數 → su。" },
  { type: "fill", cat: "pos", sentence: "Nosotros tenemos una casa. Es ___ casa.", gloss: "我們 有 一間 房子 是 ___ 房子", zh: "我們有一間房子。是我們的房子。", answer: "nuestra", options: ["nuestro", "nuestra", "nuestros", "nuestras"], reason: "nuestro 系列跟 casa(陰性單數)一致 → nuestra,跟「我們」是男是女無關。" },
  { type: "fill", cat: "pos", sentence: "Ana, Laura y yo vivimos aquí. Es ___ barrio.", gloss: "人名 人名 和 我 住 這裡 是 ___ 社區", zh: "Ana、Laura 和我(三個女生)住這裡。這是我們的社區。", answer: "nuestro", options: ["nuestro", "nuestra", "nuestros", "nuestras"], reason: "就算說話的都是女生，barrio 是陽性 → nuestro。性別看東西，不看擁有者。" },
  { type: "fill", cat: "pos", sentence: "Pedro y yo tenemos dos coches. Son ___ coches.", gloss: "人名 和 我 有 兩台 車 是 ___ 車", zh: "Pedro 和我有兩台車。是我們的車。", answer: "nuestros", options: ["nuestro", "nuestra", "nuestros", "nuestras"], reason: "coches 陽性複數 → nuestros。" },
  { type: "fill", cat: "pos", sentence: "Vosotros tenéis un coche. Es ___ coche.", gloss: "你們 有 一台 車 是 ___ 車", zh: "你們有一台車。是你們的車。", answer: "vuestro", options: ["vuestro", "vuestra", "su", "tu"], reason: "vosotros → vuestro 系列；coche 陽性單數 → vuestro。" },
  { type: "fill", cat: "pos", sentence: "Ellos tienen dos hermanos. Son ___ hermanos.", gloss: "他們 有 兩個 兄弟 是 ___ 兄弟", zh: "他們有兩個兄弟。是他們的兄弟。", answer: "sus", options: ["su", "sus", "tus", "nuestros"], reason: "ellos → su 系列；hermanos 複數 → sus。" },
  { type: "fill", cat: "pos", sentence: "___ hermana es estudiante.", gloss: "___ 妹妹 是 學生", zh: "我妹妹是學生。", answer: "Mi", options: ["Mi", "Mis"], reason: "hermana 單數 → mi(mi / tu / su 只看單複數)。" },
  { type: "fill", cat: "pos", sentence: "___ libros están aquí.", gloss: "___ 書 位於 這裡", zh: "你的書都在這裡。", answer: "Tus", options: ["Tu", "Tus"], reason: "libros 複數 → tus。" },
  { type: "tf", cat: "pos", sentence: "Nuestro escuela es grande.", zh: "我們的學校很大。", ok: false, fix: "Nuestra escuela es grande.", reason: "escuela 是陰性 → nuestra。" },
  { type: "tf", cat: "pos", sentence: "Ellas llevan sus gafas.", zh: "她們戴著她們的眼鏡。", ok: true, reason: "gafas 永遠是複數 → sus,正確。" },
  // 字尾省略
  { type: "fill", cat: "apo", sentence: "Es un ___ amigo.", gloss: "是 一個 ___ 朋友", zh: "他是一個好朋友。", answer: "buen", options: ["bueno", "buen", "buena"], reason: "bueno 放在陽性單數名詞前面 → buen。" },
  { type: "fill", cat: "apo", sentence: "Hoy es mi ___ día de clase.", gloss: "今天 是 我的 ___ 天 的 上課", zh: "今天是我第一天上課。", answer: "primer", options: ["primero", "primer", "primera"], reason: "primero 放在陽性單數名詞前面 → primer。" },
  { type: "fill", cat: "apo", sentence: "Fue una ___ sorpresa.", gloss: "那是 一個 ___ 驚喜", zh: "那是一個很大的驚喜。", answer: "gran", options: ["grande", "gran", "granda"], reason: "grande 放在單數名詞前面，陰陽性都變成 gran。" },
  { type: "fill", cat: "apo", sentence: "Es el ___ capítulo.", gloss: "是 這個 ___ 章", zh: "這是第三章。", answer: "tercer", options: ["tercero", "tercer", "tercera"], reason: "tercero 放在陽性單數名詞前面 → tercer。" },
  { type: "fill", cat: "apo", sentence: "Hoy hace ___ tiempo.", gloss: "今天 呈現 ___ 天氣", zh: "今天天氣很差。", answer: "mal", options: ["malo", "mal", "mala"], reason: "malo 放在陽性單數名詞前面 → mal。" },
  { type: "fill", cat: "apo", sentence: "Es una ___ idea.", gloss: "是 一個 ___ 主意", zh: "這是個好主意。", answer: "buena", options: ["buen", "bueno", "buena"], reason: "idea 是陰性 → buena,陰性不省略。" },
  { type: "fill", cat: "apo", sentence: "Es la ___ vez que vengo.", gloss: "是 這個 ___ 次 （引導子句） 我來", zh: "這是我第一次來。", answer: "primera", options: ["primer", "primero", "primera"], reason: "vez 是陰性 → primera,不省略。" },
  { type: "fill", cat: "apo", sentence: "Es un chico ___.", gloss: "是 一個 男孩 ___", zh: "他是個好男孩。", answer: "bueno", options: ["bueno", "buen"], reason: "放在名詞後面不省略 → bueno。" },
  { type: "tf", cat: "apo", sentence: "Es un bueno profesor.", zh: "他是一位好老師。", ok: false, fix: "Es un buen profesor.", reason: "放在陽性單數名詞前面要省略成 buen。" },
  { type: "tf", cat: "apo", sentence: "Es una gran ciudad.", zh: "這是一座很棒的城市。", ok: true, reason: "grande 放在陰性單數名詞前面也變成 gran,正確。" },
  // 位置與意思
  { type: "mean", cat: "place", sentence: "Es mi viejo amigo.", answer: "認識很久的老朋友", options: ["認識很久的老朋友", "年紀很大的朋友"], reason: "viejo 放前面 = 認識很久；放後面(amigo viejo)= 年紀大。" },
  { type: "mean", cat: "place", sentence: "Es mi amigo viejo.", answer: "年紀很大的朋友", options: ["認識很久的老朋友", "年紀很大的朋友"], reason: "viejo 放後面 = 年紀大的。" },
  { type: "mean", cat: "place", sentence: "Es un gran hombre.", answer: "偉大的人", options: ["偉大的人", "高大的人"], reason: "gran 放前面 = 偉大；放後面(hombre grande)= 體型高大。" },
  { type: "mean", cat: "place", sentence: "Es un hombre grande.", answer: "高大的人", options: ["偉大的人", "高大的人"], reason: "grande 放後面 = 體型高大。" },
  { type: "mean", cat: "place", sentence: "¡Pobre hombre!", answer: "可憐的人", options: ["可憐的人", "沒錢的人"], reason: "pobre 放前面 = 可憐的；放後面(hombre pobre)= 沒錢的。" },
  { type: "mean", cat: "place", sentence: "Es un hombre pobre.", answer: "沒錢的人", options: ["可憐的人", "沒錢的人"], reason: "pobre 放後面 = 經濟上貧窮。" },
  { type: "mean", cat: "place", sentence: "Es una simple pregunta.", answer: "只是一個問題而已", options: ["只是一個問題而已", "一個很簡單的問題"], reason: "simple 放前面 = 只是、單純；放後面 = 簡單、不難。" },
  { type: "mean", cat: "place", sentence: "Es una noticia cierta.", answer: "真實的消息", options: ["某一則消息", "真實的消息"], reason: "cierto 放後面 = 真實、確定；放前面(cierta noticia)= 某一則。" },
  { type: "mean", cat: "place", sentence: "Es mi antiguo profesor.", answer: "以前教過我的老師", options: ["以前教過我的老師", "很老的古董級老師"], reason: "antiguo 放前面 = 以前的、前任的；放後面(un mueble antiguo)= 古老的、古董的。" },
  { type: "mean", cat: "place", sentence: "Me compré un coche nuevo.", answer: "全新的車", options: ["全新的車", "另一台車(可能是二手)"], reason: "nuevo 放後面 = 全新；放前面(un nuevo coche)= 另一台、新換的。" },
  { type: "fill", cat: "place", sentence: "Compré un ___.", gloss: "我買了 一件 ___", zh: "我買了一件紅色洋裝。", answer: "vestido rojo", options: ["vestido rojo", "rojo vestido"], reason: "顏色固定放在名詞後面。" },
  { type: "fill", cat: "place", sentence: "Es una ___.", gloss: "是 一張 ___", zh: "這是一張圓桌。", answer: "mesa redonda", options: ["mesa redonda", "redonda mesa"], reason: "形狀固定放在名詞後面。" },
  { type: "fill", cat: "place", sentence: "Es un ___.", gloss: "是 一個 ___", zh: "這是一個經濟問題。", answer: "problema económico", options: ["problema económico", "económico problema"], reason: "分類形容詞固定放在名詞後面。" },
  { type: "tf", cat: "place", sentence: "Es una española profesora.", zh: "她是一位西班牙籍老師。", ok: false, fix: "Es una profesora española.", reason: "國籍固定放在名詞後面。" },
];

// ===========================================================================
// v4.28.0: 反身動詞練習題庫(共用「規則練習」畫面，格式同 AGREE_PRACTICE)。
// 涵蓋 App 字庫裡全部 43 個反身動詞：23 個以 -se 原形收錄的(levantarse、
// ducharse…),加上 20 個以非反身原形收錄、補充說明寫了反身用法的(despedir →
// despedirse、equivocar → equivocarse…)。每個動詞至少出現一題。
// 四種分類：
//   conj  代名詞＋變位——選出主詞對應的反身代名詞和動詞變位(含變根、原形與命令句)
//   se    加不加 se——對別人/東西做(不加)vs. 對自己做(加 se)
//   state 動作還是狀態——反身動詞(動作)vs. estar + 過去分詞(狀態)
//   err   挑錯——判斷句子對錯，錯句顯示正確寫法
// ===========================================================================
const REFLEX_CATS = {
  conj: "代名詞＋變位",
  se: "加不加 se",
  state: "動作還是狀態",
  err: "挑錯",
};
const REFLEX_PRACTICE = [
  // ---------------- 代名詞＋變位 ----------------
  { type: "fill", cat: "conj", sentence: "Yo ___ a las siete todos los días.", gloss: "我 ___ 在 七點*2 每天*3", zh: "我每天七點起床。", answer: "me levanto", options: ["me levanto", "te levantas", "se levanta"], reason: "levantarse:主詞 yo → me + levanto。" },
  { type: "fill", cat: "conj", sentence: "Mis hermanos ___ muy temprano.", gloss: "我的 兄弟們 ___ 很 早", zh: "我的兄弟們很早起床。", answer: "se levantan", options: ["se levantan", "nos levantamos", "os levantáis"], reason: "mis hermanos = ellos → se + levantan。" },
  { type: "fill", cat: "conj", sentence: "María ___ antes de salir de casa.", gloss: "人名 ___ 在…之前*2 出門 從 家", zh: "María 出門前會先淋浴。", answer: "se ducha", options: ["se ducha", "me ducho", "te duchas"], reason: "ducharse:María = ella → se ducha。" },
  { type: "fill", cat: "conj", sentence: "¿Vosotros ___ todos los días?", gloss: "你們 ___ 每天？*3", zh: "你們每天都淋浴嗎?", answer: "os ducháis", options: ["os ducháis", "se duchan", "nos duchamos"], reason: "vosotros → os + ducháis。" },
  { type: "fill", cat: "conj", sentence: "Voy a ___ ahora.", gloss: "我將要*2 ___ 現在", zh: "我現在要去淋浴。", answer: "ducharme", options: ["ducharme", "ducharse", "ducharte"], reason: "原形動詞後面的代名詞也要跟主詞一致：主詞是 yo → ducharme。" },
  { type: "fill", cat: "conj", sentence: "Nosotros ___ los dientes después de comer.", gloss: "我們 ___ （冠詞） 牙齒 在…之後*2 吃飯", zh: "我們飯後刷牙。", answer: "nos lavamos", options: ["nos lavamos", "os laváis", "se lavan"], reason: "lavarse:nosotros → nos lavamos。" },
  { type: "fill", cat: "conj", sentence: "¿A qué hora ___ tú?", gloss: "幾點*3 ___ 你？", zh: "你幾點上床睡覺?", answer: "te acuestas", options: ["te acuestas", "te acostas", "se acuesta"], reason: "acostarse 是變根動詞 o → ue:te acuestas。" },
  { type: "fill", cat: "conj", sentence: "Nosotros ___ a las once.", gloss: "我們 ___ 在 十一點*2", zh: "我們十一點上床睡覺。", answer: "nos acostamos", options: ["nos acostamos", "nos acuestamos", "se acuestan"], reason: "變根動詞的 nosotros、vosotros 不變根 → nos acostamos。" },
  { type: "fill", cat: "conj", sentence: "Yo ___ antes de que suene el despertador.", gloss: "我 ___ 在…之前*3 響 這個 鬧鐘", zh: "我在鬧鐘響之前就醒了。", answer: "me despierto", options: ["me despierto", "me desperto", "se despierta"], reason: "despertarse 變根 e → ie:me despierto。" },
  { type: "fill", cat: "conj", sentence: "Mi hija ___ sola.", gloss: "我的 女兒 ___ 獨自", zh: "我女兒自己穿衣服。", answer: "se viste", options: ["se viste", "se veste", "se vista"], reason: "vestirse 變根 e → i:se viste。" },
  { type: "fill", cat: "conj", sentence: "Nosotros ___ rápido por la mañana.", gloss: "我們 ___ 快速地 早上*3", zh: "我們早上很快穿好衣服。", answer: "nos vestimos", options: ["nos vestimos", "nos vistimos", "nos vestemos"], reason: "nosotros 不變根,-ir 動詞字尾 -imos → nos vestimos。" },
  { type: "fill", cat: "conj", sentence: "¿Vosotros ___ solos?", gloss: "你們 ___ 獨自？", zh: "你們自己穿衣服嗎?", answer: "os vestís", options: ["os vestís", "os vistís", "se visten"], reason: "vosotros 不變根,-ir 動詞字尾 -ís → os vestís。" },
  { type: "fill", cat: "conj", sentence: "Yo siempre ___ al lado de la ventana.", gloss: "我 總是 ___ 在…旁邊*3 這扇 窗戶", zh: "我總是坐在窗邊。", answer: "me siento", options: ["me siento", "me sento", "se sienta"], reason: "sentarse 變根 e → ie:me siento。" },
  { type: "fill", cat: "conj", sentence: "¡___ aquí, por favor!", gloss: "___ 這裡 請！*2", zh: "(你)請坐這裡!", answer: "Siéntate", options: ["Siéntate", "Te sienta", "Sentarte"], reason: "對 tú 的肯定命令句，代名詞接在動詞後面 → Siéntate。" },
  { type: "fill", cat: "conj", sentence: "¡___ ya, que es tarde!", gloss: "___ 馬上 因為 是 晚的！", zh: "(你)快起床，已經很晚了!", answer: "Levántate", options: ["Levántate", "Levantate", "Te levanta"], reason: "命令句接上 te 之後要補重音符號，保持原本的重音位置 → Levántate。" },
  { type: "fill", cat: "conj", sentence: "Los niños ___ mucho en el parque.", gloss: "這些 孩子 ___ 非常 在…裡 這座 公園", zh: "孩子們在公園玩得很開心。", answer: "se divierten", options: ["se divierten", "se diverten", "nos divertimos"], reason: "divertirse 變根 e → ie:se divierten。" },
  { type: "fill", cat: "conj", sentence: "¿Cómo ___ tú?", gloss: "如何 ___ 你？", zh: "你叫什麼名字?", answer: "te llamas", options: ["te llamas", "se llama", "me llamo"], reason: "llamarse:tú → te llamas。" },
  { type: "fill", cat: "conj", sentence: "Mi profesora ___ Ana.", gloss: "我的 老師 ___ 人名", zh: "我的老師叫 Ana。", answer: "se llama", options: ["se llama", "me llamo", "te llamas"], reason: "mi profesora = ella → se llama。" },
  { type: "fill", cat: "conj", sentence: "Ella ___ delante del espejo.", gloss: "她 ___ 在…前面*2 鏡子", zh: "她在鏡子前梳頭。", answer: "se peina", options: ["se peina", "me peino", "te peinas"], reason: "peinarse:ella → se peina。" },
  { type: "fill", cat: "conj", sentence: "Mi abuelo ___ todas las mañanas.", gloss: "我的 爺爺 ___ 每天早上*3", zh: "我爺爺每天早上刮鬍子。", answer: "se afeita", options: ["se afeita", "me afeito", "se afeitan"], reason: "afeitarse:mi abuelo = él → se afeita。" },
  { type: "fill", cat: "conj", sentence: "Yo no ___ para ir al trabajo.", gloss: "我 不 ___ 為了 去 到 工作", zh: "我上班不化妝。", answer: "me maquillo", options: ["me maquillo", "se maquilla", "te maquillas"], reason: "maquillarse:yo → me maquillo;no 放在代名詞前面。" },
  { type: "fill", cat: "conj", sentence: "Los niños ___ el pijama antes de dormir.", gloss: "這些 孩子 ___ 這件 睡衣 在…之前*2 睡覺", zh: "孩子們睡前換上睡衣。", answer: "se ponen", options: ["se ponen", "nos ponemos", "os ponéis"], reason: "ponerse:los niños = ellos → se ponen。" },
  { type: "fill", cat: "conj", sentence: "En Japón la gente ___ los zapatos al entrar en casa.", gloss: "在…裡 日本 這些 人們 ___ 這些 鞋子 當…時 進入 到…裡 家", zh: "在日本，大家進門會脫鞋。", answer: "se quita", options: ["se quita", "se quitan", "nos quitamos"], reason: "quitarse:la gente 雖然指很多人，文法上是單數 → se quita。" },
  { type: "fill", cat: "conj", sentence: "Mi padre ___ después de cenar.", gloss: "我的 爸爸 ___ 在…之後*2 吃晚餐", zh: "我爸爸晚餐後會放鬆一下。", answer: "se relaja", options: ["se relaja", "me relajo", "te relajas"], reason: "relajarse:mi padre = él → se relaja。" },
  { type: "fill", cat: "conj", sentence: "En verano nosotros ___ en el mar.", gloss: "在 夏天 我們 ___ 在…裡 這片 海", zh: "夏天我們在海裡游泳。", answer: "nos bañamos", options: ["nos bañamos", "os bañáis", "se bañan"], reason: "bañarse:nosotros → nos bañamos。" },
  { type: "fill", cat: "conj", sentence: "¿Tú ___ a algún canal de cocina?", gloss: "你 ___ 對 某個 頻道 的 料理？", zh: "你有訂閱什麼料理頻道嗎?", answer: "te suscribes", options: ["te suscribes", "se suscribe", "me suscribo"], reason: "suscribirse a algo:tú → te suscribes。" },
  { type: "fill", cat: "conj", sentence: "Yo no ___ a hablar en público.", gloss: "我 不 ___ 去 說話 公開場合*2", zh: "我不敢在公開場合說話。", answer: "me atrevo", options: ["me atrevo", "te atreves", "se atreve"], reason: "atreverse a + 原形動詞：yo → me atrevo。" },
  { type: "fill", cat: "conj", sentence: "Todo el mundo ___ a veces.", gloss: "每個人*3 ___ 有時候*2", zh: "每個人都會犯錯。", answer: "se equivoca", options: ["se equivoca", "se equivocan", "nos equivocamos"], reason: "todo el mundo 文法上是單數 → se equivoca。" },
  { type: "fill", cat: "conj", sentence: "Ella ___ de sus amigos en el aeropuerto.", gloss: "她 ___ 向 她的 朋友們 在…裡 這座 機場", zh: "她在機場跟朋友道別。", answer: "se despide", options: ["se despide", "se despede", "me despido"], reason: "despedirse 變根 e → i:se despide。" },
  { type: "fill", cat: "conj", sentence: "El agua ___ en hielo a cero grados.", gloss: "（冠詞） 水 ___ 成 冰 在 零 度", zh: "水在零度會變成冰。", answer: "se convierte", options: ["se convierte", "se converte", "se convierten"], reason: "convertirse en(變成)變根 e → ie;主詞 el agua 單數 → se convierte。" },
  { type: "fill", cat: "conj", sentence: "Yo ___ cuando leo en el coche.", gloss: "我 ___ 當…時 我閱讀 在…裡 這台 車", zh: "我在車上看書會頭暈。", answer: "me mareo", options: ["me mareo", "me mareas", "se marea"], reason: "marearse:yo → me mareo。" },
  { type: "fill", cat: "conj", sentence: "Silvia y yo ___ en el sofá.", gloss: "人名 和 我 ___ 在…上 這張 沙發", zh: "Silvia 和我躺在沙發上。", answer: "nos tumbamos", options: ["nos tumbamos", "se tumban", "os tumbáis"], reason: "Silvia y yo = nosotras → nos tumbamos。" },
  { type: "fill", cat: "conj", sentence: "El niño ___ para recoger la pelota.", gloss: "這個 小男孩 ___ 為了 撿起 這顆 球", zh: "小男孩蹲下來撿球。", answer: "se agacha", options: ["se agacha", "me agacho", "se agachan"], reason: "agacharse:el niño = él → se agacha。" },
  { type: "fill", cat: "conj", sentence: "Los fieles ___ en la iglesia.", gloss: "這些 信徒 ___ 在…裡 這座 教堂", zh: "信徒們在教堂裡跪下。", answer: "se arrodillan", options: ["se arrodillan", "se arrodilla", "nos arrodillamos"], reason: "arrodillarse:los fieles = ellos → se arrodillan。" },
  { type: "fill", cat: "conj", sentence: "Mis alumnos ___ muy bien en clase.", gloss: "我的 學生們 ___ 很 好 在…裡 課堂", zh: "我的學生上課表現很好。", answer: "se comportan", options: ["se comportan", "se comporta", "os comportáis"], reason: "comportarse(舉止、表現):mis alumnos = ellos → se comportan。" },
  { type: "fill", cat: "conj", sentence: "Ella tarda una hora en ___ para la fiesta.", gloss: "她 花費 一個 小時 在 ___ 為了 這場 派對", zh: "她要花一個小時打扮去派對。", answer: "arreglarse", options: ["arreglarse", "arreglarme", "arreglarte"], reason: "arreglarse(打扮):主詞是 ella → 原形接 se。" },
  { type: "fill", cat: "conj", sentence: "Mi hijo ___ en comprar un perro.", gloss: "我的 兒子 ___ 在 買 一隻 狗", zh: "我兒子堅持要買一隻狗。", answer: "se empeña", options: ["se empeña", "se empeñan", "me empeño"], reason: "empeñarse en(堅持要):mi hijo = él → se empeña。" },
  { type: "fill", cat: "conj", sentence: "Los niños ___ con la Navidad.", gloss: "這些 孩子 ___ 對 （冠詞） 聖誕節", zh: "孩子們滿心期待聖誕節。", answer: "se ilusionan", options: ["se ilusionan", "se ilusiona", "nos ilusionamos"], reason: "ilusionarse con(期待):los niños = ellos → se ilusionan。" },
  { type: "fill", cat: "conj", sentence: "Mi hermana ___ fácilmente.", gloss: "我的 妹妹 ___ 容易地", zh: "我妹妹很容易氣餒。", answer: "se desanima", options: ["se desanima", "me desanimo", "se desaniman"], reason: "desanimarse:mi hermana = ella → se desanima。" },
  { type: "fill", cat: "conj", sentence: "Yo nunca ___.", gloss: "我 從不 ___", zh: "我永遠不放棄。", answer: "me rindo", options: ["me rindo", "me rendo", "se rinde"], reason: "rendirse(放棄、投降)變根 e → i:me rindo。" },
  { type: "fill", cat: "conj", sentence: "Muchos jóvenes ___ a las redes sociales.", gloss: "很多 年輕人 ___ 對 這些 社群媒體*2", zh: "很多年輕人沉迷社群媒體。", answer: "se enganchan", options: ["se enganchan", "se engancha", "nos enganchamos"], reason: "engancharse a(上癮):muchos jóvenes = ellos → se enganchan。" },
  { type: "fill", cat: "conj", sentence: "Los niños ___ por el tobogán.", gloss: "這些 孩子 ___ 沿著 這座 溜滑梯", zh: "孩子們從溜滑梯滑下來。", answer: "se deslizan", options: ["se deslizan", "se desliza", "os deslizáis"], reason: "deslizarse(滑行):los niños = ellos → se deslizan。" },
  { type: "fill", cat: "conj", sentence: "El paciente ___ lentamente en la cama.", gloss: "這位 病人 ___ 慢慢地 在…上 這張 床", zh: "病人在床上慢慢坐起來。", answer: "se incorpora", options: ["se incorpora", "se incorporan", "me incorporo"], reason: "incorporarse(坐起身):el paciente = él → se incorpora。" },
  { type: "fill", cat: "conj", sentence: "Después de la fiesta, mi amigo ___ al caminar.", gloss: "在…之後*2 這場 派對 我的 朋友 ___ 當…時 走路", zh: "派對結束後，我朋友走路搖搖晃晃。", answer: "se tambalea", options: ["se tambalea", "se tambalean", "me tambaleo"], reason: "tambalearse:mi amigo = él → se tambalea。" },
  { type: "fill", cat: "conj", sentence: "Entre el té y el café, yo ___ por el café.", gloss: "在…之間 （冠詞） 茶 和 （冠詞） 咖啡 我 ___ 往 （冠詞） 咖啡", zh: "茶和咖啡之間，我選咖啡。", answer: "me decanto", options: ["me decanto", "se decanta", "te decantas"], reason: "decantarse por(傾向、選擇):yo → me decanto。" },
  { type: "fill", cat: "conj", sentence: "Con el frío, se me ___ el pelo.", gloss: "隨著 （冠詞） 寒冷 自己 我的 ___ （冠詞） 毛髮", zh: "一冷我就寒毛直豎。", answer: "eriza", options: ["eriza", "erizo", "erizan"], reason: "erizarse 的主詞是 el pelo(單數)→ se eriza;me 表示「我的」。" },
  { type: "fill", cat: "conj", sentence: "Estos vídeos ___ muy rápido.", gloss: "這些 影片 ___ 很 快", zh: "這些影片很快就爆紅。", answer: "se viralizan", options: ["se viralizan", "se viraliza", "nos viralizamos"], reason: "viralizarse:estos vídeos = ellos → se viralizan。" },
  { type: "fill", cat: "conj", sentence: "Muchos incendios ___ en la cocina.", gloss: "很多 火災 ___ 在…裡 這個 廚房", zh: "很多火災是從廚房開始的。", answer: "se originan", options: ["se originan", "se origina", "os originan"], reason: "originarse(起源於):muchos incendios = ellos → se originan。" },
  { type: "fill", cat: "conj", sentence: "Mi padre ___ cuando pierde su equipo.", gloss: "我的 爸爸 ___ 當…時 輸掉 他的 球隊", zh: "我爸爸支持的球隊輸了，他就很沮喪。", answer: "se abate", options: ["se abate", "me abato", "se abaten"], reason: "abatirse(意志消沉):mi padre = él → se abate。" },
  { type: "fill", cat: "conj", sentence: "Yo no ___ a salir con esta tormenta.", gloss: "我 不 ___ 去 出門 在…情況下 這場 暴風雨", zh: "這種暴風雨我不敢冒險出門。", answer: "me arriesgo", options: ["me arriesgo", "se arriesga", "te arriesgas"], reason: "arriesgarse a(冒險去做):yo → me arriesgo。" },
  { type: "fill", cat: "conj", sentence: "En verano ella ___ las piernas.", gloss: "在 夏天 她 ___ （冠詞） 腿", zh: "夏天她會除腿毛。", answer: "se depila", options: ["se depila", "se depilan", "me depilo"], reason: "depilarse:ella → se depila;身體部位用 las。" },
  { type: "fill", cat: "conj", sentence: "Con tanto calor, algunas personas ___.", gloss: "隨著 這麼多 炎熱 有些 人 ___", zh: "天氣這麼熱，有些人會昏倒。", answer: "se desmayan", options: ["se desmayan", "se desmaya", "nos desmayamos"], reason: "desmayarse:algunas personas = ellas → se desmayan。" },

  // ---------------- 加不加 se ----------------
  { type: "fill", cat: "se", sentence: "Mi madre ___ al bebé a las ocho.", gloss: "我的 媽媽 ___ 對這個 寶寶 在 八點*2", zh: "我媽媽八點哄寶寶睡覺。", answer: "acuesta", options: ["acuesta", "se acuesta"], reason: "動作是對寶寶做的(acostar al bebé),不加 se。" },
  { type: "fill", cat: "se", sentence: "Yo ___ a las once.", gloss: "我 ___ 在 十一點*2", zh: "我十一點上床睡覺。", answer: "me acuesto", options: ["me acuesto", "acuesto"], reason: "自己上床睡覺 → 反身 me acuesto。" },
  { type: "fill", cat: "se", sentence: "Los sábados ___ el coche.", gloss: "每個 星期六 ___ 這台 車", zh: "我每週六洗車。", answer: "lavo", options: ["lavo", "me lavo"], reason: "洗的是車，不是自己 → lavo。" },
  { type: "fill", cat: "se", sentence: "Mi padre ___ a mi hermano pequeño.", gloss: "我的 爸爸 ___ 對 我的 兄弟 年幼的", zh: "我爸爸幫我弟弟穿衣服。", answer: "viste", options: ["viste", "se viste"], reason: "幫別人穿衣服 → vestir a alguien,不加 se。" },
  { type: "fill", cat: "se", sentence: "La madre ___ a sus hijos a las siete.", gloss: "這位 媽媽 ___ 對 她的 孩子們 在 七點*2", zh: "媽媽七點叫孩子們起床。", answer: "levanta", options: ["levanta", "se levanta"], reason: "叫別人起床 → levantar a alguien,不加 se。" },
  { type: "fill", cat: "se", sentence: "El ruido ___ al bebé.", gloss: "這個 噪音 ___ 對這個 寶寶", zh: "噪音吵醒了寶寶。", answer: "despierta", options: ["despierta", "se despierta"], reason: "噪音把別人吵醒 → despertar a alguien,不加 se。" },
  { type: "fill", cat: "se", sentence: "El jefe ___ a dos empleados.", gloss: "這位 老闆 ___ 對 兩名 員工", zh: "老闆解僱了兩名員工。", answer: "despide", options: ["despide", "se despide"], reason: "despedir a alguien = 解僱；despedirse 才是道別。" },
  { type: "fill", cat: "se", sentence: "Ana ___ de sus padres en la estación.", gloss: "人名 ___ 向 她的 父母 在…裡 這座 車站", zh: "Ana 在車站跟父母道別。", answer: "se despide", options: ["se despide", "despide"], reason: "道別 = despedirse de alguien,要加 se。" },
  { type: "fill", cat: "se", sentence: "El mecánico ___ mi coche.", gloss: "這位 技師 ___ 我的 車", zh: "技師修理我的車。", answer: "arregla", options: ["arregla", "se arregla"], reason: "修東西 → arreglar,不加 se;arreglarse 是打扮自己。" },
  { type: "fill", cat: "se", sentence: "Después de comer, mi abuelo ___ en el sofá.", gloss: "在…之後*2 吃飯 我的 爺爺 ___ 在…上 這張 沙發", zh: "吃完飯後，我爺爺躺在沙發上。", answer: "se tumba", options: ["se tumba", "tumba"], reason: "自己躺下 → tumbarse;tumbar 是把別的東西弄倒。" },
  { type: "fill", cat: "se", sentence: "Cada mañana ___ el pelo a mi hija.", gloss: "每個 早上 ___ 這個 頭髮 對 我的 女兒", zh: "我每天早上幫女兒梳頭。", answer: "peino", options: ["peino", "me peino"], reason: "幫別人梳頭 → peino,不加 se。" },
  { type: "fill", cat: "se", sentence: "Esta noche ___ a mi madre por teléfono.", gloss: "這個 晚上 ___ 對 我的 媽媽 透過 電話", zh: "我今晚打電話給我媽媽。", answer: "llamo", options: ["llamo", "me llamo"], reason: "打電話給別人 → llamar a alguien;me llamo 是「我名叫」。" },
  { type: "fill", cat: "se", sentence: "Antes de cenar, ___ la mesa.", gloss: "在…之前*2 吃晚餐 ___ 這張 餐桌", zh: "晚餐前我擺好餐桌。", answer: "pongo", options: ["pongo", "me pongo"], reason: "poner la mesa = 擺餐桌；me pongo 是穿上衣服。" },
  { type: "fill", cat: "se", sentence: "Ana y yo ___ antes de ir al trabajo.", gloss: "人名 和 我 ___ 在…之前*2 去 到 工作", zh: "Ana 和我上班前吃早餐。", answer: "desayunamos", options: ["desayunamos", "nos desayunamos"], reason: "desayunar 不是反身動詞，講義上的 nos desayunamos 不是標準說法。" },
  { type: "fill", cat: "se", sentence: "Con el estrés, mi jefe ___ mucho.", gloss: "隨著 （冠詞） 壓力 我的 老闆 ___ 很多", zh: "壓力一大，我老闆就常出錯。", answer: "se equivoca", options: ["se equivoca", "equivoca"], reason: "自己犯錯 → equivocarse,要加 se。" },

  // ---------------- 動作還是狀態 ----------------
  { type: "fill", cat: "state", sentence: "Los niños ya ___ sentados.", gloss: "這些 孩子 已經 ___ 坐著的", zh: "孩子們已經坐好了。", answer: "están", options: ["están", "se sientan"], reason: "sentados 是狀態(過去分詞)→ estar;se sientan 是「坐下」這個動作。" },
  { type: "fill", cat: "state", sentence: "El abuelo ya ___ acostado.", gloss: "這位 爺爺 已經 ___ 躺下的", zh: "爺爺已經躺下睡了。", answer: "está", options: ["está", "se acuesta"], reason: "acostado 是動作完成後的狀態 → está。" },
  { type: "fill", cat: "state", sentence: "Espera, todavía no ___ vestida.", gloss: "等一下 還沒*2 ___ 穿好衣服的", zh: "等一下，我還沒穿好衣服。", answer: "estoy", options: ["estoy", "me visto"], reason: "vestida 是狀態 → estoy vestida。" },
  { type: "fill", cat: "state", sentence: "Son las dos y todavía ___ despierta.", gloss: "是 兩點*2 而 還 ___ 醒著的", zh: "已經兩點了，我還醒著。", answer: "estoy", options: ["estoy", "me despierto"], reason: "despierta 是狀態(不規則形，不說 despertada)→ estoy。" },
  { type: "fill", cat: "state", sentence: "Cada mañana ___ a las seis.", gloss: "每個 早上 ___ 在 六點*2", zh: "我每天早上六點起床。", answer: "me levanto", options: ["me levanto", "estoy levantado"], reason: "每天早上的習慣動作 → 反身動詞 me levanto。" },
  { type: "fill", cat: "state", sentence: "¿Por qué ___ agachado?", gloss: "為什麼*2 ___ 彎著腰的？", zh: "你為什麼彎著腰?", answer: "estás", options: ["estás", "te agachas"], reason: "agachado 是姿勢(狀態)→ estás。" },
  { type: "fill", cat: "state", sentence: "Silvia y yo ___ tumbadas en la playa.", gloss: "人名 和 我 ___ 躺著的 在…上 這片 海灘", zh: "Silvia 和我躺在海灘上。", answer: "estamos", options: ["estamos", "nos tumbamos"], reason: "tumbadas 是狀態 → estamos。" },
  { type: "fill", cat: "state", sentence: "La novia ya ___ maquillada.", gloss: "這位 新娘 已經 ___ 化好妝的", zh: "新娘已經化好妝了。", answer: "está", options: ["está", "se maquilla"], reason: "maquillada 是動作完成後的狀態 → está。" },
  { type: "fill", cat: "state", sentence: "Mi hermano ___ casado con una chilena.", gloss: "我的 哥哥 ___ 已婚的 和 一位 智利人", zh: "我哥哥和一位智利人結婚了。", answer: "está", options: ["está", "se casa"], reason: "casado 是狀態(已婚)→ está casado。" },
  { type: "fill", cat: "state", sentence: "Mi abuela ___ arrodillada en la iglesia.", gloss: "我的 奶奶 ___ 跪著的 在…裡 這座 教堂", zh: "我奶奶跪在教堂裡。", answer: "está", options: ["está", "se arrodilla"], reason: "arrodillada 是姿勢 → está。" },
  { type: "fill", cat: "state", sentence: "El jugador ___ mareado después del golpe.", gloss: "這名 球員 ___ 頭暈的 在…之後 這個 撞擊", zh: "那名球員被撞之後頭暈。", answer: "está", options: ["está", "se marea"], reason: "mareado 是身體狀態 → está。" },
  { type: "fill", cat: "state", sentence: "Los alumnos ___ concentrados.", gloss: "這些 學生 ___ 專注的", zh: "學生們很專注。", answer: "están", options: ["están", "se concentran"], reason: "concentrados 是當下的狀態 → están。" },
  { type: "fill", cat: "state", sentence: "Mi madre ___ muy ilusionada con el viaje.", gloss: "我的 媽媽 ___ 很 滿心期待的 對 這趟 旅行", zh: "我媽媽對這趟旅行滿心期待。", answer: "está", options: ["está", "se ilusiona"], reason: "ilusionada 是情緒狀態 → está。" },
  { type: "fill", cat: "state", sentence: "El niño ___ desanimado porque perdió el partido.", gloss: "這個 小男孩 ___ 沮喪的 因為 他輸了 這場 比賽", zh: "小男孩輸了比賽，很沮喪。", answer: "está", options: ["está", "se desanima"], reason: "desanimado 是情緒狀態 → está。" },

  // ---------------- 挑錯 ----------------
  { type: "tf", cat: "err", sentence: "Me lavo mis manos.", zh: "我洗手。", ok: false, fix: "Me lavo las manos.", reason: "反身代名詞已經表示「自己的」，身體部位用定冠詞，不用所有格。" },
  { type: "tf", cat: "err", sentence: "Ella se cepilla sus dientes.", zh: "她刷牙。", ok: false, fix: "Ella se cepilla los dientes.", reason: "身體部位用定冠詞 los,不用 sus。" },
  { type: "tf", cat: "err", sentence: "Me pongo mi abrigo.", zh: "我穿上外套。", ok: false, fix: "Me pongo el abrigo.", reason: "自己身上的衣物也用定冠詞。" },
  { type: "tf", cat: "err", sentence: "Nosotros nos desayunamos a las ocho.", zh: "我們八點吃早餐。", ok: false, fix: "Nosotros desayunamos a las ocho.", reason: "desayunar 不是反身動詞。" },
  { type: "tf", cat: "err", sentence: "Yo me acuesto a las once.", zh: "我十一點上床睡覺。", ok: true, reason: "acostarse 變根 o → ue,me acuesto 正確。" },
  { type: "tf", cat: "err", sentence: "Nosotros nos acuestamos tarde.", zh: "我們很晚才睡。", ok: false, fix: "Nosotros nos acostamos tarde.", reason: "變根動詞的 nosotros 不變根。" },
  { type: "tf", cat: "err", sentence: "Mi hermano levanta a las seis.", zh: "我哥哥六點起床。", ok: false, fix: "Mi hermano se levanta a las seis.", reason: "自己起床要用反身動詞，少了 se。" },
  { type: "tf", cat: "err", sentence: "Voy a ducharse ahora.", zh: "我現在要去淋浴。", ok: false, fix: "Voy a ducharme ahora.", reason: "主詞是 yo,原形後面的代名詞也要用 me。" },
  { type: "tf", cat: "err", sentence: "¿Cómo se llamas?", zh: "你叫什麼名字?", ok: false, fix: "¿Cómo te llamas?", reason: "tú 的反身代名詞是 te。" },
  { type: "tf", cat: "err", sentence: "Los niños se ponen el pijama.", zh: "孩子們換上睡衣。", ok: true, reason: "ellos → se ponen,衣物用定冠詞 el,正確。" },
  { type: "tf", cat: "err", sentence: "¡Levantate ya!", zh: "(你)快起床!", ok: false, fix: "¡Levántate ya!", reason: "接上 te 之後要補重音符號。" },
  { type: "tf", cat: "err", sentence: "Ella se viste de rojo hoy.", zh: "她今天穿紅色。", ok: true, reason: "vestirse 變根 e → i,se viste 正確。" },
  { type: "tf", cat: "err", sentence: "Nosotros se equivocamos.", zh: "我們搞錯了。", ok: false, fix: "Nosotros nos equivocamos.", reason: "nosotros 的反身代名詞是 nos。" },
  { type: "tf", cat: "err", sentence: "Me despido de mis amigos.", zh: "我跟朋友道別。", ok: true, reason: "道別 = despedirse de,me despido 正確。" },
  { type: "tf", cat: "err", sentence: "El jefe se despide a dos empleados.", zh: "老闆解僱了兩名員工。", ok: false, fix: "El jefe despide a dos empleados.", reason: "解僱是 despedir,不加 se;despedirse 是道別。" },
  { type: "tf", cat: "err", sentence: "El agua se convierte en vapor.", zh: "水變成水蒸氣。", ok: true, reason: "convertirse en = 變成，se convierte 正確。" },
  { type: "tf", cat: "err", sentence: "Ella se suscribe a muchos canales.", zh: "她訂閱很多頻道。", ok: true, reason: "suscribirse a algo,正確。" },
  { type: "tf", cat: "err", sentence: "Ellos se diverten en la fiesta.", zh: "他們在派對上玩得很開心。", ok: false, fix: "Ellos se divierten en la fiesta.", reason: "divertirse 變根 e → ie → se divierten。" },
];

// v4.30.0: 職業與工作(來源：上課投影片「¿A qué te dedicas?」)
const GRAMMAR_PROFESSIONS = [
  {
    title: "怎麼問「你是做什麼工作的？」",
    body: "¿A qué te dedicas? 最自然、最道地，適合社交場合和日常聊天，問學生、退休或在工作的人都可以。¿Qué haces? 比較口語、範圍廣，容易被聽成「你現在在做什麼？」，除非已經在聊工作，不然少單獨用來問職業。¿Qué eres? 聽起來像在問「你是什麼東西？」，不建議用來問職業。",
    examples: ["¿A qué te dedicas?(你從事什麼行業?)"],
  },
  {
    title: "核心片語：dedicarse a = 從事於、以…為業",
    body: "dedicar(奉獻、投入)+ se(反身代名詞，跟著主詞變)+ a(介系詞，後面接領域或動作)。a 後面可以接名詞(領域、行業),也可以接原形動詞(具體在做的事)。a + el 要合寫成 al。",
    examples: ["Me dedico a la medicina.(我從事醫學工作)", "Me dedico a enseñar español.(我的工作是教西班牙文)", "Mi hermano se dedica al diseño gráfico."],
  },
  {
    title: "反身代名詞跟著主詞變",
    body: "yo → me、tú → te、él / ella / usted → se、nosotros/as → nos、vosotros/as → os、ellos / ellas / ustedes → se。疑問句因為 dedicarse 固定搭配 a,a 要放到 qué 前面，不要漏掉。",
    examples: ["Te dedicas a algo.(你從事某件事)", "¿A qué te dedicas?", "¿A qué se dedica tu padre?"],
  },
  {
    title: "其他問法：問工作、問第三人",
    body: "¿En qué trabajas? 直接問有薪工作，適合熟人和日常對話。¿Cuál es tu profesión? 語氣較正式，常見於表格、面試或官方場合。問別人的家人時，用 se dedica / trabaja 搭配 su。",
    examples: ["¿A qué se dedica su esposo?(最自然、禮貌)", "¿En qué trabaja su esposo?(日常直接)", "¿Cuál es la profesión de su esposo?(較正式)"],
  },
  {
    title: "回答①:Trabajo en + 產業/領域、工作地點/公司",
    body: "Trabajo en 後面可以接產業領域，也可以接工作地點或公司名稱。",
    examples: ["Trabajo en tecnología.(我在科技業工作)", "Trabajo en marketing.(我做行銷)", "Trabajo en un hospital.(我在一家醫院工作)", "Trabajo en Google."],
  },
  {
    title: "回答②:Soy + 職業(通常不加 un / una)",
    body: "說自己的職業身分時，職業名詞前面通常不加冠詞。但職業前後再加形容詞描述時，就要加 un / una。",
    examples: ["Soy profesora.(我是老師)", "Soy ingeniero.(我是工程師)", "Soy una profesora muy paciente.(加了形容詞 → 要加 una)"],
  },
  {
    title: "回答③:Trabajo como / de + 職業",
    body: "Trabajar como 較正式、專業，強調職能角色或專業頭銜，常見於履歷、面試、商務場合。Trabajar de 較口語、日常，偏向目前實際在做的工作、兼職或臨時工作。",
    examples: ["Trabajo como diseñador.(我擔任設計師)", "Trabajo de cocinero.(我做廚師的工作)"],
  },
  {
    title: "Soy 和 Trabajo de 有什麼不同?",
    body: "Soy médico 強調核心專業身分，就算今天休假、暫時沒在醫院工作，仍然是醫生。Trabajo de camarero 強調目前正在做的具體工作崗位。Soy profesora 是職業身分，Trabajo en educación 是產業領域。",
    examples: ["Soy abogado, pero ahora trabajo de camarero.(我是律師，但我現在在做服務生)"],
  },
  {
    title: "把資訊組合起來，回答更完整",
    body: "先說自己在哪個領域工作，再補充具體職稱或工作地點；也可以反過來，依對話情境選最想強調的資訊。",
    examples: ["Soy médica, trabajo en un hospital.(我是醫生，在一家醫院工作)", "Trabajo en finanzas, soy contador.(我在金融業工作，是一名會計師)"],
  },
];
