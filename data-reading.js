// ===== リーディング問題 (9パッセージ) =====
const READING_PASSAGES = [
  {
    id: 1,
    title: "社内メール:エレベーター整備のお知らせ",
    text: "To: All Staff\nFrom: Facilities Management\nSubject: Elevator Maintenance Notice\nDate: March 3\n\nThis is to inform all employees that the elevators in the East Wing will undergo scheduled maintenance on March 10 from 9:00 A.M. to 3:00 P.M. During this time, both elevators will be out of service. Employees are asked to use the stairs or the West Wing elevator during the maintenance period. We apologize for any inconvenience this may cause. If you have any concerns, particularly regarding accessibility, please contact the Facilities Management office at extension 204 before March 8 so that alternative arrangements can be made.\n\nThank you for your understanding and cooperation.",
    questions: [
      {
        q: "What is the purpose of the notice?",
        choices: ["To announce a new office location", "To inform staff of elevator maintenance", "To request feedback on building safety", "To introduce new facilities staff"],
        answer: 1,
        explanation: "通知はエレベーターの整備予定を知らせるものです。"
      },
      {
        q: "What should employees do if they have concerns about accessibility?",
        choices: ["Wait until March 10", "Use the East Wing elevator", "Contact Facilities Management before March 8", "Submit a written complaint"],
        answer: 2,
        explanation: "アクセシビリティに関する懸念がある場合は3月8日までに施設管理部に連絡するよう求められています。"
      },
      {
        q: "When will the elevators be unavailable?",
        choices: ["All day on March 8", "From 9:00 A.M. to 3:00 P.M. on March 10", "From March 8 to March 10", "Every day until further notice"],
        answer: 1,
        explanation: "3月10日の午前9時から午後3時までエレベーターが使用できないと書かれています。"
      }
    ]
  },
  {
    id: 2,
    title: "広告:オフィス家具セール",
    text: "GRAND OFFICE FURNITURE — SPRING CLEARANCE SALE\n\nUpgrade your workspace for less! From April 1 to April 15, enjoy up to 40% off on all office chairs, desks, and storage cabinets. Free delivery is available for orders over $300 within the metropolitan area. Members of our loyalty program receive an additional 5% discount and early access to the sale starting March 29. Visit our showroom at 88 Baker Street or shop online at www.grandofficefurniture.com. Note that clearance items are final sale and cannot be returned or exchanged.",
    questions: [
      {
        q: "What is being advertised?",
        choices: ["An office cleaning service", "A furniture sale", "A moving company", "A software subscription"],
        answer: 1,
        explanation: "オフィス家具のセールについての広告です。"
      },
      {
        q: "What is required to receive free delivery?",
        choices: ["Joining the loyalty program", "Purchasing during the first week", "Spending over $300", "Visiting the showroom in person"],
        answer: 2,
        explanation: "300ドルを超える注文で送料無料になると書かれています。"
      },
      {
        q: "What is true about clearance items?",
        choices: ["They can be exchanged within 30 days", "They come with an extended warranty", "They are not available online", "They cannot be returned"],
        answer: 3,
        explanation: "クリアランス商品は返品・交換ができないと明記されています。"
      }
    ]
  },
  {
    id: 3,
    title: "社内メモ:経費報告書の提出方法変更",
    text: "MEMO\nTo: Department Managers\nFrom: Accounting Department\nRe: New Expense Report Procedure\n\nStarting next month, all expense reports must be submitted through the new online portal instead of paper forms. Receipts should be scanned and attached as PDF files. Reports submitted after the 5th business day of the following month will not be reimbursed until the following payment cycle. Please share this information with your team members and direct any questions to accounting@company.com.",
    questions: [
      {
        q: "What change is being announced?",
        choices: ["A change in office hours", "A new expense reporting method", "A reduction in travel budget", "A new accounting manager"],
        answer: 1,
        explanation: "経費報告書をオンラインポータルで提出する新しい方法についての連絡です。"
      },
      {
        q: "What happens if a report is submitted late?",
        choices: ["The employee will be fined", "It will be rejected entirely", "It must be resubmitted in paper form", "Reimbursement will be delayed to the next payment cycle"],
        answer: 3,
        explanation: "期限後に提出された報告書は、次の支払いサイクルまで払い戻しされないと書かれています。"
      }
    ]
  },
  {
    id: 4,
    title: "お知らせ:図書館休館日変更のお知らせ",
    text: "NOTICE\n\nThe Riverside Public Library will be closed on August 12 and 13 for annual carpet cleaning and shelf reorganization. All due dates falling within this period will automatically be extended by three days, so no fines will be charged. The book drop box will remain open for returns. The library will resume normal hours, 9:00 A.M. to 8:00 P.M., on August 14. We appreciate your patience during this time.",
    questions: [
      {
        q: "Why will the library be closed?",
        choices: ["For a staff training session", "For carpet cleaning and reorganization", "Due to a public holiday", "Because of a water leak"],
        answer: 1,
        explanation: "カーペット清掃と棚の再編成のために休館すると書かれています。"
      },
      {
        q: "What will happen to due dates during the closure?",
        choices: ["They will be extended by three days", "They will remain unchanged", "All fines will be doubled", "Books must be returned before closing"],
        answer: 0,
        explanation: "休館期間中の返却期限は自動的に3日延長されると書かれています。"
      }
    ]
  },
  {
    id: 5,
    title: "新聞記事:地元企業が新工場開設",
    text: "Local Manufacturer Opens New Plant\n\nGreenfield Manufacturing announced Monday that it will open a new production facility in Millbrook next spring, creating an estimated 150 jobs. The $12 million facility will focus on producing eco-friendly packaging materials, a growing segment of the company's business. Mayor Diane Foster praised the investment, noting that it would boost the local economy and provide training opportunities for recent graduates. Construction is expected to begin in September and be completed by March of next year, with hiring to start two months before the opening.",
    questions: [
      {
        q: "What will the new facility produce?",
        choices: ["Electronic components", "Eco-friendly packaging materials", "Furniture", "Automobile parts"],
        answer: 1,
        explanation: "新工場では環境に優しい包装資材を生産すると書かれています。"
      },
      {
        q: "According to the article, how many jobs will the facility create?",
        choices: ["About 50", "About 100", "About 150", "About 200"],
        answer: 2,
        explanation: "推定150人の雇用が生まれると書かれています。"
      },
      {
        q: "When is hiring expected to begin?",
        choices: ["Immediately", "In September", "In March", "About two months before the opening"],
        answer: 3,
        explanation: "開設の2か月前から採用が始まる予定だと書かれています。"
      }
    ]
  },
  {
    id: 6,
    title: "テキストメッセージ:会議資料の確認",
    text: "Karen (10:02 A.M.): Hi Tom, did you get a chance to review the slides for tomorrow's client meeting?\nTom (10:05 A.M.): Not yet, I've been stuck in back-to-back calls all morning. Can you send them again?\nKaren (10:06 A.M.): Sure, I'll email them right now. Please check the sales figures on slide 7 — I think there's an error.\nTom (10:15 A.M.): Just looked. You're right, the Q2 number should be 45,000, not 54,000. I'll fix it.\nKaren (10:17 A.M.): Great, thanks! Can you send the corrected version by 3 P.M.? I want to print copies before we leave.\nTom (10:18 A.M.): No problem, I'll have it ready by 1.",
    questions: [
      {
        q: "Why does Karen contact Tom?",
        choices: ["To reschedule a meeting", "To ask him to review the slides", "To cancel a client visit", "To request a printed report"],
        answer: 1,
        explanation: "Karenはスライドを確認してもらうためにTomに連絡しています。"
      },
      {
        q: "What error does Karen point out?",
        choices: ["A wrong client name", "A missing slide", "An incorrect sales figure", "A wrong meeting time"],
        answer: 2,
        explanation: "スライド7の売上数値の誤りを指摘しています。"
      },
      {
        q: "At 10:18 A.M., what does Tom mean when he writes, \"I'll have it ready by 1\"?",
        choices: ["He will arrive at the office at 1:00", "He will finish the corrected slides by 1:00 P.M.", "He will call Karen at 1:00", "He will leave the office at 1:00"],
        answer: 1,
        explanation: "Tomは午後1時までに修正版を準備すると言っています。"
      }
    ]
  },
  {
    id: 7,
    title: "求人広告と応募メール:マーケティング担当職",
    text: "【文書1】\nJOB OPENING: Marketing Coordinator\nBrightPath Media is seeking a full-time Marketing Coordinator to join our growing team. Responsibilities include managing social media accounts, coordinating promotional events, and assisting with the company newsletter. Candidates should have at least two years of marketing experience and strong writing skills. Proficiency in graphic design software is a plus but not required. Interested applicants should send a resume and cover letter to hr@brightpathmedia.com by June 20. Please include \"Marketing Coordinator\" in the subject line. Only shortlisted candidates will be contacted for an interview.\n\n【文書2】\nTo: hr@brightpathmedia.com\nFrom: sjennings@fastmail.com\nSubject: Marketing Coordinator\n\nDear Hiring Manager,\n\nI am writing to apply for the Marketing Coordinator position advertised on your website. I have three years of experience managing social media campaigns for a regional retail chain, and I am also comfortable using Adobe Photoshop and Illustrator for basic design work. I have attached my resume and a cover letter detailing my qualifications. I would welcome the opportunity to discuss how my background in content creation and event coordination could contribute to your team. Thank you for your consideration.\n\nSincerely,\nSarah Jennings",
    questions: [
      {
        q: "What is one requirement listed in the job opening?",
        choices: ["A graduate degree in business", "At least two years of marketing experience", "Fluency in a second language", "A valid driver's license"],
        answer: 1,
        explanation: "求人広告には2年以上のマーケティング経験が必要と書かれています。"
      },
      {
        q: "How should applicants submit their materials?",
        choices: ["By visiting the office in person", "By calling the HR department", "By emailing a resume and cover letter", "By completing an online form"],
        answer: 2,
        explanation: "履歴書とカバーレターをメールで送るよう求められています。"
      },
      {
        q: "What skill does Sarah Jennings mention that is not required but preferred according to the job opening?",
        choices: ["Public speaking", "Graphic design software proficiency", "Budget management", "Foreign language ability"],
        answer: 1,
        explanation: "求人広告ではグラフィックデザインソフトの習熟は必須ではないが歓迎されると書かれており、Sarahの応募メールではその点に言及しています。両方の文書を読むことで分かります。"
      },
      {
        q: "What most likely qualifies Sarah for the position based on the requirements in the job posting?",
        choices: ["Her graduate degree", "Her three years of social media experience, which exceeds the minimum requirement", "Her fluency in French", "Her certification in accounting"],
        answer: 1,
        explanation: "求人広告(文書1)では2年以上の経験が必要とされており、Sarahの応募メール(文書2)では3年の経験があると述べられているため、両方の文書を読むことで要件を満たしていることが分かります。"
      }
    ]
  },
  {
    id: 8,
    title: "請求書と問い合わせメール:注文内容の相違",
    text: "【文書1】\nINVOICE #4471\nDate: July 8\nBill To: Sunrise Café\n\nItem: Espresso Machine Model X200 — Qty: 1 — $1,200\nItem: Coffee Grinder Model G50 — Qty: 2 — $150 each\nItem: Filter Paper (case) — Qty: 5 — $20 each\n\nSubtotal: $1,600\nShipping: $50\nTotal Due: $1,650\nPayment Terms: Net 30 days from invoice date\n\n【文書2】\nTo: billing@kitchensupplyco.com\nFrom: manager@sunrisecafe.com\nSubject: Question About Invoice #4471\n\nHello,\n\nI reviewed Invoice #4471 and noticed that we were charged for two coffee grinders, but our original order only requested one. Could you please confirm whether this was a shipping error or a billing mistake? If we only received one grinder, we would like the invoice corrected before payment. Also, could you let us know the exact delivery date so we can plan accordingly?\n\nThank you,\nMaria Chen\nSunrise Café",
    questions: [
      {
        q: "What is the total amount due on the invoice?",
        choices: ["$1,200", "$1,600", "$1,650", "$1,700"],
        answer: 2,
        explanation: "請求書の合計金額は1,650ドルと書かれています。"
      },
      {
        q: "What is Maria Chen's main concern in her email?",
        choices: ["The shipping cost is too high", "She was charged for an item she did not order", "The payment terms are unclear", "The invoice number is incorrect"],
        answer: 1,
        explanation: "注文していない数のコーヒーグラインダーについて請求されていることが懸念点です。"
      },
      {
        q: "What does Maria request in addition to the correction?",
        choices: ["A refund for the espresso machine", "An extension of the payment deadline", "Confirmation of the delivery date", "A discount on future orders"],
        answer: 2,
        explanation: "配送日の確認も依頼しています。"
      },
      {
        q: "If Sunrise Café actually ordered only one grinder, how much should the corrected invoice total be?",
        choices: ["$1,450", "$1,500", "$1,600", "$1,650"],
        answer: 1,
        explanation: "請求書(文書1)の内訳から、グラインダー1台分の150ドルを差し引くと小計は1,450ドルとなり、送料50ドルを加えると合計は1,500ドルになります。メール(文書2)の指摘と合わせて計算する必要があります。"
      }
    ]
  },
  {
    id: 9,
    title: "イベント案内と参加者レビュー:料理教室",
    text: "【文書1】\nEVENT ANNOUNCEMENT: Autumn Cooking Workshop\n\nJoin Chef Antoine Dubois for a hands-on cooking workshop on October 5, from 2:00 P.M. to 5:00 P.M. at the Riverside Community Center. Participants will learn to prepare a three-course French meal, including a seasonal soup, a main dish, and a dessert. The fee is $65 per person and includes all ingredients and a recipe booklet. Space is limited to 20 participants, so early registration is recommended. Note that the workshop takes place in a room without air conditioning, so light clothing is advised.\n\n【文書2】\nReview by Janet Holloway, posted October 6\n\nI attended yesterday's cooking workshop and thoroughly enjoyed it! Chef Dubois was patient and explained each step clearly, even for beginners like me. My only complaint is that the room got quite warm by the end, since there were 20 of us cooking at once. I would suggest that organizers consider a larger venue or bring in fans next time. Aside from that, the food was delicious, and I left with several new recipes I can't wait to try at home. Highly recommended!",
    questions: [
      {
        q: "What will participants learn to make?",
        choices: ["A single dessert", "A three-course French meal", "Traditional Japanese dishes", "Bread and pastries"],
        answer: 1,
        explanation: "3コースのフランス料理を作ることを学ぶと案内に書かれています。"
      },
      {
        q: "What is included in the workshop fee?",
        choices: ["Transportation to the venue", "Ingredients and a recipe booklet", "A chef's uniform", "A follow-up private lesson"],
        answer: 1,
        explanation: "参加費には材料とレシピ冊子が含まれています。"
      },
      {
        q: "What complaint does Janet Holloway mention in her review?",
        choices: ["The chef was hard to understand", "The room became too warm", "The food was not tasty", "The workshop was too short"],
        answer: 1,
        explanation: "レビューでは部屋が暖かくなりすぎたことが不満点として挙げられています。"
      },
      {
        q: "Why did the room likely become warm during the workshop, based on both documents?",
        choices: ["Because the workshop was held outdoors", "Because the venue reached its full capacity of 20 participants cooking without air conditioning", "Because the heating system malfunctioned", "Because it was held in summer"],
        answer: 1,
        explanation: "文書1に空調のない部屋で行われると書かれており、文書2で満員の20人が同時に調理していたと分かるため、両方の情報から部屋が暖かくなった理由が推測できます。"
      }
    ]
  }
];
