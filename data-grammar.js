// ===== 文法・語彙問題 (Part5形式, 100問) =====
const GRAMMAR_CATEGORIES = {
  tense: "時制",
  voice: "態(受動態)",
  wordform: "品詞",
  preposition: "前置詞",
  conjunction: "接続詞",
  vocabulary: "語彙",
  relative: "代名詞・関係詞",
  comparison: "比較",
  verbal: "不定詞・動名詞",
  agreement: "主述一致・数量"
};

const GRAMMAR_QUESTIONS = [
  // ---- tense (時制) ----
  { category: "tense", sentence: "By the time the shipment arrives, the staff ------ the inventory system.", choices: ["will have updated", "update", "updates", "updated"], answer: 0, explanation: "\"By the time+現在形\" は未来のある時点までの完了を表すため未来完了形が正解。" },
  { category: "tense", sentence: "Ms. Tanaka ------ for the company for over fifteen years when she was promoted to director.", choices: ["works", "had worked", "will work", "is working"], answer: 1, explanation: "過去のある時点(昇進した時)より前からの継続を表すため過去完了形が適切。" },
  { category: "tense", sentence: "The technicians ------ the machinery when the power suddenly went out.", choices: ["repair", "repaired", "were repairing", "have repaired"], answer: 2, explanation: "過去のある時点で動作が進行中だったことを表す過去進行形が適切。" },
  { category: "tense", sentence: "Once the board ------ the proposal, the project will move forward.", choices: ["will approve", "approved", "is approving", "approves"], answer: 3, explanation: "時・条件を表す副詞節(once節)の中では未来のことも現在形で表す。" },
  { category: "tense", sentence: "The new branch ------ operations next month, according to the press release.", choices: ["will begin", "begins", "began", "has begun"], answer: 0, explanation: "\"next month\" という未来を示す語句があるため未来形が適切。" },
  { category: "tense", sentence: "At this time next week, the delegates ------ the manufacturing plant in Osaka.", choices: ["tour", "will be touring", "toured", "have toured"], answer: 1, explanation: "\"at this time next week\" は未来のある時点で進行中の動作を表すため未来進行形が適切。" },
  { category: "tense", sentence: "Sales figures ------ steadily since the new pricing strategy was introduced.", choices: ["rose", "rise", "have risen", "will rise"], answer: 2, explanation: "since節とともに使われ、過去から現在まで継続する動作を表す現在完了形が正解。" },
  { category: "tense", sentence: "The consultant ------ the financial records before she submits her recommendations next Friday.", choices: ["reviews", "reviewed", "is reviewing", "will have reviewed"], answer: 3, explanation: "before以下の未来の一時点までに完了する動作を表すため未来完了形が適切。" },
  { category: "tense", sentence: "Every year, the company ------ its annual budget in the first week of April.", choices: ["announces", "will announce", "announced", "is announcing"], answer: 0, explanation: "習慣的・反復的な事実を表すため現在形が適切。" },
  { category: "tense", sentence: "When the auditors arrived yesterday, the accountant ------ already prepared the necessary documents.", choices: ["has", "had", "have", "was"], answer: 1, explanation: "過去のある時点(監査人到着時)より前に完了していた動作を表すため過去完了形が適切。" },

  // ---- voice (態・受動態) ----
  { category: "voice", sentence: "The annual conference ------ by the events committee every year.", choices: ["organizes", "is organized", "organize", "organizing"], answer: 1, explanation: "主語のconferenceは「開催される」対象であるため受動態is organizedが適切。" },
  { category: "voice", sentence: "All employees ------ to attend the safety training session next Monday.", choices: ["require", "requires", "are required", "requiring"], answer: 2, explanation: "employeesは「要求される」側なので、require A to doの受動形are requiredが正解。" },
  { category: "voice", sentence: "The new policy ------ into effect as soon as it is approved by the board.", choices: ["will put", "puts", "is putting", "will be put"], answer: 3, explanation: "policyは「施行される」対象であるため未来の受動態will be putが適切。" },
  { category: "voice", sentence: "The proposal ------ carefully before any final decision is made.", choices: ["must be reviewed", "must review", "reviews", "reviewing"], answer: 0, explanation: "proposalは「検討される」対象であるため助動詞+受動態must be reviewedが正解。" },
  { category: "voice", sentence: "The warehouse is currently ------ to accommodate the increased inventory.", choices: ["expand", "being expanded", "expanding", "expanded"], answer: 1, explanation: "「拡張されている最中」という進行形の受動態(be being+過去分詞)が正解。" },
  { category: "voice", sentence: "The shipment ------ by the time the customer called to check its status.", choices: ["had already delivered", "already delivered", "had already been delivered", "was already delivering"], answer: 2, explanation: "shipmentは「配達される」対象であり、過去完了の受動態had been deliveredが正解。" },
  { category: "voice", sentence: "This software ------ by more than half of the companies in the industry.", choices: ["uses", "using", "use", "is used"], answer: 3, explanation: "softwareは「使用される」対象なので受動態is usedが適切。" },
  { category: "voice", sentence: "The final version of the manual ------ to all department heads next week.", choices: ["will be distributed", "will distribute", "distributes", "distributing"], answer: 0, explanation: "manualは「配布される」対象であるため未来の受動態will be distributedが適切。" },
  { category: "voice", sentence: "Visitors ------ to sign in at the front desk before entering the building.", choices: ["ask", "are asked", "asking", "have asked"], answer: 1, explanation: "visitorsは「求められる」側なので受動態are askedが正解。" },
  { category: "voice", sentence: "The malfunctioning equipment ------ by a qualified technician as soon as possible.", choices: ["should inspect", "inspects", "should be inspected", "inspecting"], answer: 2, explanation: "equipmentは「点検される」対象であるため助動詞+受動態should be inspectedが正解。" },

  // ---- wordform (品詞) ----
  { category: "wordform", sentence: "The manager gave a ------ explanation of the new procedures during the meeting.", choices: ["clearly", "clarity", "clear", "clarify"], answer: 2, explanation: "名詞explanationを修飾するので形容詞clearが正解。" },
  { category: "wordform", sentence: "The committee will make its ------ regarding the budget proposal by Friday.", choices: ["decide", "decisive", "decisively", "decision"], answer: 3, explanation: "所有格itsの後には名詞が続くためdecision(名詞)が正解。" },
  { category: "wordform", sentence: "Employees are encouraged to submit their expense reports ------.", choices: ["accurately", "accurate", "accuracy", "accurateness"], answer: 0, explanation: "動詞submitを修飾する副詞accuratelyが正解。" },
  { category: "wordform", sentence: "The negotiations between the two companies proceeded very ------.", choices: ["smooth", "smoothly", "smoothness", "smoother"], answer: 1, explanation: "動詞proceededを修飾するため副詞smoothlyが正解。" },
  { category: "wordform", sentence: "The company's ------ growth over the past decade has impressed investors.", choices: ["remarkably", "remark", "remarkable", "remarking"], answer: 2, explanation: "名詞growthを修飾する形容詞remarkableが正解。" },
  { category: "wordform", sentence: "It is essential that all staff members act with ------ when handling client information.", choices: ["discreet", "discreetly", "discrete", "discretion"], answer: 3, explanation: "前置詞withの後には名詞が続くためdiscretion(名詞)が正解。" },
  { category: "wordform", sentence: "The board expressed ------ about the delay in the product launch.", choices: ["concern", "concerned", "concerning", "concernedly"], answer: 0, explanation: "動詞expressedの目的語として名詞concernが必要。" },
  { category: "wordform", sentence: "The engineers worked ------ to complete the bridge repairs before the deadline.", choices: ["diligent", "diligently", "diligence", "diligences"], answer: 1, explanation: "動詞workedを修飾する副詞diligentlyが正解。" },
  { category: "wordform", sentence: "The ------ of the new regulations will affect all branches nationwide.", choices: ["implement", "implementing", "implementation", "implemented"], answer: 2, explanation: "theの後で文の主語となる名詞implementationが正解。" },
  { category: "wordform", sentence: "Customers found the checkout process to be highly ------.", choices: ["convenience", "conveniently", "convenienced", "convenient"], answer: 3, explanation: "be動詞の補語として形容詞convenientが正解。" },

  // ---- preposition (前置詞) ----
  { category: "preposition", sentence: "The quarterly report must be submitted ------ the end of business Friday.", choices: ["until", "since", "during", "by"], answer: 3, explanation: "期限を表す「~までに」はbyで表す。" },
  { category: "preposition", sentence: "The new office is located ------ the intersection of Fifth Avenue and Main Street.", choices: ["at", "in", "on", "to"], answer: 0, explanation: "特定の地点・交差点を示す場合はatを用いる。" },
  { category: "preposition", sentence: "The meeting has been postponed ------ next Wednesday due to a scheduling conflict.", choices: ["by", "until", "for", "at"], answer: 1, explanation: "延期の到達点「~まで」を表す場合はuntilを用いる。" },
  { category: "preposition", sentence: "------ the heavy rain, the outdoor event proceeded as scheduled.", choices: ["Although", "Because", "Despite", "Unless"], answer: 2, explanation: "後ろに名詞句が続いているため接続詞ではなく前置詞Despiteが正解。" },
  { category: "preposition", sentence: "The budget was increased ------ 15 percent compared to last year.", choices: ["with", "from", "at", "by"], answer: 3, explanation: "増減の差分を表す場合はbyを用いる。" },
  { category: "preposition", sentence: "All applications must be received ------ the deadline of March 31.", choices: ["prior to", "previous", "before to", "earlier"], answer: 0, explanation: "「~の前に」を表す前置詞句はprior toが正解。" },
  { category: "preposition", sentence: "The training session is scheduled ------ 9 a.m. and noon.", choices: ["among", "between", "from", "during"], answer: 1, explanation: "2つの時点の間を表す場合はbetween A and Bを用いる。" },
  { category: "preposition", sentence: "The document was placed ------ the confidential files by mistake.", choices: ["between", "along", "among", "across"], answer: 2, explanation: "3つ以上のものの中に置かれた場合はamongを用いる。" },
  { category: "preposition", sentence: "The new regulation will remain ------ effect until further notice.", choices: ["on", "at", "by", "in"], answer: 3, explanation: "「効力がある」はin effectという定型表現。" },
  { category: "preposition", sentence: "The manager was pleased ------ the team's performance this quarter.", choices: ["with", "for", "about", "of"], answer: 0, explanation: "be pleased withで「~に満足している」という定型表現。" },

  // ---- conjunction (接続詞) ----
  { category: "conjunction", sentence: "------ the flight was delayed, the passengers were given meal vouchers.", choices: ["Because", "Despite", "However", "Therefore"], answer: 0, explanation: "後ろに主語・動詞を伴う節が続くため接続詞Becauseが正解。" },
  { category: "conjunction", sentence: "The presentation went smoothly ------ the projector malfunctioned twice.", choices: ["despite", "even though", "because of", "in spite of"], answer: 1, explanation: "後ろに節が続くため接続詞even thoughが正解。" },
  { category: "conjunction", sentence: "------ you complete the online form, you will receive a confirmation email.", choices: ["As soon", "Soon as", "As soon as", "So soon"], answer: 2, explanation: "「~するとすぐに」を表す接続詞句はAs soon asが正解。" },
  { category: "conjunction", sentence: "The firm will expand into the Asian market, ------ it will need to hire local staff.", choices: ["but", "or", "yet", "so"], answer: 3, explanation: "前の内容の結果を表すためsoが適切。" },
  { category: "conjunction", sentence: "Employees may work remotely ------ they meet their weekly targets.", choices: ["as long as", "as long", "so far as", "provided"], answer: 0, explanation: "「~する限り」という条件を表す接続詞句はas long asが正解。" },
  { category: "conjunction", sentence: "------ the price increase, sales have remained strong.", choices: ["Even though", "Despite", "Because", "Unless"], answer: 1, explanation: "後ろに名詞句が続いているため接続詞ではなく前置詞Despiteが正解。" },
  { category: "conjunction", sentence: "The shipment will arrive late ------ there is a delay at customs.", choices: ["despite", "although", "unless", "during"], answer: 2, explanation: "「~しない限り」という条件を表す接続詞unlessが正解。" },
  { category: "conjunction", sentence: "------ the report is completed, please send it to the regional director.", choices: ["During", "Despite", "For", "Once"], answer: 3, explanation: "「~したらすぐに」という時を表す接続詞Onceが正解。" },
  { category: "conjunction", sentence: "The client was satisfied with the proposal, ------ she requested a few minor revisions.", choices: ["although", "despite", "because", "so"], answer: 0, explanation: "逆接を表す接続詞althoughが正解。" },
  { category: "conjunction", sentence: "The factory will continue operating ------ the necessary safety measures are in place.", choices: ["provided", "provided that", "in case", "despite"], answer: 1, explanation: "「~という条件で」を表す接続詞句provided thatが正解。" },

  // ---- vocabulary (語彙) ----
  { category: "vocabulary", sentence: "The company decided to ------ its operations to reduce costs.", choices: ["dilute", "streamline", "postpone", "resign"], answer: 1, explanation: "「効率化する」という意味のstreamlineが文脈に合う。" },
  { category: "vocabulary", sentence: "The new employee showed great ------ in handling difficult clients.", choices: ["texture", "tactic", "tact", "attack"], answer: 2, explanation: "「気配り、如才なさ」を意味するtactが文脈に合う。" },
  { category: "vocabulary", sentence: "The manufacturer issued a ------ of the defective products.", choices: ["reminder", "refusal", "renewal", "recall"], answer: 3, explanation: "「回収」を意味するrecallが文脈に合う。" },
  { category: "vocabulary", sentence: "The consultant provided ------ advice on how to improve efficiency.", choices: ["valuable", "optional", "reluctant", "tedious"], answer: 0, explanation: "「貴重な」という意味のvaluableが文脈に合う。" },
  { category: "vocabulary", sentence: "Due to budget constraints, the project was ------ until next fiscal year.", choices: ["delivered", "deferred", "described", "determined"], answer: 1, explanation: "「延期される」という意味のdeferredが文脈に合う。" },
  { category: "vocabulary", sentence: "The survey results were ------ inconclusive, requiring further research.", choices: ["lately", "lonely", "largely", "likely"], answer: 2, explanation: "「概して、大部分は」という意味のlargelyが文脈に合う。" },
  { category: "vocabulary", sentence: "The firm's reputation ------ significantly after the scandal.", choices: ["decorated", "dedicated", "designated", "deteriorated"], answer: 3, explanation: "「悪化した」という意味のdeterioratedが文脈に合う。" },
  { category: "vocabulary", sentence: "Management is looking for ways to ------ employee turnover.", choices: ["curb", "curl", "curve", "cure"], answer: 0, explanation: "「抑制する」という意味のcurbが文脈に合う。" },
  { category: "vocabulary", sentence: "The new safety guidelines are ------ to all staff, regardless of position.", choices: ["applied", "applicable", "applying", "application"], answer: 1, explanation: "「適用される、あてはまる」という意味の形容詞applicableが文脈に合う。" },
  { category: "vocabulary", sentence: "The negotiation reached a ------ that satisfied both parties.", choices: ["complaint", "compliment", "compromise", "component"], answer: 2, explanation: "「妥協点、和解」という意味のcompromiseが文脈に合う。" },

  // ---- relative (代名詞・関係詞) ----
  { category: "relative", sentence: "The employee ------ proposal was selected will present it at the conference.", choices: ["who", "which", "whose", "whom"], answer: 2, explanation: "後ろに名詞proposalが続き所有格の意味を表すためwhoseが正解。" },
  { category: "relative", sentence: "The report, ------ was submitted late, contained several errors.", choices: ["that", "who", "whose", "which"], answer: 3, explanation: "コンマの後の非制限用法にはthatは使えず、物を先行詞とするwhichが正解。" },
  { category: "relative", sentence: "This is the department ------ handles all customer complaints.", choices: ["which", "who", "whom", "whose"], answer: 0, explanation: "先行詞departmentは物なのでwhichが正解。" },
  { category: "relative", sentence: "The candidates ------ we interviewed last week will be notified soon.", choices: ["who", "whom", "whose", "which"], answer: 1, explanation: "目的格の関係代名詞で、先行詞candidatesは人なのでwhomが正解(interviewedの目的語)。" },
  { category: "relative", sentence: "The building in ------ the new offices are located was constructed in 1998.", choices: ["that", "who", "which", "what"], answer: 2, explanation: "前置詞inの後には関係代名詞whichを用いる。" },
  { category: "relative", sentence: "Anyone ------ has a valid ID card may enter the facility.", choices: ["whom", "which", "whose", "who"], answer: 3, explanation: "先行詞Anyoneは人であり主格が必要なのでwhoが正解。" },
  { category: "relative", sentence: "The reason ------ the merger failed remains unclear.", choices: ["why", "which", "who", "whom"], answer: 0, explanation: "先行詞reasonに対応する関係副詞whyが正解。" },
  { category: "relative", sentence: "The new manager, ------ résumé impressed the board, starts next Monday.", choices: ["who", "whose", "which", "that"], answer: 1, explanation: "後ろに名詞résuméが続き所有格を表すためwhoseが正解。" },
  { category: "relative", sentence: "The town ------ the factory is located has seen rapid economic growth.", choices: ["which", "that", "where", "who"], answer: 2, explanation: "先行詞townに対応し場所を表す関係副詞whereが正解。" },
  { category: "relative", sentence: "Everything ------ was discussed in the meeting will be documented in the minutes.", choices: ["what", "who", "whom", "which"], answer: 3, explanation: "先行詞Everythingの後には関係代名詞which(またはthat)が続くため、whichが正解。" },

  // ---- comparison (比較) ----
  { category: "comparison", sentence: "This year's profits are ------ higher than last year's.", choices: ["very", "so", "too", "much"], answer: 3, explanation: "比較級を強調する副詞muchが正解。" },
  { category: "comparison", sentence: "Of all the candidates, she has the ------ experience in project management.", choices: ["most", "more", "much", "many"], answer: 0, explanation: "3つ以上を比較する最上級mostが正解。" },
  { category: "comparison", sentence: "The new model is ------ efficient as the previous version.", choices: ["so", "as", "more", "much"], answer: 1, explanation: "as~as構文の同等比較を表すasが正解。" },
  { category: "comparison", sentence: "The sooner we finalize the contract, the ------ we can begin production.", choices: ["soon", "soonest", "sooner", "more soon"], answer: 2, explanation: "「the 比較級~, the 比較級…」の構文でthe soonerが正解。" },
  { category: "comparison", sentence: "This department handles ------ paperwork than any other in the company.", choices: ["fewer", "little", "few", "less"], answer: 3, explanation: "paperworkは不可算名詞なのでlessが正解。" },
  { category: "comparison", sentence: "The turnout at this year's seminar was ------ than expected.", choices: ["lower", "more low", "most low", "low"], answer: 0, explanation: "than以下があるため比較級lowerが正解。" },
  { category: "comparison", sentence: "Among the three proposals, the second one is by far the ------.", choices: ["practical", "most practical", "more practical", "practically"], answer: 1, explanation: "by farで強調された最上級most practicalが正解。" },
  { category: "comparison", sentence: "The company's revenue this quarter is almost ------ that of last quarter.", choices: ["twice", "two times more", "twice as much as", "double than"], answer: 2, explanation: "倍数表現「~の2倍」はtwice as much asが正しい形。" },
  { category: "comparison", sentence: "The new packaging is ------ than the old one, which reduces shipping costs.", choices: ["light", "lightest", "more light", "lighter"], answer: 3, explanation: "2つを比較しているため比較級lighterが正解。" },
  { category: "comparison", sentence: "Customer satisfaction levels are the highest they ------ been in five years.", choices: ["have", "has", "had", "having"], answer: 0, explanation: "主語theyに対応する動詞は現在完了のhaveが正解。" },

  // ---- verbal (不定詞・動名詞) ----
  { category: "verbal", sentence: "The company plans ------ its product line next year.", choices: ["to expand", "expand", "expanding", "expanded"], answer: 0, explanation: "plan to doで「~することを計画する」という定型表現。" },
  { category: "verbal", sentence: "The manager avoided ------ any comments during the press conference.", choices: ["to make", "making", "make", "made"], answer: 1, explanation: "avoidは動名詞を目的語にとる動詞。" },
  { category: "verbal", sentence: "The board decided ------ the meeting until next week.", choices: ["postpone", "postponing", "to postpone", "postponed"], answer: 2, explanation: "decide to doで「~することを決定する」という定型表現。" },
  { category: "verbal", sentence: "The technician recommended ------ the equipment before use.", choices: ["to inspect", "inspect", "inspected", "inspecting"], answer: 3, explanation: "recommendは動名詞を目的語にとる動詞。" },
  { category: "verbal", sentence: "It is important ------ all safety procedures during the inspection.", choices: ["to follow", "follow", "following", "followed"], answer: 0, explanation: "「It is+形容詞+to do」の構文で不定詞が正解。" },
  { category: "verbal", sentence: "The staff members are looking forward to ------ the new office next month.", choices: ["visit", "visiting", "to visit", "visited"], answer: 1, explanation: "look forward toのtoは前置詞なので、後には動名詞が続く。" },
  { category: "verbal", sentence: "The firm has enough capital ------ the new factory.", choices: ["build", "building", "to build", "built"], answer: 2, explanation: "目的を表す不定詞to buildが正解。" },
  { category: "verbal", sentence: "------ customer feedback carefully can help improve product design.", choices: ["Analyze", "To analyzing", "Analyzed", "Analyzing"], answer: 3, explanation: "文の主語となる動名詞Analyzingが正解。" },
  { category: "verbal", sentence: "The applicants were asked ------ their portfolios by Friday.", choices: ["to submit", "submit", "submitting", "submitted"], answer: 0, explanation: "ask A to doの受動形で不定詞to submitが正解。" },
  { category: "verbal", sentence: "The employees finished ------ the annual reports before the deadline.", choices: ["prepare", "preparing", "to prepare", "prepared"], answer: 1, explanation: "finishは動名詞のみを目的語にとる動詞のため、preparingが正解。" },

  // ---- agreement (主述一致・数量) ----
  { category: "agreement", sentence: "Each of the applicants ------ required to submit a résumé and cover letter.", choices: ["are", "is", "were", "have been"], answer: 1, explanation: "「Each of ~」の後の主語は単数扱いのためisが正解。" },
  { category: "agreement", sentence: "The number of employees working remotely ------ increased significantly.", choices: ["have", "were", "has", "are"], answer: 2, explanation: "「The number of ~」は単数扱いのためhasが正解。" },
  { category: "agreement", sentence: "A number of complaints ------ received regarding the new policy.", choices: ["has been", "is", "was", "have been"], answer: 3, explanation: "「A number of ~」は複数扱いのためhave beenが正解。" },
  { category: "agreement", sentence: "Neither the manager nor the employees ------ available for a meeting today.", choices: ["are", "is", "was", "has"], answer: 0, explanation: "「neither A nor B」では動詞をBに一致させるため、複数employeesに合わせてareが正解。" },
  { category: "agreement", sentence: "Every department ------ its own budget for training expenses.", choices: ["have", "has", "are having", "were having"], answer: 1, explanation: "「Every ~」の後は単数扱いのためhasが正解。" },
  { category: "agreement", sentence: "The majority of the staff ------ in favor of the new schedule.", choices: ["is", "was", "are", "has been"], answer: 2, explanation: "majority ofの後の可算名詞staffが複数を表す文脈なのでareが正解。" },
  { category: "agreement", sentence: "Both the marketing and sales departments ------ new strategies this quarter.", choices: ["is implementing", "implements", "has implemented", "are implementing"], answer: 3, explanation: "「Both A and B」は複数扱いのためare implementingが正解。" },
  { category: "agreement", sentence: "The equipment in the warehouse ------ regular maintenance.", choices: ["requires", "require", "are requiring", "have required"], answer: 0, explanation: "equipmentは不可算名詞で単数扱いのためrequiresが正解。" },
  { category: "agreement", sentence: "Statistics ------ that consumer spending has increased this year.", choices: ["shows", "show", "is showing", "has shown"], answer: 1, explanation: "学問分野ではなく統計データを指す場合、statisticsは複数扱いのためshowが正解。" },
  { category: "agreement", sentence: "None of the proposals ------ approved by the committee yet.", choices: ["has been", "is", "have been", "was"], answer: 2, explanation: "None ofの後の名詞が複数proposalsの場合、一般的に複数扱いのhave beenが用いられる。" }
];

GRAMMAR_QUESTIONS.forEach((q, i) => { q.id = i + 1; });
