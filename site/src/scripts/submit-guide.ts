import type { Lang } from "../addresses";
import { say } from "../interface";
import { SUBMIT_GUIDE, fill } from "../texts";

export function submitGuide(lang: Lang) {
  const { heading, steps, accepted, account, signUp } = SUBMIT_GUIDE[lang];
  const label = (zh: string) => say(lang, zh);
  const [change, send] = steps;
  return `<h2 id="submitGuideHeading">${heading}</h2>
<ol>
<li>${change}</li>
<li>${fill(send, label("更多"), label("投稿到圖鑑"))}</li>
</ol>
<p>${accepted}</p>
<p>${fill(account, `<a class="as-text" href="https://github.com/signup" target="_blank" rel="noopener">${signUp}</a>`)}</p>
<div class="form-actions">
<button class="btn" autofocus>${label("關閉")}</button>
<button type="button" class="btn btn-primary" data-start-composer>${label("開始做一套")}</button>
</div>`;
}
