// ===== リスニング問題 (9スクリプト, speechSynthesisで読み上げ) =====
const LISTENING_SCRIPTS = [
  {
    id: 1,
    title: "空港アナウンス",
    script: "Attention passengers. Flight 205 to Chicago has been delayed due to a mechanical inspection. The new departure time is 4:45 P.M., one hour later than scheduled. Passengers may wait at Gate 12B, where complimentary beverages are being served. We apologize for the inconvenience and will provide further updates as soon as they become available. Thank you for your patience.",
    questions: [
      {
        q: "Why was the flight delayed?",
        choices: ["Due to bad weather", "Due to a mechanical inspection", "Due to a staff shortage", "Due to a security issue"],
        answer: 1,
        explanation: "整備点検のため遅延したとアナウンスされています。"
      },
      {
        q: "What time will the flight now depart?",
        choices: ["3:45 P.M.", "4:00 P.M.", "4:45 P.M.", "5:45 P.M."],
        answer: 2,
        explanation: "新しい出発時刻は午後4時45分と案内されています。"
      },
      {
        q: "What are passengers offered while waiting?",
        choices: ["Free meal vouchers", "Complimentary beverages", "Hotel accommodation", "Priority boarding passes"],
        answer: 1,
        explanation: "無料の飲み物が提供されると案内されています。"
      }
    ]
  },
  {
    id: 2,
    title: "店内アナウンス",
    script: "Attention shoppers. Thank you for visiting Fairview Department Store. We would like to remind you that our storewide closing sale continues today, with discounts of up to 60 percent on all clothing and home goods. The store will close in thirty minutes, at 9:00 P.M. Please bring your final selections to the checkout counters located on the first and third floors. We thank you for shopping with us.",
    questions: [
      {
        q: "What is the purpose of the announcement?",
        choices: ["To welcome new customers", "To remind shoppers about the closing sale", "To announce a fire drill", "To introduce a new product line"],
        answer: 1,
        explanation: "閉店セールについて買い物客に案内する内容です。"
      },
      {
        q: "When will the store close?",
        choices: ["In fifteen minutes", "In thirty minutes", "In one hour", "At midnight"],
        answer: 1,
        explanation: "30分後の午後9時に閉店すると案内されています。"
      },
      {
        q: "Where are checkout counters located?",
        choices: ["Only on the first floor", "Only on the third floor", "On the first and third floors", "In the parking area"],
        answer: 2,
        explanation: "1階と3階にレジがあると案内されています。"
      }
    ]
  },
  {
    id: 3,
    title: "社内アナウンス",
    script: "May I have your attention, please. The fire safety inspection team will be checking the emergency stairwells on the fourth and fifth floors this afternoon between 1:00 and 2:30. During this time, please use the main elevators instead of the stairwells on those floors. Normal access will resume immediately after the inspection is complete. Thank you for your cooperation.",
    questions: [
      {
        q: "What will happen this afternoon?",
        choices: ["A fire drill will be conducted", "An inspection of emergency stairwells will take place", "The elevators will be shut down", "A new safety policy will be announced"],
        answer: 1,
        explanation: "非常階段の点検が行われると案内されています。"
      },
      {
        q: "What are employees asked to do during the inspection?",
        choices: ["Leave the building", "Use the main elevators", "Avoid the fourth floor entirely", "Report to the lobby"],
        answer: 1,
        explanation: "その間はメインエレベーターを使うよう求められています。"
      }
    ]
  },
  {
    id: 4,
    title: "会話:会議室の予約変更",
    script: "M: Hi, I need to change my reservation for Conference Room B. I booked it for 2 P.M., but our meeting now needs to start at 3.\nW: Let me check... I'm sorry, Room B is already booked at 3. But Room C is free from 3 to 5.\nM: That should work. Can you make the change for me?\nW: Sure, I'll update it right away and send you a confirmation email.",
    questions: [
      {
        q: "Why does the man contact the woman?",
        choices: ["To cancel a meeting", "To change a room reservation", "To book a new office", "To request equipment"],
        answer: 1,
        explanation: "男性は会議室の予約時間を変更するために連絡しています。"
      },
      {
        q: "What does the woman say about Room B?",
        choices: ["It is under repair", "It is already booked at 3", "It is too small", "It has been closed permanently"],
        answer: 1,
        explanation: "Room Bは3時に既に予約されていると女性は伝えています。"
      },
      {
        q: "What will the woman do next?",
        choices: ["Cancel the meeting", "Update the reservation and send a confirmation", "Call the man later", "Reserve Room B for another day"],
        answer: 1,
        explanation: "女性は予約を変更し、確認メールを送ると言っています。"
      }
    ]
  },
  {
    id: 5,
    title: "会話:注文商品の在庫確認",
    script: "W: Hi, I'm calling about order number 5528. It was supposed to arrive yesterday, but I haven't received it yet.\nM: I apologize for the delay. Let me look that up... It looks like one item, the desk lamp, is out of stock.\nW: Oh, I see. Can you ship the rest of the order now and send the lamp later?\nM: Of course, I'll process that right away and waive the extra shipping fee.",
    questions: [
      {
        q: "Why is the woman calling?",
        choices: ["To place a new order", "To ask about a delayed order", "To cancel her order", "To request a refund"],
        answer: 1,
        explanation: "女性は届いていない注文について問い合わせるために電話しています。"
      },
      {
        q: "What is the problem with the order?",
        choices: ["It was shipped to the wrong address", "One item is out of stock", "It was damaged during shipping", "The payment was not processed"],
        answer: 1,
        explanation: "デスクランプが在庫切れであることが問題です。"
      },
      {
        q: "What does the man offer to do?",
        choices: ["Cancel the entire order", "Ship the rest of the order and waive the shipping fee", "Give a full refund", "Send a replacement lamp immediately"],
        answer: 1,
        explanation: "残りの注文を発送し、追加の送料を免除すると申し出ています。"
      }
    ]
  },
  {
    id: 6,
    title: "会話:出張日程の調整",
    script: "M: I heard the client meeting in Osaka got moved up to next Tuesday. Can you still make the trip?\nW: I think so, but I'll need to change my flight and hotel reservations. Could you ask the travel office to help?\nM: Sure, I'll email them now. Do you want the same hotel as last time?\nW: Yes, please, if it's available. And could you also check if I can get an earlier train to the airport?",
    questions: [
      {
        q: "What has changed regarding the client meeting?",
        choices: ["The location has changed", "It has been moved up to Tuesday", "It has been canceled", "The client requested a video call instead"],
        answer: 1,
        explanation: "大阪での顧客との会議が火曜日に前倒しになったと述べられています。"
      },
      {
        q: "What does the woman ask the man to do?",
        choices: ["Book a new hotel", "Ask the travel office for help", "Cancel the trip", "Attend the meeting in her place"],
        answer: 1,
        explanation: "女性は旅行担当部署に連絡してほしいと男性に頼んでいます。"
      },
      {
        q: "What does the woman want to keep the same as before?",
        choices: ["The meeting time", "The hotel", "The client", "The flight route"],
        answer: 1,
        explanation: "女性は前回と同じホテルを希望しています。"
      }
    ]
  },
  {
    id: 7,
    title: "トーク:新入社員研修の案内",
    script: "Good morning, everyone. I'd like to remind you that the new employee training session will be held this Thursday from 10 A.M. to noon in Meeting Room A. The session will cover company policies, safety procedures, and an introduction to our internal software systems. Please bring your laptops, as there will be a hands-on portion. Lunch will be provided afterward for all attendees.",
    questions: [
      {
        q: "What is the purpose of the talk?",
        choices: ["To announce a schedule change", "To remind staff about a training session", "To introduce a new manager", "To request feedback on policies"],
        answer: 1,
        explanation: "新入社員研修についてリマインドする内容です。"
      },
      {
        q: "What should attendees bring?",
        choices: ["A printed manual", "Their laptops", "Identification cards", "A packed lunch"],
        answer: 1,
        explanation: "参加者はノートパソコンを持参するよう求められています。"
      },
      {
        q: "What will be provided after the session?",
        choices: ["Certificates", "Transportation", "Lunch", "Office supplies"],
        answer: 2,
        explanation: "研修後には昼食が提供されると案内されています。"
      }
    ]
  },
  {
    id: 8,
    title: "トーク:観光ツアーガイドの案内",
    script: "Welcome aboard, everyone. My name is Carlos, and I'll be your guide for today's city tour. We'll begin at the old cathedral, then head to the riverside market, and finish at the history museum around 4 P.M. Please remember to stay with the group at each stop, and feel free to take photos, but flash photography is not allowed inside the museum.",
    questions: [
      {
        q: "Where will the tour begin?",
        choices: ["At the riverside market", "At the history museum", "At the old cathedral", "At the city hall"],
        answer: 2,
        explanation: "ツアーは古い大聖堂から始まると案内されています。"
      },
      {
        q: "What time will the tour end?",
        choices: ["Around 2 P.M.", "Around 3 P.M.", "Around 4 P.M.", "Around 5 P.M."],
        answer: 2,
        explanation: "午後4時頃に終了すると案内されています。"
      },
      {
        q: "What is NOT allowed inside the museum?",
        choices: ["Taking photos", "Flash photography", "Talking loudly", "Bringing bags"],
        answer: 1,
        explanation: "博物館内ではフラッシュ撮影が禁止されています。"
      }
    ]
  },
  {
    id: 9,
    title: "トーク:留守番電話のメッセージ",
    script: "Hi, this is Rachel from Downtown Dental Clinic. I'm calling to confirm your appointment tomorrow at 2:30 P.M. for a routine checkup. If you need to reschedule, please call us back at 555-0192 before 5 P.M. today. Also, please remember to bring your insurance card and arrive fifteen minutes early to complete some paperwork. Thank you, and we look forward to seeing you.",
    questions: [
      {
        q: "Why is Rachel calling?",
        choices: ["To cancel an appointment", "To confirm an appointment", "To offer a discount", "To request payment"],
        answer: 1,
        explanation: "予約を確認するために電話をかけています。"
      },
      {
        q: "What should the listener bring to the appointment?",
        choices: ["A referral letter", "An insurance card", "A prescription", "Payment in cash"],
        answer: 1,
        explanation: "保険証を持参するよう求められています。"
      },
      {
        q: "What is the listener asked to do if they need to reschedule?",
        choices: ["Visit the clinic in person", "Call back before 5 P.M. today", "Send an email", "Wait until tomorrow"],
        answer: 1,
        explanation: "予定変更が必要な場合は今日の午後5時までに電話するよう求められています。"
      }
    ]
  }
];
