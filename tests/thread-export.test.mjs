import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";

const fixtureUrl = new URL("./thread-export-semantics-fixtures.json", import.meta.url);
const fixture = JSON.parse(readFileSync(fixtureUrl, "utf8"));
const specification = readFileSync(new URL(fixture.specification, fixtureUrl), "utf8");
const sourceUrl = new URL(fixture.source, fixtureUrl);
const source = JSON.parse(readFileSync(sourceUrl, "utf8"));
const readMirror = (name) => readFileSync(new URL(name, sourceUrl));
const producer = JSON.parse(readMirror("thread-export-v1-fixtures.json"));
const projection = JSON.parse(readMirror("openapi-projection.json"));
const operationPointer = "/paths/~1api~1v1~1threads~1{id}~1export/post";
const dtoPointer = "/components/schemas/ThreadExportDto";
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
  "export-media-limit-retry",
  "export-identity-sources",
];

function assertIntegrity(bytes, entry) {
  assert.equal(bytes.length, entry.bytes);
  assert.equal(createHash("sha256").update(bytes).digest("hex"), entry.sha256);
}

function atPointer(document, pointer) {
  assert.match(pointer, /^\/(?:[^~/]|~[01])+(?:\/(?:[^~/]|~[01])+)*$/u);
  return pointer.slice(1).split("/").reduce((value, part) => {
    const key = part.replaceAll("~1", "/").replaceAll("~0", "~");
    assert.ok(value !== null && typeof value === "object" && Object.hasOwn(value, key), `无效指针：${pointer}`);
    return value[key];
  }, document);
}

function assertProtocol(document) {
  const operation = document[operationPointer];
  const dto = document[dtoPointer];
  assert.equal(document["/info/version"], producer.apiContractVersion);
  assert.equal(operation.operationId, "threadsExport");
  assert.equal(operation["x-auth-mode"], "authenticated");
  assert.deepEqual(operation.security, [{ bearer: [] }]);
  assert.equal(operation.requestBody.content["application/json"].schema.$ref, `#${dtoPointer}`);
  assert.deepEqual(operation.responses["200"].content, {
    [producer.contentType]: { schema: { type: "string", format: "binary" } },
  });
  assert.deepEqual(dto.properties.format.enum, producer.formats.map((entry) => entry.format));
  assert.equal(dto.properties.format.default, producer.serverDefault);
  const defaults = {
    includeAuthors: true,
    includeTimestamps: true,
    includeFloorNumbers: true,
    includeReplyTargets: true,
    includeSourceLinks: false,
    includeMedia: true,
  };
  assert.deepEqual(Object.keys(dto.properties).sort(), ["format", ...Object.keys(defaults)].sort());
  for (const [name, expected] of Object.entries(defaults)) {
    assert.equal(dto.properties[name].type, "boolean", name);
    assert.equal(dto.properties[name].default, expected, name);
  }
  for (const status of ["400", "401", "403", "404", "413", "429", "default"]) {
    assert.equal(operation.responses[status].content["application/json"].schema.$ref, "#/components/schemas/ApiErrorEnvelope");
  }
  assert.equal(operation.responses["429"].headers["Retry-After"].$ref, "#/components/headers/RetryAfter");
  const headers = operation.parameters.filter((entry) => entry.in === "header");
  assert.deepEqual(Object.fromEntries(headers.map((entry) => [entry.name, entry.schema.enum])), {
    "X-Markdown-Contract-Version": [6],
    "X-Text-Color-Version": [1],
    "X-Text-Font-Version": [1, 2],
  });
  const walk = (value) => {
    if (value === null || typeof value !== "object") return;
    if (Object.hasOwn(value, "$ref")) {
      assert.ok(value.$ref.startsWith("#/"));
      assert.ok(Object.hasOwn(document, value.$ref.slice(1)), `未镜像的引用：${value.$ref}`);
    }
    Object.values(value).forEach(walk);
  };
  Object.values(document).forEach(walk);
  for (const security of operation.security) {
    for (const name of Object.keys(security)) assert.ok(document[`/components/securitySchemes/${name}`]);
  }
}

