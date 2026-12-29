import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { checkObservations, vectors } from "./experience-observations.mjs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const contract = JSON.parse(read("../contracts/foundation.v1.json"));
const { brand, controls, navigation, feedback } = contract.experiences;
const labels = navigation.labels;
const points = (text) => Array.from(text).length;

// 对合成输入独立计算期望。这里只演算易出错的分支，不处理真实路由、权限或网络。
function verify(group, project) {
  const report = vectors[group].map(({ id, given }) => ({ id, observed: project(given) }));
  checkObservations(group, report);
}

test("共享样例沿用正式操作角色与导航，组名和用例可稳定引用", () => {
  const groups = {
    auth: 3, session: 5, return: 5, search: 6, reading: 8, boundary: 10,
    messages: 9, body: 5, draft: 1, feedback: 4,
    notices: 6, quote: 13, unread: 6, bookmark: 10, home: 7,
  };
  assert.deepEqual(Object.keys(vectors).sort(), Object.keys(groups).sort());
  for (const [group, cases] of Object.entries(vectors)) {
    assert.equal(cases.length, groups[group], group);
    assert.equal(new Set(cases.map(({ id }) => id)).size, cases.length);
    for (const { id } of cases) assert.match(id, /^[a-z]+(?:-[a-z]+)*$/u);
  }
  assert.equal(brand.name, "温油站");
  assert.ok(controls.actions.roles.includes("primary") && controls.actions.roles.includes("secondary"));
  assert.ok(controls.actions.invariants.onePrimaryPerDecisionRegion);
  assert.ok(controls.fields.invariants.placeholderNeverReplacesLabel);
  assert.ok(contract.accessibility.invariants.focusVisible && contract.accessibility.invariants.statusNeverColorOnly);
  assert.deepEqual(navigation.mobile.messageSections, ["notifications", "directMessages"]);
  assert.equal(navigation.invariants.messageUnreadAggregation, "notifications-plus-direct-messages");
  assert.equal(navigation.mobile.primary.includes("messages"), true);
});

test("登录和注册有独立切换按钮，验证码请求中与冷却中都不能再次发送", () => {
  verify("auth", ({ screen, verificationRequired, action, attempts }) => {
    if (action === "发送验证码") {
      const enabled = attempts.map((state) => ["tap", "ready"].includes(state));
      return { enabled, requests: enabled.filter(Boolean).length, countdownVisible: attempts.includes("cooldown") };
    }
    assert.ok(["登录", "注册"].includes(screen));
    return {
      solid: screen,
      outlinedOrTonal: screen === "登录" ? "注册账号" : "返回登录",
      shapeOrIcon: verificationRequired ? "发送验证码" : "找回密码",
      switchSubmits: false,
      visibleLabels: controls.fields.invariants.placeholderNeverReplacesLabel,
      focusVisible: contract.accessibility.invariants.focusVisible,
      pressedFeedback: true,
    };
  });
});

test("未决、游客、退出和切号隔离旧内容，登录只恢复许可范围内的站内意图", () => {
  verify("session", ({ surface, session, previous, lateResponse, bottomNav }) => {
    if (session === "B") {
      assert.equal(lateResponse, previous);
      return { oldContent: false, oldActions: false, oldBadge: false, oldResponseApplied: lateResponse === session };
    }
    const observed = { otherControls: [], privateRequests: 0, privateContent: false, badge: null };
    if (session === "guest") {
      observed.solid = "登录";
      observed.outlinedOrTonal = "注册账号";
      if (surface === labels.profile) observed.otherControls.push("外观");
    }
    if (surface === labels.messages) observed.bottomNav = bottomNav;
    return observed;
  });
  verify("return", ({ target, login, permitted }) => ({
    resume: login && permitted && ["editor", "reply-8"].includes(target) ? target : null,
    writes: 0,
  }));
});

test("搜索尊重入口和显式选择，单个非 BMP 字符也不能触发正文扫描", () => {
  const tabs = { 动态: "moments", 主题: "threads", 楼层: "posts", 用户: "users" };
  verify("search", ({ from, chosen, query }) => {
    const local = from === "帖内";
    const tab = chosen ?? (local ? "楼层" : from === labels.moments ? "动态" : "主题");
    if (tab !== "楼层") return { tab, request: tabs[tab] };
    if (points(query.trim()) < 2) return { tab, request: null };
    return { tab, request: local ? "thread-posts" : "posts", includeBody: true };
  });
});

