import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";

export const vectors = JSON.parse(readFileSync(
  new URL("./experience-semantics-fixtures.json", import.meta.url), "utf8",
));

// 消费者从合成场景提取观察值。报错只给用例位置，不回显表单或账户内容。
export function checkObservations(group, report) {
  assert.ok(Object.hasOwn(vectors, group), "未知验收组");
  const cases = vectors[group];
  assert.ok(Array.isArray(report) && report.length === cases.length, `${group} 用例数量不符`);
  assert.ok(report.every((row) => row != null && typeof row.id === "string" &&
    Object.hasOwn(row, "observed") && Object.keys(row).length === 2), `${group} 结果格式不符`);
  const observations = new Map(report.map(({ id, observed }) => [id, observed]));
  assert.equal(observations.size, cases.length, `${group} 重复 ID`);
  for (const { id, expect } of cases) {
    assert.ok(observations.has(id), `${group}/${id} 缺少结果`);
    assert.ok(isDeepStrictEqual(observations.get(id), expect), `${group}/${id} 观察值不符`);
  }
}

if (import.meta.main) {
  const [, , group, path] = process.argv;
  assert.ok(group && path, "用法：node tests/experience-observations.mjs <组名> <离线观察结果.json>");
  const source = readFileSync(path, "utf8");
  let report;
  try {
    report = JSON.parse(source);
  } catch {
    assert.fail("观察结果必须是有效的 JSON");
  }
  checkObservations(group, report);
  console.log(`${group} 的 ${vectors[group].length} 个观察结果与共享样例一致`);
}