test("帖子导出共享用例保持稳定身份，不冒充生产者协议或输出快照", () => {
  assert.equal(fixture.kind, "consumer-acceptance");
  assert.equal(fixture.specification, "../docs/thread-export.md");
  assert.deepEqual(fixture.cases.map((item) => item.id).sort(), [...expectedIds].sort());
  assert.equal(new Set(fixture.cases.map((item) => item.id)).size, fixture.cases.length);
  assert.match(fixture.description, /不是 HTTP DTO/u);
});

test("每项验收有前置条件、动作、观察结果及明确的消费者责任", () => {
  const nonempty = (value) => assert.ok(typeof value === "string" && value.trim().length > 0);
  const producerIds = new Set([
    "export-html-offline", "export-html-content", "export-html-safe-static",
    "export-txt-transcript", "export-txt-literals", "export-resource-boundaries",
    "export-legacy-compatibility", "export-media-limit-retry", "export-identity-sources",
  ]);
  for (const item of fixture.cases) {
    nonempty(item.given);
    nonempty(item.when);
    assert.ok(Array.isArray(item.then) && item.then.length > 0, item.id);
    item.then.forEach(nonempty);
    assert.deepEqual(item.owners, producerIds.has(item.id) ? ["backend", "web", "mobile"] : ["web", "mobile"], item.id);
  }
});

test("生产者镜像固定完整实现与初始契约，不手改已提交来源", () => {
  assert.equal(fixture.source, "./fixtures/thread-export/source.json");
  assert.equal(source.repository, "morenk/wenyousite-backend");
  assert.equal(source.commit, "fe8bab7a7d64c661136ad87ada41c0c3d14ead50");
  assert.equal(source.initialImplementation, "74385a5dfbf79c25308f1d3ab027ad25bd5d0785");
  assert.equal(source.contractCommit, "56c1ecb0edb4e03f419b073f2eb7e4eb6c8af6a8");
  assert.equal(source.apiVersion, "5.46.0-dev.20261217.1");
  assert.equal(producer.apiContractVersion, source.apiVersion);
  assert.deepEqual(source.unchangedFromContract, ["contracts/openapi.json", "contracts/thread-export-v1-fixtures.json"]);
  assert.deepEqual(Object.keys(source.files).sort(), ["thread-export-v1-fixtures.json", "thread-export.md"]);
  assert.equal(source.files["thread-export-v1-fixtures.json"].sourcePath, "contracts/thread-export-v1-fixtures.json");
  assert.equal(source.files["thread-export.md"].sourcePath, "docs/thread-export.md");
  for (const [name, entry] of Object.entries({ ...source.files, ...source.projections })) {
    assertIntegrity(readMirror(name), entry);
  }
  for (const value of [source.commit, source.contractCommit, source.apiVersion]) assert.ok(specification.includes(value));
  assert.match(readMirror("thread-export.md").toString("utf8"), /解除契约首个提交的 503 占位/u);
});

test("OpenAPI 投影有完整指针来源和引用闭包，不变为第二套 Schema", () => {
  assert.deepEqual(Object.keys(source.projections), ["openapi-projection.json"]);
  const entry = source.projections["openapi-projection.json"];
  assert.equal(entry.sourcePath, "contracts/openapi.json");
  assert.ok(Number.isInteger(entry.sourceBytes) && entry.sourceBytes > entry.bytes);
  assert.match(entry.sourceSha256, /^[a-f0-9]{64}$/u);
  assert.equal(entry.format, "json-pointer-map-utf8-2space-lf");
  assert.deepEqual(Object.keys(projection), entry.pointers);
  assert.equal(new Set(entry.pointers).size, entry.pointers.length);
  assert.equal(readMirror("openapi-projection.json").toString("utf8"), `${JSON.stringify(projection, null, 2)}\n`);
  assertProtocol(projection);
});

test("格式与缺省对照生产者，BOTH 不含 HTML，所有格式均为 ZIP", () => {
  assert.equal(producer.version, 1);
  assert.equal(producer.entryLabel, "导出帖子");
  assert.equal(producer.clientDefault, "HTML");
  assert.equal(producer.serverDefault, "BOTH");
  assert.equal(producer.contentType, "application/zip");
  assert.deepEqual(producer.formats, [
    { format: "HTML", extensions: ["html"], selectable: true },
    { format: "TXT", extensions: ["txt"], selectable: true },
    { format: "MARKDOWN", extensions: ["md"], selectable: true },
    { format: "BOTH", extensions: ["md", "txt"], selectable: false },
  ]);
});

