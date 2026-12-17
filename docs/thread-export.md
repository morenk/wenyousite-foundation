# 导出帖子

## 职责与接入门禁

本规范只定义 Web 与 Mobile 的帖子导出体验和跨仓验收责任。Backend 拥有导出 HTTP、可见性判断、归档内容、Markdown 解析、资源访问及许可处理；Foundation 不另建 DTO、导出器、字体目录或资源下载通道。

治理已交接 Backend 契约提交 `56c1ecb0edb4e03f419b073f2eb7e4eb6c8af6a8`，本规范固定完整实现提交 `fe8bab7a7d64c661136ad87ada41c0c3d14ead50`，OpenAPI 版本 `5.46.0-dev.20261217.1`。初始实现 `74385a5dfbf79c25308f1d3ab027ad25bd5d0785` 与首个契约提交的 `contracts/openapi.json` 和 `contracts/thread-export-v1-fixtures.json` 原字节一致。整合版保留通知接口，导出操作和请求模型不变。整合提交的[生产者规范](https://github.com/morenk/wenyousite-backend/blob/fe8bab7a7d64c661136ad87ada41c0c3d14ead50/docs/thread-export.md)补齐 HTML 运行时、媒体、字体和隔离验证入口，已解除首个契约提交的 503 占位。固定已推送实现不等于已合并、部署或通过消费者验收。

[来源清单](../tests/fixtures/thread-export/source.json)记录完整实现 SHA、契约 SHA、文件字节数与 SHA-256；[生产者夹具](../tests/fixtures/thread-export/thread-export-v1-fixtures.json)和[生产者规范镜像](../tests/fixtures/thread-export/thread-export.md)保持原字节。[OpenAPI 投影](../tests/fixtures/thread-export/openapi-projection.json)仅保存导出 operation、版本及其 Schema／响应头／认证依赖的完整 JSON Pointer 值，不改写字段，原 OpenAPI 摘要另行保留。消费者仍从同一 Backend 提交同步自己的 API，不把投影作为另一套可发布 OpenAPI。

生产者 JSON 夹具仅覆盖格式、默认值、ZIP 类型和重试矩阵，**不含 HTML／TXT 正文输入输出快照**。内容语料仍在该提交的 `thread-export-renderer.spec.ts`、`thread-export.archive.spec.ts` 等生产者测试中；来源清单记录这些引用文件的摘要，不复制渲染器，也不声称已在 Foundation 执行后端测试。接入交付须记录实际 Backend SHA、契约版本、消费者 SHA、检查结果和未覆盖项。

Mobile 的 `ThreadArchiveFormat` 与 `ThreadArchiveOptions` 属于 Mobile 自身的应用层模型，HTTP 映射由其仓库维护；不是 Foundation Flutter 包的公开 API。本次仅增加文档和共享验收用例，不修改机器契约、Token、运行时导出、生成产物或包版本，不需要 Foundation Tag／Release。两端继续锁定各自已发布的 Foundation 版本，不消费本任务的未发布运行时依赖。

## 入口与选项

- Web 与 Mobile 的功能入口都精确显示“导出帖子”，不改为“导出”“帖子导出”或“下载帖子”。可见名称与无障碍名称表达同一操作。
- 新界面的格式选项仅为 `HTML`、`TXT`、`Markdown`，默认选择 `HTML`。这是客户端的初始选择，不代表改变服务端省略参数的兼容行为。
- 保留 ZIP 归档与 Markdown 能力；不把 ZIP 变成第四个格式选项，不展示 `BOTH`／“两种都要”，不再以其他内容或资源开关扩大选择面板。隐藏旧控件不等于删除旧请求字段或兼容行为。
- 不增加副标题、格式宣传、重复说明或额外确认步骤；保留必要的格式标签、导出操作、保存／下载反馈、失败与恢复提示。
- 提交中防止重复导出，进度只表达实际已知状态；生成成功、交给浏览器下载或系统保存、文件已落盘分别以平台实际可确认的结果为准。取消保存不是导出成功，失败后保留当前选择并允许显式重试。

界面继续使用[共享设计基础](foundation.md)、[反馈与浮层](interaction.md)及对应平台 profile，不新增视觉 Token。Web 保留键盘与窄屏可用性和原有信息密度；Mobile 保留 48dp 触控、安全区、单列布局和系统保存行为。

## HTML 阅读结果

- 解压后可离线打开阅读，不依赖站点登录、在线页面壳或运行中的前端应用来显示正文。支持范围以所接入 Backend 提交的现版内容协议为准，不退回旧版仅剥离 Markdown 的实现。
- 保留实际受支持的块级和行内样式、段落对齐、文字颜色、作者显式选择的正文字体，以及媒体、代码、列表和引用的内容结构。不得把全部内容压成无格式的连续文本，也不承诺与在线页面逐像素一致。
- 交互节点导出可读的静态结果，不保留需要账号或服务端写入的操作。节点内容和可见范围仍由 Backend 判断，不能因离线导出展开原本不可见的正文或结果。
- 字体与媒体仅在当前可见性和许可允许的范围内处理。不能因用户在线可查看就推定允许离线再分发，也不能私自抓取外部资源、嵌入鉴权凭据或绕过字体资源策略。不能随包提供时按 Backend 明确的规则提供可读回退／资源说明，不静默丢失内容或声称缺失资源已经离线可用。
- 未获许可或缺失字体使用系统字体保留原文字，不把自定义字体扩散为全局 UI 字体。许可与归属继续由 Backend 拥有；Foundation 不捆绑字体或替其声明授权。
- 代码和用户输入的字面 HTML 作为内容呈现，不成为可执行脚本；离线阅读不自动投票、回复、提交表单或向线上业务写入。

固定实现仅使用属于本次可见帖子、可用且未被回收领取的站内媒体；外部媒体不抓取，SVG／未知格式不作为可执行文档打包，表情保留文字而不打包私有收藏资产。图片原件保留动画；音频仅打包已绑定的已完成 MP3，原生控件不自动播放。字体走当前版本网关与完整性／许可校验，旧 v1 只按固定映射读取；以 `renderAllowed` 判断并在下载后复核状态，不退回旧 CDN。允许的字形分片内嵌受控 CSS，字体与声明同时留在 `fonts/`，失败保留文字及说明。音频、字体和图片各自预算以生产者规范为准，不在 Foundation 运行时另设上限。

## TXT 阅读结果

- 默认是一份易读的帖子实录，而不是简单删除 Markdown 标点。主题、分区、楼层及回复关系应能辨认，顺序与有权导出的帖子内容一致。
- 代码缩进、字面符号、正文换行和必要空行不得丢失。不能把代码中的 `#`、`*`、`>`、反引号或普通文字中的符号误当装饰删除，不能把相邻段落、列表项、引用或代码行合并成一行。
- 嵌套回复应保留可理解的对应关系；可见内容存在断开的回复目标时，不补出无权查看的目标正文。媒体与交互节点按生产者明确的可读投影处理，不假装 TXT 可以呈现图片、字体或颜色。
- 精确的标题分隔符、楼层标记、空行数量和内容断言以 Backend 已提交渲染／归档测试为准；共享规范不维护另一套字符串序列化规则。字面内容保留不豁免邀请令牌脱敏。

## 请求、归档与错误恢复

- `POST /api/v1/threads/{id}/export`（`threadsExport`）继续要求写入认证和已发布帖子 OWNER／COLLABORATOR 权限，复用可见性、拉黑和软删除过滤；导出不写业务数据。
- 新客户端显式发送 `format: HTML`；TXT 和 Markdown 对应 `TXT`、`MARKDOWN`。所有成功格式均为 `application/zip`，不是直接返回 HTML 或 TXT。服务端省略格式仍为 `BOTH`，仅含 `.md` 与 `.txt`，不附加 HTML。
- `includeAuthors`、`includeTimestamps`、`includeFloorNumbers`、`includeReplyTargets`、`includeMedia` 默认仍为 `true`，`includeSourceLinks` 默认仍为 `false`。新界面不展示这些常驻选项，不因省略控件而改变旧请求能力。
- 优先使用 `Content-Disposition` 的 UTF-8 `filename*`；ZIP 和正文采用安全化帖子标题。HTML 解压后打开同名 `.html`，相对媒体在 `media/`，字体与声明在 `fonts/`，缺失／降级说明在 `export-notes.txt`。
- 只有 HTTP `413` 且业务 `code=41301`（`THREAD_EXPORT_MEDIA_LIMIT`）才显示“不含图片重试”，原请求仅改 `includeMedia=false`。它是失败后的条件操作，不恢复常驻媒体开关，也不自动降级重试。正文／条数超限的 `code=413`、其他业务码以及 `429` 都不能触发该操作；不能按 HTTP 状态或错误消息模糊判断。`429` 保留等待后重试反馈；错误不产生部分成功 ZIP，取消／失败释放并发名额。
- `X-Markdown-Contract-Version: 6` 可附带 `identity-sources.json`；历史源码与身份插入快照不是阅读副本，不得将降级阅读文件回写正文。普通阅读文件按当前身份投影，邀请令牌在阅读文件和源清单中始终脱敏；导出者权限和历史身份提醒保持。

离线文件是导出时的授权快照，后续内容变化或字体撤回不能远程删除已经保存的副本，导出前仍须检查权限与状态。

已知源契约差异：生产者夹具和 413 响应说明规定通用 `code=413`，但该 SHA 的 `BusinessErrorCode` 枚举未收录 `413`（已收录 `41301`）。镜像忠实保留此差异，不私改 Schema；消费者需验证既有未知错误码处理不会误报成功或显示“不含图片重试”，严格枚举解码风险须由 Backend／消费者联验处理。

## 兼容与回滚

旧版请求及 `BOTH` 语义保持兼容；新增 HTML 或将客户端默认选择改为 HTML，不授权改变 `BOTH` 原有文件集合、缺省行为或删除旧字段。具体兼容输入和期望输出必须由 Backend 已提交样例验证，不能只依靠新界面测试推断。

客户端简化选项可以独立回滚到原界面；Backend 仍保留兼容请求能力。Foundation 本次没有运行时迁移，回滚文档或消费者界面不删除已保存归档、历史内容或旧协议。后续清理兼容协议须独立评审，满足无消费者、数据迁移、回归覆盖和回滚路径的治理门禁。

## 跨仓验收

[13 项固定验收用例](../tests/thread-export-semantics-fixtures.json)保留原 11 个 ID，并补充图片超限重试与 v6 身份源边界；用例中的生产者夹具指针和测试引用关联同一来源清单。它们只描述可观察结果，不是 HTTP Schema、渲染器测试或已通过的端到端证据。消费者在各自真实测试中引用稳定 ID；HTML／TXT 的内容测试必须使用 Backend 精确提交提供的语料，不另写简化解析器证明一致性。

| 用例 ID | 验收责任 | 需要的证据 |
| --- | --- | --- |
| `export-entry-name` | Web、Mobile | 入口画面和可访问名称都为“导出帖子” |
| `export-format-selection` | Web、Mobile | 仅三种格式、默认 HTML，无旧开关或多余说明 |
| `export-save-feedback` | Web、Mobile | 重复点击、保存／下载、取消、失败与重试结果 |
| `export-html-offline` | Backend、Web、Mobile | 解压后的真实归档离线可读；媒体与字体可用性逐项说明 |
| `export-html-content` | Backend、Web、Mobile | 现版块／行内样式、对齐、颜色、字体和媒体等语料的阅读结果 |
| `export-html-safe-static` | Backend、Web、Mobile | 交互节点静态可读，字面内容不执行，无线上写入 |
| `export-txt-transcript` | Backend、Web、Mobile | 分区、楼层、回复关系和顺序清晰的真实 TXT |
| `export-txt-literals` | Backend、Web、Mobile | 代码缩进、字面符号、换行与空行的固定回归 |
| `export-resource-boundaries` | Backend、Web、Mobile | 可见性、许可、缺失资源／字体回退及凭据不泄漏 |
| `export-legacy-compatibility` | Backend、Web、Mobile | 旧版请求、缺省行为和 BOTH 原有语义不变，ZIP／Markdown 保留 |
| `export-platform-accessibility` | Web、Mobile | Web 键盘／明暗／窄屏，Mobile 安全区／触控／单列与系统保存 |
| `export-media-limit-retry` | Backend、Web、Mobile | 仅 413／41301 条件提供原请求仅改 includeMedia=false 的显式重试；其他码不触发 |
| `export-identity-sources` | Backend、Web、Mobile | v6 源清单与阅读副本分离、邀请脱敏、权限及不可回写边界 |

Foundation 的 `pnpm test:thread-export` 检查来源摘要、投影引用闭包、协议夹具对照、兼容字段和共享用例关联；`pnpm check:thread-export-source -- <Backend仓库路径>` 只读指定 Git 提交，逐字节核验镜像、投影和测试引用，并复核契约至实现的协议不变。普通 `pnpm check` 无需另一个仓库或网络，也不执行生产者导出器、浏览器下载或 Android 系统保存。真实画面由负责人验收，Windows Mobile 测试与设备验证不能由 VPS 参考镜像替代。涉及写入的端到端检查仅在本轮核验并登记的隔离环境执行；本次来源核验不代表消费者或联合验收完成。
