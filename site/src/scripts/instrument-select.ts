const OPEN = "is-open";
const opened = new Set<() => void>();
const native = (name: "value" | "selectedIndex") => Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, name)!;

interface Entry { option: HTMLOptionElement; item: HTMLElement }

function closeOthers(keep: () => void) {
  for (const close of opened) if (close !== keep) close();
}

const SHORT = /^[a-z0-9:-]{1,8}$/i;
const subOf = (option: HTMLOptionElement, index: number, isByValue: boolean) => {
  if (!option.value) return "—";
  return isByValue ? option.value.toUpperCase() : String(index).padStart(2, "0");
};

export function enhanceSelect(select: HTMLSelectElement) {
  const holder = select.parentElement;
  if (!holder?.classList.contains("inst-select") || holder.querySelector(".inst-trigger")) return;
  const id = select.id;
  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = "inst-trigger";
  trigger.setAttribute("role", "combobox");
  trigger.setAttribute("aria-haspopup", "listbox");
  trigger.setAttribute("aria-expanded", "false");
  trigger.setAttribute("aria-controls", `${id}Menu`);
  trigger.innerHTML = `<span class="inst-code" aria-hidden="true">${holder.dataset.code ?? ""}</span><span class="inst-value"><span class="inst-now"></span><span class="inst-sizes" aria-hidden="true"></span></span><span class="inst-caret" aria-hidden="true">▾</span>`;
  const shown = trigger.querySelector<HTMLElement>(".inst-now")!;
  const sizes = trigger.querySelector<HTMLElement>(".inst-sizes")!;
  const menu = document.createElement("div");
  menu.className = "inst-menu";
  menu.id = `${id}Menu`;
  menu.setAttribute("role", "listbox");
  menu.tabIndex = -1;
  menu.hidden = true;
  select.tabIndex = -1;
  select.setAttribute("aria-hidden", "true");
  holder.append(trigger, menu);
  holder.classList.add("is-ready");

  let entries: Entry[] = [];
  let built = "";
  let lit = -1;

  const label = () => {
    const name = select.getAttribute("aria-label") ?? "";
    trigger.setAttribute("aria-label", name);
    menu.setAttribute("aria-label", name);
  };
  const shape = () => JSON.stringify([...select.querySelectorAll("option, optgroup")].map((el) => (el instanceof HTMLOptionElement ? [el.value, el.text] : el.getAttribute("label"))));
  function build() {
    const now = shape();
    if (now === built) return;
    built = now;
    entries = [];
    menu.replaceChildren();
    sizes.replaceChildren();
    const isByValue = [...select.options].every(({ value }) => !value || SHORT.test(value));
    const add = (option: HTMLOptionElement, into: HTMLElement, index: number) => {
      const item = document.createElement("div");
      item.className = "inst-option";
      item.id = `${id}Option${entries.length}`;
      item.setAttribute("role", "option");
      item.dataset.value = option.value;
      const name = document.createElement("span");
      name.className = "inst-name";
      name.textContent = option.text;
      const sub = document.createElement("span");
      sub.className = "inst-sub";
      sub.setAttribute("aria-hidden", "true");
      sub.textContent = subOf(option, index, isByValue);
      item.append(name, sub);
      into.append(item);
      entries.push({ option, item });
      const size = document.createElement("span");
      size.textContent = option.text;
      sizes.append(size);
    };
    let index = 0;
    for (const child of select.children) {
      if (child instanceof HTMLOptionElement) add(child, menu, ++index);
      else if (child instanceof HTMLOptGroupElement) {
        const group = document.createElement("div");
        group.className = "inst-group";
        group.setAttribute("role", "group");
        const head = document.createElement("div");
        head.className = "inst-group-name";
        head.id = `${id}Group${menu.children.length}`;
        head.textContent = child.label;
        group.setAttribute("aria-labelledby", head.id);
        group.append(head);
        let inGroup = 1;
        for (const option of child.querySelectorAll("option")) add(option, group, inGroup++);
        menu.append(group);
      }
    }
  }
  function sync() {
    build();
    const chosen = select.selectedOptions[0];
    shown.textContent = chosen?.text ?? "";
    for (const { option, item } of entries) item.setAttribute("aria-selected", String(option === chosen));
    holder!.hidden = select.hidden;
  }
  function light(index: number) {
    lit = Math.max(0, Math.min(entries.length - 1, index));
    entries.forEach(({ item }, i) => item.classList.toggle("is-lit", i === lit));
    const item = entries[lit]?.item;
    if (!item) return;
    trigger.setAttribute("aria-activedescendant", item.id);
    item.scrollIntoView({ block: "nearest" });
  }
  function place() {
    menu.style.removeProperty("--shift");
    holder!.classList.remove("opens-up", "opens-left");
    const box = holder!.getBoundingClientRect();
    const { offsetWidth: width, offsetHeight: height } = menu;
    if (box.left + width > innerWidth - 8) holder!.classList.add("opens-left");
    const left = holder!.classList.contains("opens-left") ? box.right - width : box.left;
    if (left < 8) menu.style.setProperty("--shift", `${8 - left}px`);
    const below = innerHeight - box.bottom;
    if (below < Math.min(height, 240) + 8 && box.top > below) holder!.classList.add("opens-up");
  }
  function open() {
    if (!menu.hidden) return;
    closeOthers(close);
    sync();
    menu.hidden = false;
    holder!.classList.add(OPEN);
    trigger.setAttribute("aria-expanded", "true");
    opened.add(close);
    place();
    light(entries.findIndex(({ option }) => option.selected));
  }
  function close() {
    if (menu.hidden) return;
    menu.hidden = true;
    holder!.classList.remove(OPEN);
    trigger.setAttribute("aria-expanded", "false");
    trigger.removeAttribute("aria-activedescendant");
    opened.delete(close);
  }
  function choose(index: number) {
    const entry = entries[index];
    close();
    trigger.focus({ preventScroll: true });
    if (!entry || entry.option.selected) return;
    native("value").set!.call(select, entry.option.value);
    sync();
    select.dispatchEvent(new Event("input", { bubbles: true }));
    select.dispatchEvent(new Event("change", { bubbles: true }));
  }

  for (const name of ["value", "selectedIndex"] as const) {
    const { get, set } = native(name);
    Object.defineProperty(select, name, {
      configurable: true,
      get() { return get!.call(this); },
      set(next) { set!.call(this, next); sync(); },
    });
  }

  trigger.addEventListener("click", () => (menu.hidden ? open() : close()));
  trigger.addEventListener("keydown", (e) => {
    const isOpen = !menu.hidden;
    const step = { ArrowDown: 1, ArrowUp: -1, PageDown: 5, PageUp: -5 }[e.key];
    if (step !== undefined) {
      e.preventDefault();
      if (!isOpen) open();
      else light(lit + step);
    } else if (e.key === "Home" || e.key === "End") {
      if (!isOpen) return;
      e.preventDefault();
      light(e.key === "Home" ? 0 : entries.length - 1);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (isOpen) choose(lit);
      else open();
    } else if (e.key === "Escape" && isOpen) {
      e.preventDefault();
      e.stopPropagation();
      close();
    } else if (e.key === "Tab") close();
    else if (isOpen && e.key.length === 1 && !e.metaKey && !e.ctrlKey) {
      const key = e.key.toLowerCase();
      const from = lit + 1;
      const found = [...entries.slice(from), ...entries.slice(0, from)].find(({ option }) => option.text.trim().toLowerCase().startsWith(key));
      if (found) light(entries.indexOf(found));
    }
  });
  menu.addEventListener("pointermove", (e) => {
    const item = e.target instanceof Element ? e.target.closest<HTMLElement>(".inst-option") : null;
    if (item) light(entries.findIndex((entry) => entry.item === item));
  });
  menu.addEventListener("mousedown", (e) => e.preventDefault());
  menu.addEventListener("click", (e) => {
    const item = e.target instanceof Element ? e.target.closest<HTMLElement>(".inst-option") : null;
    if (item) choose(entries.findIndex((entry) => entry.item === item));
  });
  document.addEventListener("pointerdown", (e) => {
    if (!menu.hidden && !(e.target instanceof Node && holder.contains(e.target))) close();
  });
  addEventListener("resize", close);
  select.addEventListener("change", sync);
  new MutationObserver(() => { label(); sync(); }).observe(select, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["aria-label", "label", "hidden"] });
  label();
  sync();
}

export function startInstrumentSelects(root: ParentNode = document) {
  for (const select of root.querySelectorAll<HTMLSelectElement>(".inst-select > select")) enhanceSelect(select);
}