test("重试矩阵仅允许图片超限，显式登记源枚举未收录通用 413 的差异", () => {
  assert.deepEqual(producer.retryCases, [
    { status: 413, code: 41301, retryWithoutMedia: true },
    { status: 413, code: 413, retryWithoutMedia: false },
    { status: 413, code: 40000, retryWithoutMedia: false },
    { status: 429, code: 42900, retryWithoutMedia: false },
  ]);
  const errors = projection["/components/schemas/BusinessErrorCode"];
  assert.equal(errors["x-enum-varnames"][errors.enum.indexOf(41301)], "THREAD_EXPORT_MEDIA_LIMIT");
  assert.ok(!errors.enum.includes(413));
  assert.ok(specification.includes("BusinessErrorCode") && specification.includes("枚举未收录 `413`"));
  assert.match(projection[operationPointer].responses["413"].description, /code 413.*code 41301/u);
});

test("共享用例关联真实夹具指针与精确测试引用，不虚构正文快照", () => {
  const knownPaths = new Set([...Object.values(source.files).map((entry) => entry.sourcePath), ...Object.keys(source.references)]);
  const referenced = new Set();
  const fixturePointers = new Set();
  for (const item of fixture.cases) {
    const pointers = item.producerFixturePointers ?? [];
    const paths = item.producerReferencePaths ?? [];
    if (item.id !== "export-platform-accessibility") assert.ok(pointers.length + paths.length > 0, item.id);
    for (const pointer of pointers) {
      atPointer(producer, pointer);
      fixturePointers.add(pointer);
    }
    for (const path of paths) {
      assert.ok(knownPaths.has(path), `${item.id} 引用了未记录的来源：${path}`);
      referenced.add(path);
    }
  }
  assert.deepEqual([...fixturePointers].sort(), ["/clientDefault", "/contentType", "/entryLabel", "/formats", "/retryCases", "/serverDefault"]);
  for (const [path, entry] of Object.entries(source.references)) {
    assert.ok(referenced.has(path), `未关联的测试引用：${path}`);
    assert.ok(Number.isInteger(entry.bytes) && entry.bytes > 0);
    assert.match(entry.sha256, /^[a-f0-9]{64}$/u);
  }
  assert.ok(specification.includes("不含 HTML／TXT 正文输入输出快照"));
});

test("摘要、协议默认、ZIP、旧字段、认证和引用漂移能被检查拒绝", () => {
  const original = readMirror("thread-export-v1-fixtures.json");
  const changed = Buffer.from(original);
  changed[0] ^= 1;
  assert.throws(() => assertIntegrity(changed, source.files["thread-export-v1-fixtures.json"]));
  assert.throws(() => assertIntegrity(original.subarray(1), source.files["thread-export-v1-fixtures.json"]));
  assert.throws(() => atPointer(producer, "/missing"));
  for (const mutate of [
    (document) => { document[dtoPointer].properties.format.default = "HTML"; },
    (document) => { document[dtoPointer].properties.format.enum.shift(); },
    (document) => { delete document[dtoPointer].properties.includeSourceLinks; },
    (document) => { document[dtoPointer].properties.includeMedia.default = false; },
    (document) => { document[operationPointer].responses["200"].content = { "text/html": {} }; },
    (document) => { document[operationPointer].security = []; },
    (document) => { delete document["/components/schemas/ApiErrorEnvelope"]; },
    (document) => { delete document["/components/headers/RetryAfter"]; },
    (document) => { document[operationPointer].parameters[1].schema.enum = [5]; },
  ]) {
    const invalid = structuredClone(projection);
    mutate(invalid);
    assert.throws(() => assertProtocol(invalid));
  }
});

test("共享用例与文档验收矩阵双向关联，保留独立测试与版本门禁", () => {
  const documentedIds = [...specification.matchAll(/^\| `(export-[a-z-]+)` \|/gmu)].map((match) => match[1]);
  assert.deepEqual(documentedIds.sort(), [...expectedIds].sort());
  for (const required of ["“导出帖子”", "`HTML`、`TXT`、`Markdown`", "`BOTH`", "不需要 Foundation Tag／Release", "不执行生产者导出器", "Windows Mobile"]) {
    assert.ok(specification.includes(required), `缺少共享边界：${required}`);
  }
});
