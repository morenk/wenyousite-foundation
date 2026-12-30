# 共享验收用例

## 跨端操作

[操作规范](../docs/experience-guidance.md)与[固定样例](experience-semantics-fixtures.json)按组名和 `id` 对应。运行 `pnpm test:experience`（已纳入 `pnpm check`）核对输入与预期、正式控件和导航语义，执行计数、状态选择与比对器反例。样例只使用合成值，不新增接口字段或运行时依赖。

| 组名 | 消费端应记录的结果 |
| --- | --- |
| `auth` | 只记录符合实心、描边或浅底、独立形状或图标的控件名称。纯文字不计作按钮。倒计时样例在初次、请求中、冷却中与到期后各尝试一次。 |
| `session`、`return` | 本组未配置可选合规／安装项。按阅读顺序记录全部入口，包含可聚焦及语义树中残留的操作。退出从身份变化起统计私有请求。回跳记录最终恢复的目标和原业务写入次数，不含认证调用。 |
| `search` | 记录分类及实际请求种类。`request: null` 表示没有正文请求。 |
| `reading`、`boundary` | `saved` 是同机记录，未覆盖的条件与保存时相同。`anchor` 和 `jump` 为条目 ID 与条目内偏移。`previous.stable` 为上次实际读到的自然楼号，`previous.maxNumber` 为上次访问结束前确认的可见楼号上界。`window` 是本次按显示顺序加载的自然编号，`nextMax` 留作下次比较。 |
| `messages` | 传入通知、会话未读与待处理请求三个独立数，未知为 `null`。`select: null` 表示不主动切换。 |
| `body`、`draft` | `limit` 是便于复测的合成上限，真实上限以对应 API 为准。替换选区是 UTF-16 左闭右开区间，剩余量允许负数。在编辑、粘贴、保存与提交校验复用同一组文本，另核对草稿列表新增内容和展开能力。 |
| `feedback` | 记录减少动态效果下的可感知状态、忙碌期间请求数、输入保留及自动重试。 |
| `notices` | 对比筛选参数与原始游标，记录确认已读或失败后保留的行。全部已读按其真实作用范围核对。 |
| `quote` | `message` 只投影正文与可选引用 ID，`null` 表示不能发送这次请求。读侧只观察当前可见的引用状态和摘要。 |
| `unread` | `latest` 是最新窗口，`forward` 是按序返回的补页，`history` 表示随后向前查看历史。按顺序核对定位和翻页参数、合并结果以及最后实际展示的标读目标。 |
| `bookmark` | 核对私有楼层资源的方法和目标、列表游标与跳转。已在对应子贴内，`route` 记录主楼层 ID 和可选的回复 ID。 |
| `home` | 只记录本人的两个关系标记，按参与、订阅的顺序汇报。 |

