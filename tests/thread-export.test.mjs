import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const fixtureUrl = new URL("./thread-export-semantics-fixtures.json", import.meta.url);
const fixture = JSON.parse(readFileSync(fixtureUrl, "utf8"));
const specification = readFileSync(new URL(fixture.specification, fixtureUrl), "utf8");
const expectedIds = [
  "export-entry-name",
  "export-format-selection",
  "export-save-feedback",
  "export-html-offline",
  "export-html-content",
  "export-html-safe-static",
  "export-txt-transcript",
  "export-txt-literals",
  "export-resource-boundaries",
  "export-legacy-compatibility",
  "export-platform-accessibility",
];

test("帖子导出共享用例保持稳定身份，不冒充生产者协议或输出快照", () => {
  assert.equal(fixture.kind, "consumer-acceptance");
  assert.equal(fixture.specification, "../docs/thread-export.md");
  assert.deepEqual(fixture.cases.map((item) => item.id).sort(), [...expectedIds].sort());
  assert.equal(new Set(fixture.cases.map((item) => item.id)).size, fixture.cases.length);
  assert.match(fixture.description, /不是 HTTP DTO/u);
});

test("每项验收有前置条件、动作、观察结果及明确的消费者责任", () => {
  const nonempty = (value) => assert.ok(typeof value === "string" && value.trim().length > 0);
  const producerIds = new Set(expectedIds.slice(3, 10));
  for (const item of fixture.cases) {
    nonempty(item.given);
    nonempty(item.when);
    assert.ok(Array.isArray(item.then) && item.then.length > 0, item.id);
    item.then.forEach(nonempty);
    assert.deepEqual(item.owners, producerIds.has(item.id) ? ["backend", "web", "mobile"] : ["web", "mobile"], item.id);
  }
});

test("共享用例与文档验收矩阵双向关联，保留独立测试与版本门禁", () => {
  const documentedIds = [...specification.matchAll(/^\| `(export-[a-z-]+)` \|/gmu)].map((match) => match[1]);
  assert.deepEqual(documentedIds.sort(), [...expectedIds].sort());
  for (const required of ["“导出帖子”", "`HTML`、`TXT`、`Markdown`", "`BOTH`", "不需要 Foundation Tag／Release", "不执行生产者导出器", "Windows Mobile"]) {
    assert.ok(specification.includes(required), `缺少共享边界：${required}`);
  }
});
