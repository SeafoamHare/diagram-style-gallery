export const DIAGRAMS = {
  "shapes and links": `---
title: 各種形狀 & <連線>
---
flowchart LR
  a([開始]) --> b[付款<br/>POST /pay]:::core
  b -.->|非同步| c[(訂單資料庫)]:::db
  b ==>|重要| d{{外部服務}}:::external
  d --x e{有問題？}
  e -->|是| f((重試))
  e -->|否| g[/輸入/]
  f <--> b
  g --- h>旗標]
  h --> i[[子程序]]:::optional
  i --> i`,
  "groups in groups": `flowchart TD
  user[Customer]:::user --> web
  subgraph cloud [Cloud]
    subgraph front [Front end]
      web[Web app] --> api[API]
    end
    subgraph back [Back end]
      direction LR
      api --> orders[Orders] & stock[Stock]
      orders --> db[(Database)]
      stock --> db
    end
  end
  back --> mail[Mail service]:::external
  sandbox[Sandbox]:::sandbox -.-> front`,
  "sequence": `sequenceDiagram
  title: 登入流程
  autonumber
  actor U as 使用者
  participant W as 網站
  participant D as 資料庫
  U->>+W: 輸入帳號密碼
  W->>D: 查詢
  D-->>W: 結果
  alt 正確
    W-->>U: 登入成功
  else 錯誤
    W-->>-U: 請重試
  end
  loop 每 5 分鐘
    W->>W: 更新工作階段
  end
  Note over W,D: 全程加密
  par 通知
    W-)U: 寄信
  and 記錄
    W-xD: 寫入紀錄
  end`,
  "states": `stateDiagram-v2
  [*] --> Draft
  Draft --> Review: submit
  state Review {
    [*] --> Waiting
    Waiting --> Reading
  }
  state check <<choice>>
  Review --> check
  check --> Published: approved
  check --> Draft: changes needed
  Published --> [*]`,
  "numbered steps": `1. 顧客申請退貨
2. 客服確認訂單
3. 如果超過七天，婉拒並說明，否則安排收件
4. 倉庫驗收
5. 退款`,
  "a table": `| 步驟 | 負責人 | 內容 |
|---|---|---|
| 1 | 申請人 | 填寫請假單 |
| 2 | 主管 | 簽核 |
| 3 | 人資 | 登記 |`,
  "an AI's reply": `Sure! Here is the process:

\`\`\`mermaid
flowchart TD
  A[Order arrives] --> B{In stock?}
  B -->|yes| C[Ship it]
  B -->|no| D[Tell the customer]
\`\`\`

Let me know if you want changes.`,
  "a cycle and a long line": `flowchart TD
  a[Collect the feedback that customers left during the whole of last month] --> b[Sort]
  b --> c[Fix]
  c --> d[Test]
  d -->|failed| c
  d --> e[Release]
  e --> a`,
};

export const REFUSED = {
  "nothing": "",
  "a kind that is not supported": "erDiagram\n  CUSTOMER ||--o{ ORDER : places",
  "an open bracket": "flowchart LR\n  A --> B\n  B[oops --> C",
  "a link to nowhere": "flowchart LR\n  A -->",
  "one end too many": "flowchart LR\n  A --> B\n  end",
  "a group without an end": "flowchart LR\n  subgraph s\n  A --> B",
  "too many boxes": `flowchart LR\n${Array.from({ length: 90 }, (_, i) => `  n${i} --> n${i + 1}`).join("\n")}`,
  "a picture instead of its text": '<svg xmlns="http://www.w3.org/2000/svg"><rect/></svg>',
};

const ORDER = `---
title: Order
---
flowchart LR
  a[Order arrives] --> b{In stock?}
  b -->|yes| c[Ship it]:::core
  b -->|no| d[Tell the customer]
  style a fill:#f00
`;
const README = `# Project

\`\`\`mermaid
${ORDER}\`\`\`

- in a list:

  \`\`\`mermaid
  sequenceDiagram
    A->>B: hi
  \`\`\`

~~~mermaid
erDiagram
  A ||--o{ B : has
~~~
`;
const STEPS = "Customer orders -> In stock?\nIn stock? -> Ship it: yes\nIn stock? -> Tell the customer: no\nthanks!\n";
const files = { "order.mmd": ORDER, "steps.txt": STEPS, "README.md": README, "docs/a.mmd": ORDER, "docs/deep/b.mermaid": "graph TD\nA-->B", "docs/er.mmd": "erDiagram\nA ||--o{ B : has", "docs/node_modules/c.mmd": ORDER };

export const COMMANDS = [
  { args: ["order.mmd"] },
  { args: ["steps.txt", "--style", "matcha"] },
  { args: ["order.mmd", "--json", "--link"] },
  { args: ["order.mmd", "-s", "swiss", "-c", "00857c", "-p", "16:9", "-o", "out"] },
  { args: ["order.mmd", "--color", "ffff00"] },
  { args: ["order.mmd", "--dark", "blueprint-dark"] },
  { args: ["docs", "--json"] },
  { args: ["docs", "--out", "pictures"] },
  { args: ["README.md"] },
  { args: ["README.md", "--write"] },
  { args: ["README.md", "--write", "--dark", "blueprint-dark", "--style", "blueprint", "--page", "a4"] },
  { args: ["README.md", "--write", "--check"] },
  { args: ["order.mmd", "--check", "--json"] },
  { args: ["-", "--style", "crt"], input: STEPS },
  { args: ["-", "--json", "--link"], input: STEPS },
  { args: ["-"], input: "flowchart LR\n  A[oops --> B" },
  { args: ["broken.mmd", "order.mmd"], files: { "broken.mmd": "flowchart LR\n  A --> B\n  B[oops --> C" } },
  { args: ["plain.mmd"], files: { "plain.mmd": "one\ntwo" } },
  { args: ["order.mmd"], files: { "order.svg": "<svg>drawn by hand</svg>" } },
  { args: ["order.mmd", "--style", "mine.json"], files: { "mine.json": JSON.stringify({ name: "Mine", recipe: { wallColor: "#fff7f0", inkColor: "#222222", accentColor: "#b3261e" } }) } },
  { args: ["order.mmd", "--style", "bad.json"], files: { "bad.json": JSON.stringify({ wallColor: "#fff7f0", inkColor: "red" }) } },
  { args: ["order.mmd", "--style", "no-such-style"] },
  { args: ["order.mmd", "--page", "a5"] },
  { args: ["order.mmd", "--color", "red"] },
  { args: ["missing.mmd"] },
  { args: ["order.mmd", "--write"] },
  { args: ["-", "--check"], input: STEPS },
  { args: [] },
  { args: ["--help"] },
  { args: ["--list"], mayGrow: true },
  { args: ["--list", "--json"], mayGrow: true },
].map((c) => ({ ...c, files: { ...files, ...c.files } }));
