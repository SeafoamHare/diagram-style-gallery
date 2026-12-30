import type { Page } from "playwright/test";
import { boxes, copiedBy, downloadedBy, expect, fromMenu, markup, open, paste, picture, runsDown, source, stored, styleInUse, test } from "./helpers";

const note = (page: Page) => page.locator("#composerStage");
const status = (page: Page) => page.locator("#mineStatus");
const title = (page: Page) => page.locator("#mineTitle");
const WITH_A_ZONE = "flowchart LR\nsubgraph api [後台]\n  a[收單] --> b[付款]\nend\nb --> c[出貨]";

test.describe("text becomes a picture", () => {
  test("an AI answer pasted on the gallery is one click away from a PNG", async ({ page }) => {
    await page.goto("./");
    await expect(page.locator(".card").first()).toBeVisible();
    await paste(page, "好的，這是你的流程圖：\n```mermaid\nflowchart TD\n A[下單] --> B{有貨?}\n B -->|有| C[出貨]\n B -->|沒有| D[通知]\n```\n希望有幫助！");
    await expect(page).toHaveURL(/#composer$/);
    await expect(picture(page)).toContainText("下單");
    await expect(boxes(page)).toHaveCount(4);
    await expect(page.locator("#composerStage [data-layer=heading]")).toHaveCount(0);
    const png = await downloadedBy(page, () => page.click("#btnCompPng"));
    expect(png.name).toBe("下單.png");
    expect(png.bytes.subarray(1, 4).toString()).toBe("PNG");
    expect(png.bytes.length).toBeGreaterThan(5000);
  });

  test("a sample shows until there is text", async ({ page }) => {
    await page.goto("./#composer");
    await expect(note(page)).toHaveAttribute("data-note", "範例");
    await source(page).fill("1. 報名\n2. 付款\n3. 出席(線上)");
    await expect(picture(page)).toContainText("出席(線上)");
    await expect(note(page)).toHaveAttribute("data-note", "");
    await page.click("#btnMineClear");
    await expect(source(page)).toBeFocused();
    await expect(source(page)).toHaveValue("");
    await expect(note(page)).toHaveAttribute("data-note", "範例");
    await expect(page.locator("#btnMineRestore")).toBeVisible();
  });

  test("a diagram can be turned without touching its text", async ({ page }) => {
    await page.goto("./#composer");
    await source(page).fill("報名\n付款\n出席");
    await expect(boxes(page)).toHaveCount(3);
    expect(await runsDown(page)).toBe(false);
    await page.click("#btnMineFlip");
    await expect.poll(() => runsDown(page)).toBe(true);
    await expect(source(page)).toHaveValue("報名\n付款\n出席");
    await page.click("#btnMineFlip");
    await expect.poll(() => runsDown(page)).toBe(false);
  });

  test("turning a flowchart changes its direction and nothing else", async ({ page }) => {
    await page.goto("./#composer");
    for (const [before, after] of [["flowchart-elk TD", "flowchart-elk LR"], ["flowchart-elk", "flowchart-elk LR"], ["graph LR", "graph TD"]]) {
      await source(page).fill(`${before}\nA --> B`);
      await expect(boxes(page)).toHaveCount(2);
      await page.click("#btnMineFlip");
      await expect(source(page)).toHaveValue(`${after}\nA --> B`);
      await expect(status(page)).not.toContainText("看不懂");
    }
  });

  test("long steps do not become a thin strip", async ({ page }) => {
    await page.goto("./#composer");
    await source(page).fill(["一", "二", "三", "四", "五", "六"].map((n) => `這是一個名稱很長很長的第${n}個步驟`).join("\n"));
    await expect(boxes(page)).toHaveCount(6);
    expect(await picture(page).evaluate(({ viewBox: { baseVal: v } }) => v.width / v.height)).toBeLessThan(5);
  });

  test("a mistake keeps the last picture and leads to its line", async ({ page }) => {
    await page.goto("./#composer");
    await source(page).fill("flowchart LR\nA-->B");
    await expect(boxes(page)).toHaveCount(2);
    await source(page).fill("flowchart LR\nA-->B\nB[壞-->C\nC-->D");
    await expect(status(page)).toContainText("第 3 行");
    await expect(note(page)).toHaveClass(/is-stale/);
    await expect(boxes(page)).toHaveCount(2);
    await status(page).getByRole("button").click();
    expect(await source(page).evaluate((e) => e.value.slice(e.selectionStart, e.selectionEnd))).toBe("B[壞-->C");
  });

  test("other kinds of diagram are handed to an AI", async ({ page }) => {
    await page.goto("./#composer");
    await source(page).fill("erDiagram\n A ||--o{ B : has");
    expect(await copiedBy(page, () => page.click("#btnMineAsk"))).toContain("A ||--o{ B : has");
    await source(page).fill("幫我畫一張請假流程圖");
    await expect(page.locator("#btnMineAsk")).toHaveText("請 AI 整理成步驟");
    const ask = await copiedBy(page, () => page.click("#btnMineAsk"));
    expect(ask).toContain("步驟A -> 步驟B");
    expect(ask).toContain("幫我畫一張請假流程圖");
  });

  test("sequence and state diagrams are drawn too", async ({ page }) => {
    await page.goto("./#composer");
    await source(page).fill("sequenceDiagram\n actor 顧客\n 顧客->>+店家: 下單\n 店家-->>-顧客: 出貨");
    await expect(boxes(page)).toHaveCount(2);
    await expect(status(page)).toHaveText("2 個角色 · 2 則訊息");
    await expect(page.locator("#btnMineFlip")).toBeHidden();
    await boxes(page).filter({ hasText: "店家" }).click();
    await expect(picture(page)).toContainText("出貨");
    await source(page).fill("stateDiagram-v2\n [*] --> 待付款\n 待付款 --> 已付款 : 收到款項");
    await expect(boxes(page)).toHaveCount(3);
    expect(await runsDown(page)).toBe(true);
    await page.click("#btnMineFlip");
    expect(await runsDown(page)).toBe(false);
  });

  test("hostile text stays text, also in the exported page", async ({ page }) => {
    await page.goto("./#composer");
    await source(page).fill('flowchart LR\n a["<img src=x onerror=alert(1)>"] -->|"<b>x</b>"| b[顧客]:::core');
    await title(page).fill("<script>alert(2)</script>");
    await expect(picture(page)).toContainText("顧客");
    await expect(page.locator("#composerStage img, #composerStage script")).toHaveCount(0);
    const html = await downloadedBy(page, () => fromMenu(page, "#btnCompHtml"));
    expect(html.text).not.toMatch(/data-node|data-layer/);
    await page.setContent(html.text);
    await expect(page.locator("svg")).toContainText("顧客");
    await expect(page.locator("img, body script")).toHaveCount(0);
  });
});

test.describe("the kind of diagram follows the same rules as on the home page", () => {
  const pressed = (page: Page) => page.locator('[data-maker-kind][aria-pressed="true"]');

  test("an example that was not changed turns into the example of the kind chosen", async ({ page }) => {
    await page.goto("./#composer");
    await expect(page.locator("[data-maker-kind]")).toHaveText(["流程圖", "架構圖", "時序圖", "狀態圖"]);
    await expect(pressed(page)).toHaveText("流程圖");
    await page.click('[data-maker-kind="sequence"]');
    await expect(source(page)).toHaveValue(/^sequenceDiagram/);
    await expect(pressed(page)).toHaveText("時序圖");
    await expect(page.locator('[data-maker-kind="sequence"]')).toBeFocused();
    await page.click('[data-maker-kind="state"]');
    await expect(source(page)).toHaveValue(/\nstateDiagram-v2\n/);
    await expect(status(page)).not.toHaveClass(/error/);
  });

  test("changed text stays, and a kind it does not fit says so until the text is typed again", async ({ page }) => {
    await page.goto("./#composer");
    await source(page).fill("A -> B\nB -> C");
    await expect(boxes(page)).toHaveCount(3);
    await page.click('[data-maker-kind="architecture"]');
    await expect(pressed(page)).toHaveText("架構圖");
    await expect(status(page)).not.toHaveClass(/error/);
    await page.click('[data-maker-kind="sequence"]');
    await expect(source(page)).toHaveValue("A -> B\nB -> C");
    await expect(status(page)).toHaveClass(/error/);
    await expect(status(page)).toHaveText("這是流程圖的寫法，不是時序圖時序圖的第一行要寫 sequenceDiagram");
    await source(page).fill("sequenceDiagram\n  A->>B: 你好");
    await expect(pressed(page)).toHaveText("時序圖");
    await expect(status(page)).not.toHaveClass(/error/);
    await source(page).fill("stateDiagram-v2\n  [*] --> 開");
    await expect(pressed(page)).toHaveText("狀態圖");
  });

  test("the kind chosen on the home page comes along", async ({ page }) => {
    await page.goto("./");
    await page.fill("#heroText", "A -> B");
    await page.click('[data-hero-kind="architecture"]');
    await page.click("#btnModeComposer");
    await expect(source(page)).toHaveValue("A -> B");
    await expect(pressed(page)).toHaveText("架構圖");
  });
});

test.describe("an older diagram is never lost", () => {
  test("typing over a whole diagram keeps it in the list, by name", async ({ page }) => {
    await page.goto("./#composer");
    await source(page).fill("請款：\n填單 -> 主管簽核\n主管簽核 -> 會計付款");
    await expect(boxes(page)).toHaveCount(3);
    await source(page).press("ControlOrMeta+a");
    await source(page).pressSequentially("甲 -> 乙");
    await expect(boxes(page)).toHaveCount(2);
    const list = page.locator("#mineSample");
    await expect(list.locator("optgroup").first().locator("option")).toHaveText(["請款", "（刪除全部舊圖）"]);
    await list.selectOption({ label: "請款" });
    await expect(source(page)).toHaveValue(/會計付款/);
    await expect(list.locator("optgroup").first().locator("option").first()).toHaveText("甲");
    page.once("dialog", (d) => d.accept());
    await list.selectOption("forget");
    await expect(page.locator("#btnMineRestore")).toBeHidden();
    await expect(source(page)).toHaveValue(/會計付款/);
    await page.reload();
    await expect(source(page)).toHaveValue(/會計付款/);
  });

  test("pasting a whole diagram replaces the old one, which stays a click away", async ({ page }) => {
    await page.goto("./#composer");
    await source(page).fill("甲\n乙\n丙");
    await title(page).fill("舊標題");
    await expect(boxes(page)).toHaveCount(3);
    await source(page).focus();
    await paste(page, "flowchart LR\n x[新的] --> y[圖]");
    await expect(source(page)).toHaveValue("flowchart LR\n x[新的] --> y[圖]");
    await expect(title(page)).toHaveValue("");
    await expect(boxes(page)).toHaveCount(2);
    await page.click("#btnMineRestore");
    await expect(source(page)).toHaveValue("甲\n乙\n丙");
    await expect(title(page)).toHaveValue("舊標題");
  });

  test("plain steps replace what is left from the last visit, but not what is being typed", async ({ page }) => {
    await page.goto("./#composer");
    await source(page).fill("甲\n乙\n丙");
    await expect.poll(() => stored(page, "dsg_my_diagram_v1")).toContain("丙");
    await page.reload();
    await source(page).click();
    await paste(page, "買菜\n煮飯\n吃飯");
    await expect(source(page)).toHaveValue("買菜\n煮飯\n吃飯");
    await source(page).press("End");
    await source(page).pressSequentially("丁");
    await paste(page, "X\nY");
    await expect(source(page)).toHaveValue(/買菜[^]*丁X\nY/);
  });

  test("an edited copy keeps its title, an emptied box does not", async ({ page }) => {
    await page.goto("./#composer");
    await source(page).fill("flowchart LR\nA[甲]\nB[乙]\nC[丙]\nA-->B\nB-->C");
    await title(page).fill("同一張");
    await expect(boxes(page)).toHaveCount(3);
    await source(page).selectText();
    await paste(page, "flowchart LR\nA[甲]\nB[乙改]\nC[丙]\nA-->B\nB-->C\nC-->D");
    await expect(boxes(page)).toHaveCount(4);
    await expect(title(page)).toHaveValue("同一張");

    await source(page).fill("");
    await expect(title(page)).toHaveValue("");
    await expect(page.locator("#btnMineRestore")).toBeVisible();
    await title(page).fill("先打標題");
    await source(page).pressSequentially("甲 -> 乙");
    await expect(boxes(page)).toHaveCount(2);
    await expect(title(page)).toHaveValue("先打標題");
  });

  test("a title written in the text follows the text", async ({ page }) => {
    await page.goto("./#composer");
    const heading = page.locator("#composerStage [data-layer=heading]");
    await source(page).fill("---\ntitle: 第一\n---\nflowchart LR\n a-->b");
    await expect(heading).toHaveText("第一");
    await page.reload();
    await expect(heading).toHaveText("第一");
    await source(page).fill("---\ntitle: 第二\n---\nflowchart LR\n a-->b");
    await expect(heading).toHaveText("第二");
    await expect(title(page)).toHaveValue("");
  });
});

test.describe("style, colour and highlight", () => {
  test("everything needed is in view without scrolling", async ({ page }) => {
    await page.goto("./#composer");
    await source(page).fill("甲 -> 乙\n乙 -> 丙\n乙 -> 丁");
    await expect(picture(page)).toContainText("丁");
    for (const part of ["#mineSource", "#btnCompPng", "#stylePicker", "#mainColor"]) await expect(page.locator(part)).toBeInViewport({ ratio: 1 });
    await expect(picture(page)).toBeInViewport({ ratio: 1 });
  });

  test("the visitor's colour is used exactly and follows to the next style", async ({ page }) => {
    await page.goto("./#composer/mine/editorial-light");
    await page.fill("#mainColorInput", "#0a7d5a");
    await expect.poll(() => markup(page)).toContain("#0a7d5a");
    await expect(page.locator("#wcagBadge")).toBeHidden();
    await page.click('[data-pick="braun"]');
    await expect(styleInUse(page)).toHaveAttribute("data-pick", "braun");
    await expect.poll(() => markup(page)).toContain("#0a7d5a");
    await page.click('#mainColor [data-main=""]');
    await expect.poll(() => markup(page)).not.toContain("#0a7d5a");
  });

  test("a brand colour can be typed, and the page says when it has to be changed", async ({ page }) => {
    await page.goto("./#composer/mine/swiss");
    const note = page.locator("#colorNote");
    await page.fill("#mainHex", "0a7d5a");
    await page.press("#mainHex", "Enter");
    await expect.poll(() => markup(page)).toContain("#0a7d5a");
    await expect(note).toBeHidden();
    await page.fill("#mainHex", "teal");
    await page.press("#mainHex", "Tab");
    await expect(note).toContainText("#1b4f9c");
    await expect.poll(() => markup(page)).toContain("#0a7d5a");
    await page.fill("#mainHex", "#FE0");
    await page.press("#mainHex", "Enter");
    await expect(note).toContainText("#ffee00");
    const used = (await note.textContent()).match(/#[\da-f]{6}/g)[1];
    await expect.poll(() => markup(page)).toContain(used);
    await page.fill("#mainHex", "");
    await page.press("#mainHex", "Enter");
    await expect(note).toBeHidden();
    await expect.poll(() => markup(page)).not.toContain(used);
  });

  test("the visitor's colour survives a dark wall", async ({ page }) => {
    await page.goto("./#composer/mine/concrete-fluted");
    await page.fill("#mainColorInput", "#00857c");
    await page.click("#advanced > summary");
    await page.click('[data-toggle-layer="wall"]');
    await page.click('[data-swatch-field="wallColor"][data-swatch-val="#1b1d1f"]');
    await expect.poll(() => markup(page)).toContain('fill="#1b1d1f"');
    expect(await markup(page)).toContain("#00857c");
  });

  test("any dark colour for the wall brings light words, like the swatches do", async ({ page }) => {
    await page.goto("./#composer/mine/blueprint");
    await expect(picture(page)).toBeVisible();
    const before = await markup(page);
    await page.click("#advanced > summary");
    await page.click('[data-toggle-layer="wall"]');
    await page.click('[data-swatch-field="wallColor"][data-swatch-val="#1b1d1f"]');
    await expect.poll(() => markup(page)).toContain("#1b1d1f");
    const bySwatch = await markup(page);
    await page.click("#btnCompUndo");
    await expect.poll(() => markup(page)).not.toContain("#1b1d1f");
    await page.evaluate(() => {
      const input = document.querySelector('[data-color-field="wallColor"]');
      for (const colour of ["#d0d0d0", "#606060", "#ffffff", "#1b1d1f"]) {
        input.value = colour;
        input.dispatchEvent(new Event("input", { bubbles: true }));
      }
      input.dispatchEvent(new Event("change", { bubbles: true }));
    });
    await expect.poll(() => markup(page)).toBe(bySwatch);
    await page.click("#btnCompUndo");
    await expect.poll(() => markup(page)).toBe(before);
  });

  test("a slider can be moved with the keyboard, and taken back on its own", async ({ page }) => {
    await page.goto("./#composer/mine/blueprint");
    await page.click('[data-pick="concrete-fluted"]');
    const before = await markup(page);
    await page.click("#advanced > summary");
    await page.click('[data-toggle-layer="wall"]');
    const slider = page.locator('[data-range="wallIntensity"]');
    const start = Number(await slider.inputValue());
    await slider.focus();
    for (let i = 0; i < 4; i++) await page.keyboard.press("ArrowRight");
    await expect(slider).toBeFocused();
    expect(Number(await slider.inputValue())).toBeCloseTo(start + 0.04);
    await page.click("#btnCompUndo");
    await expect(styleInUse(page)).toHaveAttribute("data-pick", "concrete-fluted");
    await expect.poll(() => markup(page)).toBe(before);
    expect(Number(await slider.inputValue())).toBeCloseTo(start);
  });

  test("a city style starts with a skyline that can be changed, faded or taken away", async ({ page }) => {
    await page.goto("./#composer/mine/tokyo");
    await expect.poll(() => markup(page)).toContain("-skyline");
    const before = await markup(page);
    await page.click("#advanced > summary");
    await page.click('[data-toggle-layer="wall"]');
    await expect(page.locator('[data-val="skyline-tokyo"]')).toHaveClass(/active/);
    await expect(page.locator(".mat-grid-cities svg")).toHaveCount(11);
    await expect(page.locator("#layer-wall")).toContainText("天際線深淺");
    await page.click('[data-val="skyline-sydney"]');
    await expect.poll(() => markup(page)).not.toBe(before);
    await page.click('[data-field="wallTexture"][data-val="none"]');
    await expect.poll(() => markup(page)).not.toContain("-skyline");
    await expect(page.locator("#layer-wall")).not.toContainText("天際線深淺");
    await page.click('[data-val="skyline-tokyo"]');
    await expect.poll(() => markup(page)).toContain("-skyline");
  });

  test("the materials of every city are in the panel, and can be put on another style", async ({ page }) => {
    await page.goto("./#composer/mine/blueprint");
    await page.click("#advanced > summary");
    await page.click('[data-toggle-layer="glass"]');
    await page.click('[data-toggle-layer="nodes"]');
    for (const [group, box] of [["mosaic", "subway-sign"], ["garden", "peranakan"], ["stone-gate", "stepped"], ["scaffold", "neon-sign"], ["palace-wall", "palace-gate"], ["rug", "lattice"], ["bridge", "surf"], ["arcade", "boba-cup"]]) {
      const before = await markup(page);
      await page.click(`[data-glass-edge="${group}"]`);
      await page.click(`[data-node-edge="${box}"]`);
      await expect(page.locator("[data-glass-edge].active")).toHaveAttribute("data-glass-edge", group);
      await expect(page.locator("[data-node-edge].active")).toHaveAttribute("data-node-edge", box);
      await expect.poll(() => markup(page)).not.toBe(before);
    }
  });

  test("a glass and an edge of a zone are chosen apart, and drawn together", async ({ page }) => {
    await page.goto("./#composer/mine/concrete-fluted");
    await source(page).fill(WITH_A_ZONE);
    await page.click("#advanced > summary");
    await page.click('[data-toggle-layer="glass"]');
    const glass = page.locator("#layer-glass");
    await page.click('[data-glass-edge="palace-wall"]');
    await expect(glass.locator("[data-glass-fill].active")).toHaveAttribute("data-glass-fill", "fluted");
    await expect(glass.locator("[data-glass-edge].active")).toHaveAttribute("data-glass-edge", "palace-wall");
    await expect(glass).not.toContainText("隔間五金樣式");
    expect(await markup(page)).toMatch(/glass-fill[\s\S]*stroke-linejoin="round"/);
    await page.click('[data-glass-fill="frosted"]');
    await expect(glass.locator("[data-glass-edge].active")).toHaveAttribute("data-glass-edge", "palace-wall");
    await expect(glass.locator(".layer-mini")).toContainText("宮牆");
    await page.click('[data-glass-fill="tint"]');
    await expect(glass.locator('[data-glass-edge="none"]')).toHaveCount(0);
    await expect(glass.locator("[data-glass-edge].active")).toHaveAttribute("data-glass-edge", "palace-wall");
    expect(await markup(page)).not.toContain("glass-fill)");
    await page.click('[data-glass-fill="clear"]');
    await page.click('[data-glass-edge="none"]');
    await expect(glass).toContainText("隔間五金樣式");
    await expect(glass.locator(".layer-mini")).not.toContainText("宮牆");
  });

  test("zones and nodes offer the same fills; a zone takes a face and corners, and a box takes glass with its haze", async ({ page }) => {
    await page.goto("./#composer/mine/concrete-fluted");
    await source(page).fill(WITH_A_ZONE);
    await page.click("#advanced > summary");
    await expect(page.locator(".layer-name")).toHaveText(["底牆材質", "空間光影", "分區", "節點", "色彩、動線與字體"]);
    await page.click('[data-toggle-layer="glass"]');
    await page.click('[data-toggle-layer="nodes"]');
    const [glass, nodes] = [page.locator("#layer-glass"), page.locator("#layer-nodes")];
    const zoneFills = await glass.locator("[data-glass-fill] .mat-label").allTextContents();
    expect(zoneFills).toHaveLength(13);
    await expect(nodes.locator("[data-box-face]")).toHaveText(zoneFills);
    await expect(nodes.locator("[data-hero-face]")).toHaveCount(0);
    await nodes.locator('[data-face-kind="hero"]').click();
    await expect(nodes.locator("[data-hero-face]")).toHaveText(zoneFills);
    await expect(nodes.locator("[data-box-face]")).toHaveCount(0);
    await nodes.locator('[data-face-kind="primary"]').click();

    await page.click('[data-glass-fill="wood"]');
    await expect.poll(() => markup(page)).toContain('-zone-grain"');
    await expect(glass.locator(".layer-mini")).toContainText("檜木紋");
    await expect(glass.locator("[data-zone-radius].active")).toHaveAttribute("data-zone-radius", "");
    const before = await markup(page);
    await page.click('[data-zone-radius="6"]');
    await expect.poll(() => markup(page)).not.toBe(before);
    await page.click('[data-glass-edge="garden"]');
    await expect(glass.locator("[data-glass-fill].active")).toHaveAttribute("data-glass-fill", "wood");
    await expect(glass.locator("[data-zone-radius]")).toHaveCount(0);
    await page.click('[data-glass-fill="accent"]');
    await expect(glass.locator(".face-note")).toContainText("色彩、動線與字體");

    await expect(nodes.locator('[data-range="nodeGlassOpacity"]')).toHaveCount(0);
    await page.click('[data-box-face="smoked"]');
    await expect(nodes.locator('[data-range="nodeGlassOpacity"]')).toBeVisible();
    await expect.poll(() => markup(page)).toContain("-pane-smoked-");
    await page.click('[data-box-face="none"]');
    await expect(nodes.locator('[data-swatch-field="nodeSurface"]')).toHaveCount(0);
    await expect(nodes.locator('[data-range="nodeGlassOpacity"]')).toHaveCount(0);
  });

  test("a box takes its fill and its edge apart, and keeps the fill when the edge changes", async ({ page }) => {
    await page.goto("./#composer/mine/concrete-fluted");
    await page.click("#advanced > summary");
    await page.click('[data-toggle-layer="nodes"]');
    const nodes = page.locator("#layer-nodes");
    await expect(nodes.locator("[data-node-fill].active")).toHaveAttribute("data-node-fill", "");
    const before = await markup(page);
    await page.click('[data-node-fill="solid-hero"]');
    await expect.poll(() => markup(page)).not.toBe(before);
    await page.click('[data-node-edge="palace-gate"]');
    await expect(nodes.locator("[data-node-fill].active")).toHaveAttribute("data-node-fill", "solid-hero");
    await expect(nodes.locator("[data-node-edge].active")).toHaveAttribute("data-node-edge", "palace-gate");
    await expect(nodes.locator(".layer-mini")).toContainText("重點與起點實心");
    const both = await markup(page);
    await page.click('[data-node-fill=""]');
    await expect.poll(() => markup(page)).not.toBe(both);
    await expect(nodes.locator(".layer-mini")).not.toContainText("+");
  });

  test("a style whose edge is that of another shows its fill as a fill, and keeps it when the edge changes", async ({ page }) => {
    await page.goto("./#composer/mine/klein-blue");
    await page.click("#advanced > summary");
    await page.click('[data-toggle-layer="nodes"]');
    const nodes = page.locator("#layer-nodes");
    await expect(nodes.locator("[data-node-edge]")).toHaveCount(16);
    await expect(nodes.locator(".pill-sets").first().locator(".pill-set-name")).toHaveText(["基本", "結構", "招牌", "花樣"]);
    for (const kept of ["solid-hero", "color-block", "wood-core"]) await expect(nodes.locator(`[data-node-edge="${kept}"]`)).toHaveCount(0);
    await expect(nodes.locator("[data-node-fill].active")).toHaveAttribute("data-node-fill", "solid-hero");
    await expect(nodes.locator("[data-node-edge].active")).toHaveAttribute("data-node-edge", "flat");
    await expect(nodes.locator(".layer-mini")).toContainText("簡約扁平細框 + 重點與起點實心");
    const before = await markup(page);
    await page.click('[data-node-edge="flat"]');
    await expect.poll(() => markup(page)).toBe(before);
    await page.click('[data-node-edge="interchange"]');
    await expect(nodes.locator("[data-node-fill].active")).toHaveAttribute("data-node-fill", "solid-hero");
    await page.click('[data-node-edge="flat"]');
    await expect.poll(() => markup(page)).toBe(before);
    await page.click('[data-node-fill=""]');
    await expect.poll(() => markup(page)).not.toBe(before);
    await expect(nodes.locator("[data-node-edge].active")).toHaveAttribute("data-node-edge", "flat");
    await expect(nodes.locator(".layer-mini")).not.toContainText("+");
  });

  test("regular and highlighted boxes take a fill of their own, which stays when the edge changes, until a preset is chosen", async ({ page }) => {
    await page.goto("./#composer/mine/concrete-fluted");
    await page.click("#advanced > summary");
    await page.click('[data-toggle-layer="nodes"]');
    const nodes = page.locator("#layer-nodes");
    await expect(nodes.locator('[data-face-kind="primary"]')).toHaveAttribute("aria-pressed", "true");
    await nodes.locator('[data-face-kind="hero"]').click();
    await expect(nodes.locator("[data-hero-face].active")).toHaveAttribute("data-hero-face", "light");
    await expect(nodes.locator('[data-swatch-field="nodeHeroFill"]').first()).toBeVisible();
    await page.click('[data-hero-face="accent"]');
    await expect(nodes.locator("[data-node-fill].active")).toHaveCount(0);
    await expect(nodes.locator('[data-swatch-field="nodeHeroFill"]')).toHaveCount(0);
    await expect(nodes.locator(".face-note")).toContainText("色彩、動線與字體");
    await expect(nodes.locator(".layer-mini")).toContainText("淺色 / 主色實心");
    await page.click('[data-node-edge="palace-gate"]');
    await expect(nodes.locator("[data-hero-face].active")).toHaveAttribute("data-hero-face", "accent");
    await nodes.locator('[data-face-kind="primary"]').click();
    await page.click('[data-box-face="wood"]');
    await expect.poll(() => markup(page)).toContain('-wood-grain-primary"');
    await page.click('[data-node-fill="solid-hero"]');
    await expect(nodes.locator("[data-node-fill].active")).toHaveAttribute("data-node-fill", "solid-hero");
    await expect(nodes.locator("[data-box-face].active")).toHaveAttribute("data-box-face", "light");
    await expect(nodes.locator(".layer-mini")).toContainText("重點與起點實心");
  });

  test("a highlighted box colour picked by hand stays when the main colour changes", async ({ page }) => {
    await page.goto("./#composer/mine/concrete-fluted");
    await page.click("#advanced > summary");
    await page.click('[data-toggle-layer="nodes"]');
    await page.click('#layer-nodes [data-face-kind="hero"]');
    const hero = page.locator('#layer-nodes [data-color-field="nodeHeroFill"]');
    await page.click('#mainColor [data-main]:not([data-main=""]) >> nth=0');
    const fromMain = await hero.inputValue();
    await page.click('#mainColor [data-main]:not([data-main=""]) >> nth=1');
    await expect(hero).not.toHaveValue(fromMain);
    await page.click('#layer-nodes [data-swatch-field="nodeHeroFill"] >> nth=2');
    const picked = await hero.inputValue();
    await page.click('#mainColor [data-main]:not([data-main=""]) >> nth=0');
    await expect(hero).toHaveValue(picked);
    await page.click('#mainColor [data-main=""]');
    await expect(hero).toHaveValue(picked);
    await page.click('#mainColor [data-main]:not([data-main=""]) >> nth=1');
    await page.click('[data-toggle-layer="wall"]');
    await page.click('#layer-wall [data-swatch-field="wallColor"] >> nth=3');
    await expect(hero).toHaveValue(picked);
  });

  test("a random style is always another one, and shuffled materials stay readable", async ({ page }) => {
    await page.goto("./#composer/mine/mondrian");
    await page.click("#btnLucky");
    await expect(styleInUse(page)).not.toHaveAttribute("data-pick", "mondrian");
    await page.click("#advanced > summary");
    for (let i = 0; i < 12; i++) {
      await page.click("#btnCompShuffle");
      await expect(page.locator("#wcagBadge")).toBeHidden();
    }
  });

  test("a line style can be put on any style, travels in the address and can be taken off again", async ({ page }) => {
    await page.goto("./#composer/mine/blueprint");
    await source(page).fill("一 -> 二\n一 -> 三");
    await expect(boxes(page)).toHaveCount(3);
    const plain = await markup(page);
    await page.click("#advanced > summary");
    await page.click('[data-toggle-layer="colors"]');
    await expect(page.locator('[data-field="lineStyle"].active')).toHaveAttribute("data-val", "none");
    await page.click('[data-field="lineStyle"][data-val="metro"]');
    await expect.poll(() => markup(page)).not.toBe(plain);
    const metro = await markup(page);
    await page.reload();
    await expect.poll(() => markup(page)).toBe(metro);
    await page.click("#advanced > summary");
    await page.click('[data-toggle-layer="colors"]');
    await page.click('[data-field="lineStyle"][data-val="none"]');
    await expect(page.locator('[data-field="lineStyle"].active')).toHaveAttribute("data-val", "none");
    await expect.poll(() => markup(page)).not.toBe(metro);
  });

  test("a decoration is picked like a colour and put on any box, swapped, taken off and put back", async ({ page }) => {
    await page.goto("./#composer/mine/blueprint");
    await source(page).fill("一 -> 二？\n二？ -> 三：是\n二？ -> 四：否");
    await expect(page.locator('#composerStage [data-node="四"]')).toBeVisible();
    const plain = await markup(page);
    const kept = async () => JSON.parse(await stored(page, "dsg_my_diagram_v1")).decorations;
    const pick = (kind: string) => page.click(`#decorations [data-decoration="${kind}"]`);
    const box = (id: string) => page.click(`#composerStage [data-node="${id}"]`);
    await page.click("#advanced > summary");
    await expect(page.locator("#btnNoDecorations")).toBeHidden();
    await pick("bus");
    await expect(page.locator("#decorationNote")).toContainText("雙層巴士");
    await box("二？");
    await box("三");
    await pick("bowler");
    await box("三");
    await box("一");
    await expect(page.locator("#boxEdit")).toBeHidden();
    await expect.poll(kept).toEqual({ "二？": "bus", 三: "bowler", 一: "bowler" });
    await box("一");
    await expect.poll(kept).toEqual({ "二？": "bus", 三: "bowler" });
    const chosen = await markup(page);
    expect(chosen).not.toBe(plain);
    await page.click("#btnNoDecorations");
    await expect.poll(() => markup(page)).toBe(plain);
    await page.click("#btnNoDecorations");
    await expect.poll(() => markup(page)).toBe(chosen);
    await pick("none");
    await box("二？");
    await expect.poll(kept).toEqual({ 三: "bowler" });
    await page.keyboard.press("Escape");
    await box("三");
    await expect(page.locator("#boxEdit")).toBeVisible();
  });

  test("decorations follow their box when it is renamed, and stay after a style change, a reload and in a shared link", async ({ page }) => {
    await page.goto("./#composer/mine/blueprint");
    await source(page).fill("一\n二\n三");
    await expect(page.locator('#composerStage [data-node="三"]')).toBeVisible();
    const kept = async () => JSON.parse(await stored(page, "dsg_my_diagram_v1")).decorations;
    await page.click("#advanced > summary");
    await page.click('#decorations [data-decoration="train"]');
    await page.focus('#composerStage [data-node][tabindex="0"]');
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("Enter");
    await expect.poll(kept).toEqual({ 二: "train" });
    await expect(page.locator('#composerStage [data-node="二"]')).toBeFocused();
    await page.keyboard.press("Escape");
    await source(page).fill("一\n第二步\n三");
    await expect.poll(kept).toEqual({ 第二步: "train" });
    await boxes(page).nth(1).click();
    await page.fill("#boxName", "檢查");
    await page.keyboard.press("Enter");
    await expect.poll(kept).toEqual({ 檢查: "train" });
    await page.click('#decorations [data-decoration="bus"]');
    await page.click('#composerStage [data-node="三"]');
    await expect.poll(kept).toEqual({ 檢查: "train", 三: "bus" });
    await page.keyboard.press("Escape");
    await source(page).fill("一\n檢查");
    await expect(boxes(page)).toHaveCount(2);
    await page.locator('[data-pick="memphis"]').first().click();
    const chosen = await markup(page);
    expect(chosen).toContain("M2 0.8H35.4");
    await page.reload();
    await expect.poll(() => markup(page)).toBe(chosen);
    await page.evaluate(() => { navigator.share = undefined as never; navigator.clipboard.writeText = async (text) => { document.title = text; }; });
    await page.click("#btnCompShare");
    await expect(page).toHaveTitle(/#r\//);
    const [address = ""] = (await page.title()).match(/#r\/\S+/) ?? [];
    const shared = Buffer.from(address.slice(3), "base64url").toString();
    expect(shared).toContain('{"檢查":"train"}');
    expect(shared).not.toContain("三");
    await page.evaluate(() => localStorage.clear());
    await page.goto(`./${address}`);
    await page.reload();
    await expect.poll(() => markup(page)).toBe(chosen);
  });

  test("a style may come with decorations, and each of them can be changed or taken off", async ({ page }) => {
    await page.goto("./#composer/mine/london");
    await source(page).fill("flowchart LR\n s([開始]) --> a[檢查]:::core\n a --> e([結束])");
    await expect(page.locator('#composerStage [data-node="e"]')).toBeVisible();
    const opening = await markup(page);
    const kept = async () => JSON.parse(await stored(page, "dsg_my_diagram_v1")).decorations;
    expect(await kept()).toBeUndefined();
    await page.click("#advanced > summary");
    await page.click('#decorations [data-decoration="stamp"]');
    await page.click('#composerStage [data-node="e"]');
    await expect.poll(kept).toEqual({ s: "bowler", a: "bus", e: "stamp" });
    await page.click('#decorations [data-decoration="flower-hat"]');
    await page.click('#composerStage [data-node="e"]');
    await expect.poll(() => markup(page)).toBe(opening);
    await page.click("#btnNoDecorations");
    await expect.poll(kept).toEqual({});
    await page.reload();
    await expect(boxes(page)).toHaveCount(3);
    expect(await markup(page)).not.toContain('width="34" height="19.5"');
  });

  test("more than one box can be highlighted, and taking one off keeps the others", async ({ page }) => {
    await page.goto("./#composer");
    await source(page).fill("一 -> 二\n二 -> 三\n三 -> 四");
    await expect(page.locator('#composerStage [data-node="四"]')).toHaveCount(1);
    const plain = await markup(page);
    const highlight = async (name: string) => {
      await page.click(`#composerStage [data-node="${name}"]`);
      await page.click("#btnBoxFocus");
      await page.click("#boxEdit .btn-accent");
    };
    await highlight("一");
    await highlight("三");
    await expect.poll(() => stored(page, "dsg_my_diagram_v1")).toContain('"focus":["一","三"]');
    const both = await markup(page);
    await page.click('#composerStage [data-node="三"]');
    await expect(page.locator("#btnBoxFocus")).toHaveText("取消重點");
    await page.fill("#boxName", "收尾");
    await page.click("#boxEdit .btn-accent");
    await expect.poll(() => stored(page, "dsg_my_diagram_v1")).toContain('"focus":["一","收尾"]');
    await highlight("一");
    await expect.poll(() => stored(page, "dsg_my_diagram_v1")).toContain('"focus":"收尾"');
    await highlight("收尾");
    await expect.poll(() => stored(page, "dsg_my_diagram_v1")).toContain('"focus":""');
    await source(page).fill("一 -> 二\n二 -> 三\n三 -> 四");
    await expect.poll(() => markup(page)).toBe(plain);
    expect(both).not.toBe(plain);
  });

  test("a box is renamed, highlighted and followed by another one on the picture itself", async ({ page }) => {
    await page.goto("./#composer");
    await source(page).fill("一 -> 二\n二 -> 三");
    await expect(boxes(page)).toHaveCount(3);
    const plain = await markup(page);
    await boxes(page).last().click();
    await page.click("#btnBoxFocus");
    await expect.poll(() => markup(page)).not.toBe(plain);
    await expect.poll(() => stored(page, "dsg_my_diagram_v1")).toContain('"focus":"三"');
    await page.fill("#boxName", "收尾");
    await page.click("#btnBoxNext");
    await expect(page.locator("#boxName")).toBeFocused();
    await page.keyboard.type("開香檳");
    await page.keyboard.press("Enter");
    await expect(page.locator("#boxEdit")).toBeHidden();
    await expect(source(page)).toHaveValue("一 -> 二\n二 -> 收尾\n收尾 -> 開香檳");
    await expect.poll(() => stored(page, "dsg_my_diagram_v1")).toContain('"focus":"收尾"');
  });

  test("Escape takes back everything done since the box was opened, a highlight and a next step too", async ({ page }) => {
    await page.goto("./#composer");
    await source(page).fill("一 -> 二\n二 -> 三");
    await expect(boxes(page)).toHaveCount(3);
    const drawn = async () => (await markup(page)).replace(/ tabindex="-?\d"/g, "");
    const plain = await drawn();
    await page.click('#composerStage [data-node="二"]');
    await expect(page.locator("#btnBoxFocus")).toHaveText("標成重點");
    await page.click("#btnBoxFocus");
    await expect(page.locator("#btnBoxFocus")).toHaveText("取消重點");
    await page.fill("#boxName", "兩");
    await expect(source(page)).toHaveValue("一 -> 兩\n兩 -> 三");
    await expect.poll(() => stored(page, "dsg_my_diagram_v1")).toContain('"focus":"兩"');
    await page.click("#btnBoxNext");
    await expect(boxes(page)).toHaveCount(4);
    await page.keyboard.press("Escape");
    await expect(source(page)).toHaveValue("一 -> 二\n二 -> 三");
    await expect.poll(drawn).toBe(plain);
    await expect(page.locator('#composerStage [data-node="二"]')).toBeFocused();
  });

  test("a box is changed with the keyboard alone, and Escape takes it back", async ({ page }) => {
    await page.goto("./#composer");
    await source(page).fill("一 -> 二\n二 -> 三");
    await expect(boxes(page)).toHaveCount(3);
    await page.focus('#composerStage [data-node][tabindex="0"]');
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("Enter");
    await expect(page.locator("#boxName")).toBeFocused();
    await page.keyboard.type("兩");
    await expect(picture(page)).toContainText("兩");
    await page.keyboard.press("Escape");
    await expect(source(page)).toHaveValue("一 -> 二\n二 -> 三");
    await expect(page.locator('#composerStage [data-node="二"]')).toBeFocused();
    await page.keyboard.press("Enter");
    await page.keyboard.type("兩");
    await page.keyboard.press("Enter");
    await expect(source(page)).toHaveValue("一 -> 兩\n兩 -> 三");
    await expect(page.locator('#composerStage [data-node="兩"]')).toBeFocused();
  });

  test("one box and one zone take their own fill and edge in the zone and node layers, and keep them through a rename and a link", async ({ page, visitor }) => {
    await page.goto("./#composer");
    await source(page).fill("flowchart LR\nsubgraph api [後台]\n  a[收單] --> b[付款]\nend\nb --> c[出貨]");
    await expect(boxes(page)).toHaveCount(3);
    const plain = await markup(page);
    const payBox = () => page.locator('#composerStage [data-node="b"]').innerHTML();
    const plainBox = await payBox();
    await expect(page.locator("#lookSection")).toHaveCount(0);
    await page.click('#composerStage [data-node="b"]');
    await page.keyboard.press("Escape");
    await page.click("#advanced > summary");
    await page.click('[data-toggle-layer="nodes"]');
    const nodes = page.locator('[data-look-scope="nodes"]');
    await expect(nodes).toHaveValue("b");
    await expect(page.locator("#layer-nodes .layer-mini")).toHaveText("只改「付款」");
    await expect(page.locator("[data-node-edge]")).toHaveCount(0);
    await page.click('[data-scope="nodes"][data-item-fill="accent"]');
    await page.click('[data-scope="nodes"][data-item-edge="sketchy"]');
    await page.locator('[data-scope="nodes"][data-item-colour="edgeColour"]').fill("#e0a030");
    await expect.poll(() => stored(page, "dsg_my_diagram_v1")).toContain('"b":{"fill":"accent","edge":"sketchy","edgeColour":"#e0a030"}');
    await expect(page.locator('#composerStage [data-node="b"] [stroke="#e0a030"]').first()).toBeAttached();
    await expect(page.locator('#composerStage [data-node="a"] [stroke="#e0a030"]')).toHaveCount(0);
    await expect(page.locator('[data-scope="nodes"][data-item-edge="sketchy"]')).toHaveClass(/active/);
    await page.click("#btnCompUndo");
    await page.click("#btnCompUndo");
    await page.click("#btnCompUndo");
    await expect.poll(payBox).toBe(plainBox);
    await expect.poll(() => stored(page, "dsg_my_diagram_v1")).not.toContain('"looks"');
    await expect(page.locator('[data-scope="nodes"][data-item-edge=""]')).toHaveClass(/active/);

    await nodes.selectOption("");
    await expect(page.locator("[data-node-edge]").first()).toBeVisible();
    await expect(page.locator("[data-item-edge]")).toHaveCount(0);
    await nodes.selectOption("b");
    await page.click('[data-scope="nodes"][data-item-fill="accent"]');
    const zone = page.locator('#composerStage [data-zone="api"]');
    const at = await zone.boundingBox();
    await page.mouse.click(at!.x + 6, at!.y + at!.height - 6);
    await expect(page.locator("#boxEdit")).toBeHidden();
    const zones = page.locator('[data-look-scope="glass"]');
    await expect(zones).toHaveValue("api");
    await expect(zones.locator("option:checked")).toHaveText("後台");
    await expect(page.locator("#layer-glass .layer-mini")).toHaveText("只改「後台」");
    await page.click('[data-scope="glass"][data-item-fill="tint"]');
    await page.click('[data-scope="glass"][data-item-edge="palace-wall"]');
    await expect.poll(() => stored(page, "dsg_my_diagram_v1")).toContain('"api":{"fill":"tint","edge":"palace-wall"}');
    const looked = await markup(page);

    await source(page).fill("flowchart LR\nsubgraph api [後台]\n  a[收單] --> pay[付款]\nend\npay --> c[出貨]");
    await expect.poll(() => stored(page, "dsg_my_diagram_v1")).toContain('"pay":{"fill":"accent"}');
    const friend = await visitor();
    await friend.goto(await copiedBy(page, () => page.click("#btnCompShare")));
    await expect.poll(() => markup(friend)).toBe(await markup(page));
    expect(looked).not.toBe(plain);
    const told = await copiedBy(page, async () => { await page.click("#moreMenu > summary"); await page.click("#btnCompCopyPrompt"); });
    expect(told).toContain("這些節點和分區用自己的樣子，其他照上面的設定：「付款」：底色 主色實心；分區「後台」：底色 淡色塊、邊框 宮牆");

    await page.click('#composerStage [data-node="pay"]');
    await page.keyboard.press("Escape");
    await expect(nodes).toHaveValue("pay");
    const reset = page.locator('[data-scope="nodes"][data-look-reset]');
    await expect(reset).toHaveText("改回全圖樣式");
    await reset.focus();
    await page.keyboard.press("Enter");
    await expect(reset).toHaveCount(0);
    await expect(nodes).toBeFocused();
    await expect(nodes).toHaveValue("pay");
    await expect.poll(() => stored(page, "dsg_my_diagram_v1")).not.toContain('"pay"');
  });

  test("the zone and node layers change the whole picture until one node or zone is picked", async ({ page }) => {
    await page.goto("./#composer");
    await source(page).fill("flowchart LR\nsubgraph api [後台]\n  a[收單] --> b[付款]\nend\nb --> c[出貨]");
    await expect(boxes(page)).toHaveCount(3);
    await page.click("#advanced > summary");
    await page.click('[data-toggle-layer="nodes"]');
    await expect(page.locator('[data-look-scope="nodes"]')).toHaveValue("");
    await expect(page.locator('[data-look-scope="nodes"] option')).toHaveText(["全部節點", "收單", "付款", "出貨"]);
    await page.click('[data-node-edge="sketchy"]');
    await expect.poll(() => stored(page, "dsg_my_diagram_v1")).not.toContain('"looks"');
    await expect(page.locator('[data-node-edge="sketchy"]')).toHaveClass(/active/);

    await page.click('[data-toggle-layer="glass"]');
    await expect(page.locator('[data-look-scope="glass"] option')).toHaveText(["全部分區", "後台"]);
  });

  test("the example can be changed on the picture too", async ({ page }) => {
    await page.goto("./#composer");
    await boxes(page).first().click();
    await page.fill("#boxName", "學生報名");
    await page.keyboard.press("Enter");
    await expect(source(page)).toHaveValue(/^學生報名 -> 有庫存？/);
    await page.reload();
    await expect(source(page)).toHaveValue(/^學生報名/);
  });

  test("a page shape folds a long process, and stays with the diagram, its link and its file", async ({ page, visitor }) => {
    await page.goto("./#composer");
    await source(page).fill(Array.from({ length: 14 }, (_, i) => `${i + 1}. 第 ${i + 1} 步`).join("\n"));
    await expect(boxes(page)).toHaveCount(14);
    await page.selectOption("#minePaper", "16:9");
    const shape = () => picture(page).evaluate((svg) => svg.viewBox.baseVal.width / svg.viewBox.baseVal.height);
    await expect.poll(shape).toBeCloseTo(16 / 9, 1);
    const file = await downloadedBy(page, () => page.click("#btnCompPng"));
    expect(file.bytes.readUInt32BE(16) / file.bytes.readUInt32BE(20)).toBeCloseTo(16 / 9, 1);
    const sent = await markup(page);
    const friend = await visitor();
    await friend.goto(await copiedBy(page, () => page.click("#btnCompShare")));
    await expect(friend.locator("#minePaper")).toHaveValue("16:9");
    expect(await markup(friend)).toBe(sent);
    await page.reload();
    await expect(page.locator("#minePaper")).toHaveValue("16:9");
    await page.selectOption("#minePaper", "");
    await expect.poll(shape).not.toBeCloseTo(16 / 9, 1);
    await open(page, "./#draw/crt@9:16/A -> B");
    await expect.poll(shape).toBeCloseTo(9 / 16, 1);
  });

  test("a step written under two names is pointed out and mended with one click", async ({ page }) => {
    await page.goto("./#composer");
    await source(page).fill("員工填單 -> 經理簽核\n總經理簽核 -> 存檔");
    await expect(page.locator("#mineStatus")).toContainText("是不是「經理簽核」");
    await page.locator("#mineStatus").getByRole("button").click();
    await expect(source(page)).toHaveValue("員工填單 -> 經理簽核\n經理簽核 -> 存檔");
    await expect(boxes(page)).toHaveCount(3);
  });

  test("undo and redo keep the keyboard focus", async ({ page }) => {
    await page.goto("./#composer");
    await page.click('[data-pick="mondrian"]');
    await page.click('[data-pick="braun"]');
    await page.click("#btnCompUndo");
    await expect(styleInUse(page)).toHaveAttribute("data-pick", "mondrian");
    await expect(page.locator("#btnCompUndo")).toBeFocused();
    await page.click("#btnCompUndo");
    await expect(page.locator("#btnCompUndo")).toBeHidden();
    await expect(page.locator("#btnCompRedo")).toBeFocused();
    await page.click("#btnCompRedo");
    await expect(styleInUse(page)).toHaveAttribute("data-pick", "mondrian");
  });
});

test.describe("boxes and lines are changed on the picture", () => {
  const box = (page: Page, id: string) => page.locator(`#composerStage [data-node="${id}"]`);
  const kept = async (page: Page) => JSON.parse(await stored(page, "dsg_my_diagram_v1"));

  test("a next step follows a box, a second one makes a branch, and a line takes a step in between", async ({ page }) => {
    await page.goto("./#composer");
    await source(page).fill("下單 -> 包裝 -> 出貨");
    await expect(boxes(page)).toHaveCount(3);
    await box(page, "包裝").click();
    await expect(page.locator("#boxEdit button:visible")).toHaveText(["標成重點", "＋ 下一步", "連到…", "刪除", "完成"]);
    await page.click("#btnBoxNext");
    await page.keyboard.type("貼標");
    await page.keyboard.press("Enter");
    await expect(source(page)).toHaveValue("下單 -> 包裝 -> 出貨\n包裝 -> 貼標");
    await box(page, "包裝").click();
    await page.click("#btnBoxNext");
    await page.keyboard.type("補貨");
    await page.keyboard.press("Enter");
    await expect(source(page)).toHaveValue("下單 -> 包裝 -> 出貨\n包裝 -> 貼標\n包裝 -> 補貨");

    await page.locator('#composerStage path[data-edge="0"]').dispatchEvent("click", { detail: 0 });
    await expect(page.locator("#lineTitle")).toHaveText("「下單」到「包裝」的線");
    await page.click("#btnLineStep");
    await expect(page.locator("#lineEdit")).toBeHidden();
    await expect(page.locator("#boxName")).toBeFocused();
    await page.keyboard.type("付款");
    await page.keyboard.press("Enter");
    await expect(source(page)).toHaveValue("下單 -> 付款 -> 包裝 -> 出貨\n包裝 -> 貼標\n包裝 -> 補貨");
    await page.click("#btnCompUndo");
    await expect(source(page)).toHaveValue("下單 -> 包裝 -> 出貨\n包裝 -> 貼標\n包裝 -> 補貨");

    await source(page).fill("有貨？ -> 出貨：有\n有貨？ -> 通知：沒有");
    await expect(boxes(page)).toHaveCount(3);
    await box(page, "有貨？").click();
    await page.click("#btnBoxNext");
    await page.keyboard.type("補貨");
    await expect(page.locator("#boxEdit input:visible")).toHaveCount(1);
    await page.keyboard.press("Enter");
    await expect(source(page)).toHaveValue("有貨？ -> 出貨：有\n有貨？ -> 通知：沒有\n有貨？ -> 補貨");
    await expect(page.locator("#boxEdit")).toBeHidden();
    await page.locator('#composerStage path[data-edge="2"]').dispatchEvent("click", { detail: 0 });
    await expect(page.locator("#lineTitle")).toHaveText("「有貨？」到「補貨」的線");
    await page.fill("#lineWords", "晚點");
    await page.keyboard.press("Enter");
    await expect(source(page)).toHaveValue("有貨？ -> 出貨：有\n有貨？ -> 通知：沒有\n有貨？ -> 補貨：晚點");
  });

  test("the name of another box is only taken when Done says so, and then the two are one", async ({ page }) => {
    await page.goto("./#composer");
    await source(page).fill("一 -> 二\n二 -> 三");
    await expect(boxes(page)).toHaveCount(3);
    await box(page, "三").click();
    await page.keyboard.type("二");
    await expect(page.locator("#boxNote")).toHaveText("已經有「二」。按「完成」會把兩個節點併成一個。");
    await expect(boxes(page)).toHaveCount(3);
    await expect(source(page)).toHaveValue("一 -> 二\n二 -> 三");
    await page.keyboard.type("號");
    await expect(page.locator("#boxNote")).toBeEmpty();
    await expect(source(page)).toHaveValue("一 -> 二\n二 -> 二號");
    await page.fill("#boxName", "二");
    await page.click("#boxEdit .btn-accent");
    await expect(source(page)).toHaveValue("一 -> 二\n二 -> 二");
    await expect(boxes(page)).toHaveCount(2);
  });

  test("Enter after a highlight closes the box and keeps the highlight", async ({ page }) => {
    await page.goto("./#composer");
    await source(page).fill("一 -> 二\n二 -> 三");
    await box(page, "二").click();
    await page.click("#btnBoxFocus");
    await expect(page.locator("#boxName")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("#boxEdit")).toBeHidden();
    await expect.poll(async () => (await kept(page)).focus).toBe("二");
  });

  test("a box is deleted and its neighbours joined, by button or by key", async ({ page }) => {
    await page.goto("./#composer");
    await source(page).fill("1. 收件\n2. 審核\n3. 歸檔\n4. 結案");
    await expect(boxes(page)).toHaveCount(4);
    await box(page, "審核").click();
    await page.click("#btnBoxDelete");
    await expect(source(page)).toHaveValue("1. 收件\n2. 歸檔\n3. 結案");
    await expect(page.locator("#boxEdit")).toBeHidden();
    await box(page, "歸檔").focus();
    await page.keyboard.press("Delete");
    await expect(source(page)).toHaveValue("1. 收件\n2. 結案");
    await source(page).fill("有貨？ -> 出貨：有\n有貨？ -> 通知：沒有\n下單 -> 有貨？");
    await box(page, "有貨？").focus();
    await page.keyboard.press("Delete");
    await expect(page.locator("#boxNote")).toContainText("這個節點要在文字裡刪。");
    await page.click("#boxNote button");
    await expect(source(page)).toBeFocused();
  });

  test("a line has its words changed or is taken away", async ({ page }) => {
    await page.goto("./#composer");
    await source(page).fill("有貨？ -> 出貨：有\n有貨？ -> 通知：沒有");
    await expect(boxes(page)).toHaveCount(3);
    await page.locator("#composerStage text[data-edge]").filter({ hasText: "有" }).first().click();
    await expect(page.locator("#lineTitle")).toHaveText("「有貨？」到「出貨」的線");
    await expect(page.locator("#lineWords")).toBeFocused();
    await expect(page.locator("#lineEdit button:visible")).toHaveText(["刪除這條線", "＋ 中間加一步", "完成"]);
    await page.fill("#lineWords", "有，現貨");
    await page.keyboard.press("Enter");
    await expect(source(page)).toHaveValue("有貨？ -> 出貨：有，現貨\n有貨？ -> 通知：沒有");
    await page.locator("#composerStage text[data-edge]").filter({ hasText: "沒有" }).click();
    await page.click("#btnLineDelete");
    await expect(source(page)).toHaveValue("有貨？ -> 出貨：有，現貨\n通知");
  });

  test("Connect to is pressed, then the box or zone to connect to is clicked", async ({ page }) => {
    await page.goto("./#composer");
    await source(page).fill("flowchart LR\nsubgraph wh [倉庫]\n  b[包裝] --> c[出貨]\nend\na[下單] --> d[付款]");
    await expect(boxes(page)).toHaveCount(4);
    const before = await source(page).inputValue();
    await box(page, "d").click();
    await page.click("#btnBoxLink");
    await expect(page.locator("#boxEdit")).toBeHidden();
    await expect(page.locator("#previewHint")).toHaveText("點要連到的節點或分區；點空白處取消。");
    await expect(box(page, "d")).toHaveClass(/is-edited/);
    await page.keyboard.press("Escape");
    await expect(page.locator("#previewHint")).toHaveText("點節點可以改字、加下一步或連到別處；點線可以改字或在中間加一步。用滑鼠拖曳節點，或按 Shift＋方向鍵，可以移動它。");
    await expect(box(page, "d")).toBeFocused();
    await expect(source(page)).toHaveValue(before);

    await box(page, "d").click();
    await page.click("#btnBoxLink");
    await box(page, "a").click();
    await expect(source(page)).toHaveValue(`${before}\n  d --> a`);
    await expect(page.locator("#boxEdit")).toBeHidden();
    await expect(page.locator("#lineEdit")).toBeHidden();

    await box(page, "d").click();
    await page.click("#btnBoxLink");
    const zone = await page.locator('#composerStage [data-zone="wh"]').boundingBox();
    await page.mouse.click(zone!.x + 6, zone!.y + zone!.height - 6);
    await expect(source(page)).toHaveValue(`${before}\n  d --> a\n  d --> wh`);
    await expect(page.locator("#advanced")).not.toHaveAttribute("open");
    await page.click("#btnCompUndo");
    await expect(source(page)).toHaveValue(`${before}\n  d --> a`);

    await box(page, "c").click();
    await page.click("#btnBoxLink");
    await box(page, "b").focus();
    await page.keyboard.press("Enter");
    await expect(source(page)).toHaveValue(`${before}\n  d --> a\n  c --> b`);
  });

  test("undo and redo take back what was done on the picture, one box at a time", async ({ page }) => {
    await page.goto("./#composer");
    await source(page).fill("一 -> 二 -> 三");
    await expect(boxes(page)).toHaveCount(3);
    await box(page, "三").click();
    await page.click("#btnBoxNext");
    await page.keyboard.type("四");
    await page.click("#btnBoxFocus");
    await page.keyboard.press("Enter");
    await expect(source(page)).toHaveValue("一 -> 二 -> 三\n三 -> 四");
    await box(page, "二").click();
    await page.click("#btnBoxDelete");
    await expect(source(page)).toHaveValue("一 -> 三\n三 -> 四");
    await page.click('[data-pick="braun"]');
    await page.click("#btnCompUndo");
    await expect(styleInUse(page)).not.toHaveAttribute("data-pick", "braun");
    await expect(source(page)).toHaveValue("一 -> 三\n三 -> 四");
    await page.keyboard.press("ControlOrMeta+z");
    await expect(source(page)).toHaveValue("一 -> 二 -> 三\n三 -> 四");
    await expect.poll(async () => (await kept(page)).focus).toBe("四");
    await page.keyboard.press("ControlOrMeta+z");
    await expect(source(page)).toHaveValue("一 -> 二 -> 三");
    await expect.poll(async () => (await kept(page)).focus).toBeUndefined();
    await page.keyboard.press("ControlOrMeta+Shift+z");
    await expect(source(page)).toHaveValue("一 -> 二 -> 三\n三 -> 四");
  });

  test("a box is dragged or nudged to a place of its own, which stays through an edit, a reload and a link, until it is put back", async ({ page }) => {
    await page.goto("./#composer");
    await source(page).fill("一 -> 二 -> 三");
    await expect(boxes(page)).toHaveCount(3);
    const moves = async () => (await kept(page)).layout?.nodes;
    const at = async (id: string) => (await box(page, id).boundingBox())!;
    const [one, two] = [await at("一"), await at("二")];
    await page.mouse.move(two.x + two.width / 2, two.y + two.height / 2);
    await page.mouse.down();
    for (let k = 1; k <= 6; k++) await page.mouse.move(two.x + two.width / 2 + 2, two.y + two.height / 2 + k * 30);
    await page.mouse.up();
    await expect(page.locator("#boxEdit")).toBeHidden();
    await expect.poll(async () => (await moves())?.["二"]?.[0]).toBe(0);
    const [, dy] = (await moves())["二"];
    expect(dy).toBeGreaterThan(100);
    expect((await kept(page)).layout.dir).toBe("LR");
    expect((await at("二")).y - (await at("一")).y).toBeGreaterThan(two.y - one.y + 60);
    await expect(page.locator("#btnMineTidy")).toBeVisible();

    await page.keyboard.press("ControlOrMeta+z");
    await expect.poll(moves).toBeUndefined();
    await expect(page.locator("#btnMineTidy")).toBeHidden();
    await page.keyboard.press("ControlOrMeta+Shift+z");
    await expect.poll(async () => (await moves())?.["二"]).toEqual([0, dy]);

    await box(page, "三").focus();
    await page.keyboard.press("Shift+ArrowUp");
    await page.keyboard.press("Shift+ArrowUp");
    await expect.poll(async () => (await moves())?.["三"]).toEqual([0, -16]);
    await expect(box(page, "三")).toBeFocused();
    await page.keyboard.press("ControlOrMeta+z");
    await expect.poll(async () => (await moves())?.["三"]).toBeUndefined();
    await page.keyboard.press("ControlOrMeta+Shift+z");
    await box(page, "二").click();
    await expect(page.locator("#boxEdit button:visible")).toHaveText(["標成重點", "＋ 下一步", "連到…", "放回原位", "刪除", "完成"]);
    await page.click("#btnBoxPlace");
    await expect.poll(moves).toEqual({ 三: [0, -16] });
    await expect(page.locator("#btnBoxPlace")).toBeHidden();
    await page.keyboard.press("Escape");
    await expect.poll(moves).toEqual({ 二: [0, dy], 三: [0, -16] });

    await source(page).fill("一 -> 二 -> 三\n三 -> 四");
    await expect(boxes(page)).toHaveCount(4);
    await expect.poll(moves).toEqual({ 二: [0, dy], 三: [0, -16] });
    await source(page).fill("一 -> 第二步 -> 三\n三 -> 四");
    await expect.poll(moves).toEqual({ 第二步: [0, dy], 三: [0, -16] });
    const drawn = await markup(page);
    await page.reload();
    await expect.poll(() => markup(page)).toBe(drawn);
    await page.evaluate(() => { navigator.share = undefined as never; navigator.clipboard.writeText = async (text) => { document.title = text; }; });
    await page.click("#btnCompShare");
    await expect(page).toHaveTitle(/#r\//);
    const [address = ""] = (await page.title()).match(/#r\/\S+/) ?? [];
    await page.evaluate(() => localStorage.clear());
    await page.goto(`./${address}`);
    await page.reload();
    await expect.poll(() => markup(page)).toBe(drawn);

    await page.click("#btnMineTidy");
    await expect.poll(moves).toBeUndefined();
    await page.click("#btnMineFlip");
    await expect(page.locator("#btnMineTidy")).toBeHidden();
  });

  test("a drag can be called off with Escape, and a sequence diagram is not dragged", async ({ page }) => {
    await page.goto("./#composer");
    await source(page).fill("一 -> 二 -> 三");
    await expect(boxes(page)).toHaveCount(3);
    const drawn = await markup(page);
    const two = (await box(page, "二").boundingBox())!;
    await page.mouse.move(two.x + 10, two.y + 10);
    await page.mouse.down();
    await page.mouse.move(two.x + 90, two.y + 70, { steps: 4 });
    await expect(page.locator("#composerStage")).toHaveClass(/is-dragging/);
    await page.keyboard.press("Escape");
    await page.mouse.up();
    await expect.poll(() => markup(page)).toBe(drawn);
    expect((await kept(page)).layout).toBeUndefined();
    await expect(page.locator("#boxEdit")).toBeHidden();

    await source(page).fill("sequenceDiagram\nA->>B: 問\nB-->>A: 答");
    await expect(boxes(page).first()).toBeVisible();
    const before = await markup(page);
    const first = (await boxes(page).first().boundingBox())!;
    await page.mouse.move(first.x + 10, first.y + 10);
    await page.mouse.down();
    await page.mouse.move(first.x + 90, first.y + 70, { steps: 4 });
    await page.mouse.up();
    expect(await markup(page)).toBe(before);
    expect((await kept(page)).layout).toBeUndefined();
  });
});

test.describe("taking the picture along", () => {
  test("SVG files are clean, named after the diagram and safe to combine in one page", async ({ page }) => {
    await page.goto("./#composer/mine/swiss");
    const save = () => downloadedBy(page, () => fromMenu(page, "#btnCompSvg"));
    await source(page).fill("flowchart LR\nA[甲]-->B[乙]");
    await title(page).fill("我的圖");
    await expect(picture(page)).toContainText("乙");
    const first = await save();
    expect(first.name).toBe("我的圖.svg");
    expect(first.text).not.toMatch(/data-node|data-layer/);
    await expect(page.locator("#moreMenu")).toHaveJSProperty("open", false);

    await title(page).fill("");
    await source(page).fill("flowchart LR\nA[新一]-->C[新二]");
    await expect(picture(page)).toContainText("新二");
    const second = await save();
    expect(second.name).toBe("新一.svg");
    expect((await save()).text).toBe(second.text);
    const ids = (svg) => [...svg.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
    expect(ids(first.text).length).toBeGreaterThan(0);
    expect(ids(first.text).filter((id) => ids(second.text).includes(id))).toEqual([]);
  });

  test("the picture can be copied", async ({ page }) => {
    await page.goto("./#composer");
    await page.click("#btnCompCopyImage");
    await expect(page.locator("#toast")).toContainText("已複製圖片");
    expect(await page.evaluate(async () => (await navigator.clipboard.read())[0].types)).toContain("image/png");
  });

  test("a big picture opens whole, and a click reads that spot", async ({ page }) => {
    const groups = Array.from({ length: 8 }, (_, g) => `subgraph g${g}[群組 ${g}]\n${Array.from({ length: 8 }, (_, i) => `n${g}_${i}[服務 ${g}-${i}]`).join("\n")}\nn${g}_0-->n${g}_1-->n${g}_2-->n${g}_3\nn${g}_4-->n${g}_5-->n${g}_6-->n${g}_7\nend`);
    const links = Array.from({ length: 7 }, (_, g) => `n${g}_3-->n${g + 1}_0`);
    await open(page, "./#composer");
    await source(page).fill(["flowchart LR", ...groups, ...links].join("\n"));
    await expect(boxes(page)).toHaveCount(64);
    await page.click("#btnZoom");
    const zoomed = page.locator("#zoomBody [data-node]");
    const inside = () => page.evaluate(() => {
      const b = document.querySelector("#zoomBody").getBoundingClientRect();
      return [...document.querySelectorAll("#zoomBody [data-node]")].map((n) => n.getBoundingClientRect())
        .filter((r) => r.left >= b.left && r.right <= b.right && r.top >= b.top && r.bottom <= b.bottom).length;
    });
    await expect.poll(inside).toBe(64);
    const at = await zoomed.nth(40).boundingBox();
    await page.mouse.click(at.x + at.width / 2, at.y + at.height / 2);
    await expect(page.locator("#zoomLevel")).toHaveText("100%");
    await expect(zoomed.nth(40)).toBeInViewport({ ratio: 1 });
    await page.keyboard.down("Control");
    await page.mouse.wheel(0, 200);
    await page.keyboard.up("Control");
    await expect(page.locator("#zoomLevel")).not.toHaveText("100%");
    await page.keyboard.press("Escape");
    await expect(page.locator("#zoomDialog")).toBeHidden();
  });
});
