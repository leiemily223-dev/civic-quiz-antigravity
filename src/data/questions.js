export const CLASS_SIZE = 17;

export const UNITS = [
  '全部題目',
  '單元三 愛情大串燒',
  '單元四 友誼萬歲',
  '單元五 性別與角色'
];

// 嚴格按照 工作紙(4) 單元三 → 工作紙(5) 單元四 → 工作紙(6) 單元五 的教學順序與各題型順序
export const SECTION_ORDER = [
  'u3-tf',
  'u3-choice',
  'u3-fill',
  'u3-think',
  'u3-judge',
  'u3-behavior',
  'u4-tf',
  'u4-choice',
  'u4-fill',
  'u4-judge',
  'u4-match',
  'u5-tf',
  'u5-choice',
  'u5-fill',
  'u5-scene',
  'u5-match'
];

export const AVATARS = [
  '🐼', '🦊', '🐯', '🦁', '🐸', '🐧',
  '🐙', '🦄', '🦖', '🐝', '🦉', '🐬',
  '💖', '🤝', '🌈', '🌟', '🚀', '🎓'
];

export const AVATAR_COLORS = [
  { id: 'indigo', label: '靛藍', bg: 'bg-indigo-500', light: 'bg-indigo-100 text-indigo-800 border-indigo-200' },
  { id: 'rose', label: '珊瑚紅', bg: 'bg-rose-500', light: 'bg-rose-100 text-rose-800 border-rose-200' },
  { id: 'emerald', label: '翡翠綠', bg: 'bg-emerald-500', light: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
  { id: 'amber', label: '陽光黃', bg: 'bg-amber-500', light: 'bg-amber-100 text-amber-800 border-amber-200' },
  { id: 'sky', label: '天空藍', bg: 'bg-sky-500', light: 'bg-sky-100 text-sky-800 border-sky-200' },
  { id: 'violet', label: '紫羅蘭', bg: 'bg-violet-500', light: 'bg-violet-100 text-violet-800 border-violet-200' }
];

export const OPTION_STYLES = [
  { shape: '▲', bg: 'bg-rose-500 hover:bg-rose-600', bar: 'bg-rose-500' },
  { shape: '◆', bg: 'bg-blue-500 hover:bg-blue-600', bar: 'bg-blue-500' },
  { shape: '●', bg: 'bg-amber-500 hover:bg-amber-600', bar: 'bg-amber-500' },
  { shape: '■', bg: 'bg-emerald-500 hover:bg-emerald-600', bar: 'bg-emerald-500' }
];

export const TIME_OPTIONS = [
  { label: '15秒', value: 15 },
  { label: '20秒', value: 20 },
  { label: '30秒', value: 30 },
  { label: '45秒', value: 45 },
  { label: '不限時', value: 0 }
];

const RAW_QUESTIONS = [
  // ==================== 工作紙(4) 單元三 愛情大串燒（31 題） ====================
  // 單元三 一、是非題（9 題）
  {
    id: 'u3-tf1',
    unit: '單元三 愛情大串燒',
    section: 'u3-tf',
    sectionLabel: '單元三 是非題',
    type: 'choice',
    prompt: '【是非題 1】應從朋友做起，了解他的為人，才決定是否交往。',
    options: ['⭕ 正確（Ｏ）', '❌ 不正確（Ｘ）'],
    answer: 0,
    explain: '正確（Ｏ）。遇到心儀對象時，應先由朋友基礎開始，從日常相處中了解對方的人品和性格，再決定是否交往。'
  },
  {
    id: 'u3-tf2',
    unit: '單元三 愛情大串燒',
    section: 'u3-tf',
    sectionLabel: '單元三 是非題',
    type: 'choice',
    prompt: '【是非題 2】應從個人的心理、生理和思想是否均已成熟來判斷能否談戀愛。',
    options: ['⭕ 正確（Ｏ）', '❌ 不正確（Ｘ）'],
    answer: 0,
    explain: '正確（Ｏ）。談戀愛需要承擔責任，因此應評估個人的心理、生理與思想是否均已成熟。'
  },
  {
    id: 'u3-tf3',
    unit: '單元三 愛情大串燒',
    section: 'u3-tf',
    sectionLabel: '單元三 是非題',
    type: 'choice',
    prompt: '【是非題 3】在愛情三角理論中，若愛情缺乏了親密和承諾，就不會是真愛。',
    options: ['⭕ 正確（Ｏ）', '❌ 不正確（Ｘ）'],
    answer: 0,
    explain: '正確（Ｏ）。真正的愛情必須同時具備「激情、親密、承諾」三個元素，缺一不可；只有激情而缺乏親密和承諾只是「迷戀」。'
  },
  {
    id: 'u3-tf4',
    unit: '單元三 愛情大串燒',
    section: 'u3-tf',
    sectionLabel: '單元三 是非題',
    type: 'choice',
    prompt: '【是非題 4】單憑外在行為不能完全判斷兩人是否正在談戀愛。',
    options: ['⭕ 正確（Ｏ）', '❌ 不正確（Ｘ）'],
    answer: 0,
    explain: '正確（Ｏ）。例如一起溫習、吃飯等外在行為，普通朋友或好朋友也會做，不能單憑外在行為判斷是否在談戀愛。'
  },
  {
    id: 'u3-tf5',
    unit: '單元三 愛情大串燒',
    section: 'u3-tf',
    sectionLabel: '單元三 是非題',
    type: 'choice',
    prompt: '【是非題 5】一個人能有幾百個普通朋友，但真正能夠信任和分享心事的「知心好友」卻很少。',
    options: ['⭕ 正確（Ｏ）', '❌ 不正確（Ｘ）'],
    answer: 0,
    explain: '正確（Ｏ）。普通朋友可以有很多，但了解最深、互信互諒的知心好友（知己）在人生中人數極少。'
  },
  {
    id: 'u3-tf6',
    unit: '單元三 愛情大串燒',
    section: 'u3-tf',
    sectionLabel: '單元三 是非題',
    type: 'choice',
    prompt: '【是非題 6】朋友之間如果意見不一樣，可以好好溝通並互相尊重。',
    options: ['⭕ 正確（Ｏ）', '❌ 不正確（Ｘ）'],
    answer: 0,
    explain: '正確（Ｏ）。每個人都有不同想法，意見分歧時應理性溝通並互相尊重。'
  },
  {
    id: 'u3-tf7',
    unit: '單元三 愛情大串燒',
    section: 'u3-tf',
    sectionLabel: '單元三 是非題',
    type: 'choice',
    prompt: '【是非題 7】只要別人對自己好、請自己吃東西，就代表對方一定是在跟我談戀愛。',
    options: ['⭕ 正確（Ｏ）', '❌ 不正確（Ｘ）'],
    answer: 1,
    explain: '不正確（Ｘ）。對別人友善或請吃東西也可能只是出於友情或禮貌，不能單憑這些行為就認定對方在談戀愛。'
  },
  {
    id: 'u3-tf8',
    unit: '單元三 愛情大串燒',
    section: 'u3-tf',
    sectionLabel: '單元三 是非題',
    type: 'choice',
    prompt: '【是非題 8】當覺得戀人的要求（如過度身體接觸）讓自己感到不舒服時，我有權利勇敢說「不」。',
    options: ['⭕ 正確（Ｏ）', '❌ 不正確（Ｘ）'],
    answer: 0,
    explain: '正確（Ｏ）。每個人都有身體自主權，面對令自己不舒服的要求，都有權利堅定且勇敢地說「不」。'
  },
  {
    id: 'u3-tf9',
    unit: '單元三 愛情大串燒',
    section: 'u3-tf',
    sectionLabel: '單元三 是非題',
    type: 'choice',
    prompt: '【是非題 9】如果失戀分手了，可以在網絡上寫難聽的話罵對方來宣泄情緒。',
    options: ['⭕ 正確（Ｏ）', '❌ 不正確（Ｘ）'],
    answer: 1,
    explain: '不正確（Ｘ）。失戀時應以健康的方式疏導情緒，在網絡上辱罵對方不但傷害他人，亦可能構成網絡欺凌或觸犯法律。'
  },

  // 單元三 二、選擇題（5 題）
  {
    id: 'u3-c1',
    unit: '單元三 愛情大串燒',
    section: 'u3-choice',
    sectionLabel: '單元三 選擇題',
    type: 'choice',
    prompt: '【選擇題 1】「朋友間」的交往應（　）？',
    options: ['A. 有親密的行為', 'B. 一腳踏兩船', 'C. 互相欺騙', 'D. 彼此尊重'],
    answer: 3,
    explain: '朋友之間的交往應以「彼此尊重」為基礎，互信互諒。'
  },
  {
    id: 'u3-c2',
    unit: '單元三 愛情大串燒',
    section: 'u3-choice',
    sectionLabel: '單元三 選擇題',
    type: 'choice',
    prompt: '【選擇題 2】真愛是（　）？',
    options: ['A. 存有私心', 'B. 尊重瞭解', 'C. 單方追求', 'D. 不用負責任'],
    answer: 1,
    explain: '真愛建立在雙方互相尊重、深入了解、共同付出與承擔責任的基礎上。'
  },
  {
    id: 'u3-c3',
    unit: '單元三 愛情大串燒',
    section: 'u3-choice',
    sectionLabel: '單元三 選擇題',
    type: 'choice',
    prompt: '【選擇題 3】愛情和友情的分別，「正確」的是：',
    options: [
      'A. 愛情是專一，朋友的數目可無限',
      'B. 愛情是數目可無限，朋友應專一',
      'C. 愛情和友情都是別有用心的',
      'D. 朋友應不用保持距離'
    ],
    answer: 0,
    explain: '「愛情」是專一的，不可一腳踏兩船；而「友情」對象的性別和數量均無限制。'
  },
  {
    id: 'u3-c4',
    unit: '單元三 愛情大串燒',
    section: 'u3-choice',
    sectionLabel: '單元三 選擇題',
    type: 'choice',
    prompt: '【選擇題 4】愛情應該（　）？',
    options: ['A. 單方的傾慕', 'B. 雙方的共同付出', 'C. 隨便發生性行為', 'D. 不用負責任'],
    answer: 1,
    explain: '健康的愛情需要「雙方的共同付出」、彼此珍惜與承擔責任。'
  },
  {
    id: 'u3-c5',
    unit: '單元三 愛情大串燒',
    section: 'u3-choice',
    sectionLabel: '單元三 選擇題',
    type: 'choice',
    prompt: '【選擇題 5】談「戀愛的目的」是甚麼？',
    options: ['A. 找一個互相扶持的伴侶', 'B. 隨便發生性行為', 'C. 找個玩伴', 'D. 找人送禮物'],
    answer: 0,
    explain: '談戀愛的目的是尋找一個志同道合、能互相扶持與共同成長的伴侶。'
  },

  // 單元三 三、選詞填充（6 題）
  {
    id: 'u3-f1',
    unit: '單元三 愛情大串燒',
    section: 'u3-fill',
    sectionLabel: '單元三 選詞填充',
    type: 'choice',
    prompt: '【選詞填充 1】真正的愛情包括三個元素：（　）、（　），和（　），缺一不可。',
    options: ['激情、親密、承諾', '迷戀、友愛、身體', '情緒、尊重、幸福', '異性、朋友、開始'],
    answer: 0,
    explain: '根據愛情三角理論，真正的愛情包括「激情」、「親密」和「承諾」三個元素，缺一不可。'
  },
  {
    id: 'u3-f2',
    unit: '單元三 愛情大串燒',
    section: 'u3-fill',
    sectionLabel: '單元三 選詞填充',
    type: 'choice',
    prompt: '【選詞填充 2】激情是一種（　）經驗，在一段感情（　）的時候，情侶大都有這種激情。若只有激情而欠缺親密和承諾，這只是（　）。',
    options: ['情緒；開始；迷戀', '身體；開始；友愛', '情緒；幸福；真愛', '尊重；無條件；迷戀'],
    answer: 0,
    explain: '激情是一種「情緒」經驗，常出現在感情「開始」的時候；若只有激情而欠缺親密和承諾，這只是「迷戀」。'
  },
  {
    id: 'u3-f3',
    unit: '單元三 愛情大串燒',
    section: 'u3-fill',
    sectionLabel: '單元三 選詞填充',
    type: 'choice',
    prompt: '【選詞填充 3】親密並不指（　）的接觸，而是指建立愛、接納及多方面交流。若只有親密而欠缺激情和承諾，這只是（　）。',
    options: ['身體；友愛', '情緒；迷戀', '異性；朋友', '身體；承諾'],
    answer: 0,
    explain: '親密並不指「身體」的接觸，而是思想與感情的交流；若只有親密而欠缺激情和承諾，這只是「友愛」。'
  },
  {
    id: 'u3-f4',
    unit: '單元三 愛情大串燒',
    section: 'u3-fill',
    sectionLabel: '單元三 選詞填充',
    type: 'choice',
    prompt: '【選詞填充 4】承諾是為對方的（　）著想，承擔愛的重責，並（　）接納對方。承諾需要慢慢建立，因應感情的深淺，而逐步遞增。',
    options: ['幸福；無條件', '情緒；開始', '身體；尊重', '幸福；迷戀'],
    answer: 0,
    explain: '承諾是為對方的「幸福」著想，承擔愛的重責，並「無條件」接納對方。'
  },
  {
    id: 'u3-f5',
    unit: '單元三 愛情大串燒',
    section: 'u3-fill',
    sectionLabel: '單元三 選詞填充',
    type: 'choice',
    prompt: '【選詞填充 5】愛情中，雙方應該互相（　）。',
    options: ['尊重', '迷戀', '身體', '開始'],
    answer: 0,
    explain: '愛情中，雙方應該互相「尊重」。'
  },
  {
    id: 'u3-f6',
    unit: '單元三 愛情大串燒',
    section: 'u3-fill',
    sectionLabel: '單元三 選詞填充',
    type: 'choice',
    prompt: '【選詞填充 6】青少年可先由大夥兒社交活動中，學習與（　）相處的技巧。遇到心儀的對象，應先由（　）基礎開始，了解對方的人品性格。',
    options: ['異性；朋友', '朋友；異性', '情緒；承諾', '異性；迷戀'],
    answer: 0,
    explain: '青少年可透過大夥兒社交活動學習與「異性」相處，遇到心儀對象時應先由「朋友」基礎開始了解對方。'
  },

  // 單元三 四、思考題（愛情三角理論個案，3 題）
  {
    id: 'u3-t1',
    unit: '單元三 愛情大串燒',
    section: 'u3-think',
    sectionLabel: '單元三 思考題（愛情三角）',
    type: 'choice',
    prompt: '【思考題 1】小儀：「隔壁班有個男風紀，好有型呀！他的外表又靚仔又正義，尤其是眼神呀，我眼定定看著他呢！我想我是戀愛了吧！」請問小儀的情況屬於愛情三角中的哪一項？是迷戀還是真愛？',
    image: './images/u3-love-triangle.png',
    imageCaption: '愛情三角理論示意圖（激情、親密、承諾）',
    options: [
      '只有「激情」，這是「迷戀」',
      '只有「親密」，這是「友愛」',
      '只有「承諾」，這是「真愛」',
      '三者俱備，這是「真愛」'
    ],
    answer: 0,
    explain: '小儀只是喜歡「他的外表」，並未真正了解對方，這樣只有「激情」，所以她只是「迷戀」。'
  },
  {
    id: 'u3-t2',
    unit: '單元三 愛情大串燒',
    section: 'u3-think',
    sectionLabel: '單元三 思考題（愛情三角）',
    type: 'choice',
    prompt: '【思考題 2】陳先生與美妮由大學朋友開始，相處中了解彼此、興趣相投，拍拖經歷風風雨雨仍願意作出承諾一起面對，最後結婚。這段感情屬於？',
    image: './images/u3-love-triangle.png',
    imageCaption: '愛情三角理論示意圖（激情、親密、承諾）',
    options: [
      '具備激情、親密與彼此「作出承諾」，這是「真愛」',
      '只有「激情」，這是「迷戀」',
      '只有「親密」，缺少「承諾」',
      '只有「承諾」，沒有感情聯繫'
    ],
    answer: 0,
    explain: '他們經歷長時間相處，有著深厚情感聯繫（親密）、彼此吸引（激情），在困難時互相扶持並願意「作出承諾」，因此是「真愛」。'
  },
  {
    id: 'u3-t3',
    unit: '單元三 愛情大串燒',
    section: 'u3-think',
    sectionLabel: '單元三 思考題（愛情三角）',
    type: 'choice',
    prompt: '【思考題 3】安仔和美美拍拖 9 個月相處甜蜜，但美美卻說「如果有更好的男孩子去追她，她會考慮分手…」。請問這段關係缺少了哪一個元素？',
    image: './images/u3-love-triangle.png',
    imageCaption: '愛情三角理論示意圖（激情、親密、承諾）',
    options: [
      '缺少「承諾」，所以他們並不是「真愛」',
      '缺少「激情」，所以他們是「真愛」',
      '缺少「親密」，所以他們是「迷戀」',
      '三者俱備，只是還沒結婚'
    ],
    answer: 0,
    explain: '美美在這段關係中沒有對安仔專一，因此缺少了「承諾」，他們並不是「真愛」。'
  },

  // 單元三 五、判斷題（5 題）
  {
    id: 'u3-j1',
    unit: '單元三 愛情大串燒',
    section: 'u3-judge',
    sectionLabel: '單元三 判斷題',
    type: 'choice',
    prompt: '【判斷題 1】婷婷因為偉明英俊便愛上了他。請問這是否真愛？為什麼？',
    options: [
      '否，只是被外表吸引的激情（迷戀），缺乏了解與承諾',
      '是，一見鍾情就代表找到了真愛',
      '是，只要外表英俊就會幸福',
      '否，因為男生不應該英俊'
    ],
    answer: 0,
    explain: '否。只因外表英俊而動心屬於短暫的「激情（迷戀）」，欠缺深入相處建立的親密與承諾，不是真愛。'
  },
  {
    id: 'u3-j2',
    unit: '單元三 愛情大串燒',
    section: 'u3-judge',
    sectionLabel: '單元三 判斷題',
    type: 'choice',
    prompt: '【判斷題 2】美美和志明每天一起溫習，他們是否談戀愛了？',
    options: [
      '否，單憑一起溫習的外在行為不能判斷是在談戀愛',
      '是，男女同學每天在一起就一定是情侶',
      '是，只有情侶才會互相幫助溫習',
      '否，因為情侶從不會一起溫習'
    ],
    answer: 0,
    explain: '否。單憑外在行為不能完全判斷兩人是否正在談戀愛，他們也可能是互相鼓勵學習的好朋友。'
  },
  {
    id: 'u3-j3',
    unit: '單元三 愛情大串燒',
    section: 'u3-judge',
    sectionLabel: '單元三 判斷題',
    type: 'choice',
    prompt: '【判斷題 3】小明見小娟樣子可愛，應否拍拖？',
    options: [
      '否，不應只看外表，應先從朋友做起了解對方的為人',
      '是，樣子可愛就應該馬上表白拍拖',
      '是，拍拖之後再慢慢看合不合得來就好',
      '否，因為學生永遠不能結交異性朋友'
    ],
    answer: 0,
    explain: '否。不應只憑外表決定拍拖，應先從朋友做起，從相處中了解對方的性格和人品。'
  },
  {
    id: 'u3-j4',
    unit: '單元三 愛情大串燒',
    section: 'u3-judge',
    sectionLabel: '單元三 判斷題',
    type: 'choice',
    prompt: '【判斷題 4】小方通過朋友介紹見過小薇一面，已經通過幾次電話，應否進入戀人階段？',
    options: [
      '否，彼此相處時間太短、了解不足，應先由朋友慢慢相處',
      '是，已經見過面又通電話，足夠成為戀人',
      '是，朋友介紹的人一定完全可靠',
      '否，以後不應該再跟對方聯絡'
    ],
    answer: 0,
    explain: '否。只見過一面和通幾次電話，對彼此的為人與價值觀仍未深入了解，應先維持朋友階段。'
  },
  {
    id: 'u3-j5',
    unit: '單元三 愛情大串燒',
    section: 'u3-judge',
    sectionLabel: '單元三 判斷題',
    type: 'choice',
    prompt: '【判斷題 5】小明畢業後，未找到一份穩定收入的工作，每日只顧著打遊戲，可否開始談戀愛？',
    options: [
      '否，思想和生活態度尚未成熟，缺乏責任感與承擔能力',
      '是，已經畢業了，有沒有工作都沒關係',
      '是，找個伴侶陪他一起打遊戲更好',
      '否，因為畢業後就不能談戀愛'
    ],
    answer: 0,
    explain: '否。談戀愛需要心理、思想成熟與承擔責任的能力，小明尚未建立負責任的生活態度，暫不適合談戀愛。'
  },

  // 單元三 六、戀人間合宜的行為（3 題）
  {
    id: 'u3-b1',
    unit: '單元三 愛情大串燒',
    section: 'u3-behavior',
    sectionLabel: '單元三 合宜行為辨識',
    type: 'choice',
    prompt: '【合宜行為 1】以下哪一組全部屬於「戀人間合宜的行為」？',
    options: [
      '看電影、替對方分憂、一起溫習、一起做義工',
      '讚美、逛街、發脾氣、欺騙對方',
      '吃飯、講電話、故意拍打對方、一起運動',
      '唱歌、牽手、要求對方送貴重禮物、玩遊戲機'
    ],
    answer: 0,
    explain: '看電影、替對方分憂、一起溫習、一起做義工、讚美、逛街、一起運動、講電話、唱歌、牽手、吃飯等都是健康合宜的相處行為。'
  },
  {
    id: 'u3-b2',
    unit: '單元三 愛情大串燒',
    section: 'u3-behavior',
    sectionLabel: '單元三 合宜行為辨識',
    type: 'choice',
    prompt: '【合宜行為 2】以下哪一項「不屬於」戀人間合宜的行為？',
    options: [
      '向對方「講粗口」或故意拍打對方',
      '一起運動和看電影',
      '在對方遇上困難時替對方分憂',
      '真誠讚美對方的優點'
    ],
    answer: 0,
    explain: '向對方講粗口、故意拍打對方、發脾氣、欺騙對方、要求對方送貴重禮物都屬於不合宜的行為，會傷害彼此感情。'
  },
  {
    id: 'u3-b3',
    unit: '單元三 愛情大串燒',
    section: 'u3-behavior',
    sectionLabel: '單元三 合宜行為辨識',
    type: 'choice',
    prompt: '【合宜行為 3】以下哪一組全部都是戀人間「不合宜」的行為？',
    options: [
      '發脾氣、要求對方送貴重禮物、欺騙對方',
      '牽手、擁抱、搭肩膊',
      '吃飯、去旅行、講電話',
      '一起溫習、一起做義工、玩遊戲機'
    ],
    answer: 0,
    explain: '發脾氣、要求對方送貴重禮物、欺騙對方、故意拍打對方及向對方講粗口，都是缺乏尊重與誠信的不合宜行為。'
  },

  // ==================== 工作紙(5) 單元四 友誼萬歲（29 題） ====================
  // 單元四 一、是非題（9 題）
  {
    id: 'u4-tf1',
    unit: '單元四 友誼萬歲',
    section: 'u4-tf',
    sectionLabel: '單元四 是非題',
    type: 'choice',
    prompt: '【是非題 1】「愛情」是專一的，不可一腳踏兩船；而「友情」對象的性別和數量均無限制。',
    options: ['⭕ 正確（Ｏ）', '❌ 不正確（Ｘ）'],
    answer: 0,
    explain: '正確（Ｏ）。愛情講求專一；友情則不論對象的性別與人數，可以廣交益友。'
  },
  {
    id: 'u4-tf2',
    unit: '單元四 友誼萬歲',
    section: 'u4-tf',
    sectionLabel: '單元四 是非題',
    type: 'choice',
    prompt: '【是非題 2】朋友之間的交往不需要特別要求安全感，但應該保持適當的社交距離。',
    options: ['⭕ 正確（Ｏ）', '❌ 不正確（Ｘ）'],
    answer: 1,
    explain: '不正確（Ｘ）。朋友之間的交往同樣需要建立「安全感」與信任，同時亦要保持適當的社交距離與界線。'
  },
  {
    id: 'u4-tf3',
    unit: '單元四 友誼萬歲',
    section: 'u4-tf',
    sectionLabel: '單元四 是非題',
    type: 'choice',
    prompt: '【是非題 3】朋友是基於時間培養、互相尊重瞭解和共同付出。',
    options: ['⭕ 正確（Ｏ）', '❌ 不正確（Ｘ）'],
    answer: 0,
    explain: '正確（Ｏ）。真摯的友誼需要時間經營，以及雙方的尊重、理解與付出。'
  },
  {
    id: 'u4-tf4',
    unit: '單元四 友誼萬歲',
    section: 'u4-tf',
    sectionLabel: '單元四 是非題',
    type: 'choice',
    prompt: '【是非題 4】當朋友被別人誤會或欺負時，會主動替他們辯護。',
    options: ['⭕ 正確（Ｏ）', '❌ 不正確（Ｘ）'],
    answer: 0,
    explain: '正確（Ｏ）。在朋友被誤會或欺負時挺身而出、給予支持，是真朋友的表現。'
  },
  {
    id: 'u4-tf5',
    unit: '單元四 友誼萬歲',
    section: 'u4-tf',
    sectionLabel: '單元四 是非題',
    type: 'choice',
    prompt: '【是非題 5】對朋友無法給予基本的信任，經常懷疑對方。',
    options: ['⭕ 正確（Ｏ）', '❌ 不正確（Ｘ）'],
    answer: 1,
    explain: '不正確（Ｘ）。信任是友誼的基石，經常無故懷疑對方會破壞彼此關係。'
  },
  {
    id: 'u4-tf6',
    unit: '單元四 友誼萬歲',
    section: 'u4-tf',
    sectionLabel: '單元四 是非題',
    type: 'choice',
    prompt: '【是非題 6】能夠尊重朋友的隱私，不隨便翻看對方的私人物品。',
    options: ['⭕ 正確（Ｏ）', '❌ 不正確（Ｘ）'],
    answer: 0,
    explain: '正確（Ｏ）。尊重對方的隱私和界線，不隨便翻看私人物品，是良好交友的表現。'
  },
  {
    id: 'u4-tf7',
    unit: '單元四 友誼萬歲',
    section: 'u4-tf',
    sectionLabel: '單元四 是非題',
    type: 'choice',
    prompt: '【是非題 7】能夠給予朋友情緒支持，在其失落時陪伴左右。',
    options: ['⭕ 正確（Ｏ）', '❌ 不正確（Ｘ）'],
    answer: 0,
    explain: '正確（Ｏ）。在朋友低落時傾聽陪伴、給予情緒支持，能讓友誼更深厚。'
  },
  {
    id: 'u4-tf8',
    unit: '單元四 友誼萬歲',
    section: 'u4-tf',
    sectionLabel: '單元四 是非題',
    type: 'choice',
    prompt: '【是非題 8】答應了為朋友保守祕密，卻向其他人洩露朋友的秘密。',
    options: ['⭕ 正確（Ｏ）', '❌ 不正確（Ｘ）'],
    answer: 1,
    explain: '不正確（Ｘ）。嚴守秘密是交友的重要守則，洩露朋友秘密會嚴重破壞信任。'
  },
  {
    id: 'u4-tf9',
    unit: '單元四 友誼萬歲',
    section: 'u4-tf',
    sectionLabel: '單元四 是非題',
    type: 'choice',
    prompt: '【是非題 9】能夠與朋友一起分享自己的感覺與成就。',
    options: ['⭕ 正確（Ｏ）', '❌ 不正確（Ｘ）'],
    answer: 0,
    explain: '正確（Ｏ）。坦誠與朋友分享喜怒哀樂與成就，能增進彼此了解和感情。'
  },

  // 單元四 二、選擇題（3 題）
  {
    id: 'u4-c1',
    unit: '單元四 友誼萬歲',
    section: 'u4-choice',
    sectionLabel: '單元四 選擇題',
    type: 'choice',
    prompt: '【選擇題 1】哪一項是網上交友的正確態度？',
    options: [
      'A. 時刻保障個人隱私，不輕信對方的甜言蜜語',
      'B. 接受網上朋友提出的任何親密要求',
      'C. 只要覺得好玩，隨便泄露同學的聯絡電話'
    ],
    answer: 0,
    explain: '網上交友必須時刻保護個人及他人隱私，提高警覺，不輕信甜言蜜語。'
  },
  {
    id: 'u4-c2',
    unit: '單元四 友誼萬歲',
    section: 'u4-choice',
    sectionLabel: '單元四 選擇題',
    type: 'choice',
    prompt: '【選擇題 2】哪一項是危險的網上交友行為？',
    options: [
      'A. 確保個人資料（真實姓名、住址等）不外洩',
      'B. 網友提出見面時，立刻答應並單獨赴約',
      'C. 與網友見面時，選擇在白天及人流較多的公共場合'
    ],
    answer: 1,
    explain: '單獨與網友見面風險極高，隨時可能遭遇詐騙或人身安全威脅，切勿輕易答應單獨赴約。'
  },
  {
    id: 'u4-c3',
    unit: '單元四 友誼萬歲',
    section: 'u4-choice',
    sectionLabel: '單元四 選擇題',
    type: 'choice',
    prompt: '【選擇題 3】哪一項是網上交友的風險？',
    options: [
      'A. 交流看法與心得，求助有門，是廣闊可靠的支援網絡',
      'B. 不善辭令或沒自信的人，網上也可透過文字暢所欲言',
      'C. 上傳虛假的帥哥或美女頭像，以欺騙別人的感情'
    ],
    answer: 2,
    explain: '網上身份容易偽造，不法分子常使用虛假頭像欺騙感情或金錢，屬於網上交友的風險（A、B 為好處）。'
  },

  // 單元四 三、填充題（友誼的四個層次，4 題）
  {
    id: 'u4-f1',
    unit: '單元四 友誼萬歲',
    section: 'u4-fill',
    sectionLabel: '單元四 填充題',
    type: 'choice',
    prompt: '【填充題 1】（　）：碰見時彼此點點頭，打招呼。',
    options: ['點頭朋友', '普通朋友', '好朋友', '知己'],
    answer: 0,
    explain: '「點頭朋友」是指碰見時僅彼此點點頭、打招呼的淺交朋友。'
  },
  {
    id: 'u4-f2',
    unit: '單元四 友誼萬歲',
    section: 'u4-fill',
    sectionLabel: '單元四 填充題',
    type: 'choice',
    prompt: '【填充題 2】（　）：話題不會深入，只集中在日常瑣事、生活趣聞等。',
    options: ['普通朋友', '點頭朋友', '好朋友', '知己'],
    answer: 0,
    explain: '「普通朋友」的交流多集中在日常瑣事與生活趣聞，話題不會太深入。'
  },
  {
    id: 'u4-f3',
    unit: '單元四 友誼萬歲',
    section: 'u4-fill',
    sectionLabel: '單元四 填充題',
    type: 'choice',
    prompt: '【填充題 3】（　）：能坦誠分享自己的感受和喜惡，互相支持。',
    options: ['好朋友', '點頭朋友', '普通朋友', '知己'],
    answer: 0,
    explain: '「好朋友」能坦誠分享自己的感受和喜惡，在日常生活中互相支持。'
  },
  {
    id: 'u4-f4',
    unit: '單元四 友誼萬歲',
    section: 'u4-fill',
    sectionLabel: '單元四 填充題',
    type: 'choice',
    prompt: '【填充題 4】（　）：了解最深、互信互諒，人生中人數極少（約 5 人）。',
    options: ['知己', '點頭朋友', '普通朋友', '好朋友'],
    answer: 0,
    explain: '「知己」是了解最深、互信互諒的朋友，一生中人數極少（約 5 人）。'
  },

  // 單元四 四、判斷題（3 題）
  {
    id: 'u4-j1',
    unit: '單元四 友誼萬歲',
    section: 'u4-judge',
    sectionLabel: '單元四 判斷題',
    type: 'choice',
    prompt: '【判斷題 1-1】阿林和小雅是同班同學。當阿林靠得太近時，小雅應用「STOP 拒絕策略」的哪一種？',
    image: './images/u4-alin-xiaoya.png',
    imageCaption: '課室情境：阿林靠得太近，小雅感到不自在',
    options: [
      'A. 甚麼都不說，直接動手打阿林。',
      'B. 堅定、有禮貌地說：「阿林，你靠太近了，請退後一點，給我一點空間。」',
      'C. 忍耐不說話，讓阿林繼續靠著。'
    ],
    answer: 1,
    explain: '運用「STOP 拒絕策略」時，應堅定而有禮貌地表達自己的界線與感受，不要動粗，也不要勉強忍耐。'
  },
  {
    id: 'u4-j2',
    unit: '單元四 友誼萬歲',
    section: 'u4-judge',
    sectionLabel: '單元四 判斷題',
    type: 'choice',
    prompt: '【判斷題 1-2】阿林聽了小雅的話後，他應該怎麼做才是「好朋友」的表現？',
    image: './images/u4-alin-xiaoya.png',
    imageCaption: '課室情境：阿林與小雅',
    options: [
      'A. 生氣地罵小雅，說她很小氣。',
      'B. 說「對不起」，然後坐回自己的座位，跟小雅保持合適的距離。',
      'C. 不理會小雅，繼續挨過去搶她的筆記本。'
    ],
    answer: 1,
    explain: '好朋友會尊重對方的個人空間與感受，意識到冒犯時應主動說「對不起」並保持合適距離。'
  },
  {
    id: 'u4-j3',
    unit: '單元四 友誼萬歲',
    section: 'u4-judge',
    sectionLabel: '單元四 判斷題',
    type: 'choice',
    prompt: '【判斷題 2】試分辨網上交友的好處和風險：A 閒時聊天，傾訴心事｜B 進行裸聊，墮入勒索集團的陷阱｜C 真心交往的朋友，甚至發展為情侶｜D 對方會用甜言蜜語，意圖騙色或侵犯。哪一項分類正確？',
    options: [
      '好處 ✔：A、C ｜ 風險 ✘：B、D',
      '好處 ✔：A、B ｜ 風險 ✘：C、D',
      '好處 ✔：B、D ｜ 風險 ✘：A、C',
      '好處 ✔：C、D ｜ 風險 ✘：A、B'
    ],
    answer: 0,
    explain: 'A（閒時聊天傾訴心事）與 C（結識真心朋友）屬於網上交友的好處；B（裸聊勒索）與 D（甜言蜜語騙色侵犯）屬於網上交友的風險。'
  },

  // 單元四 五、配對題：交友十要訣（10 題）
  {
    id: 'u4-m1',
    unit: '單元四 友誼萬歲',
    section: 'u4-match',
    sectionLabel: '單元四 交友十要訣配對',
    type: 'choice',
    prompt: '【交友十要訣 1】「主動開放」（嘗試主動接觸身邊的人，表達友善）應配對哪一個例子？',
    options: [
      '主動和新結識的朋友聊天',
      '遇見朋友時，有禮地打招呼',
      '不與他人談論八卦',
      '向朋友分享自己的感受'
    ],
    answer: 0,
    explain: '「主動開放」對應的例子是：主動和新結識的朋友聊天。'
  },
  {
    id: 'u4-m2',
    unit: '單元四 友誼萬歲',
    section: 'u4-match',
    sectionLabel: '單元四 交友十要訣配對',
    type: 'choice',
    prompt: '【交友十要訣 2】「有禮貌」（禮貌是人際關係的養分）應配對哪一個例子？',
    options: [
      '遇見朋友時，有禮地打招呼',
      '犯錯時，能向朋友道歉',
      '不能說粗言穢語',
      '主動和新結識的朋友聊天'
    ],
    answer: 0,
    explain: '「有禮貌」對應的例子是：遇見朋友時，有禮地打招呼。'
  },
  {
    id: 'u4-m3',
    unit: '單元四 友誼萬歲',
    section: 'u4-match',
    sectionLabel: '單元四 交友十要訣配對',
    type: 'choice',
    prompt: '【交友十要訣 3】「不挖苦別人」（不討論別人的短處或私事）應配對哪一個例子？',
    options: [
      '不與他人談論八卦',
      '不向他人說朋友的秘密',
      '不能替朋友改難聽的花名',
      '不能說粗言穢語'
    ],
    answer: 0,
    explain: '「不挖苦別人」對應的例子是：不與他人談論八卦。'
  },
  {
    id: 'u4-m4',
    unit: '單元四 友誼萬歲',
    section: 'u4-match',
    sectionLabel: '單元四 交友十要訣配對',
    type: 'choice',
    prompt: '【交友十要訣 4】「勇於認錯」（犯錯時肯說「對不起」）應配對哪一個例子？',
    options: [
      '犯錯時，能向朋友道歉',
      '遇見朋友時，有禮地打招呼',
      '討論時要考慮朋友的意見和想法',
      '向朋友分享自己的感受'
    ],
    answer: 0,
    explain: '「勇於認錯」對應的例子是：犯錯時，能向朋友道歉。'
  },
  {
    id: 'u4-m5',
    unit: '單元四 友誼萬歲',
    section: 'u4-match',
    sectionLabel: '單元四 交友十要訣配對',
    type: 'choice',
    prompt: '【交友十要訣 5】「留意言行舉止」（改善粗魯囂張的行為，避免嚇怕別人）應配對哪一個例子？',
    options: [
      '不能說粗言穢語',
      '不能替朋友改難聽的花名',
      '不與他人談論八卦',
      '遇見朋友時，有禮地打招呼'
    ],
    answer: 0,
    explain: '「留意言行舉止」對應的例子是：不能說粗言穢語。'
  },
  {
    id: 'u4-m6',
    unit: '單元四 友誼萬歲',
    section: 'u4-match',
    sectionLabel: '單元四 交友十要訣配對',
    type: 'choice',
    prompt: '【交友十要訣 6】「嚴守秘密」（不將朋友告知的秘密拿來搬弄是非）應配對哪一個例子？',
    options: [
      '不向他人說朋友的秘密',
      '不與他人談論八卦',
      '向朋友分享自己的感受',
      '每個人都有表達自己意見的自由'
    ],
    answer: 0,
    explain: '「嚴守秘密」對應的例子是：不向他人說朋友的秘密。'
  },
  {
    id: 'u4-m7',
    unit: '單元四 友誼萬歲',
    section: 'u4-match',
    sectionLabel: '單元四 交友十要訣配對',
    type: 'choice',
    prompt: '【交友十要訣 7】「尊重別人」（尊重別人的感受和權利，不侵犯自由）應配對哪一個例子？',
    options: [
      '每個人都有表達自己意見的自由',
      '討論時要考慮朋友的意見和想法',
      '遇見朋友時，有禮地打招呼',
      '主動和新結識的朋友聊天'
    ],
    answer: 0,
    explain: '「尊重別人」對應的例子是：每個人都有表達自己意見的自由。'
  },
  {
    id: 'u4-m8',
    unit: '單元四 友誼萬歲',
    section: 'u4-match',
    sectionLabel: '單元四 交友十要訣配對',
    type: 'choice',
    prompt: '【交友十要訣 8】「坦誠」（坦誠相待，樂於分享快樂和擔憂）應配對哪一個例子？',
    options: [
      '向朋友分享自己的感受',
      '主動和新結識的朋友聊天',
      '犯錯時，能向朋友道歉',
      '不向他人說朋友的秘密'
    ],
    answer: 0,
    explain: '「坦誠」對應的例子是：向朋友分享自己的感受。'
  },
  {
    id: 'u4-m9',
    unit: '單元四 友誼萬歲',
    section: 'u4-match',
    sectionLabel: '單元四 交友十要訣配對',
    type: 'choice',
    prompt: '【交友十要訣 9】「別開過份的玩笑」（避免帶傷害性的言語或改難聽的花名）應配對哪一個例子？',
    options: [
      '不能替朋友改難聽的花名',
      '不能說粗言穢語',
      '不與他人談論八卦',
      '犯錯時，能向朋友道歉'
    ],
    answer: 0,
    explain: '「別開過份的玩笑」對應的例子是：不能替朋友改難聽的花名。'
  },
  {
    id: 'u4-m10',
    unit: '單元四 友誼萬歲',
    section: 'u4-match',
    sectionLabel: '單元四 交友十要訣配對',
    type: 'choice',
    prompt: '【交友十要訣 10】「不要自我中心」（多聽別人說話，為他人著想）應配對哪一個例子？',
    options: [
      '討論時要考慮朋友的意見和想法',
      '每個人都有表達自己意見的自由',
      '向朋友分享自己的感受',
      '主動和新結識的朋友聊天'
    ],
    answer: 0,
    explain: '「不要自我中心」對應的例子是：討論時要考慮朋友的意見和想法。'
  },

  // ==================== 工作紙(6) 單元五 性別與角色（27 題） ====================
  // 單元五 一、是非題（7 題）
  {
    id: 'u5-tf1',
    unit: '單元五 性別與角色',
    section: 'u5-tf',
    sectionLabel: '單元五 是非題',
    type: 'choice',
    prompt: '【是非題 1】性別角色是指社會對男性或女性在行為、打扮或工作上的一般期望。',
    options: ['⭕ 正確（Ｏ）', '❌ 不正確（Ｘ）'],
    answer: 0,
    explain: '正確（Ｏ）。「性別角色」正是社會文化對不同性別在行為、打扮或職業上的一般期望。'
  },
  {
    id: 'u5-tf2',
    unit: '單元五 性別與角色',
    section: 'u5-tf',
    sectionLabel: '單元五 是非題',
    type: 'choice',
    prompt: '【是非題 2】一個人的興趣與能力是由個人努力和天賦決定，而不是只看生理性別。',
    options: ['⭕ 正確（Ｏ）', '❌ 不正確（Ｘ）'],
    answer: 0,
    explain: '正確（Ｏ）。興趣與能力取決於個人努力、練習與天賦，並非由生理性別決定。'
  },
  {
    id: 'u5-tf3',
    unit: '單元五 性別與角色',
    section: 'u5-tf',
    sectionLabel: '單元五 是非題',
    type: 'choice',
    prompt: '【是非題 3】女生一定比較擅長文靜的工作，所以不適合參與體育或科技類活動。',
    options: ['⭕ 正確（Ｏ）', '❌ 不正確（Ｘ）'],
    answer: 1,
    explain: '不正確（Ｘ）。這是性別刻板印象，女生同樣可以在體育與科技領域表現出色。'
  },
  {
    id: 'u5-tf4',
    unit: '單元五 性別與角色',
    section: 'u5-tf',
    sectionLabel: '單元五 是非題',
    type: 'choice',
    prompt: '【是非題 4】男生只能選擇陽剛或體力勞動的工作，所以不適合選擇護理工作。',
    options: ['⭕ 正確（Ｏ）', '❌ 不正確（Ｘ）'],
    answer: 1,
    explain: '不正確（Ｘ）。職業不分性別，男生也可以細心、有愛心地從事護理工作。'
  },
  {
    id: 'u5-tf5',
    unit: '單元五 性別與角色',
    section: 'u5-tf',
    sectionLabel: '單元五 是非題',
    type: 'choice',
    prompt: '【是非題 5】性別平等的意思是強迫所有人都要有完全相同的性格和愛好。',
    options: ['⭕ 正確（Ｏ）', '❌ 不正確（Ｘ）'],
    answer: 1,
    explain: '不正確（Ｘ）。性別平等是指不同性別享有平等的機會與尊重，接納多元差異，而非強迫每個人都一樣。'
  },
  {
    id: 'u5-tf6',
    unit: '單元五 性別與角色',
    section: 'u5-tf',
    sectionLabel: '單元五 是非題',
    type: 'choice',
    prompt: '【是非題 6】如果有人不符合傳統的性別期望，我們可以用取笑或起綽號的方式對待。',
    options: ['⭕ 正確（Ｏ）', '❌ 不正確（Ｘ）'],
    answer: 1,
    explain: '不正確（Ｘ）。取笑或起綽號會傷害他人，我們應學會尊重並接納與傳統性別角色不同的人。'
  },
  {
    id: 'u5-tf7',
    unit: '單元五 性別與角色',
    section: 'u5-tf',
    sectionLabel: '單元五 是非題',
    type: 'choice',
    prompt: '【是非題 7】我們應該尊重不同性別的選擇，營造平等友善的環境。',
    options: ['⭕ 正確（Ｏ）', '❌ 不正確（Ｘ）'],
    answer: 0,
    explain: '正確（Ｏ）。尊重不同性別的自由選擇，才能共同建立平等、友善與共融的校園與社會。'
  },

  // 單元五 二、選擇題（3 題）
  {
    id: 'u5-c1',
    unit: '單元五 性別與角色',
    section: 'u5-choice',
    sectionLabel: '單元五 選擇題',
    type: 'choice',
    prompt: '【選擇題 1】下列哪一項是「性別刻板印象」？',
    options: [
      'A. 每個人都可以按自己的能力選擇科目',
      'B. 認為「男生都愛打機，女生都愛逛街」',
      'C. 尊重不同同學的專長',
      'D. 按興趣參加課外活動'
    ],
    answer: 1,
    explain: '把「愛打機」固定歸類給男生、把「愛逛街」固定歸類給女生，屬於以偏概全的「性別刻板印象」。'
  },
  {
    id: 'u5-c2',
    unit: '單元五 性別與角色',
    section: 'u5-choice',
    sectionLabel: '單元五 選擇題',
    type: 'choice',
    prompt: '【選擇題 2】下列哪一種做法最符合「尊重多元角色與平等」的精神？',
    options: [
      'A. 嘲笑喜歡唱歌跳舞的男生',
      'B. 規定只有特定性別才能擔任班長',
      'C. 根據個人能力與意願分工，不因性別設限',
      'D. 用性別標籤批評同學的衣著'
    ],
    answer: 2,
    explain: '按個人能力與意願合理分工，不以性別設限，最符合尊重多元角色與性別平等的精神。'
  },
  {
    id: 'u5-c3',
    unit: '單元五 性別與角色',
    section: 'u5-choice',
    sectionLabel: '單元五 選擇題',
    type: 'choice',
    prompt: '【選擇題 3】在日常校園或社會互動中，面對與傳統性別角色不同的人，我們應該：',
    options: [
      'A. 隨意貼標籤或議論他人',
      'B. 強迫對方改變自己的興趣',
      'C. 假裝看不見並孤立對方',
      'D. 尊重接納，不以性別作負面評價'
    ],
    answer: 3,
    explain: '面對與傳統性別角色不同的人，我們應抱持尊重接納的態度，不應以性別作負面評價。'
  },

  // 單元五 三、選詞填充（8 題）
  {
    id: 'u5-f1',
    unit: '單元五 性別與角色',
    section: 'u5-fill',
    sectionLabel: '單元五 選詞填充',
    type: 'choice',
    prompt: '【選詞填充 1】社會對男性或女性在行為、打扮或職業上的固定看法，稱為性別（　）。',
    options: ['刻板印象', '潛能', '平等', '能力'],
    answer: 0,
    explain: '社會對男性或女性在行為、打扮或職業上的固定看法，稱為「性別刻板印象」。'
  },
  {
    id: 'u5-f2',
    unit: '單元五 性別與角色',
    section: 'u5-fill',
    sectionLabel: '單元五 選詞填充',
    type: 'choice',
    prompt: '【選詞填充 2】一個人的興趣和專長是由個人的努力與（　）決定，並不是看生理性別。',
    options: ['能力', '性別', '打扮', '經濟'],
    answer: 0,
    explain: '一個人的興趣和專長是由個人的努力與「能力」決定，而非生理性別。'
  },
  {
    id: 'u5-f3',
    unit: '單元五 性別與角色',
    section: 'u5-fill',
    sectionLabel: '單元五 選詞填充',
    type: 'choice',
    prompt: '【選詞填充 3】在選擇職業或參加課外活動時，男生和女生都應享有（　）的發展機會。',
    options: ['平等', '刻板印象', '打扮', '經濟'],
    answer: 0,
    explain: '男生和女生都應享有「平等」的發展機會。'
  },
  {
    id: 'u5-f4',
    unit: '單元五 性別與角色',
    section: 'u5-fill',
    sectionLabel: '單元五 選詞填充',
    type: 'choice',
    prompt: '【選詞填充 4】我們不應該因為同學的（　）不同，就取笑對方的喜好或貼上負面標籤。',
    options: ['性別', '經濟', '潛能', '照顧家人'],
    answer: 0,
    explain: '我們不應該因為同學的「性別」不同，就取笑對方的喜好或貼上負面標籤。'
  },
  {
    id: 'u5-f5',
    unit: '單元五 性別與角色',
    section: 'u5-fill',
    sectionLabel: '單元五 選詞填充',
    type: 'choice',
    prompt: '【選詞填充 5】面對與傳統性別角色不同的人，我們要學會接納與（　）彼此的差異。',
    options: ['尊重', '刻板印象', '經濟', '打扮'],
    answer: 0,
    explain: '我們要學會接納與「尊重」彼此的差異。'
  },
  {
    id: 'u5-f6',
    unit: '單元五 性別與角色',
    section: 'u5-fill',
    sectionLabel: '單元五 選詞填充',
    type: 'choice',
    prompt: '【選詞填充 6】任何人也可以有自由選擇（　）的權利。',
    options: ['打扮', '刻板印象', '經濟', '性別'],
    answer: 0,
    explain: '任何人也可以有自由選擇「打扮」的權利。'
  },
  {
    id: 'u5-f7',
    unit: '單元五 性別與角色',
    section: 'u5-fill',
    sectionLabel: '單元五 選詞填充',
    type: 'choice',
    prompt: '【選詞填充 7】我們選擇課外活動時，不妨多作嘗試，從中發掘自己的（　），找出自己的興趣，不要因為（　）而排斥某些課外活動，埋沒了自己的天賦才能。',
    options: ['潛能；性別', '打扮；經濟', '能力；平等', '尊重；照顧家人'],
    answer: 0,
    explain: '多作嘗試可發掘自己的「潛能」，不要因為「性別」而排斥某些課外活動。'
  },
  {
    id: 'u5-f8',
    unit: '單元五 性別與角色',
    section: 'u5-fill',
    sectionLabel: '單元五 選詞填充',
    type: 'choice',
    prompt: '【選詞填充 8】媽媽可在（　）上有所負擔，對家庭的支出作承擔。爸爸也可在家務及（　）方面有所負擔。',
    options: ['經濟；照顧家人', '照顧家人；經濟', '打扮；能力', '潛能；平等'],
    answer: 0,
    explain: '現代家庭分工平等：媽媽可在「經濟」上有所負擔，爸爸也可在家務及「照顧家人」方面有所負擔。'
  },

  // 單元五 四、情境判斷題（3 題）
  {
    id: 'u5-s1',
    unit: '單元五 性別與角色',
    section: 'u5-scene',
    sectionLabel: '單元五 情境判斷題',
    type: 'choice',
    prompt: '【情境一】學校舉辦「校園烹飪大賽」，男同學阿豪很喜歡做甜品並打算參加，旁邊有同學笑說：「煮飯做蛋糕是女孩子才學的，男生參加真奇怪！」如果你在場，你會對阿豪說哪一句話？',
    image: './images/u5-scene1-cooking.png',
    imageCaption: '情境一：校園烹飪大賽',
    options: [
      'A. 「哈哈，我也覺得男生煮飯很搞笑。」',
      'B. 「你還是去參加球類比賽比較好吧。」',
      'C. 「烹飪興趣不分男女，很多專業廚師是男生，支持你參加比賽！」'
    ],
    answer: 2,
    explain: '烹飪興趣與廚藝能力不分男女，我們應打破刻板印象並鼓勵阿豪參加比賽。'
  },
  {
    id: 'u5-s2',
    unit: '單元五 性別與角色',
    section: 'u5-scene',
    sectionLabel: '單元五 情境判斷題',
    type: 'choice',
    prompt: '【情境二】學校新開了「舞蹈社」，男同學子軒很喜歡跳舞，正準備交報名表。旁邊有同學指著他說：「跳舞是女孩子才玩的，男孩子應該去踢足球或打籃球！」如果你在旁邊，你會對子軒說哪一句話？',
    image: './images/u5-scene2-dance.png',
    imageCaption: '情境二：舞蹈社報名',
    options: [
      'A. 「對呀，你還是把報名表撕掉，跟我去打籃球吧。」',
      'B. 「跳舞和運動沒有分男女，只要你喜歡就可以參加，加油！」',
      'C. 「男生跳舞真的很奇怪，別人一定會笑你。」'
    ],
    answer: 1,
    explain: '跳舞與各項課外活動皆不分性別，應尊重並支持同學按興趣發展所長。'
  },
  {
    id: 'u5-s3',
    unit: '單元五 性別與角色',
    section: 'u5-scene',
    sectionLabel: '單元五 情境判斷題',
    type: 'choice',
    prompt: '【情境三】在「我的理想職業」分享課上，女同學詠欣說長大後想當外科醫生，有同學笑說：「做手術壓力這麼大又辛苦，女生肯定應付不來，你還是當護士比較適合！」如果你是同班同學，你會怎樣回應？',
    image: './images/u5-scene3-doctor.png',
    imageCaption: '情境三：我的理想職業分享課',
    options: [
      'A. 「沒錯，外科醫生的工作全部都是男生做的。」',
      'B. 「女生比較細心，還是做護士照顧病人最安全。」',
      'C. 「職業能力是靠學習和專業訓練，現在也有很多優秀女醫生！」'
    ],
    answer: 2,
    explain: '職業能力取決於學習與專業訓練，與性別無關，不論男女都可以成為優秀的醫生或護士。'
  },

  // 單元五 五、判斷配對題（6 題）
  {
    id: 'u5-m1',
    unit: '單元五 性別與角色',
    section: 'u5-match',
    sectionLabel: '單元五 看圖配對題',
    type: 'choice',
    prompt: '【看圖配對 1】觀察「圖 1」（女生戴著安全帽繪畫建築工程圖紙），最適合配對哪一項性別平等理念？',
    image: './images/u5-match-1.png',
    imageCaption: '圖 1',
    options: [
      '(B) 不同性別都可以從事科技與工程工作，發揮自己的才能。',
      '(A) 不同性別都可以從事護理工作，關心和照顧別人。',
      '(D) 每個人都可以選擇自己喜歡的玩具和顏色。',
      '(F) 不同性別都可以參與喜歡的運動，享受團隊合作。'
    ],
    answer: 0,
    explain: '圖 1 展現女工程師繪製工程設計圖，對應 (B) 不同性別都可以從事科技與工程工作，發揮自己的才能。'
  },
  {
    id: 'u5-m2',
    unit: '單元五 性別與角色',
    section: 'u5-match',
    sectionLabel: '單元五 看圖配對題',
    type: 'choice',
    prompt: '【看圖配對 2】觀察「圖 2」（男護士細心為長者量度血壓），最適合配對哪一項性別平等理念？',
    image: './images/u5-match-2.png',
    imageCaption: '圖 2',
    options: [
      '(A) 不同性別都可以從事護理工作，關心和照顧別人。',
      '(B) 不同性別都可以從事科技與工程工作，發揮自己的才能。',
      '(C) 不同性別都有平等的學習機會，可以發展自己的興趣。',
      '(E) 不論男女，只要有責任心和能力，都可以參選班長。'
    ],
    answer: 0,
    explain: '圖 2 展現男護士細心照顧長者，對應 (A) 不同性別都可以從事護理工作，關心和照顧別人。'
  },
  {
    id: 'u5-m3',
    unit: '單元五 性別與角色',
    section: 'u5-match',
    sectionLabel: '單元五 看圖配對題',
    type: 'choice',
    prompt: '【看圖配對 3】觀察「圖 3」（女生與男生在球場上一起開心踢足球），最適合配對哪一項性別平等理念？',
    image: './images/u5-match-3.png',
    imageCaption: '圖 3',
    options: [
      '(F) 不同性別都可以參與喜歡的運動，享受團隊合作。',
      '(D) 每個人都可以選擇自己喜歡的玩具和顏色。',
      '(B) 不同性別都可以從事科技與工程工作，發揮自己的才能。',
      '(E) 不論男女，只要有責任心和能力，都可以參選班長。'
    ],
    answer: 0,
    explain: '圖 3 展現不同性別同學一同踢足球合作，對應 (F) 不同性別都可以參與喜歡的運動，享受團隊合作。'
  },
  {
    id: 'u5-m4',
    unit: '單元五 性別與角色',
    section: 'u5-match',
    sectionLabel: '單元五 看圖配對題',
    type: 'choice',
    prompt: '【看圖配對 4】觀察「圖 4」（男生抱著可愛的兔子公仔，女生拿著紅色玩具車），最適合配對哪一項性別平等理念？',
    image: './images/u5-match-4.png',
    imageCaption: '圖 4',
    options: [
      '(D) 每個人都可以選擇自己喜歡的玩具和顏色。',
      '(A) 不同性別都可以從事護理工作，關心和照顧別人。',
      '(C) 不同性別都有平等的學習機會，可以發展自己的興趣。',
      '(F) 不同性別都可以參與喜歡的運動，享受團隊合作。'
    ],
    answer: 0,
    explain: '圖 4 展現男生喜歡公仔、女生喜歡玩具車，對應 (D) 每個人都可以選擇自己喜歡的玩具和顏色。'
  },
  {
    id: 'u5-m5',
    unit: '單元五 性別與角色',
    section: 'u5-match',
    sectionLabel: '單元五 看圖配對題',
    type: 'choice',
    prompt: '【看圖配對 5】觀察「圖 5」（女生拿著機械人學會報名表，卻被科學室「只收男生」的標示阻擋），這個情境提醒我們哪一項性別平等理念？',
    image: './images/u5-match-5.png',
    imageCaption: '圖 5',
    options: [
      '(C) 不同性別都有平等的學習機會，可以發展自己的興趣。',
      '(E) 不論男女，只要有責任心和能力，都可以參選班長。',
      '(A) 不同性別都可以從事護理工作，關心和照顧別人。',
      '(D) 每個人都可以選擇自己喜歡的玩具和顏色。'
    ],
    answer: 0,
    explain: '圖 5 以「只收男生」的反例提醒我們：(C) 不同性別都有平等的學習機會，可以發展自己的興趣。'
  },
  {
    id: 'u5-m6',
    unit: '單元五 性別與角色',
    section: 'u5-match',
    sectionLabel: '單元五 看圖配對題',
    type: 'choice',
    prompt: '【看圖配對 6】觀察「圖 6」（班長選舉海報寫著「不論男女，有責任心就能參選」），最適合配對哪一項性別平等理念？',
    image: './images/u5-match-6.png',
    imageCaption: '圖 6',
    options: [
      '(E) 不論男女，只要有責任心和能力，都可以參選班長。',
      '(C) 不同性別都有平等的學習機會，可以發展自己的興趣。',
      '(B) 不同性別都可以從事科技與工程工作，發揮自己的才能。',
      '(F) 不同性別都可以參與喜歡的運動，享受團隊合作。'
    ],
    answer: 0,
    explain: '圖 6 班長選舉海報直接體現 (E) 不論男女，只要有責任心和能力，都可以參選班長。'
  }
];

export const QUESTIONS = RAW_QUESTIONS.map((q, idx) => {
  // 保留是非題（2 選項）與原本已帶 A./B./C./D. 選項編號的題目不重排；
  // 其餘 4 選項題目（選詞填充、思考題、判斷題、合宜行為、配對題）依題號穩定分散正確答案位置（0~3），
  // 確保教師端與學生端完全一致，且不會每題都在第一個選項。
  if (q.options.length !== 4) return q;
  if (/^[A-D]\.\s/.test(q.options[0])) return q;
  const shift = (idx * 3 + 1) % 4;
  if (shift === 0) return q;
  const nextOpts = q.options.map((_, i) => q.options[(i - shift + 4) % 4]);
  const nextAnswer = (q.answer + shift) % 4;
  return { ...q, options: nextOpts, answer: nextAnswer };
});

function shuffleArray(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * 嚴格維持「單元三 愛情大串燒 → 單元四 友誼萬歲 → 單元五 性別與角色」各題型的大順序，
 * 並將每個題型內部的題目順序隨機打亂，同時對非固定代號（A/B/C/D、是非題）的選項順序保持清晰一致。
 */
export function buildShuffledQuestions(unitFilter = '全部題目') {
  const base =
    unitFilter === '全部題目'
      ? QUESTIONS
      : QUESTIONS.filter(q => q.unit === unitFilter);

  const grouped = new Map();
  base.forEach(q => {
    const key = q.section || q.unit;
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key).push(q);
  });

  const result = [];
  SECTION_ORDER.forEach(secKey => {
    if (grouped.has(secKey)) {
      result.push(...shuffleArray(grouped.get(secKey)));
      grouped.delete(secKey);
    }
  });
  grouped.forEach(items => {
    result.push(...shuffleArray(items));
  });
  return result;
}
