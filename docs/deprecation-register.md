# Foundation 兼容登记

## 导出帖子选项精简与来源同步

- [共享规范](thread-export.md)固定 Web／Mobile 入口精确为“导出帖子”，仅展示 HTML／TXT／Markdown，默认 HTML；保留 ZIP 归档与 Markdown，新增离线完整样式阅读和易读 TXT 实录的验收要求。
- 隐藏 BOTH 和旧内容／资源选项只涉及新界面，不代表删除旧请求字段、改变服务端缺省或 BOTH 语义。旧协议继续回归；未来删除仍须独立 PR 和完整治理证据。本次不迁移或清理历史内容、归档及资源。
- Backend 拥有 HTTP、内容投影、可见性、资源与许可；固定完整实现 `fe8bab7a7d64c661136ad87ada41c0c3d14ead50`，OpenAPI `5.46.0-dev.20261217.1`。初始实现与首个契约提交 `56c1ecb0edb4e03f419b073f2eb7e4eb6c8af6a8` 的 OpenAPI／协议夹具原字节一致，HTML 已解除 503 占位，但不表示公网已支持。新增原字节夹具／规范镜像、最小 OpenAPI 投影及来源核验，不修改生产者 Schema。
- 仅 413／41301 提供条件“不含图片重试”，普通 413、其他业务码和 429 不触发；v6 源清单、当前身份阅读投影与邀请脱敏保持。生产者 BusinessErrorCode 未枚举通用 413 的既有差异保留并显式登记，不能在 Foundation 私改上游契约。13 项共享用例保留原 11 个 ID，静态检查不代替真实导出、消费者保存或负责人视觉验收。
- Mobile 应用层的 `ThreadArchiveFormat` 不属于 Foundation；本次只有共享文档和验收用例，无机器契约、Token、公开运行时、生成物或包版本变化，不创建 Tag／Release，不要求消费者升级 Foundation。界面可独立回滚，旧请求能力保留。

## 等级徽标色阶（7.6.1）

