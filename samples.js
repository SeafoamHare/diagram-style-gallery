/* ==========================================================================
   Diagram Style Gallery — templates to start from
   Shared by the page and tools/build.mjs (templates.html). No DOM.
   `use` says when it helps, `style` is the look it wears on templates.html.
   Texts are written the way visitors write them.
   ========================================================================== */
(function () {
  "use strict";

  // The one diagram every style is shown with, in the gallery and at the top of the home page.
  globalThis.FLOW_EVERYDAY = {
    zh: `訂單出貨：
客戶下單 -> 哪裡有貨？
哪裡有貨？ -> 撿貨：倉庫
哪裡有貨？ -> 調貨：門市
哪裡有貨？ -> 補貨：都沒有
撿貨 -> 包裝出貨
調貨 -> 包裝出貨
補貨 -> 包裝出貨`,
    en: `Order fulfilment:
Customer orders -> Where is it?
Where is it? -> Pick it: warehouse
Where is it? -> Fetch it: store
Where is it? -> Restock: nowhere
Pick it -> Pack and ship
Fetch it -> Pack and ship
Restock -> Pack and ship`,
  };

  globalThis.FLOW_GROUPS = [["work", "工作", "Work"], ["shop", "開店", "Shop"], ["school", "學校", "School"], ["software", "軟體", "Software"]];

  globalThis.FLOW_SAMPLES = [
    {
      id: "leave-request",
      style: "matcha",
      group: "work",
      zh: { name: "請假", use: "放進員工手冊，或貼在部門公告。", text: `請假流程：
填寫請假單 -> 主管同意？
主管同意？ -> 超過 3 天？：同意
主管同意？ -> 退回修改：不同意
退回修改 -> 填寫請假單
超過 3 天？ -> 經理簽核：是
超過 3 天？ -> 人資登記：否
經理簽核 -> 人資登記` },
      en: { name: "Leave request", use: "For a staff handbook or a team page.", text: `Leave request:
Fill in the form -> Manager agrees?
Manager agrees? -> More than 3 days?: yes
Manager agrees? -> Change the dates: no
Change the dates -> Fill in the form
More than 3 days? -> Director signs: yes
More than 3 days? -> HR records it: no
Director signs -> HR records it` },
    },
    {
      id: "overtime",
      style: "seventies",
      group: "work",
      zh: { name: "加班申請", use: "事前同意、補休還是加班費，一張講完。", text: `加班申請流程：
員工填加班單 -> 主管事前同意？
主管事前同意？ -> 加班並打卡：同意
主管事前同意？ -> 改到隔天處理：不同意
加班並打卡 -> 選補休還是加班費？
選補休還是加班費？ -> 登記補休時數：補休
選補休還是加班費？ -> 併入當月薪資：加班費
登記補休時數 -> 人資存檔
併入當月薪資 -> 人資存檔` },
      en: { name: "Overtime request", use: "Approval first, then time off or pay, all on one page.", text: `Overtime request:
Fill in the request -> Approved beforehand?
Approved beforehand? -> Work and clock out: yes
Approved beforehand? -> Do it tomorrow: no
Work and clock out -> Time off or pay?
Time off or pay? -> Add hours to leave balance: time off
Time off or pay? -> Add to this month's pay: pay
Add hours to leave balance -> HR files it
Add to this month's pay -> HR files it` },
    },
    {
      id: "travel-expenses",
      style: "porcelain",
      group: "work",
      zh: { name: "出差報帳", use: "單據缺了怎麼辦、幾天內要報。", text: `出差報帳流程：
提出差單 -> 主管核准？
主管核准？ -> 出差並留單據：准
主管核准？ -> 修改行程：不准
修改行程 -> 提出差單
出差並留單據 -> 回來 7 天內填報帳單 -> 單據齊全？
單據齊全？ -> 會計審核：齊全
單據齊全？ -> 補單據或說明：缺件
補單據或說明 -> 會計審核
會計審核 -> 撥款入帳` },
      en: { name: "Travel expenses", use: "Covers the deadline and what to do about a lost receipt.", text: `Travel expenses:
Request the trip -> Approved?
Approved? -> Travel and keep receipts: yes
Approved? -> Change the plan: no
Change the plan -> Request the trip
Travel and keep receipts -> File expenses within 7 days -> All receipts there?
All receipts there? -> Finance checks: yes
All receipts there? -> Add the missing proof: no
Add the missing proof -> Finance checks
Finance checks -> Money paid back` },
    },
    {
      id: "purchasing",
      style: "swiss",
      group: "work",
      zh: { name: "採購請款", use: "交代金額門檻和簽核順序。", text: `採購請款流程：
提出採購需求 -> 金額超過 1 萬元？
金額超過 1 萬元？ -> 三家比價：是
金額超過 1 萬元？ -> 主管簽核：否
三家比價 -> 主管簽核
主管簽核 -> 下單採購 -> 驗收 -> 附發票請款 -> 會計付款` },
      en: { name: "Purchase request", use: "Makes the spending limit and the approvals clear.", text: `Purchase request:
Request a purchase -> Over $500?
Over $500? -> Get three quotes: yes
Over $500? -> Manager approves: no
Get three quotes -> Manager approves
Manager approves -> Place the order -> Check the delivery -> Submit the invoice -> Accounts pays` },
    },
    {
      id: "onboarding",
      style: "bauhaus",
      group: "work",
      zh: { name: "新人報到", use: "每一步都寫上負責人和時間。", text: `新人報到流程：
1. 寄發錄取通知：HR，報到前 7 天
2. 準備電腦與帳號：IT，報到前 3 天
3. 簽約與領識別證：HR，報到當天
4. 認識團隊：主管，報到當天
5. 工作教學：導師，第一週
6. 試用期面談：主管，滿三個月` },
      en: { name: "New hire onboarding", use: "Every step names its owner and its time.", text: `New hire onboarding:
1. Send the offer: HR, 7 days before
2. Set up accounts: IT, 3 days before
3. Sign the contract: HR, first day
4. Meet the team: manager, first day
5. Hands-on training: mentor, first week
6. Probation review: manager, 3 months` },
    },
    {
      id: "org-chart",
      style: "graphite",
      group: "work",
      zh: { name: "組織圖", use: "誰向誰報告，一眼看懂。", text: `公司組織圖：
總經理 -> 業務部
總經理 -> 產品部
總經理 -> 行政部
業務部 -> 北區業務
業務部 -> 南區業務
產品部 -> 設計組
產品部 -> 研發組
行政部 -> 人資
行政部 -> 會計` },
      en: { name: "Org chart", use: "Shows who reports to whom.", text: `Company org chart:
CEO -> Sales
CEO -> Product
CEO -> Operations
Sales -> North
Sales -> South
Product -> Design
Product -> Engineering
Operations -> HR
Operations -> Finance` },
    },
    {
      id: "repairs",
      style: "apollo",
      group: "work",
      zh: { name: "設備報修", use: "貼在機台旁邊，先問有沒有危險。", text: `設備報修流程：
發現設備故障 -> 有立即危險？
有立即危險？ -> 停機並疏散：有
有立即危險？ -> 填寫報修單：沒有
停機並疏散 -> 填寫報修單
填寫報修單 -> 維修人員檢查 -> 修得好？
修得好？ -> 測試後恢復使用：可以
修得好？ -> 送原廠或更換：不行` },
      en: { name: "Equipment repair", use: "To hang next to a machine. Danger comes first.", text: `Equipment repair:
Machine breaks down -> Immediate danger?
Immediate danger? -> Stop and evacuate: yes
Immediate danger? -> Fill in a repair form: no
Stop and evacuate -> Fill in a repair form
Fill in a repair form -> Technician checks -> Can it be fixed?
Can it be fixed? -> Test and use again: yes
Can it be fixed? -> Replace it: no` },
    },
    {
      id: "event",
      style: "risograph",
      group: "work",
      zh: { name: "活動籌備", use: "哪些事可以同時進行，一眼看出來。", text: `活動籌備流程：
確定主題與日期 -> 場地預約
確定主題與日期 -> 邀請講師
確定主題與日期 -> 設計文宣
場地預約 -> 開放報名
邀請講師 -> 開放報名
設計文宣 -> 開放報名
開放報名 -> 活動當天 -> 檢討與結案` },
      en: { name: "Event planning", use: "Shows what can happen at the same time.", text: `Event planning:
Set the topic and date -> Book the venue
Set the topic and date -> Invite speakers
Set the topic and date -> Design the poster
Book the venue -> Open registration
Invite speakers -> Open registration
Design the poster -> Open registration
Open registration -> Event day -> Review and wrap up` },
    },
    {
      id: "returns",
      style: "blueprint",
      group: "shop",
      zh: { name: "退貨退款", use: "放在賣場說明，或給客服人員照著做。", text: `退貨退款流程：
客人提出退貨 -> 購買 7 天內？
購買 7 天內？ -> 檢查商品：是
購買 7 天內？ -> 說明無法退貨：否
檢查商品 -> 商品完整？
商品完整？ -> 全額退款：是
商品完整？ -> 扣除整新費後退款：否` },
      en: { name: "Returns and refunds", use: "For a shop's help page or a support team.", text: `Returns and refunds:
Customer asks to return -> Within 30 days?
Within 30 days? -> Check the item: yes
Within 30 days? -> Explain the policy: no
Check the item -> In good condition?
In good condition? -> Full refund: yes
In good condition? -> Partial refund: no` },
    },
    {
      id: "complaints",
      style: "mondrian",
      group: "shop",
      zh: { name: "客訴處理", use: "讓第一線知道問題該交給誰。", text: `客訴處理流程：
接到客訴 -> 建立案件 -> 30 分鐘內回覆客戶 -> 哪一類問題？
哪一類問題？ -> 品保部：產品瑕疵
哪一類問題？ -> 客服主管：服務態度
哪一類問題？ -> 倉儲部：物流延遲
品保部 -> 提出處理方案
客服主管 -> 提出處理方案
倉儲部 -> 提出處理方案
提出處理方案 -> 通知客戶並結案` },
      en: { name: "Complaint handling", use: "Shows the front line who takes which problem.", text: `Complaint handling:
Complaint arrives -> Open a case -> Reply within 30 minutes -> What kind of problem?
What kind of problem? -> Quality team: faulty product
What kind of problem? -> Support lead: poor service
What kind of problem? -> Warehouse: late delivery
Quality team -> Offer a solution
Support lead -> Offer a solution
Warehouse -> Offer a solution
Offer a solution -> Tell the customer and close` },
    },
    {
      id: "order-fulfilment",
      style: "ukiyoe",
      group: "shop",
      zh: { name: "訂單出貨", use: "小店或電商的出貨順序，缺貨時也有路走。", text: `訂單出貨流程：
收到訂單 -> 有庫存？
有庫存？ -> 撿貨包裝：有
有庫存？ -> 通知客人等候：沒有
通知客人等候 -> 補貨到店
補貨到店 -> 撿貨包裝
撿貨包裝 -> 交給物流 -> 通知客人取貨` },
      en: { name: "Order fulfilment", use: "For a small shop, including what happens when stock runs out.", text: `Order fulfilment:
Order arrives -> In stock?
In stock? -> Pick and pack: yes
In stock? -> Ask the customer to wait: no
Ask the customer to wait -> Restock
Restock -> Pick and pack
Pick and pack -> Hand to courier -> Send tracking number` },
    },
    {
      id: "restaurant",
      style: "riso-pink-green",
      group: "shop",
      zh: { name: "餐廳外場", use: "新人第一天就知道從帶位到結帳做什麼。", text: `餐廳外場流程：
迎賓帶位 -> 遞菜單與水 -> 點餐並複誦 -> 有過敏或忌口？
有過敏或忌口？ -> 註記並告知廚房：有
有過敏或忌口？ -> 送單到廚房：沒有
註記並告知廚房 -> 送單到廚房
送單到廚房 -> 出餐前核對桌號 -> 上菜 -> 結帳並清桌` },
      en: { name: "Restaurant service", use: "New staff see the whole visit, from the door to the bill.", text: `Restaurant service:
Greet and seat -> Bring menus and water -> Take the order and repeat it -> Any allergies?
Any allergies? -> Mark the ticket and tell the kitchen: yes
Any allergies? -> Send the order: no
Mark the ticket and tell the kitchen -> Send the order
Send the order -> Check the table number -> Serve -> Bill and clear` },
    },
    {
      id: "thesis",
      style: "mono-print",
      group: "school",
      zh: { name: "論文研究", use: "論文第三章的研究流程圖，黑白列印也清楚。", text: `論文研究流程：
確定研究主題 -> 文獻探討 -> 提出研究假設 -> 設計問卷 -> 預試信效度達標？
預試信效度達標？ -> 設計問卷：否
預試信效度達標？ -> 正式施測：是
正式施測 -> 資料分析 -> 結論與建議` },
      en: { name: "Thesis research", use: "The research design figure of a thesis. Clear in black and white.", text: `Thesis research:
Choose the topic -> Review the literature -> State the hypotheses -> Design the survey -> Pilot reliable and valid?
Pilot reliable and valid? -> Design the survey: no
Pilot reliable and valid? -> Run the survey: yes
Run the survey -> Analyse the data -> Conclusions` },
    },
    {
      id: "research",
      style: "default",
      group: "school",
      zh: { name: "問卷研究", use: "報告或專題的研究方法那一頁。", text: `問卷研究流程：
1. 確立題目：找出想回答的問題
2. 文獻探討：整理前人研究
3. 設計問卷：先預試 30 份
4. 發放與回收：線上加實體
5. 資料分析：敘述統計與檢定
6. 撰寫結論：回答研究問題` },
      en: { name: "Survey research", use: "For the methods page of a report or thesis.", text: `Survey research:
1. Choose a question: what to find out
2. Read earlier work: collect sources
3. Write the survey: pilot with 30 people
4. Collect answers: online and on paper
5. Analyse the data: describe and test
6. Write the conclusion: answer the question` },
    },
    {
      id: "experiment",
      style: "homework-grid",
      group: "school",
      zh: { name: "實驗步驟", use: "自然課的實驗單，做錯了知道回哪一步。", text: `種子發芽實驗：
提出問題 -> 寫下預測 -> 準備兩盆，一盆遮光 -> 每天澆一樣多的水 -> 第 7 天量高度 -> 結果和預測一樣？
結果和預測一樣？ -> 寫下結論：一樣
結果和預測一樣？ -> 想想原因：不一樣
想想原因 -> 寫下預測` },
      en: { name: "Science experiment", use: "For a lab sheet. Students know where to go back when it fails.", text: `Seed experiment:
Ask a question -> Write down a guess -> Prepare two pots, one in the dark -> Water both the same -> Measure on day 7 -> Was the guess right?
Was the guess right? -> Write the conclusion: yes
Was the guess right? -> Think why and try again: no
Think why and try again -> Write down a guess` },
    },
    {
      id: "water-cycle",
      style: "macaron",
      group: "school",
      zh: { name: "水循環", use: "自然課講義，轉一圈又回到海洋。", text: `水循環：
海水受熱 -> 蒸發成水氣 -> 上升變冷 -> 凝結成雲 -> 下雨或下雪
下雨或下雪 -> 流進河川
下雨或下雪 -> 滲入地下
流進河川 -> 回到海洋
滲入地下 -> 回到海洋
回到海洋 -> 海水受熱` },
      en: { name: "Water cycle", use: "For a science lesson. It ends where it began.", text: `Water cycle:
Sun heats the sea -> Water evaporates -> Air rises and cools -> Clouds form -> Rain or snow
Rain or snow -> Runs into rivers
Rain or snow -> Soaks into the ground
Runs into rivers -> Back to the sea
Soaks into the ground -> Back to the sea
Back to the sea -> Sun heats the sea` },
    },
    {
      id: "stuck",
      style: "sketchy",
      group: "school",
      zh: { name: "遇到不會的題目", use: "貼在教室裡，學生自己照著走。", text: `遇到不會的題目：
再讀一次題目 -> 看懂題目了嗎？
看懂題目了嗎？ -> 畫圖或列出已知條件：懂了
看懂題目了嗎？ -> 圈出不懂的詞，問同學：還不懂
圈出不懂的詞，問同學 -> 再讀一次題目
畫圖或列出已知條件 -> 試著計算 -> 答案合理？
答案合理？ -> 完成：合理
答案合理？ -> 請老師幫忙：不合理` },
      en: { name: "Stuck on a problem", use: "For a classroom wall. Students follow it on their own.", text: `Stuck on a problem:
Read it again -> Do I understand it?
Do I understand it? -> Draw it or list what I know: yes
Do I understand it? -> Circle hard words and ask a friend: not yet
Circle hard words and ask a friend -> Read it again
Draw it or list what I know -> Try to solve it -> Does the answer make sense?
Does the answer make sense? -> Done: yes
Does the answer make sense? -> Ask the teacher: no` },
    },
    {
      id: "order-system",
      style: "terminal",
      group: "software",
      kind: "mermaid",
      zh: { name: "系統架構", use: "README 或技術文件。Mermaid flowchart，含分區、資料庫與訊息佇列。", text: `---
title: 訂單系統
---
flowchart LR
  user([顧客]) -->|HTTPS| gw[API Gateway<br/>TLS :443]
  subgraph core [訂單領域]
    order[訂單服務<br/>order-svc]:::core
    pay[付款服務<br/>payment-svc]
    order ==>|扣款| pay
  end
  gw --> order
  order --> db[(PostgreSQL)]
  order -.->|事件| bus[[Kafka]]
  bus -.-> mail[通知服務<br/>Email · 簡訊]
  pay --> bank[銀行 API]:::ext` },
      en: { name: "System architecture", use: "For a README or a design doc. A Mermaid flowchart with a zone, a database and a queue.", text: `---
title: Order system
---
flowchart LR
  user([Customer]) -->|HTTPS| gw[API Gateway<br/>TLS :443]
  subgraph core [Order domain]
    order[Order service<br/>order-svc]:::core
    pay[Payment service<br/>payment-svc]
    order ==>|charge| pay
  end
  gw --> order
  order --> db[(PostgreSQL)]
  order -.->|events| bus[[Kafka]]
  bus -.-> mail[Notifications<br/>Email · SMS]
  pay --> bank[Bank API]:::ext` },
    },
    {
      id: "login",
      style: "indigo-amber",
      group: "software",
      kind: "mermaid",
      zh: { name: "會員登入（時序圖）", use: "說明幾個系統之間誰先呼叫誰。Mermaid sequenceDiagram。", text: `sequenceDiagram
  title 會員登入
  actor 會員
  participant 網站
  participant 驗證服務
  會員->>+網站: 輸入帳號密碼
  網站->>+驗證服務: POST /login
  alt 密碼正確
    驗證服務-->>網站: 200 + token
    網站-->>會員: 進入首頁
  else 密碼錯誤
    驗證服務-->>-網站: 401
    網站-->>-會員: 請重新輸入
  end` },
      en: { name: "Sign-in (sequence)", use: "Shows which system calls which, and when. A Mermaid sequenceDiagram.", text: `sequenceDiagram
  title Sign-in
  actor Member
  participant Web
  participant Auth as Auth service
  Member->>+Web: email and password
  Web->>+Auth: POST /login
  alt password is right
    Auth-->>Web: 200 + token
    Web-->>Member: home page
  else password is wrong
    Auth-->>-Web: 401
    Web-->>-Member: try again
  end` },
    },
    {
      id: "order-status",
      style: "concrete-fluted",
      group: "software",
      kind: "mermaid",
      zh: { name: "訂單狀態（狀態圖）", use: "列出一筆資料會經過的狀態。Mermaid stateDiagram。", text: `---
title: 訂單狀態
---
stateDiagram-v2
  direction LR
  [*] --> 待付款
  待付款 --> 已付款 : 收到款項
  待付款 --> 已取消 : 24 小時未付
  已付款 --> 已出貨 : 交給物流
  已出貨 --> 已完成 : 簽收
  已完成 --> [*]` },
      en: { name: "Order status (states)", use: "Lists the states a record goes through. A Mermaid stateDiagram.", text: `---
title: Order status
---
stateDiagram-v2
  direction LR
  [*] --> Unpaid
  Unpaid --> Paid : payment received
  Unpaid --> Cancelled : no payment in 24 h
  Paid --> Shipped : courier takes it
  Shipped --> Done : signed for
  Done --> [*]` },
    },
    {
      id: "pull-request",
      style: "synthwave",
      group: "software",
      kind: "mermaid",
      zh: { name: "PR 審查流程", use: "放進 CONTRIBUTING.md，新貢獻者知道會發生什麼。Mermaid flowchart。", text: `---
title: PR 審查流程
---
flowchart LR
  A([發 PR]) --> B{檢查通過？}
  B -->|否| C[修正再推]
  C --> B
  B -->|是| D[同事審查]
  D --> E{核准？}
  E -->|要改| C
  E -->|核准| F[合併]:::core
  F --> G[部署]` },
      en: { name: "Pull request review", use: "For CONTRIBUTING.md, so new contributors know what happens next. A Mermaid flowchart.", text: `---
title: Pull request review
---
flowchart LR
  A([Open a pull request]) --> B{Checks pass?}
  B -->|no| C[Fix and push]
  C --> B
  B -->|yes| D[Review]
  D --> E{Approved?}
  E -->|changes asked| C
  E -->|yes| F[Merge]:::core
  F --> G[Deploy]` },
    },
  ];
})();
