// ===== TOEIC学習アプリ データ定義 =====

// ---- 単語データ (60語) ----
const VOCAB = [
  { id: 1, word: "accommodate", pos: "v", meaning: "収容する、対応する", example: "The hotel can accommodate up to 300 guests.", exampleJa: "ホテルは最大300人の宿泊客を収容できる。" },
  { id: 2, word: "acquire", pos: "v", meaning: "獲得する、買収する", example: "The company plans to acquire a smaller competitor.", exampleJa: "その会社は小規模な競合他社を買収する計画だ。" },
  { id: 3, word: "allocate", pos: "v", meaning: "割り当てる", example: "Funds were allocated for the new project.", exampleJa: "新しいプロジェクトのために資金が割り当てられた。" },
  { id: 4, word: "amenity", pos: "n", meaning: "施設、設備", example: "The apartment offers many amenities, including a gym.", exampleJa: "そのアパートにはジムを含む多くの設備がある。" },
  { id: 5, word: "anticipate", pos: "v", meaning: "予想する", example: "We anticipate a rise in demand next quarter.", exampleJa: "来四半期には需要の増加を予想している。" },
  { id: 6, word: "appliance", pos: "n", meaning: "電化製品", example: "The store sells kitchen appliances.", exampleJa: "その店は台所用電化製品を販売している。" },
  { id: 7, word: "appraisal", pos: "n", meaning: "評価、査定", example: "Employees receive an annual performance appraisal.", exampleJa: "従業員は年次の業績評価を受ける。" },
  { id: 8, word: "assemble", pos: "v", meaning: "組み立てる、集める", example: "Workers assembled the furniture on-site.", exampleJa: "作業員は現場で家具を組み立てた。" },
  { id: 9, word: "attendee", pos: "n", meaning: "出席者", example: "All attendees must register in advance.", exampleJa: "出席者は全員事前登録が必要だ。" },
  { id: 10, word: "authorize", pos: "v", meaning: "権限を与える、許可する", example: "Only managers are authorized to approve expenses.", exampleJa: "経費の承認権限があるのはマネージャーのみだ。" },
  { id: 11, word: "beneficial", pos: "adj", meaning: "有益な", example: "Regular exercise is beneficial to health.", exampleJa: "定期的な運動は健康に有益だ。" },
  { id: 12, word: "budget", pos: "n/v", meaning: "予算", example: "The department exceeded its budget this year.", exampleJa: "その部署は今年予算を超過した。" },
  { id: 13, word: "candidate", pos: "n", meaning: "候補者", example: "Three candidates applied for the position.", exampleJa: "その職に3人の候補者が応募した。" },
  { id: 14, word: "clarify", pos: "v", meaning: "明確にする", example: "Could you clarify your last point?", exampleJa: "最後の点を明確にしていただけますか。" },
  { id: 15, word: "colleague", pos: "n", meaning: "同僚", example: "She discussed the report with her colleagues.", exampleJa: "彼女は同僚とその報告書について話し合った。" },
  { id: 16, word: "commence", pos: "v", meaning: "開始する", example: "The construction will commence next month.", exampleJa: "工事は来月開始される。" },
  { id: 17, word: "compensate", pos: "v", meaning: "補償する", example: "The airline compensated passengers for the delay.", exampleJa: "航空会社は乗客に遅延の補償をした。" },
  { id: 18, word: "competent", pos: "adj", meaning: "有能な", example: "We need a competent engineer for this task.", exampleJa: "この仕事には有能なエンジニアが必要だ。" },
  { id: 19, word: "comply", pos: "v", meaning: "従う、遵守する", example: "All staff must comply with safety regulations.", exampleJa: "全職員は安全規則を遵守しなければならない。" },
  { id: 20, word: "consecutive", pos: "adj", meaning: "連続した", example: "Sales rose for three consecutive months.", exampleJa: "売上は3か月連続で増加した。" },
  { id: 21, word: "consolidate", pos: "v", meaning: "統合する", example: "The two departments were consolidated into one.", exampleJa: "二つの部署が一つに統合された。" },
  { id: 22, word: "contribute", pos: "v", meaning: "貢献する", example: "Every team member contributed to the success.", exampleJa: "チームの全員が成功に貢献した。" },
  { id: 23, word: "correspond", pos: "v", meaning: "一致する、文通する", example: "The figures do not correspond with the report.", exampleJa: "その数字は報告書と一致しない。" },
  { id: 24, word: "courteous", pos: "adj", meaning: "礼儀正しい", example: "The staff were courteous and helpful.", exampleJa: "スタッフは礼儀正しく親切だった。" },
  { id: 25, word: "deduct", pos: "v", meaning: "差し引く", example: "Taxes are deducted from your salary.", exampleJa: "税金は給与から差し引かれる。" },
  { id: 26, word: "delegate", pos: "v/n", meaning: "委任する、代表者", example: "The manager delegated the task to an assistant.", exampleJa: "マネージャーはその仕事を助手に委任した。" },
  { id: 27, word: "demonstrate", pos: "v", meaning: "実演する、示す", example: "The technician demonstrated how to use the device.", exampleJa: "技術者はその機器の使い方を実演した。" },
  { id: 28, word: "distribute", pos: "v", meaning: "配布する", example: "Flyers were distributed throughout the neighborhood.", exampleJa: "チラシが近隣一帯に配布された。" },
  { id: 29, word: "draft", pos: "n/v", meaning: "草稿、下書きする", example: "Please review the draft before Friday.", exampleJa: "金曜日までに草稿を確認してください。" },
  { id: 30, word: "eligible", pos: "adj", meaning: "資格のある", example: "Only full-time employees are eligible for the bonus.", exampleJa: "フルタイム従業員のみボーナスの資格がある。" },
  { id: 31, word: "enclose", pos: "v", meaning: "同封する", example: "Please find the invoice enclosed.", exampleJa: "請求書を同封しましたのでご確認ください。" },
  { id: 32, word: "endorse", pos: "v", meaning: "承認する、推薦する", example: "The board endorsed the new policy.", exampleJa: "取締役会は新方針を承認した。" },
  { id: 33, word: "enforce", pos: "v", meaning: "施行する", example: "The new law will be strictly enforced.", exampleJa: "新しい法律は厳格に施行される。" },
  { id: 34, word: "enhance", pos: "v", meaning: "高める", example: "The update will enhance system performance.", exampleJa: "その更新はシステム性能を高める。" },
  { id: 35, word: "essential", pos: "adj", meaning: "不可欠な", example: "Communication skills are essential for this job.", exampleJa: "コミュニケーション能力はこの仕事に不可欠だ。" },
  { id: 36, word: "estimate", pos: "n/v", meaning: "見積もり", example: "The contractor gave us a rough estimate.", exampleJa: "請負業者はおおまかな見積もりを出した。" },
  { id: 37, word: "evaluate", pos: "v", meaning: "評価する", example: "Managers evaluate staff performance every year.", exampleJa: "マネージャーは毎年スタッフの業績を評価する。" },
  { id: 38, word: "exceed", pos: "v", meaning: "超える", example: "Sales figures exceeded expectations.", exampleJa: "売上高は予想を上回った。" },
  { id: 39, word: "facilitate", pos: "v", meaning: "促進する", example: "The new software facilitates communication among teams.", exampleJa: "新しいソフトはチーム間のコミュニケーションを促進する。" },
  { id: 40, word: "feasible", pos: "adj", meaning: "実行可能な", example: "The proposal seems economically feasible.", exampleJa: "その提案は経済的に実行可能に思える。" },
  { id: 41, word: "forecast", pos: "n/v", meaning: "予測", example: "The weather forecast predicts rain tomorrow.", exampleJa: "天気予報は明日雨を予測している。" },
  { id: 42, word: "fundamental", pos: "adj", meaning: "基本的な", example: "Trust is fundamental to teamwork.", exampleJa: "信頼はチームワークにとって基本的なものだ。" },
  { id: 43, word: "gross", pos: "adj", meaning: "総計の", example: "The company reported gross revenue of $10 million.", exampleJa: "その会社は総収益1000万ドルを報告した。" },
  { id: 44, word: "implement", pos: "v", meaning: "実施する", example: "The new policy will be implemented next week.", exampleJa: "新方針は来週実施される。" },
  { id: 45, word: "inaugurate", pos: "v", meaning: "開始する、就任させる", example: "The mayor will inaugurate the new bridge.", exampleJa: "市長は新しい橋の開通式を行う。" },
  { id: 46, word: "incentive", pos: "n", meaning: "奨励金、動機", example: "The company offers incentives for high performance.", exampleJa: "その会社は高い業績に対して奨励金を提供する。" },
  { id: 47, word: "inevitable", pos: "adj", meaning: "避けられない", example: "Delays were inevitable due to the storm.", exampleJa: "嵐のため遅延は避けられなかった。" },
  { id: 48, word: "inquiry", pos: "n", meaning: "問い合わせ", example: "We received several inquiries about the product.", exampleJa: "その製品について複数の問い合わせを受けた。" },
  { id: 49, word: "installment", pos: "n", meaning: "分割払い", example: "You can pay in monthly installments.", exampleJa: "月々の分割払いが可能だ。" },
  { id: 50, word: "itinerary", pos: "n", meaning: "旅程表", example: "Please check the itinerary before departure.", exampleJa: "出発前に旅程表を確認してください。" },
  { id: 51, word: "lease", pos: "n/v", meaning: "賃貸借", example: "The company leased new office space downtown.", exampleJa: "その会社は中心街に新しいオフィスを賃借した。" },
  { id: 52, word: "legitimate", pos: "adj", meaning: "正当な", example: "He had a legitimate reason for the delay.", exampleJa: "彼には遅刻の正当な理由があった。" },
  { id: 53, word: "merger", pos: "n", meaning: "合併", example: "The merger was approved by shareholders.", exampleJa: "その合併は株主に承認された。" },
  { id: 54, word: "negotiate", pos: "v", meaning: "交渉する", example: "They negotiated a lower price with the supplier.", exampleJa: "彼らは供給業者とより低い価格を交渉した。" },
  { id: 55, word: "notify", pos: "v", meaning: "通知する", example: "Please notify us of any changes immediately.", exampleJa: "変更があれば直ちにご通知ください。" },
  { id: 56, word: "obsolete", pos: "adj", meaning: "廃れた", example: "The old machinery is now obsolete.", exampleJa: "その古い機械は今では時代遅れだ。" },
  { id: 57, word: "outstanding", pos: "adj", meaning: "未払いの、卓越した", example: "There is an outstanding balance on your account.", exampleJa: "あなたの口座には未払い残高がある。" },
  { id: 58, word: "overwhelming", pos: "adj", meaning: "圧倒的な", example: "The response to the campaign was overwhelming.", exampleJa: "そのキャンペーンへの反響は圧倒的だった。" },
  { id: 59, word: "permissible", pos: "adj", meaning: "許容される", example: "Smoking is not permissible in this building.", exampleJa: "この建物内での喫煙は許可されていない。" },
  { id: 60, word: "plausible", pos: "adj", meaning: "もっともらしい", example: "He gave a plausible explanation for the error.", exampleJa: "彼はそのミスについてもっともらしい説明をした。" }
];