test("续读只按稳定身份恢复，显式定位与手动滚动优先，不吸附到相邻楼层", () => {
  verify("reading", ({ saved, entry, explicit, scrolled, inaccessible, ...context }) => {
    const { account, thread, subthread, anchor } = saved;
    const current = { account, thread, subthread, ...context };
    const idle = { offer: null, jump: null };
    if (scrolled) return idle;
    if (explicit) return { ...idle, jump: [explicit, 0] };
    if (current.account !== account || current.thread !== thread ||
        current.subthread !== subthread || inaccessible === anchor[0]) return idle;
    return entry === "normal" ? { ...idle, offer: anchor[0] } : { ...idle, jump: anchor };
  });
});

test("续读只看实际位置，新增分界使用前次访问的可见固定楼号上界", () => {
  verify("boundary", ({ previous, accountChanged, revoked, window, maxNumber }) => {
    const saved = accountChanged || revoked ? null : previous;
    const observed = {
      resumeAt: saved?.stable ?? null,
      marker: null,
      nextMax: revoked ? null : maxNumber,
    };
    const limit = saved?.maxNumber;
    if (limit == null || maxNumber == null || maxNumber <= limit) return observed;

    // 只在相邻的自然楼层跨过旧上界时确认分界，不能拿分页首项冒充第一条新增。
    for (let i = 1; i < window.length; i++) {
      const left = window[i - 1];
      const right = window[i];
      if (left <= limit && right > limit) observed.marker = ["before", right];
      if (left > limit && right <= limit) observed.marker = ["after", left];
    }
    return observed;
  });
});

test("聚合入口仅在单侧未读时选择分区，显式选择、深链、轮询不被覆盖", () => {
  verify("messages", ({ event, chosen, notices, chats, requests }) => {
    if (chosen) return { select: chosen };
    if (event !== "enter" || [notices, chats, requests].includes(null)) return { select: null };
    const hasNotices = notices > 0;
    const hasDirect = chats + requests > 0;
    if (hasNotices === hasDirect) return { select: null };
    return { select: hasNotices ? labels.notifications : labels.directMessages };
  });
});

test("原生选区替换后按码点核算正文，草稿只添加统计与更新时间", () => {
  verify("body", ({ text, selection, paste, limit }) => {
    const result = selection ? text.slice(0, selection[0]) + paste + text.slice(selection[1]) : text;
    const count = points(result);
    return { points: count, remaining: limit - count, over: count > limit };
  });
  verify("draft", ({ text, images, updated }) => ({
    added: { points: points(text), images: images.length, updated }, expand: false,
  }));
});

test("通知先筛选再分页，切换重置游标，尾项标读后仍沿用原游标", () => {
  verify("notices", ({ action, supported, unread, type, cursor, changed, rows, mark, confirmed }) => {
    if (action === "read-all") return { scope: "all-notifications", markChats: false };
    const onlyUnread = supported && unread;
    const query = {};
    if (type) query.type = type;
    if (onlyUnread) query.unreadOnly = true;
    if (cursor && !changed) query.cursor = cursor;
    const observed = { query, onlyUnread };
    if (rows) observed.remaining = rows.filter((id) => !(onlyUnread && confirmed && id === mark));
    return observed;
  });
});

test("引用只发同会话有效 ID，失效后不用旧缓存回填，也不偷偷改发普通消息", () => {
  verify("quote", (given) => {
    if (Object.hasOwn(given, "replyTo")) {
      const { replyTo, accountChanged, revoked } = given;
      if (!replyTo || accountChanged || revoked) return { state: "hidden", text: null };
      if (given.knownRecalled || replyTo.isRecalled) return { state: "recalled", text: null };
      return { state: "available", text: replyTo.contentPreview };
    }
    const { supported, accepted, content, selected, otherConversation, recalled } = given;
    const canQuote = supported && accepted && !otherConversation && !recalled;
    if (!content || (selected && !canQuote)) return { message: null, canQuote };
    return { message: selected ? { content, replyToMessageId: selected } : { content }, canQuote };
  });
});

test("首条未读含锚点正向补页，历史和增量分开请求，预取不推进已读", () => {
  verify("unread", ({ firstUnreadMessageId: anchor, latest, forward, history, visible, failed }) => {
    const observed = { locate: anchor ?? null, fetch: [], throughMessageId: visible?.at(-1) ?? null };
    if (!anchor || latest.includes(anchor)) return observed;
    observed.fetch.push({ fromMessageId: anchor });
    if (failed) return { ...observed, locate: null };
    assert.equal(forward[0][0], anchor);
    for (const page of forward.slice(0, -1)) observed.fetch.push({ after: page.at(-1) });
    if (history) observed.fetch.push({ cursor: anchor });
    const loaded = forward.flat();
    assert.ok(loaded.includes(latest[0]), "补页未与最新窗口衔接");
    observed.merged = [...new Set([...loaded, ...latest])];
    for (const id of visible ?? []) assert.ok(observed.merged.includes(id));
    return observed;
  });
});