`supported` 仅表示合成环境已确认该能力，非服务端字段。面向旧服务的场景缺少新增字段或明确不支持新能力。执行 `pnpm check:experience-source -- <Backend仓库路径>` 可只读核对两份 Git 原文、版本与摘要，逐项比较全部旧路径和旧模型，并验证新增参数可选性、引用结构和楼层收藏鉴权。普通 `pnpm check` 不需要另一个仓库。生产者来源与回退边界见[兼容登记](../docs/deprecation-register.md#登录游客入口与连续使用)。

Web 与 Windows Mobile 可在各自测试中对 `given` 执行真实组件操作，比对 `expect`，也可将单组观察结果写成 JSON 数组，每项为 `{"id":"用例 ID","observed":{}}`，把实际值填入 `observed`。在 Foundation 检出目录执行 `node tests/experience-observations.mjs <组名> <结果文件>`，组内顺序不限，漏项、重复、额外字段或值不符会失败。只用合成数据，不录入凭证、私密正文或真实身份。测试文件不进发布包。离线比对不证明客户端已完成接入、读屏、截图或真机验收。

## 导出帖子

`pnpm test:thread-export` 纳入 `pnpm check`，检查 [13 项固定验收用例](thread-export-semantics-fixtures.json)的稳定 ID、前置条件／动作／观察结果、责任归属、生产者引用及[规范矩阵](../docs/thread-export.md#跨仓验收)双向关联。保留原 11 个 ID，新增图片超限条件重试与 v6 身份源边界。用例只描述共享体验，静态检查不证明 HTML／TXT 导出、浏览器下载或 Android 系统保存通过。

固定 Backend 完整实现 `fe8bab7a7d64c661136ad87ada41c0c3d14ead50`（API `5.46.0-dev.20261217.1`），[来源清单](fixtures/thread-export/source.json)记录原字节夹具、规范镜像、OpenAPI 最小投影与生产者测试引用的字节数／SHA-256。投影以 JSON Pointer 为键、完整原值为值，按 UTF-8、两空格缩进、末尾换行保存，覆盖导出 operation 的 Schema／响应头／认证引用；不是可发布 OpenAPI。检查涵盖三项选择、服务端 BOTH、ZIP、旧选项默认、四项重试矩阵及来源漂移反向用例。

在包含完整历史的 Backend 本地仓库执行 `pnpm check:thread-export-source -- <Backend仓库路径>`，只读 Git 逐字节对照镜像／投影和测试引用，确认契约提交 `56c1ecb0edb4e03f419b073f2eb7e4eb6c8af6a8` 至初始实现的 OpenAPI／协议夹具不变，并核对最新整合版的导出操作、请求模型和夹具；不读取未提交源码，不连接服务或写业务数据。普通 `pnpm check` 只运行离线镜像检查。协议夹具不含正文快照；渲染／归档／字体及集成测试仅保留精确源码引用，未在 Foundation 运行。通用 code=413 不在源 BusinessErrorCode 枚举中的差异已在共享规范登记，不将其错误归入图片重试。

两端继续在真实实现测试中引用用例 ID，并提供归档、离线阅读与平台保存证据。Mobile 的 `ThreadArchiveFormat` 属于其自身应用层，不在 Foundation Flutter 包内；本次不新增运行时依赖，不要求 Foundation 发版。Windows Mobile 验证、隔离写入和负责人画面验收仍遵循原有门禁。

## 等级徽标

`pnpm test:level-badge` 已纳入 `pnpm check`。它检查等级分档、无效值与未来等级回退，比较升到 6 级和最高档时的底色变化，并核对 Web CSS 在默认、暗色和跟随系统时的取值及 Flutter 两组生成常量。主检查另按契约阈值核验徽标文字对底色、经验条前景对中性轨道的对比度。

## 动效与加载语义

`pnpm test:motion` 纳入 `pnpm check`。它核对正式 `v7.6.0` 的 motion／feedback／overlays 摘要、Web Token／导出与 Flutter 时长对机器事实源的一致性，检查 [20 项固定用例](motion-semantics-fixtures.json)的唯一 ID、契约引用、两端责任、证据类型及[文档矩阵](../docs/motion.md)双向关联。摘要对选定子树递归按对象键排序后 JSON 序列化再计算 SHA-256，数组保留顺序；这是正式来源的回归基线，不是第二套运行时数值。

用例是消费者验收说明，不是可执行状态机。Web 与 Windows Mobile 在各自真实实现测试和交付清单中关联 ID，提供快速完成、乱序／取消、连续编辑、迟到资源、目标定位、减少动态效果及末段帧 trace。Foundation 只运行静态检查，不声称浏览器／Flutter 编译、设备性能、读屏或负责人视觉验收完成；写入测试仍须使用独立隔离资源。规范／测试引用精确提交，不改变客户端正式 Tag 依赖。后续经批准调整相关机器语义时，应同时复核来源基线、用例与发布依赖，不能只更新摘要消除失败。

## 字体后台管理员契约

`pnpm test:font-admin` 验证 Backend `2db4ef1254c7738966dc28b1cd1fc10dcb19da47` 的三份[原字节镜像与来源摘要](fixtures/admin-font-management/source.json)，并纳入 `pnpm check`。覆盖所有十组 Cases、26 条列表数据、OpenAPI DTO 绑定、多语言顺序边界、提交／源重放、多行许可、版本复用、发布历史与 job 准确绑定恢复；八项行为关联见[管理员验收](../docs/thread-font-admin.md#兼容与验收)。

测试不复制业务比较器或状态机。OpenAPI 未表达的规范化、额外字段拒绝、成对字段和 nullable＋allOf 边界，以及 orderCases 缺完整集合快照的限制均在规范中列明；共享预期检查不是运行实现验收。本次 `.3` 只更新四类默认样张与 OpenAPI 版本元数据；检查保留可选／可空 UUID、历史 job 不取最新提交及旧手工任务 null。Web／Mobile 联验与隔离证据仍由责任仓交付。既有 v1／v2 镜像和测试原样保留。

新增默认值与历史快照检查：固定四类 Wenyou 文案，将 `.2` 原字节夹具保存在 history/ 并登记旧提交来源；去除版本元数据后验证 OpenAPI 摘要不变，管理员夹具除版本和 specimens 外完全一致。旧提交重放／失败重试使用原快照及自定义样张的运行验证引用已提交 Backend 服务测试；本仓不复制服务逻辑，也不以归档完整性代替运行验收。

## APP 下载语义

`app-download-semantics-fixtures.json` 对应[共享下载规范](../docs/app-downloads.md)，使用稳定 ID 和中文前置条件、动作、观察结果描述跨仓验收；不是 HTTP DTO、响应样本或 Foundation 运行时导出。Backend OpenAPI 是字段的唯一事实源，接入任务固定共享规范中的精确 Backend 提交，并在真实实现测试中关联相关用例 ID。

Foundation 交付只验证 JSON 可解析、场景结构、ID 唯一性和文档引用，再执行 `pnpm check`。本文件没有下载或网关执行器，不能将静态校验声称为匿名下载、限流、缓存或安装测试通过。Web／Mobile／Backend 各自负责列出的场景，写入和压力测试只使用已登记的隔离资源；真实云权限、画面与旧 APP 验收另列。

从仓库根目录执行以下静态检查；它不包含在现有的格式化测试中：

```sh
node --input-type=module <<'JS'
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const path = pathToFileURL(`${process.cwd()}/tests/app-download-semantics-fixtures.json`);
const fixture = JSON.parse(readFileSync(path, 'utf8'));
const doc = readFileSync(new URL(fixture.specification, path), 'utf8');
const ids = fixture.cases.map(c => c.id);
assert(ids.length > 0);
assert.equal(new Set(ids).size, ids.length);
for (const c of fixture.cases) {
  assert.match(c.id, /^[a-z]+(?:-[a-z]+)*$/);
  assert.deepEqual(Object.keys(c).sort(), ['given', 'id', 'owners', 'then', 'when']);
  assert(c.owners.length && c.owners.every(o => ['web', 'mobile', 'backend', 'governance'].includes(o)));
  assert([c.given, c.when, ...c.then].every(s => typeof s === 'string' && s.length));
  assert(c.then.length && doc.includes('`' + c.id + '`'));
}
console.log(`${ids.length} 个下载语义用例静态检查通过`);
JS
```

## 时间格式化回归

`pnpm test:formatting` 在独立 Node 进程的 `UTC`、`Asia/Shanghai` 与 `America/New_York` 时区运行 `formatting-fixtures.json`；`pnpm check` 包含此检查。共享用例覆盖 60 秒、60 分钟、24 小时、72 小时边界、未来（含 1 毫秒未来）、跨年、UTC 输入的本地日期及夏令时。JavaScript 另外验证无效输入、Date/毫秒输入和不修改原始时间值。

Dart 使用同一份 JSON 及生成的纯 Dart 格式化模块，无需启动 Flutter。已有 Dart SDK 的 Linux/macOS 环境在仓库根目录执行：

```sh
TZ=UTC dart tests/formatting_test.dart
TZ=Asia/Shanghai dart tests/formatting_test.dart
TZ=America/New_York dart tests/formatting_test.dart
```

Dart 接口只接受有效 `DateTime`，无效字符串属于上游解析职责，因此不复刻 JavaScript 字符串输入的占位测试。没有 Dart SDK 时必须在交付中说明未执行，不能以 JS 通过声称跨语言运行验收完成。

## 音频候选定向验证

`pnpm test:audio` 仅覆盖音频体验 Schema 的有效与拒绝用例、Web／Flutter 导出和清单哈希、三个新增图标与固定 Lucide 资产一致性、既有 Token 复用，以及 Backend 精确提交语料及校验和。该入口不运行全量 `pnpm check`；合并授权后全量入口会包含这些音频回归。

跨端播放器交互与真实画面需各消费者自行验证，本仓库检查不能代替。

## 主题帖字体协议测试镜像

`pnpm test:text-font` 校验 `fixtures/text-font/source.json` 固定的 Backend 提交与六份原字节镜像，验证当前目录身份属于正文 Schema，并保留目录外的已退役历史身份、主要设计语言和就绪状态、未知身份／属性／跨行／颜色格式被解析结果 Schema 拒绝，运行策略 v2 的严格 Schema／manifest 绑定及无效策略拒绝，以及四种读取投影、写入保护和运行策略语料的完整性。此入口纳入 `pnpm check`；测试不运行生产者 Markdown 解析器或 HTTP，也不把源码字符串的语法验证等同于解析结果 Schema 校验。

镜像仅置于测试目录，不进入 Foundation 运行时包、Token 或公开导出。目录只从记录中的 Backend 精确 SHA 同步，不能手改镜像添加字体或更新资源状态；消费者直接固定 Backend 来源，不升级 Foundation 未发布提交。大型 manifest、退役审计和生成索引只登记来源哈希／长度，旧 manifest 另以 `legacyManifest` 保留精确提交及摘要，交接时从同提交 `git show` 核对索引描述符、目录和预算一致；CI 不声称联网重新核验远端资源。策略夹具的窗口、退避、Retry-After、SFNT 估算、快照及 `transferCases` 场景供消费者执行；传输轨迹包含 100 秒持续下载、idle／总截止、排队、取消与元数据超限，`complete` 只表示传输阶段完成；本仓不复制运行调度器，静态校验不代表流式元数据限长、恢复调度或原生资源生命周期已验收。

实际 Markdown 投影、字体／颜色保存保护、剪贴板、编辑往返、可见字符回退、资源完整性／预算、浏览器与 Flutter 设备画面由消费者用同一语料执行。完整接入与成本证据边界见[正文字体规范](../docs/thread-fonts.md)。

## 动态字体契约检查

`pnpm test:text-font` 同时运行 `text-font.test.mjs` 与 `text-font-dynamic.test.mjs`，并纳入 `pnpm check`。动态组的 `fixtures/text-font-dynamic/source.json` 固定 Backend `62a0313a75c85e42dfa39cd09b7cc90ae5c34186`，七份生产者原字节镜像分别覆盖正文 Schema／投影写入语料、状态刷新账本语料、manifest Schema、运行策略 JSON／Schema、历史导入映射；按精确提交、源路径、长度及 SHA-256 校验，OpenAPI 保留摘要及下述审计枚举投影，其余源文档登记摘要，不复制大型完整接口文档。旧六份镜像及其来源不改动。

新组验证导入表外的合法版本身份、非法解析结果、混合正文及旧端覆盖预期、selectable／pasteAllowed／renderAllowed 区别、截页与负缓存值、严格 v3 形状、11 个可收紧预算范围的下界／上界／越界／小数拒绝、跨发布账本预期、清单结构和历史导入身份。新增跨协议注册夹具检查，核对来源 manifest 绑定、保留 WYF1 alias 和两次输入身份／字节相同、生产者零新增尝试预期；同时拒绝错误长度或任意 family。清单合成样本仅用于结构验证，不是真实资源；Schema 不证明 Unicode 范围并集、角色格式、实际字节／SHA 或状态网关正确。静态投影和写入语料检查不执行生产者 Markdown 解析器、HTTP 或事务锁。

[动态字体验收矩阵](../docs/thread-fonts-dynamic.md#跨仓验收用例)保留 17 个跨仓 ID，关联构建后新版本同会话使用、状态与缓存、隔离上传发布、Android 网络／剪贴板／RSS 等真实流程。固定 Backend 提交已实现运行时，治理确认后端检查及完整隔离 E2E／清理通过；这些运行场景未由 Foundation 重跑，公共部署与真实跨端同会话验收另行记录，不能将静态检查视为动态功能验收。后续生产者更新须整体同步明确提交，消费者负责对应真实执行及失败清理。

`legacyRoutingRules`、9 条 `legacyRoutingCases` 与 6 条 `legacyCapabilityCases` 固定 v1 映射状态及防降级预期：同会话激活后只走 v2 网关，无旧 manifest 请求，404／断网保留最近可信状态，墓碑压过迟到响应和能力降级；来源标记保持。Foundation 核对映射和语料，不执行消费者路由器或声称旧公共字节可撤回。

`audit-enums.json` 是已提交 OpenAPI 的可追溯投影：JSON Pointer 为键，值为未修改的完整枚举数组，按 UTF-8、两空格缩进和末尾换行保存。`source.json.projections` 记录六个指针、OpenAPI 原文件摘要及投影字节／摘要；同步时从同一 Git SHA 核对每个指针值。测试验证三处 action／targetType 的枚举一致、八个 TEXT_FONT 动作及 TEXT_FONT 目标存在，不改变七份字体原字节镜像的口径，也不复制审计执行器。