// ---- 文法・語彙問題 (Part5形式, 24問) ----
const GRAMMAR_CATEGORIES = {
  tense: "時制",
  voice: "態(受動態)",
  wordform: "品詞",
  preposition: "前置詞",
  conjunction: "接続詞",
  vocabulary: "語彙"
};

const GRAMMAR_QUESTIONS = [
  { id: 1, category: "tense", sentence: "By the time the shipment arrives, the warehouse staff ------ the inventory system.", choices: ["update", "updates", "will have updated", "updated"], answer: 2, explanation: "\"By the time + 現在形\" は未来のある時点までの完了を表すため、未来完了形 will have updated が正解。" },
  { id: 2, category: "tense", sentence: "The board ------ its decision by next Friday.", choices: ["announces", "will announce", "announced", "announcing"], answer: 1, explanation: "next Friday という未来を示す語句があるため、未来形 will announce が正解。" },
  { id: 3, category: "tense", sentence: "Ms. Lee ------ for the company since 2015.", choices: ["works", "has worked", "will work", "worked"], answer: 1, explanation: "since + 過去の起点 は現在完了形とともに使われる。" },
  { id: 4, category: "tense", sentence: "While the technician ------ the printer, the meeting was postponed.", choices: ["repairs", "was repairing", "will repair", "repair"], answer: 1, explanation: "while節で過去のある時点に進行中だった動作を表すため過去進行形が正解。" },
  { id: 5, category: "voice", sentence: "The new policy ------ by all employees next month.", choices: ["will follow", "will be followed", "follows", "followed"], answer: 1, explanation: "方針は「従われる」対象なので受動態 will be followed が正解。" },
  { id: 6, category: "voice", sentence: "The documents ------ before the deadline.", choices: ["must submit", "must be submitted", "must submitted", "submitting"], answer: 1, explanation: "文書は「提出される」対象であり、助動詞+受動態 must be submitted が正解。" },
  { id: 7, category: "voice", sentence: "The proposal ------ carefully by the committee last week.", choices: ["reviewed", "was reviewed", "reviews", "is reviewing"], answer: 1, explanation: "提案書は委員会に「検討された」対象なので過去の受動態 was reviewed が正解。" },
  { id: 8, category: "voice", sentence: "All applications ------ within five business days.", choices: ["process", "are processed", "processing", "processed"], answer: 1, explanation: "申請書は「処理される」対象であり、現在形の受動態 are processed が正解。" },
  { id: 9, category: "wordform", sentence: "The manager gave a ------ explanation of the new procedure.", choices: ["clear", "clearly", "clarity", "clarify"], answer: 0, explanation: "名詞 explanation を修飾するのは形容詞 clear。" },
  { id: 10, category: "wordform", sentence: "Employees should complete the form ------.", choices: ["accurate", "accuracy", "accurately", "accurateness"], answer: 2, explanation: "動詞 complete を修飾するのは副詞 accurately。" },
  { id: 11, category: "wordform", sentence: "The ------ of the new system took several weeks.", choices: ["implement", "implementation", "implementing", "implemented"], answer: 1, explanation: "文の主語となる名詞が必要なため implementation が正解。" },
  { id: 12, category: "wordform", sentence: "Customer satisfaction is our top ------.", choices: ["prioritize", "priority", "prior", "prioritized"], answer: 1, explanation: "be動詞の補語として名詞 priority が正解。" },
  { id: 13, category: "preposition", sentence: "The workshop will be held ------ March 5th.", choices: ["on", "at", "in", "to"], answer: 0, explanation: "特定の日付には前置詞 on を使う。" },
  { id: 14, category: "preposition", sentence: "The report should be submitted ------ 5 p.m.", choices: ["on", "in", "by", "since"], answer: 2, explanation: "「〜までに」という期限を表すのは by。" },
  { id: 15, category: "preposition", sentence: "The office is located ------ the train station.", choices: ["next to", "into", "among", "onto"], answer: 0, explanation: "「〜の隣に」は next to。" },
  { id: 16, category: "preposition", sentence: "The company has grown rapidly ------ the past decade.", choices: ["since", "for", "during", "at"], answer: 1, explanation: "期間の長さを表す \"the past decade\" には for を使う。" },
  { id: 17, category: "conjunction", sentence: "------ the weather was bad, the event proceeded as planned.", choices: ["Although", "Because", "Unless", "So that"], answer: 0, explanation: "「天気が悪かったにもかかわらず」という逆接の意味なので Although が正解。" },
  { id: 18, category: "conjunction", sentence: "You must submit the form ------ your application will not be processed.", choices: ["or", "but", "and", "so"], answer: 0, explanation: "「さもないと」という意味の or が正解。" },
  { id: 19, category: "conjunction", sentence: "The store will remain open ------ demand continues to rise.", choices: ["as long as", "even though", "in case", "despite"], answer: 0, explanation: "「〜する限り」という条件を表す as long as が正解。" },
  { id: 20, category: "conjunction", sentence: "Please review the contract ------ signing it.", choices: ["during", "before", "while", "unless"], answer: 1, explanation: "「署名する前に」という時間関係を表す before が正解。" },
  { id: 21, category: "vocabulary", sentence: "The manager asked employees to ------ their expense reports by Friday.", choices: ["submit", "submerge", "subscribe", "substitute"], answer: 0, explanation: "「提出する」という意味の submit が文脈に合う。" },
  { id: 22, category: "vocabulary", sentence: "The new regulations will ------ into effect next month.", choices: ["come", "go", "take", "get"], answer: 0, explanation: "「発効する」は come into effect という決まった言い方。" },
  { id: 23, category: "vocabulary", sentence: "The company decided to ------ its operations to reduce costs.", choices: ["downsize", "upgrade", "enlarge", "extend"], answer: 0, explanation: "コスト削減のためには「縮小する」downsize が文脈に合う。" },
  { id: 24, category: "vocabulary", sentence: "Please ------ your badge at the front desk before entering.", choices: ["present", "pretend", "prevent", "preserve"], answer: 0, explanation: "「提示する」という意味の present が文脈に合う。" }
];