test("楼层收藏按本人权限和目标 ID 定位，楼中楼保留父层，失效仍能取消", () => {
  verify("bookmark", ({ supported, guest, body, action, postId, parentPostId, inaccessible, cursor }) => {
    if (supported === false || guest || body) return { method: null, target: null };
    if (action === "list") return { method: "GET", target: null, cursor };
    if (action === "open") {
      const route = parentPostId ? [parentPostId, postId] : [postId];
      return { route: inaccessible ? null : route, showPreview: !inaccessible };
    }
    return { method: { status: "GET", save: "PUT", remove: "DELETE" }[action], target: postId };
  });
});

test("本人关系标记只取当前身份的首页显式真值，缺省或作者订阅不补造", () => {
  verify("home", ({ guest, accountChanged, isParticipating, isSubscribed }) => {
    const badges = [];
    if (!guest && !accountChanged) {
      if (isParticipating === true) badges.push("已参与");
      if (isSubscribed === true) badges.push("已订阅");
    }
    return { badges };
  });
});

test("减少动态效果仍有定位和等待反馈，重复提交与失败遵守已发布反馈语义", () => {
  assert.equal(contract.motion.usage.reducedMotion, "remove-nonessential-and-use-static-skeleton");
  const { invariants } = feedback;
  verify("feedback", ({ event, reduceMotion, taps }) => {
    switch (event) {
      case "loading": return { skeleton: reduceMotion ? "static" : "default", decorativeMotion: false };
      case "locating": return { direct: reduceMotion, visibleTarget: true, decorativeMotion: false };
      case "submit": return {
        requests: invariants.pendingPreventsDuplicateSubmit ? 1 : taps,
        dimensionsStable: controls.actions.invariants.pendingPreservesDimensions,
        busy: feedback.mutationStates.includes("pending"),
      };
      case "write-outcome-unknown": return {
        inContext: invariants.blockingFailureStaysInContext,
        retainInput: true,
        automaticRetry: !invariants.retryOnlyWhenSafe,
      };
      default: assert.fail("未知反馈场景");
    }
  });
});

test("观察结果拒绝漏项、重复、未知样例、越权显示、抢焦点和草稿展开", () => {
  const snapshot = (group) => vectors[group].map(({ id, expect }) => ({ id, observed: structuredClone(expect) }));
  const report = snapshot("auth");
  checkObservations("auth", report.toReversed());
  assert.throws(() => checkObservations("auth", report.slice(1)), /数量不符/u);
  assert.throws(() => checkObservations("auth", [report[0], report[0], report[1]]), /重复 ID/u);
  assert.throws(() => checkObservations("auth", [null, ...report.slice(1)]), /格式不符/u);
  const extra = { ...report[0], unexpected: true };
  assert.throws(() => checkObservations("auth", [extra, ...report.slice(1)]), /格式不符/u);
  report[0].id = "other";
  assert.throws(() => checkObservations("auth", report), /缺少结果/u);
  for (const [group, id, change] of [
    ["auth", "login", { outlinedOrTonal: null, plainText: "还没账号？请注册" }],
    ["session", "guest-profile", { otherControls: ["外观", "钱包"] }],
    ["session", "guest-messages", { privateRequests: 1 }],
    ["session", "signed-out-late-response", { badge: 3 }],
    ["return", "publish", { writes: 1 }],
    ["search", "include-body", { includeBody: false }],
    ["reading", "scroll-wins", { jump: ["p8", 12] }],
    ["boundary", "old-pages", { marker: ["before", 21] }],
    ["boundary", "read-partway", { resumeAt: 95 }],
    ["messages", "poll", { select: "私聊" }],
    ["notices", "tail-read", { query: { unreadOnly: true, type: "reply", cursor: "n2" } }],
    ["quote", "recalled", { text: "原文" }],
    ["quote", "late-after-recall", { state: "available", text: "旧原文" }],
    ["quote", "late-response", { text: "原文" }],
    ["unread", "across-pages", { throughMessageId: "m9" }],
    ["bookmark", "reply", { route: ["p2"] }],
    ["home", "guest-cache", { badges: ["已参与"] }],
    ["body", "astral", { points: 4 }],
    ["draft", "stats-only", { expand: true }],
    ["feedback", "reduced", { skeleton: "pulsing" }],
  ]) {
    const rows = snapshot(group);
    Object.assign(rows.find((row) => row.id === id).observed, change);
    assert.throws(() => checkObservations(group, rows), /观察值不符/u);
  }
});
