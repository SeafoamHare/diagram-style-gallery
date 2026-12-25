/* What each template's own page says, besides the text and picture that come from samples.js.
   Read by tools/build.mjs (templates/<id>.html, en/templates/<id>.html) and tools/thumbs.mjs.
     title    the search result        heading  the top of the page
     lead     who it helps and what it settles
     decide   what to settle before using it; `code` is set as code
     variant  a second diagram people often need next, drawn in the same style */
export const TEMPLATE_PAGES = {
  "leave-request": {
    zh: {
      title: "請假流程圖範本：誰簽核、幾天要再往上送",
      heading: "請假流程圖",
      lead: "從填請假單到人資登記，把「誰同意」和「幾天以上要再簽一層」畫清楚。新人不用問，主管也不用重複解釋。",
      decide: [
        "天數門檻。範例是超過 3 天要經理簽核，換成你們公司的規定。",
        "不同假別分開畫。病假常常是先休再補單，和特休放在同一張會很亂。",
        "退回之後回到哪一步。範例是改好後重新填單。",
        "由誰登記。寫清楚最後一步，大家才知道單子走到哪裡算完成。",
      ],
      variant: { name: "臨時病假：先通知，回來再補單", why: "身體不舒服的時候，先讓主管知道比填表重要。", text: `臨時病假流程：
身體不適 -> 上班前通知主管 -> 工作有人接手？
工作有人接手？ -> 安心休息：有
工作有人接手？ -> 主管安排代理人：沒有
主管安排代理人 -> 安心休息
安心休息 -> 回來後補請假單 -> 需要證明？
需要證明？ -> 附上看診收據：要
需要證明？ -> 人資登記：不用
附上看診收據 -> 人資登記` },
    },
    en: {
      title: "Leave request flowchart template: who approves, and when it goes higher",
      heading: "Leave request flowchart",
      lead: "From the form to the HR record, it shows who has to agree and how many days need a second signature. New staff can look it up, and managers explain it once.",
      decide: [
        "The number of days. The example sends anything over 3 days to a director.",
        "One chart per kind of leave. Sick leave is usually filed afterwards, so it does not mix well with holidays.",
        "Where a refused request goes. Here the dates are changed and the form is sent again.",
        "Who records it. A clear last step tells everyone when the request is finished.",
      ],
      variant: { name: "Sick leave: say so first, file the form later", why: "When someone is ill, telling the manager matters more than the form.", text: `Sick leave:
Feeling ill -> Tell the manager before work -> Is someone covering?
Is someone covering? -> Rest: yes
Is someone covering? -> Manager finds cover: no
Manager finds cover -> Rest
Rest -> File the form when back -> Proof needed?
Proof needed? -> Attach the doctor's note: yes
Proof needed? -> HR records it: no
Attach the doctor's note -> HR records it` },
    },
  },
  returns: {
    zh: {
      title: "退貨退款流程圖範本：幾天內、商品狀況、退多少",
      heading: "退貨退款流程圖",
      lead: "客服照著問兩個問題，就知道能不能退、退多少。也可以直接放在賣場的退換貨說明。",
      decide: [
        "期限從哪天起算。台灣的網購依《消費者保護法》是從收到商品後起算七天，部分商品例外，使用前請確認最新規定。",
        "「商品完整」的標準，例如吊牌還在、配件齊全、沒有使用痕跡。",
        "扣款的金額或比例。先寫清楚，客人才不會覺得被臨時加價。",
        "多久入帳。可以把步驟名稱改成「3 個工作天內全額退款」。",
      ],
      variant: { name: "換貨：先看有沒有現貨", why: "換貨多了一個問題：沒有現貨時，客人願不願意等。", text: `換貨流程：
客人提出換貨 -> 寄回商品 -> 檢查商品 -> 有同款現貨？
有同款現貨？ -> 寄出新品：有
有同款現貨？ -> 客人願意等？：沒有
客人願意等？ -> 補貨後寄出：願意
客人願意等？ -> 改為退款：不願意` },
    },
    en: {
      title: "Returns and refunds flowchart template: time limit, condition, amount",
      heading: "Returns and refunds flowchart",
      lead: "Two questions tell your support team whether an item can come back and how much to refund. It also works on a shop's help page.",
      decide: [
        "When the time limit starts: the day of the order or the day it arrives. Check the consumer law where you sell.",
        "What “good condition” means, for example tags on, parts complete, no signs of use.",
        "How much a partial refund takes off. Write the amount or the percentage.",
        "How long the money takes. A step can say “Full refund in 3 working days”.",
      ],
      variant: { name: "Exchanges: check the stock first", why: "An exchange adds one question: will the customer wait if it is sold out?", text: `Exchange:
Customer asks to exchange -> Sends the item back -> Check the item -> Same item in stock?
Same item in stock? -> Send the new one: yes
Same item in stock? -> Will they wait?: no
Will they wait? -> Send it after restocking: yes
Will they wait? -> Refund instead: no` },
    },
  },
  complaints: {
    zh: {
      title: "客訴處理流程圖範本：先回覆，再分給對的部門",
      heading: "客訴處理流程圖",
      lead: "第一線接到客訴時先回覆客戶，再依問題類型交給對的部門，最後統一通知客戶並結案。",
      decide: [
        "第一次回覆的時限。範例是 30 分鐘，選一個每次都做得到的時間。",
        "問題分幾類。三到五類最好用，太多時第一線反而分不出來。",
        "每一類只寫一個負責單位，才不會互相等。",
        "多久沒解決要往上呈報。範例沒有畫這一段，可以用下面的版本。",
      ],
      variant: { name: "加上呈報：什麼時候交給主管", why: "第一線處理不了時，大家都知道下一個找誰、等多久。", text: `客訴呈報流程：
接到客訴 -> 當場能解決？
當場能解決？ -> 解決並記錄：可以
當場能解決？ -> 交給主管：不行
交給主管 -> 24 小時內解決？
24 小時內解決？ -> 解決並記錄：是
24 小時內解決？ -> 經理聯絡客戶：否
經理聯絡客戶 -> 解決並記錄` },
    },
    en: {
      title: "Complaint handling flowchart template: reply first, then route it",
      heading: "Complaint handling flowchart",
      lead: "The front line replies first, passes the problem to the right team, and one message closes the case with the customer.",
      decide: [
        "How fast the first reply goes out. The example says 30 minutes. Pick a time you can always keep.",
        "How many kinds of problem there are. Three to five work best. With more, the front line has to guess.",
        "One team for each kind, so nobody waits for somebody else.",
        "When an open case moves up. The example leaves this out; the version below has it.",
      ],
      variant: { name: "With escalation: when a manager steps in", why: "When the front line cannot fix it, everyone knows who is next and how long to wait.", text: `Complaint escalation:
Complaint arrives -> Can it be solved now?
Can it be solved now? -> Solve and record it: yes
Can it be solved now? -> Pass to the team lead: no
Pass to the team lead -> Solved within 24 hours?
Solved within 24 hours? -> Solve and record it: yes
Solved within 24 hours? -> Manager calls the customer: no
Manager calls the customer -> Solve and record it` },
    },
  },
  onboarding: {
    zh: {
      title: "新人報到流程圖範本：從報到前 7 天到滿三個月",
      heading: "新人報到流程圖",
      lead: "把報到前、報到當天到試用期的六件事排成一條線，每一步都有負責人和時間。HR、IT 和主管看同一張圖，就知道輪到誰。",
      decide: [
        "負責人寫職稱，不寫人名，換人時就不用重畫。",
        "準備電腦要多久。需要採購的話，把 IT 那一步往前移。",
        "報到當天排多少事。範例只放簽約和認識團隊，留時間讓新人安頓。",
        "試用期多長、什麼時候面談，依公司規定修改。",
      ],
      variant: { name: "離職交接：同樣的寫法，反過來走", why: "離職也有固定的人和時間，最常漏掉的是停用帳號。", text: `離職交接流程：
1. 提出離職：員工，依預告期
2. 確認最後上班日：主管與 HR
3. 列出交接清單：員工，一週內
4. 帶接手的人做一遍：員工，離職前
5. 歸還設備、停用帳號：IT，最後一天
6. 結算薪資與證明：HR，離職後` },
    },
    en: {
      title: "New hire onboarding flowchart template: 7 days before to 3 months in",
      heading: "New hire onboarding flowchart",
      lead: "Six steps in one line, from the offer to the probation review, each with an owner and a time. HR, IT and the manager can all see whose turn it is.",
      decide: [
        "Name roles, not people, so the chart survives the next reorganisation.",
        "How long a laptop takes. If it has to be bought, move the IT step earlier.",
        "How much fits in the first day. The example keeps it to the contract and the team.",
        "How long probation lasts and when the review happens.",
      ],
      variant: { name: "Offboarding: the same list, the other way round", why: "Leaving has owners and dates too. Closing the accounts is the step people forget.", text: `Offboarding:
1. Hand in notice: employee, as agreed
2. Set the last day: manager and HR
3. List open work: employee, 1 week
4. Train successor: employee, before leaving
5. Return devices: IT closes accounts, last day
6. Settle final pay: HR, after leaving` },
    },
  },
  "order-fulfilment": {
    zh: {
      title: "訂單出貨流程圖範本：有庫存、缺貨都有路走",
      heading: "訂單出貨流程圖",
      lead: "小店和電商每天重複最多次的流程。有貨就撿貨包裝，缺貨先告訴客人，補到貨再接回同一條路。",
      decide: [
        "在哪一步扣庫存。收到訂單就扣，比包裝時才扣更不容易超賣。",
        "缺貨要等多久，客人不想等怎麼辦。可以多加一個判斷。",
        "自取和宅配要不要分兩條路，下面有現成的版本。",
        "誰負責通知客人、什麼時候通知。",
      ],
      variant: { name: "自取與宅配：包裝之後分兩條路", why: "同一張訂單，兩種交貨方式，要核對的東西不一樣。", text: `取貨方式：
包裝完成 -> 怎麼取貨？
怎麼取貨？ -> 通知到店取貨：自取
怎麼取貨？ -> 交給物流：宅配
通知到店取貨 -> 核對取貨人
交給物流 -> 傳送追蹤編號
核對取貨人 -> 訂單完成
傳送追蹤編號 -> 訂單完成` },
    },
    en: {
      title: "Order fulfilment flowchart template: in stock or sold out",
      heading: "Order fulfilment flowchart",
      lead: "The process a small shop repeats most. In stock goes straight to packing. Sold out tells the customer first, then joins the same path after restocking.",
      decide: [
        "When stock is deducted. Doing it when the order arrives makes overselling less likely than doing it at packing.",
        "How long a customer waits, and what happens if they would rather not. That can be one more decision.",
        "Whether pick-up and delivery need separate paths. The version below has both.",
        "Who tells the customer, and when.",
      ],
      variant: { name: "Pick-up or delivery: two paths after packing", why: "The same order, handed over in two ways, with different things to check.", text: `Handing over the order:
Packed -> How does it leave?
How does it leave? -> Tell them it is ready: pick-up
How does it leave? -> Hand to courier: delivery
Tell them it is ready -> Check who collects it
Hand to courier -> Send tracking number
Check who collects it -> Order complete
Send tracking number -> Order complete` },
    },
  },
  purchasing: {
    zh: {
      title: "採購請款流程圖範本：多少錢要比價、誰簽核",
      heading: "採購請款流程圖",
      lead: "一張圖交代金額門檻、簽核和付款的順序，同事買東西前就知道要準備什麼。",
      decide: [
        "金額門檻。範例是 1 萬元，也可以再加一級，例如 10 萬元以上由總經理簽核。",
        "小額要不要走簡單的路，別讓買文具也要三家比價。",
        "驗收的人最好不是採購的人。",
        "請款要附什麼。發票、驗收單、報價單可以直接寫進步驟名稱。",
      ],
      variant: { name: "代墊報帳：先付錢，再請款", why: "小額支出常常是同事先墊，流程短，但單據不能少。", text: `代墊報帳流程：
先墊錢購買 -> 索取發票或收據 -> 填寫報帳單 -> 主管同意？
主管同意？ -> 會計核對：同意
主管同意？ -> 補上說明：資料不足
補上說明 -> 填寫報帳單
會計核對 -> 匯款給同事` },
    },
    en: {
      title: "Purchase request flowchart template: limits, quotes and approval",
      heading: "Purchase request flowchart",
      lead: "The spending limit, the approvals and the order of payment in one picture, so people know what to prepare before they buy.",
      decide: [
        "The limit. The example uses $500. You can add a second one, for example a director above $5,000.",
        "A short path for small things, so nobody collects three quotes for pens.",
        "Who checks the delivery. Ideally not the person who ordered it.",
        "What the invoice needs with it. Put the quote or the delivery note in the name of the step.",
      ],
      variant: { name: "Expense claims: pay first, claim later", why: "Small costs are often paid by staff. The path is short, but the receipt still matters.", text: `Expense claim:
Pay for it -> Keep the receipt -> Fill in the claim -> Manager agrees?
Manager agrees? -> Accounts checks it: yes
Manager agrees? -> Add the missing details: not yet
Add the missing details -> Fill in the claim
Accounts checks it -> Pay the employee back` },
    },
  },
  repairs: {
    zh: {
      title: "設備報修流程圖範本：先問有沒有危險",
      heading: "設備報修流程圖",
      lead: "適合貼在機台旁邊。機器故障時，第一個問題是有沒有立即危險，第二個才是修不修得好。",
      decide: [
        "「立即危險」寫具體，例如冒煙、漏電、有人受傷。",
        "報修單交給誰、分機幾號，直接寫在圖上最快。",
        "修好之後，誰可以決定恢復使用。",
        "要列印張貼時，可以換成「黑白印刷」風格，影印也清楚。",
      ],
      variant: { name: "定期保養：在故障之前", why: "同一台設備的另一張圖，每個月照著做一次。", text: `設備保養流程：
每月保養日 -> 依清單檢查 -> 有異常？
有異常？ -> 停用並掛牌：有
有異常？ -> 清潔與上油：沒有
停用並掛牌 -> 填寫報修單
填寫報修單 -> 簽名記錄
清潔與上油 -> 簽名記錄` },
    },
    en: {
      title: "Equipment repair flowchart template: danger comes first",
      heading: "Equipment repair flowchart",
      lead: "Made to hang next to a machine. When something breaks, the first question is whether anyone is in danger. Whether it can be fixed comes second.",
      decide: [
        "What counts as danger. Be specific: smoke, exposed wires, someone hurt.",
        "Who gets the repair form. A name and an extension on the chart save time.",
        "Who may decide that the machine can be used again.",
        "If you print it, the Mono-Print style stays clear on a photocopy.",
      ],
      variant: { name: "Regular maintenance: before it breaks", why: "The other chart for the same machine, followed once a month.", text: `Equipment maintenance:
Monthly check day -> Go through the checklist -> Anything wrong?
Anything wrong? -> Stop and tag it: yes
Anything wrong? -> Clean and oil: no
Stop and tag it -> Fill in a repair form
Fill in a repair form -> Sign the log
Clean and oil -> Sign the log` },
    },
  },
  event: {
    zh: {
      title: "活動籌備流程圖範本：哪些事可以同時進行",
      heading: "活動籌備流程圖",
      lead: "場地、講師和文宣可以同時進行，三件都好了才開放報名。畫出來，就不會有人以為要等別人先做完。",
      decide: [
        "真的能同時做嗎？文宣要放講師照片的話，就要排在邀請講師之後。",
        "每一條路由誰負責。",
        "最晚的日期。可以寫進步驟名稱，例如「6 週前預約場地」。",
        "報名人數不夠時怎麼辦，下面有現成的版本。",
      ],
      variant: { name: "報名截止後：人數夠不夠", why: "先說好幾人開辦、什麼時候決定，臨時取消才不會手忙腳亂。", text: `活動開辦判斷：
報名截止 -> 人數達標？
人數達標？ -> 寄行前通知：有
人數達標？ -> 還有兩週以上？：沒有
還有兩週以上？ -> 延長報名並加強宣傳：有
還有兩週以上？ -> 取消並退費：沒有
延長報名並加強宣傳 -> 報名截止` },
    },
    en: {
      title: "Event planning flowchart template: what can happen at the same time",
      heading: "Event planning flowchart",
      lead: "The venue, the speakers and the poster can move at the same time, and registration opens when all three are ready. Once it is drawn, nobody waits for a step they do not need.",
      decide: [
        "Whether the steps are really independent. A poster with photos of the speakers has to come after inviting them.",
        "Who owns each path.",
        "The latest date. It can go in the name of a step, such as “Book the venue, 6 weeks before”.",
        "What happens if too few people sign up. The version below covers it.",
      ],
      variant: { name: "After sign-up closes: enough people or not", why: "Agree on the number and the date early, and calling it off stays calm.", text: `Go or no-go:
Sign-up closes -> Enough people?
Enough people? -> Send the joining details: yes
Enough people? -> More than two weeks left?: no
More than two weeks left? -> Extend and promote again: yes
More than two weeks left? -> Cancel and refund: no
Extend and promote again -> Sign-up closes` },
    },
  },
  research: {
    zh: {
      title: "問卷研究流程圖範本：放進研究方法那一頁",
      heading: "問卷研究流程圖",
      lead: "專題、論文或市場調查的六個研究步驟排成一條線，可以直接放進研究方法章節或簡報。",
      decide: [
        "預試人數和正式樣本數，換成你的數字。",
        "分析方法寫出名稱，例如 t 檢定、迴歸分析，讀者會先找這個。",
        "需要倫理審查的話，加在發放問卷之前。",
        "放進論文時選淺色、線條簡單的風格，黑白列印也看得清楚。",
      ],
      variant: { name: "訪談研究：質性方法的版本", why: "改用訪談時，多了徵求同意和整理逐字稿。", text: `訪談研究流程：
1. 確立題目：想了解誰的什麼經驗
2. 擬訪談大綱：先試訪 2 人
3. 邀請受訪者：說明用途並取得同意
4. 進行訪談：錄音並記筆記
5. 整理逐字稿：拿掉能認出本人的資料
6. 編碼與歸納：找出共同主題` },
    },
    en: {
      title: "Survey research flowchart template for a methods section",
      heading: "Survey research flowchart",
      lead: "Six research steps in one line, for the methods section of a thesis, a class project or a market study.",
      decide: [
        "The size of the pilot and of the real sample. Use your own numbers.",
        "The name of the analysis, such as a t-test or regression. Readers look for that first.",
        "Ethics approval, if you need it, goes before the survey is sent out.",
        "A light, plain style for a thesis, so it survives black-and-white printing.",
      ],
      variant: { name: "Interviews: the qualitative version", why: "Interviews add consent and transcripts.", text: `Interview research:
1. Pick a question: whose experience, of what
2. Write the guide: try it on 2 people
3. Invite people: explain the use, get consent
4. Interview: record and take notes
5. Transcribe: remove what identifies them
6. Code the answers: find shared themes` },
    },
  },
  stuck: {
    zh: {
      title: "遇到不會的題目怎麼辦？教室可以貼的解題流程圖",
      heading: "遇到不會的題目：解題流程圖",
      lead: "貼在教室牆上，學生卡住時先照著走一遍，真的需要再找老師。",
      decide: [
        "用學生平常說的話，不用教案裡的詞。",
        "中間那一步依科目換。數學是畫圖或列出已知條件，國文可以是找關鍵句。",
        "問同學之前，要不要先自己想幾分鐘。",
        "年紀小的班級，把步驟減到五個以內。",
      ],
      variant: { name: "閱讀測驗：先看題目，再讀文章", why: "同樣的做法，換成語文課用的版本。", text: `閱讀測驗怎麼做：
先看題目 -> 讀一遍文章 -> 找得到關鍵句？
找得到關鍵句？ -> 畫線並作答：找到了
找得到關鍵句？ -> 圈出題目的關鍵字：找不到
圈出題目的關鍵字 -> 讀一遍文章
畫線並作答 -> 檢查有沒有漏題` },
    },
    en: {
      title: "Stuck on a problem? A problem-solving flowchart for the classroom",
      heading: "Stuck on a problem: a classroom flowchart",
      lead: "For the classroom wall. Students who get stuck follow it on their own first, and ask the teacher when they really need to.",
      decide: [
        "Use the words students use, not the ones in the lesson plan.",
        "Change the middle step for the subject. In maths it is a drawing, in reading it can be the key sentence.",
        "Whether to think alone for a few minutes before asking a friend.",
        "For younger classes, keep it to five steps or fewer.",
      ],
      variant: { name: "Reading tests: questions first, then the text", why: "The same idea for a language class.", text: `How to do a reading test:
Look at the questions -> Read the text -> Found the key sentence?
Found the key sentence? -> Underline it and answer: yes
Found the key sentence? -> Circle key words in the question: not yet
Circle key words in the question -> Read the text
Underline it and answer -> Check for missed questions` },
    },
  },
  "order-system": {
    zh: {
      title: "系統架構圖範本：用 Mermaid 寫，含分區、資料庫與訊息佇列",
      heading: "系統架構圖（Mermaid）",
      lead: "README 和設計文件最常用的一張：請求從哪裡進來、哪些服務在同一區、資料放在哪裡。",
      decide: [
        "用 `subgraph` 框出同一個團隊或同一個網路區域，一張圖兩三個就夠。",
        "線的意思要一致。範例裡 `-->` 是同步呼叫，`-.->` 是事件，`==>` 是最重要的那一條。",
        "在方塊後面加 `:::core` 標出主角，加 `:::ext` 標出外部系統。",
        "超過 12 個方塊就拆成兩張，一張看全貌，一張看細節。",
      ],
      variant: { name: "網站架構：CDN、API、快取與背景工作", why: "一般網站的起點，刪掉你沒有用到的就好。", text: `---
title: 網站架構
---
flowchart LR
  user([使用者]) --> cdn[CDN<br/>靜態檔案]
  user -->|HTTPS| api[後端 API]:::core
  api --> cache[(Redis)]
  api --> db[(資料庫)]
  api -.->|工作| queue[[工作佇列]]
  queue -.-> mail[寄信服務]:::ext` },
    },
    en: {
      title: "System architecture diagram template in Mermaid: zones, database, queue",
      heading: "System architecture diagram (Mermaid)",
      lead: "The picture most READMEs and design docs need: where requests come in, which services belong together, and where the data lives.",
      decide: [
        "Use `subgraph` for one team or one network zone. Two or three are enough for a picture.",
        "Give each kind of line one meaning. Here `-->` is a call, `-.->` is an event and `==>` is the path that matters most.",
        "Add `:::core` to the service the document is about, and `:::ext` to systems that are not yours.",
        "Past 12 boxes, split it: one picture for the overview, one for the details.",
      ],
      variant: { name: "A web app: CDN, API, cache and background jobs", why: "A starting point for an ordinary site. Delete what you do not use.", text: `---
title: Web app
---
flowchart LR
  user([Visitor]) --> cdn[CDN<br/>static files]
  user -->|HTTPS| api[Backend API]:::core
  api --> cache[(Redis)]
  api --> db[(Database)]
  api -.->|jobs| queue[[Job queue]]
  queue -.-> mail[Email service]:::ext` },
    },
  },
  login: {
    zh: {
      title: "會員登入時序圖範本：用 Mermaid 寫，成功與失敗兩條路",
      heading: "會員登入時序圖（Mermaid）",
      lead: "說明會員、網站和驗證服務之間誰先呼叫誰，密碼正確和錯誤時各回什麼。",
      decide: [
        "用 `participant` 寫出你的系統名稱，圖會照順序由左到右排。",
        "成功和失敗放在 `alt … else … end` 裡，少畫一張圖。",
        "`->>` 是請求，`-->>` 是回應。在箭頭後面加 `+` 和 `-`，會畫出處理中的那一段。",
        "不要把真的帳號、內部網址或金鑰寫進圖裡。",
      ],
      variant: { name: "忘記密碼：多了信箱這一步", why: "登入之後最常被問到的流程，重點是連結過期怎麼辦。", text: `sequenceDiagram
  title 忘記密碼
  actor 會員
  participant 網站
  participant 信箱
  會員->>+網站: 輸入 Email
  網站->>信箱: 寄出重設連結
  網站-->>-會員: 請到信箱收信
  會員->>信箱: 打開連結
  會員->>+網站: 設定新密碼
  alt 連結還有效
    網站-->>會員: 已更新，請重新登入
  else 連結過期
    網站-->>-會員: 請重新申請
  end` },
    },
    en: {
      title: "Sign-in sequence diagram template in Mermaid: success and failure",
      heading: "Sign-in sequence diagram (Mermaid)",
      lead: "Shows who calls whom between the member, the site and the auth service, and what comes back when the password is right or wrong.",
      decide: [
        "Name your own systems with `participant`. They are drawn from left to right in that order.",
        "Put success and failure in `alt … else … end`, and one picture covers both.",
        "`->>` is a request and `-->>` is a reply. A `+` or `-` after the arrow draws how long something is busy.",
        "Leave out real accounts, internal addresses and keys.",
      ],
      variant: { name: "Forgotten password: with an inbox in between", why: "The question that follows sign-in. What matters is what happens when the link has expired.", text: `sequenceDiagram
  title Forgotten password
  actor Member
  participant Web
  participant Inbox
  Member->>+Web: enter email
  Web->>Inbox: send reset link
  Web-->>-Member: check your inbox
  Member->>Inbox: open the link
  Member->>+Web: set a new password
  alt link still works
    Web-->>Member: updated, sign in again
  else link has expired
    Web-->>-Member: ask for a new link
  end` },
    },
  },
  "order-status": {
    zh: {
      title: "訂單狀態圖範本：用 Mermaid 寫出每個狀態怎麼轉換",
      heading: "訂單狀態圖（Mermaid）",
      lead: "工程、客服和營運對「已付款」的想法一樣嗎？把狀態和轉換的條件畫出來，開發前就能對齊。",
      decide: [
        "方塊寫「現在是什麼狀態」，線上寫「發生了什麼事」。",
        "除了終點，每個狀態都要有出口，不然訂單會卡在那裡。",
        "逾時也算一種事件。範例是 24 小時未付就取消。",
        "退貨和退款另外畫一張，下面有現成的版本。",
      ],
      variant: { name: "退款狀態：從申請到入帳", why: "和訂單狀態分開，兩邊都好讀。", text: `---
title: 退款狀態
---
stateDiagram-v2
  direction LR
  [*] --> 審核中
  審核中 --> 已拒絕 : 不符條件
  審核中 --> 待退款 : 同意退款
  待退款 --> 已退款 : 款項匯出
  已退款 --> [*]` },
    },
    en: {
      title: "Order status state diagram template in Mermaid",
      heading: "Order status state diagram (Mermaid)",
      lead: "Do engineering, support and operations mean the same thing by “paid”? Draw the states and what moves an order between them, and settle it before anyone writes code.",
      decide: [
        "A box says what the order is now. The words on a line say what happened.",
        "Every state except the last needs a way out, or orders get stuck there.",
        "Running out of time is an event too. Here an order is cancelled after 24 hours without payment.",
        "Draw returns and refunds separately. The version below is ready to use.",
      ],
      variant: { name: "Refund status: from request to payment", why: "Kept apart from the order, so both stay easy to read.", text: `---
title: Refund status
---
stateDiagram-v2
  direction LR
  [*] --> Reviewing
  Reviewing --> Refused : rules not met
  Reviewing --> Approved : refund agreed
  Approved --> Refunded : money sent
  Refunded --> [*]` },
    },
  },
};