// ---- リーディング問題 (3パッセージ x 2問) ----
const READING_PASSAGES = [
  {
    id: 1,
    title: "社内メール:エレベーター整備のお知らせ",
    text: "To: All Staff\nFrom: Facilities Management\nSubject: Elevator Maintenance\n\nPlease be advised that the elevators in Building A will be out of service for routine maintenance from July 28 to July 30. During this period, employees are asked to use the stairs or the elevators in Building B. We apologize for any inconvenience this may cause and appreciate your patience while we complete this necessary work.",
    questions: [
      { q: "What is the purpose of the notice?", choices: ["To announce a new hire", "To inform staff of elevator maintenance", "To request stair repairs", "To promote Building B"], answer: 1, explanation: "件名(Subject)が Elevator Maintenance であり、整備の実施を知らせる内容。" },
      { q: "What are employees advised to do during the maintenance period?", choices: ["Work from home", "Use the stairs or Building B elevators", "Contact facilities management", "Avoid the building entirely"], answer: 1, explanation: "本文に \"employees are asked to use the stairs or the elevators in Building B\" とある。" }
    ]
  },
  {
    id: 2,
    title: "広告:新装開店セール",
    text: "Grand Opening Sale — Bayside Electronics\nVisit our newly renovated store from August 1 through August 7 and enjoy up to 40% off on all home appliances. The first 100 customers each day will receive a free gift. Store hours during the sale are extended to 9 a.m. to 9 p.m. daily. Visit www.baysideelectronics.example for more details.",
    questions: [
      { q: "What is being advertised?", choices: ["A job opening", "A store's grand opening sale", "An appliance repair service", "An online-only promotion"], answer: 1, explanation: "見出しに \"Grand Opening Sale\" とある。" },
      { q: "What will the first 100 customers each day receive?", choices: ["A discount coupon", "Extended store hours", "A free gift", "A membership card"], answer: 2, explanation: "本文に \"The first 100 customers each day will receive a free gift.\" とある。" }
    ]
  },
  {
    id: 3,
    title: "社内メモ:四半期報告書の締切変更",
    text: "MEMO\nTo: Marketing Team\nFrom: J. Alvarez, Marketing Director\nRe: Quarterly Report Deadline\n\nPlease note that the deadline for the quarterly marketing report has been moved up to August 10, one week earlier than originally scheduled. This change is due to the upcoming board meeting on August 15. Kindly submit your sections to me no later than 5 p.m. on the due date. Contact me with any questions.",
    questions: [
      { q: "Why was the deadline changed?", choices: ["The board meeting was postponed", "The report was already late", "The board meeting was moved up", "The marketing team requested it"], answer: 2, explanation: "「This change is due to the upcoming board meeting on August 15」から、取締役会の開催に合わせた変更とわかる。" },
      { q: "When should sections be submitted?", choices: ["By August 15", "By 5 p.m. on August 10", "By the end of the quarter", "Before the board meeting only"], answer: 1, explanation: "本文に \"submit your sections to me no later than 5 p.m. on the due date\"、締切は August 10 なのでその日の5時までとわかる。" }
    ]
  }
];

