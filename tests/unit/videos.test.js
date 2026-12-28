import assert from "node:assert/strict";
import { test } from "node:test";
import { DECORATIONS } from "../../core/draw/decorations.js";
import { isSkyline } from "../../core/draw/skyline.js";
import { planExample } from "../../core/plan.js";
import { asText, example, gallery, json } from "../content.js";

const videos = json("videos.json");
const walls = json("maker/wall.json").wallColor.map(({ hex }) => hex);
const boxes = planExample(asText(example.zh)).plan.nodes.length;

test("the videos click only what the site offers", () => {
  assert.ok(gallery.styles.includes(videos.type.style), videos.type.style);
  assert.ok(isSkyline(videos.decorate.wallTexture), videos.decorate.wallTexture);
  assert.ok(walls.includes(videos.decorate.wallColor), videos.decorate.wallColor);
  for (const { kind } of videos.decorate.decorations) assert.ok(DECORATIONS.includes(kind), kind);
});

test("the boxes the videos click are in the example in both languages", () => {
  assert.equal(planExample(asText(example.en)).plan.nodes.length, boxes);
  const clicked = [...videos.decorate.decorations, videos.edit.rename, videos.edit.next].map(({ box }) => box);
  for (const box of clicked) assert.ok(Number.isInteger(box) && box >= 0 && box < boxes, String(box));
  for (const { zh, en } of [videos.edit.rename, videos.edit.next]) assert.ok(zh && en);
});
