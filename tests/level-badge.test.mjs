import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { levelTier } from "../dist/elements.js";
import { PROGRESS_CONTROL_CONTRACT } from "../dist/controls.js";

const read = (name) => readFileSync(new URL("../" + name, import.meta.url), "utf8");
const contract = JSON.parse(read("contracts/foundation.v1.json"));
const light = contract.experiences.elements.metadata.level.tiers;
const dark = contract.themes.dark.levelTiers;
const roles = ["foreground", "surface", "border"];

test("历史等级标识、五档分界和未来等级回退保持兼容", () => {
  const expected = ["mist", "peach", "peach", "rose", "rose", "coral", "coral", "berry", "berry"];
  for (const [index, id] of expected.entries()) {
    const tier = levelTier(index + 1);
    assert.equal(tier.id, id);
    assert.deepEqual(tier, light.find((item) => item.id === id));
  }
  assert.deepEqual(levelTier(10), light.at(-1));
  for (const invalid of [0, -1, 1.5, Infinity, NaN, "6", null]) assert.equal(levelTier(invalid), undefined);
  assert.equal(PROGRESS_CONTROL_CONTRACT.levelFill, "current-level-tier");
  assert.equal(PROGRESS_CONTROL_CONTRACT.track, "muted");
});

const rgb = (hex) => hex.slice(1).match(/../gu).map((channel) => Number.parseInt(channel, 16));

const gap = (a, b) => Math.hypot(...a.map((v, i) => v - b[i]));

for (const [name, tiers] of [["light", light], ["dark", dark]]) {
  test(name + " 从 5 级升到 6 级及进入最高档时，底色变化都小于前两次升档的总变化", () => {
    const [first, , middle, sixth, last] = tiers.map((tier) => rgb(tier.surface));
    const baseline = gap(first, middle);
    assert.ok(gap(middle, sixth) < baseline, "6 级底色突变");
    assert.ok(gap(sixth, last) < baseline, "最高档底色突变");
  });

  test(name + " 等级前景、底色和描边由中性灰逐渐转粉", () => {
    for (const role of roles) {
      const colors = tiers.map((tier) => rgb(tier[role]));
      const pink = colors.map(([r, g]) => r - g);
      assert.ok(Math.abs(pink[0]) < pink[1] - pink[0], role + " 第一档过早偏红");
      for (const [i, color] of colors.entries()) {
        const message = name + " " + tiers[i].id + " " + role;
        const [, green, blue] = color;
        assert.ok(blue >= green, message + " 偏向橙色");
        if (i === 0) continue;
        assert.ok(pink[i] > pink[i - 1], message + " 未逐步转粉");
      }
    }
  });
}

test("Web 默认、显式暗色和跟随系统暗色均使用契约的三种等级色", () => {
  const css = read("web/tokens.css");
  for (const [selector, tiers] of [
    [":root", light],
    ['[data-theme="dark"]', dark],
    [':root:not([data-theme="light"]):not([data-theme="dark"])', dark],
  ]) {
    const block = css.split(selector + " {")[1].split("}")[0];
    for (const tier of tiers) {
      for (const role of roles) {
        const declaration = "--element-level-" + tier.id + "-" + role + ": " + tier[role].toLowerCase() + ";";
        assert.ok(block.includes(declaration), selector + " 缺少 " + declaration);
      }
    }
  }
});

test("Flutter 明暗两组等级常量对应同一档位的前景、底色与边框", () => {
  const dart = read("packages/flutter/lib/src/foundation_tokens.dart");
  for (const [name, tiers] of [["WenyouLevelContract", light], ["WenyouDarkLevelContract", dark]]) {
    const block = dart.split("class " + name + " {")[1].split("];")[0];
    for (const tier of tiers) {
      const row = block.split("\n").find((line) => line.includes("id: '" + tier.id + "'"));
      assert.ok(row?.includes("minimum: " + tier.minimum + ", maximum: " + tier.maximum), tier.id);
      for (const role of roles) {
        assert.ok(row.includes(role + ": Color(0xFF" + tier[role].slice(1) + ")"), name + " " + tier.id + " " + role);
      }
    }
  }
});