// ---- リスニング問題 (3スクリプト x 2問, speechSynthesisで読み上げ) ----
const LISTENING_SCRIPTS = [
  {
    id: 1,
    title: "空港アナウンス",
    script: "Attention passengers. Flight 205 to Chicago has been delayed due to weather conditions. The new departure time is 3:45 p.m. We apologize for the inconvenience and will provide further updates at the gate.",
    questions: [
      { q: "Why was the flight delayed?", choices: ["Mechanical issues", "Weather conditions", "Crew shortage", "Overbooking"], answer: 1, explanation: "\"delayed due to weather conditions\" と述べられている。" },
      { q: "What is the new departure time?", choices: ["2:45 p.m.", "3:45 p.m.", "4:45 p.m.", "Not announced"], answer: 1, explanation: "\"The new departure time is 3:45 p.m.\" と述べられている。" }
    ]
  },
  {
    id: 2,
    title: "会議冒頭のアナウンス",
    script: "Good morning, everyone. Before we begin today's meeting, I'd like to remind you that the deadline for the budget proposal has been extended to next Wednesday. Please send your revised figures directly to me by email.",
    questions: [
      { q: "What was extended?", choices: ["The meeting time", "The budget proposal deadline", "The lunch break", "The office hours"], answer: 1, explanation: "\"the deadline for the budget proposal has been extended\" と述べられている。" },
      { q: "How should revised figures be sent?", choices: ["By fax", "In person", "By email", "By phone"], answer: 2, explanation: "\"Please send your revised figures directly to me by email.\" と述べられている。" }
    ]
  },
  {
    id: 3,
    title: "留守番電話メッセージ",
    script: "Hi, this is Karen from Sunrise Consulting. I'm calling to confirm our appointment on Thursday at 2 p.m. If that time no longer works for you, please call me back at your earliest convenience to reschedule. Thank you.",
    questions: [
      { q: "What is the purpose of the call?", choices: ["To cancel an appointment", "To confirm an appointment", "To request payment", "To introduce a new service"], answer: 1, explanation: "\"I'm calling to confirm our appointment\" と述べられている。" },
      { q: "What should the listener do if the time doesn't work?", choices: ["Ignore the message", "Call back to reschedule", "Email the office", "Visit in person"], answer: 1, explanation: "\"please call me back at your earliest convenience to reschedule\" と述べられている。" }
    ]
  }
];
