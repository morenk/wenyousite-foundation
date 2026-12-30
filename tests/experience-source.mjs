import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";

// 只读取固定 Git 对象。普通 Foundation CI 无需 Backend 检出目录。
const args = process.argv.slice(2).filter((arg) => arg !== "--");
assert.equal(args.length, 1, "用法：pnpm check:experience-source -- <Backend仓库路径>");
const git = (...params) => execFileSync("git", ["-C", args[0], ...params], { maxBuffer: 8 * 1024 * 1024 });
const before = "62fccd45bd12176c3bf091cb60b3233253c47c78";
const after = "60a4e4e8bb443569377ca55e215c6b292bf3e5c1";
git("merge-base", "--is-ancestor", before, after);

function load(commit, version, sha256) {
  const bytes = git("show", `${commit}:contracts/openapi.json`);
  assert.equal(createHash("sha256").update(bytes).digest("hex"), sha256, commit);
  const api = JSON.parse(bytes);
  assert.equal(api.info.version, version);
  return api;
}

const legacy = load(before, "5.46.0-dev.20261217.1",
  "860846386edee795ed2fc90d74885138673d5274675a48b707adc53b0e9990b8");
const current = load(after, "5.47.0-dev.20261229.1",
  "018b5329c94f7d9fb1f703d412c37a1a1842a4d649e5001ea624ff2d1ecae138");

// 仅在内存中剔除已核验的增量，逐项比较旧路径与模型，保留参数顺序和必填约束。
for (const [path, name, type] of [
  ["/api/v1/notifications", "unreadOnly", "boolean"],
  ["/api/v1/direct-conversations/{id}/messages", "fromMessageId", "string"],
]) {
  const params = current.paths[path].get.parameters;
  const index = params.findIndex((param) => param.name === name);
  assert.notEqual(index, -1, name);
  const [param] = params.splice(index, 1);
  assert.equal(param.in, "query");
  assert.equal(param.required, false);
  assert.equal(param.schema.type, type);
  if (name === "unreadOnly") {
    const cursor = (params) => params.find((param) => param.name === "cursor");
    // 游标描述由旧版末项 ID 扩充为仅未读模式下的不透明游标。
    cursor(params).description = cursor(legacy.paths[path].get.parameters).description;
  }
}

const schemas = current.components.schemas;
for (const [model, name, type, nullable] of [
  ["HomeThreadListItemResponseDto", "isParticipating", "boolean", false],
  ["HomeThreadListItemResponseDto", "isSubscribed", "boolean", false],
  ["DirectConversationResponseDto", "firstUnreadMessageId", "string", true],
  ["DirectMessageResponseDto", "replyTo", "object", true],
  ["CreateDirectMessageDto", "replyToMessageId", "string", false],
]) {
  const field = schemas[model].properties[name];
  assert.equal(field.type, type, name);
  assert.equal(field.nullable ?? false, nullable, name);
  assert.ok(!schemas[model].required?.includes(name), name);
  if (name === "replyTo") {
    assert.deepEqual(field.allOf, [{ $ref: "#/components/schemas/DirectMessageQuoteResponseDto" }]);
  }
  delete schemas[model].properties[name];
}

const quote = schemas.DirectMessageQuoteResponseDto;
assert.deepEqual(Object.keys(quote.properties).sort(), ["contentPreview", "id", "isRecalled", "senderId"]);
assert.equal(quote.properties.contentPreview.nullable, true);
assert.deepEqual(schemas.MarkDirectConversationReadDto.required, ["throughMessageId"]);
const bookmarks = "/api/v1/post-bookmarks";
for (const [path, verbs] of [[bookmarks, ["get"]], [`${bookmarks}/{postId}`, ["delete", "get", "put"]]]) {
  const operations = current.paths[path];
  assert.deepEqual(Object.keys(operations).sort(), verbs);
  for (const verb of verbs) {
    const op = operations[verb];
    assert.deepEqual(op.security, [{ bearer: [] }]);
    const ref = op.responses[200].content["application/json"].schema.$ref;
    const data = schemas[ref.split("/").at(-1)].allOf[1].properties.data;
    assert.equal(path === bookmarks ? data.items.$ref : data.$ref,
      path === bookmarks ? "#/components/schemas/PostBookmarkResponseDto" : "#/components/schemas/PostBookmarkStateResponseDto");
  }
  delete current.paths[path];
}
const bookmark = schemas.PostBookmarkResponseDto;
for (const name of ["postId", "threadId", "subthreadId", "parentPostId", "floorNumber", "replyNumber", "preview"]) {
  assert.ok(bookmark.required.includes(name), name);
}
assert.equal(bookmark.properties.parentPostId.nullable, true);
assert.equal(schemas.PostBookmarkStateResponseDto.properties.isBookmarked.type, "boolean");
assert.deepEqual(current.paths, legacy.paths);
for (const [name, schema] of Object.entries(legacy.components.schemas)) {
  assert.deepEqual(schemas[name], schema, `旧模型发生非预期变化：${name}`);
}
console.log(`${legacy.info.version} → ${current.info.version} 的来源、全部旧路径与旧模型、可选增量和收藏授权检查通过`);