- 两端保留 `mist`、`peach`、`rose`、`coral`、`berry` 五个兼容标识与现有 CSS 变量、TypeScript 类型和 Flutter 接口。无需迁移等级数据或修改协议。
- `levelFill` 保持 `current-level-tier`。升级时核对经验条填充取自[当前档前景色](elements.md#元数据元素)，边框与底色只服务于徽标。回退时恢复消费端原样式并重新锁定 `v7.6.0`，不改写正式 Tag。

## 全项目动效与加载规范补全

- [共享动效规范](motion.md)沿用正式 `v7.6.0` 的 motion、feedback、overlays 语义，补充加载／真实进度、内容揭示、转场、资源就绪、末段性能、并发取消和无障碍验收。本次不改变机器字段、状态枚举、公开 API、数值、包版本或 Backend 协议，无弃用、数据迁移及兼容删除。
- [固定用例](../tests/motion-semantics-fixtures.json)记录正式来源与语义摘要；`pnpm test:motion` 校验既有机器语义、Web／Flutter 生成映射和矩阵关联，纳入完整检查。它不运行消费者状态机，不证明全项目入口、屏幕帧率或视觉体验已经达标。
- 两端保持已发布 Tag 依赖，规范／测试可引用本次已提交 SHA，候选状态必须注明；不把验收引用变成未发布包依赖。本轮无需新 Tag，后续如需机器契约或生成 API 变化，单独评审兼容性并等待明确版本与正式发布，再独立升级消费者。

## 字体后台管理员契约（HTTP 5.44.0-dev.20261024.3）

- [管理员上传与列表规范](thread-font-admin.md)固定 Backend `2db4ef1254c7738966dc28b1cd1fc10dcb19da47`，三份原字节镜像及共享检查与既有字体变更共同交付。五个管理操作及源上传沿用既有运行实现；本次只更新语言默认样张，OpenAPI 仅版本元数据变化。消费者按各自门禁同步精确契约、夹具及生成产物，联验、合并和部署独立把关。
- 默认值改为 zh／ja「温油文字 Aa 0123」、en／other「Wenyou Aa 0123」，仅对新自动提交取值；已有家族的新自动提交按当前语言选取，旧提交重放／失败重试保留原快照，自定义样张不替换。无历史 PNG／manifest／正文回填，无旧版本删除或协议升级。
- [默认值、历史快照和消费者依据](thread-font-admin.md#自动样张默认值与历史快照)记录旧 `.2` 原字节及 OpenAPI 形状摘要。Web／Mobile v2 已读取服务端 PNG，不需改渲染逻辑；Web 管理页空值回退的共享夹具及旧断言仍需同步。格式扩充专项测试由 Backend 后续独立交付，本次不提前扩大支持格式。
- 简化路径仅收文件、名称和语言，服务端默认样张、记录上传确认并使用 parametersVersion 2；旧不带 submissionId 的手工上传继续检查三项权利和完整材料。无许可元数据仅在简化路径放行，显式 fsType 限制继续拒绝，多行原文与历史授权不改写。
- 新家族自动追加超出旧排序上限 1000000 时，同一事务压紧该语言顺序后追加，更新必要修订与审计；历史版本和正文不变。
- 新管理列表固定 20 条、全量筛选及 listingRevision 游标；旧 after／limit 列表保留。公开顺序改为按完整语言集合一次原子保存，查看排序不改公开 sortOrder。新 DTO 字段为增量扩展；没有删除旧入口、兼容字段或历史发布记录。
- `FontJobDto.submissionId` 为可选、可空 UUID，旧手工任务 null；历史 job 按自身准确绑定恢复，不用 latestSubmissionId 或扫描列表替代。保留旧响应与手工路径，新增五个 jobRecoveryCases 及结构／预期检查，实际权限与恢复由责任仓验收。
- 已有家族补充资料与旧入口保存的自定义样张保留。新参数／同产物多版本产生后，回退须使用理解新 schema 的兼容二进制，不能删除新版本恢复旧唯一索引；详见[迁移与回退边界](thread-font-admin.md#迁移与回退边界)。
- 同源改名及撤回后新提交可复用产物，不覆盖不可变版本与撤回墓碑；发布回滚再撤回按最后当前版本追溯，无可靠历史须失败，不猜测回填。消费者 v1／v2、旧资源与原测试来源保留，无 Foundation 版本、Token、生成物或正式 Tag 变化。

## 主题帖正文字体业务边界

- HTTP `5.43.0-dev.20261022.2` 要求网关及 28 款固定版本全部导入发布后才宣告 v2；本会话激活后，v1 固定映射只走 v2 描述符／状态网关，能力降级和错误不得回退旧 manifest。撤回墓碑优先，停用保历史，暂时失败保留最近可信状态。原 v1 标记保留，旧二进制公共 URL／缓存无法追撤的限制见[兼容边界](thread-fonts-dynamic.md#v1-映射与同会话防降级)。

- [动态字体规范](thread-fonts-dynamic.md)固定 Backend `62a0313a75c85e42dfa39cd09b7cc90ae5c34186`（API `5.43.0-dev.20261022.3`）：正文能力 2 包含 v1／v2、不可变版本与三个状态权限，运行策略独立 v3。新增七份原字节镜像及范围边界测试，可信 v1 导入固定来源 manifest 并保留原 family，跨协议相同 SHA＋family 不重复注册计费；旧 v1／固定快照策略 v2 原字节保留；动态 Mobile 使用 64 MiB 追加输入而非旧 256 MiB 快照边界。该 Backend 提交已实现数据库／Worker／私有网关及导入，未配置依赖时仍可返回 503；支持按完整导入与资源门禁计算，新写默认关闭。新增八个 TEXT_FONT 审计动作和 TEXT_FONT 目标。后端测试与隔离 E2E 已由治理确认，公共环境未部署、联合同会话验收仍待 Android；无正式依赖版本变化。

- 历史小城复制到主题正文时，仅在本次粘贴片段入口移除退役字体，保留文字和目标支持的颜色、粗体、链接等格式；原帖解码、编辑回填及历史范围保源不变。动态等不支持字体的目标仍去全部字体，不修改 Backend 事实源或剪贴板协议。

- 当前 v2 显式使用 `idle-with-total-cap`：15 秒首响应／无合法非空字节进度超时，600,000 毫秒总上限；响应头和空块不续期，截止时的数据／EOF 已过期，总截止优先。旧 v1 的 15 秒总超时保持原义，窗口、并发、驻留及流式限长不扩张。旧 29 款 Android 实验仅作历史上界，新 28 款需独立验收。

- 持续加载通过 Backend `f27898ec3b168b9e027b5d5abef43a0d3dafa242`（API `5.42.0-dev.20261022.1`）的独立运行策略 v2 接入，显式协商并绑定 manifest SHA；旧 manifest 及累计 limits 原义保留。网络窗口刷新、Web 无引用回收及 Mobile 固定快照注册是不同生命周期，不以抬上限、改字段含义或重启引擎替代持续读取。目录／策略元数据也计入网络窗口并按本地 64 KiB 预占、流式限长；策略不可用或不匹配时仅按已验证 v1 限额回退，不修改正文或 clipboard v2。

- 原系统字体约定覆盖 UI 和默认正文；按本次授权增加[作者选择的正文字体](thread-fonts.md)例外，不把原约定追溯解释为一直允许下载正文字体。主题、控件、元数据、标题等 UI 仍使用系统字体，Foundation 的空 `fonts`、三个字体角色与已发布产物保持不变。
- [Backend 已提交字体 v1](https://github.com/morenk/wenyousite-backend/blob/f27898ec3b168b9e027b5d5abef43a0d3dafa242/docs/markdown-text-font-v1.md)（`f27898ec3b168b9e027b5d5abef43a0d3dafa242`）拥有稳定 `fontId`、组合标记、独立读写能力及旧端覆盖保护；该固定快照为目录 `1.2.0`、28 款全部 `ready`，怪盗予告黑体原包与 OFL 派生分片已核验。小城退出当前可选目录、manifest 和 v2 原件额外槽；正文 Schema 仍保留该历史身份，旧 v1 原件规则与资源审计不清理。不把本地 `ready` 当成已发布或允许新写。
- revision 5 移除未发布候选站酷小薇体、加入怪盗予告黑体，另增日文 6 款与英文 6 款。两端消费 `designLanguage`，中文／日文／英文分别 12／10／6 款；缺失或未知值保留未分类／系统回退，不以汉字或字符覆盖推断语言。原字节镜像与来源哈希已整体同步上述提交；小城历史范围可保留、重排或移除，新增／扩展返回 409／40020，客户端保源并使用系统字体。移除未发布候选与历史身份兼容分开处理；已提交不等于已上线，不虚构退役迁移，也不据候选调整删除实际历史身份。
- 本仓新增只读测试镜像与 Schema／完整性验证，原始字节、来源路径和 SHA-256 见[来源记录](../tests/fixtures/text-font/source.json)，不分发运行时业务目录。既有颜色协议与语料镜像保留，字体与颜色的四种协商组合用字体 v1 语料验证，不覆盖旧色彩版本或删除兼容协议。
- 所有正文写入（含清空字体）声明 DTO 能力，缺能力仍拒绝旧端覆盖；新写默认关闭，关闭时保留／移除和无字体编辑规则由 Backend 拥有。`assetBaseUrl: null` 时禁止请求资源或第三方上游，未知、离线、缺字、完整性失败和超预算仅显示回退，保留正文身份。
- [摘要与剪贴板](thread-fonts.md#摘要与剪贴板)只澄清现有作用域：各类列表、搜索、通知和分享摘要默认字体且不加载字库，不回写源正文；合法结构化粘贴按目标能力保留格式，不支持字体的目标只去字体及其不支持的格式。纯文本、未知身份和外部 CSS 字体回默认；Mobile 系统剪贴板仍为纯文本。既有历史正文保源规则、剪贴板 v2、固定用例及协议版本不变。
- Foundation 只增加规范与测试依据，无 UI Token、机器体验 Schema、公开导出、生成物或版本变化，无需新 Tag／Release，消费者继续固定各自已发布版本，直接同步已提交 Backend 协议。若实现实际需要新 Foundation 运行时产物，仍须另行取得版本与正式发布决定。Backend 的 ID 兼容以实际版本和消费事实核验，不据候选名单变更猜测已上线或删除历史身份。
- 交付顺序为兼容后端 → 可读保源消费者 → 按后端能力开放新写。字体加载失败或缺字只做显示回退，不迁移原文或改写 `fontId`；回退消费者仍须遵守覆盖保护，不能静默保存去字体内容。旧 UI 字体删除记录与历史 Tag 保留，本次不授权删除兼容协议、发布或部署。

## Web 颜色创建（7.6.0）

- Web `text-color.creation` 从 `none` 扩展为 `secondary`，`textColor.web.picker` 从 `false` 改为 `true`，新增正文菜单、紧凑颜色行、同 popover 取色预览和键盘／焦点规则。原有导出与字段保留；针对旧布尔值和能力字符串的消费者断言须随正式升级更新。
- App 规则、五个预设、最多四个账号本机最近色及共享 `selection`／`caret` 生命周期不变；不将 App 的 48dp 用于 Web。
- 负责人已明确批准 `7.6.0` 升版、PR #37 合并及不可改写正式 Tag／Release；根包、Flutter 包、契约与 Manifest 同步，`schemaVersion` 保持 `3`。已发布的 `v7.5.0` 不改写。Web 消费者仅在正式发布后独立锁定 Tag，不消费候选 SHA 或复制常量绕过发布。
- 不改 OpenAPI／HTTP DTO、Backend 文本颜色 v1、能力开关、后端 fixtures 或外部剪贴板策略，无迁移或旧协议删除。回退时还原消费者入口与正式 Tag，已有彩色文档仍保源。

## 光标处先选色后输入（7.5.0）

- 在既有文字颜色能力内新增有效折叠光标输入色，文字选区继续仅改所选范围；`selection.application`、`empty`、`continuedTyping` 策略值更新，并新增 `selection.caret` 生命周期。公开导出和已有字段均保留，但消费者针对旧策略字符串的断言需随独立升级调整。
- 最近自定义色仍最多四个，预设、取色入口、原子排除、明暗原值、范围改色单步撤销和跨应用纯文本行为不变。未输入的颜色不写入文档／草稿，不新增空撤销记录；主动移动光标按新位置重新计算。
- 负责人已明确批准 `7.5.0` 升版、PR #36 合并及正式 Tag／Release，根包、Flutter 包、契约与 Manifest 同步，`schemaVersion` 保持 `3`。旧 Tag 不改写，Mobile 仅在正式发布后独立升级，Web 无需同步开放入口。
- 无 OpenAPI／HTTP DTO、Backend Markdown 文本颜色 v1、能力开关变更，无历史迁移或旧协议删除。回退客户端只关闭新输入交互，已经输入并保存的彩色文字继续按 v1 读取保源。

## 主题帖文字颜色候选

- 新增可选 `experiences.editor.textColor`、`experiences.elements.inline.textColor`、`text-color` 能力、Web `EDITOR_TEXT_COLOR_PROFILE`／`EDITOR_TEXT_COLOR_PRESETS` 和 Flutter `WenyouEditorTextColorContract`；`EditorCreationMode` 兼容新增 `none`，用于 Web 只读色／编辑保源而无取色入口。现有主栏布局、公开导出和语义值保留。
- 具体规则见 [主题帖文字颜色](text-color.md)。仅作者不透明 RGB 明暗原值保留，不调整或警告对比度；控件和默认正文仍使用既有主题语义。Backend 拥有受控 span v1、能力协商、旧端降级读取和覆盖保护，本仓不建第二套存储语法，不删除角色提及兼容。
- 本次保持既有 `7.3.0` 包与契约版本，新增能力建议后续 `7.4.0`，由负责人决定版本、合并及正式 Tag／Release。候选不是已发布 `7.3.0` 的一部分；消费者不得锁定候选 SHA 或复制新常量绕过正式发布。
- Backend 固定来源为 `1bc1986a936131cdacf259c0fd9443be0de1f026`；颜色 fixtures、节点 Schema 与剪贴板 v2 原字节镜像登记 SHA-256。旧端去色保留内联语义并转义字面块前缀，不因去掉标签把文字升级成标题或列表。
- 无历史数据迁移或旧协议删除。部署顺序为兼容后端 → 可读保源消费者 → 开启新写；回滚保留已有彩色正文和旧端覆盖保护。Foundation 检查不代表消费者、真机或隔离 E2E 验收。

## 正文音频候选

- 新增 `experiences.audio`、Web `./audio` 导出、Flutter `WenyouAudioContract` 及 `editor.audio`／`media.play`／`media.pause` 语义；不删除旧图标、编辑能力或普通链接。新增机器字段为可选，既有消费者仍可读取旧契约。
- [音频体验](audio.md)引用 Backend 已提交 `509dba4aa7d63525eed082cddc0d99a461dc8bfe`，固定语料以原始字节保存并登记 SHA-256。音频采用普通链接降级，不增加 Markdown 节点或版本；旧客户端可读取、编辑和往返保存。
- 上传入口在后端能力缺失时隐藏，播放依赖可信正文媒体投影。普通外链、内联、列表、引用、缺投影不升级为播放器；删除和草稿回收仍由 Backend 引用账本拥有。
- 本批保留包／契约版本 `7.2.1`，不覆盖正式 Tag。新增图标和生成 API 须待负责人明确版本、合并与正式 Tag，消费者随后通过独立升级提交锁定正式版本，禁止直接消费未发布提交。回退消费者继续把音频作为链接，存储和已发布契约不清理。
- 本批仅运行音频定向检查；全量测试／门禁按负责人明确要求留到授权合并阶段。无合并、发版、部署或真实存储写入。

## 持续隔离开发预览退役

- 日常 Web／Flutter 调试恢复各端普通开发入口按需启动，不再以真实快照、专用后端或会话控制器为前置条件；[长讨论验收](discussion-navigation.md#验收)同步该边界。
- 负责人手动体验与自动化验收分别记录；真实环境自动化仅只读，写入 E2E 继续核验独立资源并登记清理结果，不把普通开发入口视为自动化写入真实环境的授权。
- Foundation 只同步共享文档与 Cookie 验收用例，不变更机器契约、生成物、公开导出或包版本，不发布 Tag／Release，不要求消费者安装未发布提交。历史记录及业务兼容协议保留；本次不清理运行资源或执行部署。

## 长讨论编号定位候选

- [长讨论编号定位](discussion-navigation.md) 统一固定编号和精简面板；原 Web 楼中楼当前列表序号改为服务端稳定回复编号，不删除主楼 `floorNumber` 或既有帖子 ID 深链。
- Backend 采用兼容新增字段、历史编号回填与直接窗口接口；旧单向分页接口继续可用。Web／Mobile 在已提交契约稳定后接入，不能把候选视为已经部署或真人验收。
- 本次只补业务体验文档，不修改 Foundation 机器契约、生成物、公开导出或包版本，不创建 Tag／Release，消费者继续固定已发布版本。
- 回退消费者可恢复旧列表，保留 Backend 新增编号及历史迁移；编号分配后不回收重用。兼容清理需另行满足治理四项证据，不能伴随这次性能改造删除旧协议。


本文件记录 Foundation 契约的兼容影响；跨仓库旧协议清理继续遵循[治理仓库弃用登记](https://github.com/morenk/wenyousite-workspace/blob/main/docs/deprecation-register.md)。

## APP 下载恢复存储桶直连

- [共享下载规范](app-downloads.md)以 Backend `882889c5d8dc4a47893cb4fe913a0f68e536ce2f`（`5.37.0-dev.20261015.1`）为已提交事实源：新 `mobileReleasesAndroidDownload` 沿用既有 `AndroidDownloadInfoDto`，仅 `available`／`no_release`／`unavailable`；发布记录读取失败为 `503`，不复制 DTO。
- Web 显式点击查询信息，再无本站凭据 HEAD 固定 RainS3 对象并核验身份，最后原生 GET；失败不回退网关、不预取、不自动重试。桶负责文件流量／缓存，旧网关每日次数及带宽预算不适用于直连；公开 URL 不承诺撤回后立即失效。
- Mobile 保留 `/meta.updateUrl`、HEAD／GET、SHA-256、包身份和既有更新策略；发布工具不再默认 `--gateway`，但保留说明 `confirmedRevision`／`--notes-revision` 与原晋级事务。恢复地址不改写制品、promotion、TSV 或审计历史。
- 原网关文档移入[兼容范围](app-downloads-gateway-compatibility.md)，原 42 条共享场景逐条保留并标记 `legacy-gateway`；新增 `current-direct-storage` 场景。旧 `/api/v1/app-downloads/*`、Cookie、账本、发布模式与回滚仍保留，未获得无消费者等四项证据，不删除协议或停止服务。
- 交付顺序为兼容 Backend、受限流程恢复推荐桶 URL、核验 `/meta` 与新信息后切换 Web；Mobile 后续读取既有策略。此交付不代表已合并、部署、修改桶权限或完成旧 APP 实机验收，不发布 Foundation Tag／Release、不改 Token 或包版本。

## 公开 APP 下载与私有 APK 分发

本节保留原网关方案与兼容背景；下述本站文件、次数、预热及关闭公共读的要求仅属于旧网关模式，当前直连以[上一节](#app-下载恢复存储桶直连)为准，不据此触发新的部署或云权限修改。

- [共享下载规范](app-downloads-gateway-compatibility.md)与[固定验收用例](../tests/app-download-semantics-fixtures.json)规定匿名外观菜单直接下载：一次点击查询版本／状态、HEAD 校验后自动交给本站文件原生下载，状态就近呈现，失败显式重试。保留限流恢复、只读缓存及旧 APP 校验；HTTP 字段与精确来源由共享规范所引用的 Backend OpenAPI 拥有，不新增平行 DTO。
- 尚未发布的独立 Web `/download` 页面与二维码候选已取消；原 `qr-page-only` 用例退出当前验收清单，新增 `web-head-preflight` 覆盖点击后的预检与拒绝继续传输，其他用例同步直接入口行为。这不删除既有下载 HTTP 或旧 APP 协议，也不要求扩展运行时版本或发布 Foundation Tag。
- 移动设备首次访问 Web 可关闭提示新增设备判断、会话去重及 iOS 可继续网页用例；提示本身不请求 APK，Android 点击复用直接下载流程。桌面窄窗口不触发，处理／关闭后同一浏览会话不重复；这不新增 Flutter 提示记录或 iOS 安装包。
- `/meta` 字段结构、推荐／强制策略、原制品身份、历史记录和旧 APP 的 HEAD／GET 校验继续保留；存储位置与对外下载地址分离。固定 URL 不绕过撤回、暂停或缓存故障，公众请求不触发回源，也不回退公开桶。
- [每日下载次数](app-downloads-gateway-compatibility.md#每日下载次数)固定 Backend `10b7819ad4a15777490dad5ab9abb7ae961422fc`（`5.32.0-dev.20261003.1`，238 操作），新增北京时间每浏览器标识 3 次、共享 IP 10 次的保护。跨版本累计，获准文件 GET／Range 尝试与字节预算一起持久事务预留，预占后中断／失败不退，HEAD／信息／预占前拒绝不消费次数。`X-Download-Limit-Reason` 与 `Retry-After` 区分次数及其他限流，info 全局状态不受个体次数影响；不复制 DTO 或扩展 Foundation 运行时。
- 第一方 Cookie 由服务端签发，同源浏览器自动携带；名称始终为 `__Host-wenyou-download-device`，使用 `Path=/; HttpOnly; SameSite=Lax; Secure` 且无 Domain，不等于物理设备身份。持续隔离预览的专用名称与 HTTP 模式按 [Backend 退役说明（1fa648e04d576f8d52198b4f959204a744b4a0e2）](https://github.com/morenk/wenyousite-backend/blob/1fa648e04d576f8d52198b4f959204a744b4a0e2/docs/app-download-gateway.md#隔离验证)退出当前验收用例，旧预览配置拒绝启动。清除／禁用 Cookie 仍由 IP 限额兜底，无 Cookie 旧 APP 不需先访问 Web、调用 info 或增加 Cookie／新响应头支持；原配额、签名与轮换语义，以及路径、operationId、DTO、旧 metadata、`/meta` 与更新策略保留。取消这些兼容仍需独立证据评审。
- 出站账本 v1→v2 显式离线升级保留原字节累计和时钟，次数与签名状态持久化；重复升级、重启或合法密钥轮换不清零。旧 v1 程序拒绝 v2，不能通过删库、恢复旧账本或降版绕过额度；部署及回滚由 Backend／治理门禁决定，本次不执行迁移或清理历史。
- 新建独立只读凭据不再是部署前置条件，显式预热／修复允许复用已有存储凭据，不改原权限而影响上传或图片；公开网关不得持有、读取或继承 S3 凭据。预热配置隔离、限制文件权限并脱敏日志，代码固定 APK 目录且只调用所需读取操作；这是应用限制，不代表云端只读／仅 APK 授权，泄漏仍可能影响原凭据全部授权资源。开发仅用隔离样本，不读取真实密钥、复制生产配置或提前配置服务器。
- 本次只修改共享文档和验收用例，无设计 Token、机器契约、公开导出、生成物或包版本变化，不创建 Tag／Release。Web、Mobile 继续锁定各自现有正式 Foundation 依赖；不要求安装本任务未发布提交。
- 按兼容网关与发布工具、预热、切换 `/meta`／Web、旧 APP 验证、独立评审关闭 APK 公共读推进。仅涉及 APK 目录，不调整图片桶或共享实例开关；源码与隔离测试完成不代表真实云权限、界面、真机、合并或部署已验收。
- 迁移期间保留原制品与兼容协议；客户端可回滚消费者实现，网关故障按治理方案恢复已验证服务，不自动公开桶、清空预算或删除发布记录。兼容清理须另行满足治理证据门禁，本条不授权关闭公共读或删除旧协议。

## 私密主题邀请重复分享

- [私密主题邀请重复分享](interaction.md#私密主题邀请重复分享) 的当前 Web／Mobile 界面只提供“复制邀请链接”，取得并复用当前邀请。移除重复标题、说明、重置操作及 Mobile 邀请 Sheet；仅剪贴板失败时就地展示完整链接供手动复制。
- [Backend 5.29.0-dev.20261001.1 的私帖邀请契约](https://github.com/morenk/wenyousite-backend/blob/4db0cdf2c079fc8b66545c67849053cd74945f8a/docs/api-contract.md#私帖邀请链接重复分享) 的 PUT 继续原子取得或创建，POST、operationId、DTO 和旧客户端重置行为完整保留。移除界面入口不代表无消费者、协议弃用或授权删除；没有数据库迁移、token 轮换、历史链接恢复或成员清理。
- 原方案的“复制＋确认重置”界面在同一未合并反馈批次内改为单一复制；旧兼容端若主动重置，旧链接对所有访问者失效，已加入成员权限保留。当前消费端获取失败不回退 POST，也不显示重置确认。
- Foundation 仅同步共享体验与 Mobile 设置承载说明，无 Token、机器契约、公开导出、包版本或生成物变化，无需升级依赖、不创建 Tag 或 Release。标签和设置的局部排版不改写全局组件契约。
- 交付顺序仍为兼容后端，再接入 Web／Mobile。消费者回滚可恢复原界面与保留接口；已发生的重置不会随客户端回滚撤销。旧链接和历史成员不自动回填或恢复，合并、部署与负责人验收分别遵循治理门禁。

## 更新前与升级后一次性提醒

- [共享更新说明规范](mobile-releases.md)与 [Mobile profile](platforms/mobile.md#更新前与升级后提醒)改为更新前直接显示目标版本完整说明、升级后在合适启动显示实际安装版本说明。App 移除独立“查看更新”按钮、说明／历史页面及设置／游客历史入口；下节原方案记录保留，原“主动历史、升级后不弹窗”的约定由本节替代。
- 推荐按平台与目标构建号一次且可关闭，既有忽略记录继续有效；升级后依据可信安装基线识别升级，无记录的首次迁移也可用有效 Android 安装／更新时间确认覆盖安装并提示当前安装版，不声称知道旧构建。同构建重装可能触发这一次迁移提示；建立记录后按平台与构建号去重，冷启动、重建、登录切换、重装和 revision 修订不重复，跨多版只提示本次安装版。首次安装时间相同或证据不可用时不弹，失败不误记已展示。
- 强制更新先行并持续阻断，应用可用后优先升级后提醒，推荐择后且不叠窗；任何一次性记录或说明失败均不能解除强制策略。旧页面安全回退与旧忽略迁移纳入 Mobile 回归，不以删除本机提示记录来实现界面回滚。
- 此次是 App 交互替换，不是 Backend 协议弃用。保留已部署公开历史／详情 HTTP、历史数据、`/meta` 字段、后台草稿／确认快照、维护入口和发布门禁，旧消费者仍可调用既有接口；不据此宣称“无消费者”或授权清理兼容协议。
- 无 Foundation Token、机器契约、公开导出、生成物、包版本或 HTTP Schema 变化，不创建 Tag／Release，不要求消费者升级 Foundation 依赖。本次新增交互先交付文档提交与 PR 供 Mobile 实现，需另经负责人决定合并及发包；原任务上线授权不自动覆盖本修订。
- 消费者可回滚到旧界面实现并继续使用保留接口与已发布说明；保留可迁移的旧忽略及本机展示记录，不能借回滚改写发布历史或撤回已发布安装包。无新的系统通知／FCM 事件，不新增 iOS 发版。

## 后台预览与移动端更新说明文档

本节保留 [PR #23](https://github.com/morenk/wenyousite-foundation/pull/23) 合入时的原方案；其中主动历史入口与“无升级后自动弹窗”仅作历史记录，现行 App 行为以上节为准。

- [原共享更新说明规范](https://github.com/morenk/wenyousite-foundation/blob/d9001265030a52d5255c7cd52dc841833cc7afbb/docs/mobile-releases.md)补充人工纯文本摘要与条目、平台／版本名／构建号对应、草稿与已确认快照隔离、推荐横幅、完整详情、强制更新及主动版本历史；原 [Web](https://github.com/morenk/wenyousite-foundation/blob/d9001265030a52d5255c7cd52dc841833cc7afbb/docs/platforms/web.md#移动端更新说明管理与预览)与 [Mobile](https://github.com/morenk/wenyousite-foundation/blob/d9001265030a52d5255c7cd52dc841833cc7afbb/docs/platforms/mobile.md#更新说明与版本历史)仅补充平台呈现差异。
- 此项按兼容新增接入，保留既有 `/meta` 字段与推荐／强制升级策略。旧客户端不能展示新说明或新历史入口，仍按原升级流程工作；不将旧客户端无法显示说明误报为新功能已覆盖全部用户。
- 公开历史只收录晋级成功的已发布记录；后台草稿、待发布记录和未确认修正不对用户公开，编辑期间继续展示已确认旧快照。旧历史缺失使用明确空态，不编造文案、发布日期或迁移完成记录；读取失败不能伪装为空态或绕过强制更新。
- 无 Foundation Token、机器契约、公开导出、生成物或版本变更，不创建 Tag／Release，不要求消费者升级 Foundation 依赖。Backend 负责 API、存储、权限与发布事务；本登记不复制其 Schema，也不声明数据库迁移或线上晋级已完成。
- 先交付兼容后端，Web 与 Mobile 依据治理交付的 Backend 精确提交接入、检查并完成负责人验收；此文档可独立评审，不代表消费者、真实画面或发版流程验收已完成。无升级后自动弹窗、无新 FCM／系统推送事件，本次不新增 iOS 发版。
- 无旧协议删除项，不废弃旧下载与升级流程。消费者可回滚到原界面实现，Backend 的新增记录与已确认内容按其回滚方案保留；界面回滚不撤销已发布安装包。合并、正式发布、晋级与部署仍须另行明确授权，未来清理兼容协议另开 PR 并满足治理证据门禁。

## 移动端阅读滑块职责迁出（v7.2.1）

- 职责边界：移动端阅读进度、手动快翻和自适应阅读滑块改由 Mobile `ReadingScrollSpec` 独立拥有。Foundation `v7.2.1` 移除 `experiences.readingQuickScroll`、`experiences.adaptiveReadingScroll`、`READING_QUICK_SCROLL_MOBILE_PROFILE`、`ADAPTIVE_READING_SCROLL_MOBILE_PROFILE`、`AdaptiveReadingScrollMobileProfile`、`WenyouReadingQuickScrollContract`、`WenyouAdaptiveReadingScrollContract`、专属 `action.reading-quick-scroll` 语义／资产及两份现行规范文档；通用主题、动效、普通表单滑块和无障碍基础不受影响。
- 兼容事实：Mobile 当前 `origin/dev` 的 `pubspec.yaml` 仍精确固定 Foundation `v7.2.0`，`reading_quick_scroll.dart` 与 `reading_quick_scroll_overlay.dart` 仍引用 `actionReadingQuickScroll`／`WenyouReadingQuickScrollContract`；PR #66 的后续反馈尚未全部合入。发布 `v7.2.1` 不会自动升级或破坏这个固定消费者，也不代表迁移已完成。
- 交付顺序：Foundation 可按本次负责人明确授权先发布 `v7.2.1`；旧 Mobile 继续固定 `v7.2.0`。Mobile 后续先合入 `ReadingScrollSpec` 并清除两套 Foundation 阅读滑块引用，完成回归与回滚核验后，再通过独立 chore 固定正式 `v7.2.1`。存在旧引用的消费者不得直接升级。
- 版本取舍：公开 API 删除通常应提升主版本；负责人本次明确选择小版本 `7.2.1` 作为职责清理例外，根包、Flutter 包、契约与 Manifest 同步为 `7.2.1`，`schemaVersion` 保持 `3`。此决策不把破坏性删除描述为兼容变化，也不建立未来删除 API 可默认使用 Patch 的先例。
- 回滚与历史：既有 `v6.10.0`、`v6.11.0`、`v7.1.2`、`v7.2.0` Tag 及下方历史登记保持不变，可供旧消费者固定与回滚；已关闭 PR #21 的分支历史仅供追溯，不并入本清理。无 HTTP API、数据库或持久化迁移。

## 资料关注与粉丝计数口径修正

- [资料与列表计数](interaction.md#资料与列表计数)对齐 [Backend 5.27.1-dev.20260928.1 已提交契约](https://github.com/morenk/wenyousite-backend/blob/e807a3aa0cb15a626e5601eedc93f23c72d2e6c4/docs/api-contract.md#本人关注与粉丝管理)：仅统计当前查看者可见且未注销的账号，资料与关系列表口径一致，数值及 HTTP 字段继续由 Backend 定义，客户端不猜测或补数。
- 此次为既有计数口径纠错，字段、类型、接口、权限及双向拉黑语义不变；无字段弃用、关系行删除或数据迁移。游客公开资料保留既有最长五分钟缓存，后端修正部署后旧缓存自然过期，不要求生产清缓存，也不扩展原缓存失效机制。
- Foundation 仅更新共享说明，不改视觉组件、Token、机器契约、生成物或包版本，不创建新 Tag／Release，不要求 Mobile 升级现有 `v7.2.1` 依赖或重装 App。此登记只引用已提交契约，不代表后端修正已合并或部署，也不授权清理兼容协议。

## 本人关注与粉丝管理文档

- [本人关注与粉丝管理](interaction.md#本人关注与粉丝管理) 改为紧凑扁平行、关注／回关主按钮、已关注／互关浅底状态及共享菜单；明确 Mobile 同栏返回与计数页签、底部 Sheet，以及 Web 锚定 Dropdown、键盘和焦点边界。复用已发布的 controls、collections、feedback、overlays 和 accessibility 语义。
- 原候选文档中的“全部中性描边”“Mobile 固定第二操作行”和独立重复关系文字已由本方案取代，不作为消费者实现要求；该替换只涉及未发布页面设计说明，不删除既有 Token、组件 API 或 HTTP 协议。
- 菜单中的取消关注、移除粉丝按双向关系决定，互关时两个页签均可移除；私聊按能力、举报复用既有流程。拉黑与移除确认、共享行锁、结果不明只读核对和会话边界纳入验收；拉黑保持服务端既有关系与可见性语义，不新增自动取消双方关注。
- 无 Foundation Token、机器契约、公开导出、版本或生成物变更，无需升级消费者 Foundation 依赖，也不创建 Tag 或 Release。本文档不替代 Backend 的 OpenAPI、Markdown 契约和关系权限规则。
- 后端兼容接口先行，Web 与 Mobile 依据已提交契约接入并完成各自验收；保留既有列表深链与旧客户端接口，不在本次删除兼容协议。消费者需要回滚时恢复原关系管理页面实现，已发生的关系写入不通过界面回滚恢复。

## 全屏图片图集业务接入

- [图片呈现契约](images.md#全屏图集的业务接入) 补充五类图集分组、出现位置身份、双向加载会话、来源定位、当前图片操作与移动端缩放手势；[Flutter profile](platforms/mobile.md) 引用同一规则。
- 本次仅文档变化，无 Foundation Token、机器契约、公开导出或版本变化；不创建 Tag / Release，不要求消费者依赖未发布提交。既有完整来源、失败保留上下文和动画生命周期继续有效。
- Backend 新增兼容图集查询与正文图片出现索引，接口和迁移以其 [已提交契约](https://github.com/morenk/wenyousite-backend/blob/92b030a81f8957386e324fed477bd1e46faf65ea/docs/image-gallery.md) 为准；正式 Markdown、上传 API 和 `COMPLETED` 不变，旧入口继续可用。
- Web 本轮只同步新增 API 的固定 OpenAPI 与生成类型，现有界面保持原行为；Mobile 在兼容后端迁移、历史回填和校验完成后接入。此文档不代表消费者实现、真机或隔离 E2E 验收已完成。
- 不删除旧查看入口或媒体引用协议；移动端回滚可恢复原消费者提交，新增索引和兼容查询不要求删除。线上回填、合并、部署与后续兼容清理仍遵守治理门禁。

## 后台登录会话与记住设备文档

- [Web 后台登录与会话](platforms/web.md#后台登录与会话) 补充默认未勾选的七天登录选项、统一失效处理、临时故障重试、安全返回和跨标签页核验；仅更新体验文档，不新增 Foundation Token、公开导出、机器契约或包版本，无需消费者依赖升级。
- 接口和安全策略以 [Backend 5.25.0-dev.20260922.2 的账号与安全边界](https://github.com/morenk/wenyousite-backend/blob/1776156ef8234bbc6c6cf362558773cf555e4d8f/docs/modules/admin.md#账号与安全边界) 为准。登录验证省略或不启用记住设备时保持原短会话规则；既有数据库会话迁移为未启用，不延长原期限。固定七天模式不滚动续期，也不改变单会话、角色和账号状态校验、CSRF 或独立的高风险确认边界。
- 先交付兼容后端，再接入 Web；此契约引用不代表完整检查、界面验收、合并或部署已完成。本次不修改普通社区或 Mobile 登录体验，不创建 Tag 或 Release，不删除既有兼容协议。

## 综合管理后台文档

- [Web profile](platforms/web.md#管理后台) 补充后台专属的信息结构、密度、文案和交互验收边界；无 Foundation Token、公开导出、机器契约或版本变化，无需消费者依赖升级。
- 后台继续使用既有 `/station` 入口和页面地址；原举报与申诉流程、独立管理会话及服务端安全规则保留。本次文档不授权删除旧接口或兼容协议。
- 新增管理接口、统计字段、分类标签整理与审计迁移由 Backend 的 OpenAPI、Markdown 契约和弃用登记定义；已提交接口边界见 [Backend 综合内容管理（bc3fd94）](https://github.com/morenk/wenyousite-backend/blob/bc3fd941dab13a985088d024a04d72f8bf484dd6/docs/modules/admin.md#综合内容管理)。该引用用于契约对齐，不代表完整检查或验收已完成；Web 依已提交的兼容契约接入，Foundation 不定义第二套业务协议。
- 交付顺序为兼容后端再到 Web；合并、部署及未来旧协议清理遵守治理门禁。本次不创建 Tag 或 Release，也不改变 Mobile 或社区前台体验。

## 全局圆角层级收敛（v7.1.2）

- `profiles.radiusUsage` 新增用途映射，现有 compact/control/card/panel 圆角数值收敛；卡片间距仍为 8px/8dp，圆形头像、图标状态层及语义胶囊等明确例外不变。无 HTTP API、存储或数据迁移。
- 根包、Flutter 包、契约与 Manifest 同步为 7.1.2，`schemaVersion` 保持 3；Web 与 Mobile 分别锁定正式 `v7.1.2` Tag，回归按钮、表单、菜单、弹窗、内容卡片、“我的温油”内部区块、骨架、封面和大小字。旧 `v7.1.1` Tag 保持不变，可作为回滚来源；本次不分发独立安装包或部署产品。

## 内容卡片圆角与间距（v7.1.1）

- 新增 `radii.card = 10` 与 `collections.cardGap = 8`，分别用于浏览内容卡片／列表外框和彼此独立的内容卡片间距；连续列表行仍靠分隔线区分。原有 compact/control/panel 圆角、全局 spacing、页面边距与内部留白不变。
- Web 消费生成的 CSS 与 `COLLECTION_WEB_PROFILE.cardGap`，动态瀑布流的测量、定位和骨架间距须一致；Flutter 消费 `radiusCard` 与 `WenyouCollectionContract.cardGap`，保持 48dp 触控下限。
- `schemaVersion` 保持 3，无字段删除、HTTP API、存储或数据迁移。两端在正式 `v7.1.1` Tag 发布后独立锁定依赖、验证并提交；回滚时恢复 `v7.1.0` Tag 及对应消费实现，不改写历史 Tag。

## 普通内容日期展示（v7.1.0）

- `formatWenyouTime` 保留签名，但普通内容的绝对回退移除时分；新增 `formatWenyouDate` 用于完整日期悬停和读屏。`formatWenyouExactTime` 及安全、审计、温油账务、预约和到期的精确呈现保留，已有秒精度不能降低。
- 消费者升级时必须将普通内容的悬停和 Semantics 从精确时间迁移到完整日期，逐项核对精确记录正文；Foundation 共享用例不替代消费者界面验收。本任务不改 Mobile 或 Web 仓库。
- 无 HTTP API、OpenAPI、数据库或持久化变化；不删除或截断原始时间戳，无数据迁移。不清理旧兼容协议，本条不构成全体消费者迁移证据。
- 根包、Flutter 包、契约和 Manifest 同步至 7.1.0，`schemaVersion` 保持 3；客户端通过独立升级提交锁定正式 `v7.1.0` Tag，不消费 main 或未发布提交。回滚时恢复先前正式 Tag 与配套调用。

## 系统字体（v7.0.0）

- 破坏性变化：Schema 3 要求 `fonts: []`；三个家族角色固定声明系统字体及通用无衬线 fallback。旧具体家族、资源清单、字体 CSS 导出、字体依赖与许可内容不进入 v7。品牌 `displayGlyphFont`/`fontLicense` 字段由 `displayTypographyRole: "display"` 替代。
- Flutter 删除 `WenyouFoundationTypography.body/display/utility/chineseFallback`；`mobileFamilies` 保留语义映射，`mobileSizes/mobileLineHeights/mobileWeights` 保留尺度。TypeScript 保留 `TypographyFamilyRole`、`TYPOGRAPHY_FAMILIES`、`TYPOGRAPHY_USAGE`、`WEB_TYPE_SCALE` 与 `MOBILE_TYPE_SCALE`。
- 旧 v6.x Tag 不可改写，继续保留原资产、许可证和 API，供未迁移消费者与回滚使用。此版本准备不是全体消费者已迁移的证据，也不授权清理其他仓库兼容实现。
- 合并与正式 Tag 发布必须由负责人明确决定。Web 在 VPS、Mobile 在 Windows 各自通过独立提交锁定正式 v7 Tag，迁移字体导入、注册、预加载和家族引用，再完成平台构建与代表性页面验收；不得锁定 main 或未发布提交。
- 验收：`pnpm generate`、`pnpm check` 覆盖 Schema、反向用例、语义角色与尺度同源、Manifest 及生成物；`pnpm check:package` 实际打包并检查完整归档，不接受字体文件、旧字体名称、字体依赖或失效导出。Flutter 真机与 Web 浏览器验收由消费任务完成。
- 风险与回滚：系统字体会改变中文字形、数字宽度和换行；需检查品牌、列表、正文、编辑器、缩放与溢出。回滚必须同时恢复原 v6.x Tag、依赖锁及配套消费实现，不能只降包版本。无 HTTP API、持久化或数据迁移变化；数学字体、系统等宽字体、平台图标字体不在本次范围。

## 右侧纵向阅读快翻（v6.11.0）

- 新增 `experiences.readingQuickScroll.mobile` 和生成的 Flutter/Web 读取常量；对已发布 Tag 无修改，不删除既有导出或图标资产。
- 新版移动快翻以右侧轨道与滑块提供开启反馈，替代 v6.10.0 的底部位置状态与收起反馈。该例外只限本阅读工具，不改变普通 Toggle 规则。
- 消费者必须等待正式 Tag，在独立依赖升级提交后迁移布局；Foundation 检查不代替移动端 Widget、真机交互和性能验收。旧消费者继续使用原 Tag；回滚时恢复旧 Tag 与配套底部工具栏实现。
- 不新增后端契约、持久化或数据迁移；本次不清理其他兼容协议。

### 自适应阅读滑块（v7.2.0）

- 新增可选 `experiences.adaptiveReadingScroll.mobile`；主题详情、独立楼中楼和动态详情可接入明确快滑自动唤醒，动态信息流排除。新代码使用 `ADAPTIVE_READING_SCROLL_MOBILE_PROFILE`、`AdaptiveReadingScrollMobileProfile` 和 `WenyouAdaptiveReadingScrollContract`。
- 新页面不显示主题帖右上角快翻按钮，不使用居中 360dp 短轨或开头／末尾／重试／收起操作卡。展开滑块短点按由滑块消费但不动作，轨道点按继续透传。
- v7.1.2 的 `experiences.readingQuickScroll.mobile`、`READING_QUICK_SCROLL_MOBILE_PROFILE`、`WenyouReadingQuickScrollContract` 与图标语义／资产完整保留原字段、数值和源码 API；旧组件可稳定升级，不添加 Dart 弃用注解，也不把旧名别名到新形状。
- 普通 pointer-up 先应用最后输入并停止末端跟随，不作为取消清理；取消不应用尚未绘制输入，controller dispose 与其他作用域清理触发器清除排队动作和计时器。
- 根包、Flutter 包与契约以 `7.2.0` 发布，`schemaVersion` 保持 `3`。旧消费者可直接升级并继续使用兼容组件；Mobile 新实现仅在锁定正式 `v7.2.0` 后迁移到自适应 profile。回滚时恢复 `v7.1.2` Tag 与配套消费实现。

## 阅读快翻图标（v6.10.0）

- 兼容新增 `action.reading-quick-scroll`，既有图标语义、图形、公开常量与通用 Toggle 可见反馈规则保持不变；无弃用或删除项。
- Web 与 Flutter 产物同源生成；旧客户端继续锁定原正式 Tag，新入口仅在正式发布后通过独立消费者升级提交接入。该能力自 `v6.10.0` 提供，不属于 `v6.9.0`。
- 本次没有 HTTP API、OpenAPI、持久化或数据迁移变化。移动端按钮位置、tooltip、无障碍与工具栏显隐由消费者任务验证，本任务只交付 Foundation 契约和资产。
- 回归覆盖：`pnpm check` 检查新语义的公开 Web 导出、跨端同源 SVG、无实心变体、生成产物与清单完整性；消费者运行时回归随正式 Tag 升级完成。
- 回滚方式：消费者保持或恢复先前正式 Tag；保留既有图标映射，不删除历史兼容协议。

## 动态帖动态图播放候选规则

- 规则位置：`contracts/foundation.v1.json` 的 `experiences.images.momentPlayback`，说明见 [图片呈现契约](images.md#动态帖动态图播放)。
- 此变更只限定动态列表与详情的呈现、资源选择和生命周期，不增加或删除 API 字段、数据库字段、媒体资产或旧协议。
- Foundation 版本保持不变；候选规则须经 PR 评审，正式发布版本、Tag 和 Release 另由用户明确决定。客户端不得把此候选提交当作已发布 6.9.0 消费。
- 不清理主题帖播放兼容、不回填历史媒体、不删除既有派生图。未来如需协议清理，另开独立 PR，并先取得无消费者、数据已迁移、回归覆盖和回滚路径四项证据。


上述已合入 main 的动态播放规则随 `v6.10.0` 发布；原候选阶段记录保留用于追溯。
