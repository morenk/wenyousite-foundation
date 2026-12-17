import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const args = process.argv.slice(2).filter((argument) => argument !== "--");
assert.equal(args.length, 1, "用法：pnpm check:thread-export-source -- <Backend仓库路径>");
const [repository] = args;
const fixtureRoot = new URL("../tests/fixtures/thread-export/", import.meta.url);
const source = JSON.parse(readFileSync(new URL("source.json", fixtureRoot), "utf8"));
const git = (arguments_) => execFileSync("git", ["-C", repository, ...arguments_], { maxBuffer: 8 * 1024 * 1024 });
const committedFile = (commit, path) => git(["show", `${commit}:${path}`]);
const verifyDigest = (bytes, expected, label) => {
  assert.equal(bytes.length, expected.bytes, `${label} 字节数不符`);
  assert.equal(createHash("sha256").update(bytes).digest("hex"), expected.sha256, `${label} SHA-256 不符`);
};

git(["merge-base", "--is-ancestor", source.contractCommit, source.initialImplementation]);
git(["merge-base", "--is-ancestor", source.initialImplementation, source.commit]);
for (const [name, entry] of Object.entries(source.files)) {
  const upstream = committedFile(source.commit, entry.sourcePath);
  verifyDigest(upstream, entry, entry.sourcePath);
  assert.deepEqual(readFileSync(new URL(name, fixtureRoot)), upstream, `${name} 不是生产者原字节镜像`);
}
for (const [name, entry] of Object.entries(source.projections)) {
  const upstream = committedFile(source.commit, entry.sourcePath);
  verifyDigest(upstream, { bytes: entry.sourceBytes, sha256: entry.sourceSha256 }, entry.sourcePath);
  const document = JSON.parse(upstream);
  assert.equal(document.info.version, source.apiVersion);
  const projection = Object.fromEntries(entry.pointers.map((pointer) => [pointer, pointer.slice(1).split("/").reduce((value, part) => {
    const key = part.replaceAll("~1", "/").replaceAll("~0", "~");
    assert.ok(value !== null && typeof value === "object" && Object.hasOwn(value, key), `无效源指针：${pointer}`);
    return value[key];
  }, document)]));
  const expected = Buffer.from(`${JSON.stringify(projection, null, 2)}\n`);
  verifyDigest(expected, entry, name);
  assert.deepEqual(readFileSync(new URL(name, fixtureRoot)), expected, `${name} 偏离固定提交投影`);
}
for (const path of source.unchangedFromContract) {
  assert.deepEqual(committedFile(source.contractCommit, path), committedFile(source.initialImplementation, path), `${path} 已偏离初始契约提交`);
}
const original = JSON.parse(committedFile(source.initialImplementation, "contracts/openapi.json"));
const integrated = JSON.parse(committedFile(source.commit, "contracts/openapi.json"));
const endpoint = "/api/v1/threads/{id}/export";
assert.deepEqual(integrated.paths[endpoint].post, original.paths[endpoint].post);
assert.deepEqual(integrated.components.schemas.ThreadExportDto, original.components.schemas.ThreadExportDto);
const fixture = (commit) => JSON.parse(committedFile(commit, "contracts/thread-export-v1-fixtures.json"));
assert.deepEqual(fixture(source.commit), { ...fixture(source.initialImplementation), apiContractVersion: source.apiVersion });
for (const [path, entry] of Object.entries(source.references)) {
  verifyDigest(committedFile(source.commit, path), entry, path);
}
console.log(`帖子导出来源 ${source.commit} / ${source.apiVersion}：原字节镜像、OpenAPI 投影、测试引用及初始契约兼容核验通过（只读 Git，未运行导出器）。`);
