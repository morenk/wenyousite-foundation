# Foundation Changelog

## 7.6.1

- 统一 Web 与 Flutter 的五档等级徽标。浅色从灰白过渡到浅粉，深色对应低彩度灰粉。6 级起继续柔和过渡，最高档不再反转文字和底色。
- 等级经验条使用本档 `foreground` 填充，轨道保持 `muted`。补充两种主题的文字与进度条对比度检查、相邻档位过渡回归及 Web 和 Flutter 产物核对。
- 保留 `Lv.N`、尺寸、五档分界、历史标识和 `schemaVersion` 3。消费者在正式 Tag 发布后分别升级。

## 7.6.0

- `web`：颜色创建扩展为正文菜单内的二级能力，默认 T、五个预设与自定义同排，最近色存在时再独立显示一行；自定义 RGB 在同一 popover 替换内容，支持选区改色与先选色后输入。
- `shared`：预览不改文档，应用／取消恢复正文焦点和选区；共享光标生命周期、五个预设、最多四个账号本机最近色及 Mobile 规则不变。
- `compatibility`：保留公开导出和字段，更新 Web picker 与创建能力并增加平台规则；HTTP、Markdown v1、能力开关和外部剪贴板策略不变，无迁移或旧协议删除。
- `release`：负责人明确批准 7.6.0 升版、PR #37 合并及不可改写正式 Tag／Release；根包、Flutter 包、契约与 Manifest 同步，schemaVersion 保持 3。Web 在正式发布后独立锁定 Tag，发布不触发产品部署或代表消费者已验收。

## 7.5.0

- `mobile`：主题帖正文允许在有效折叠光标先选色后输入，含空正文；连续输入、输入法组合输入和换行保留显式色，主动换位置或替换／重开文档重新计算。
- `shared`：区分未选择、显式 RGB 与默认输入色，取消恢复原状态；选色本身不改变正文、草稿或撤销栈。选中文字仍只改范围，粘贴保留源格式，原子不染色。最近自定义色保持最多四个。
- `compatibility`：保留公开导出和字段，更新三个 selection 策略并新增 caret 规则；消费者旧策略断言需同步升级。HTTP、Markdown v1、五个预设和 Web 无取色入口保持不变。
- `release`：负责人明确批准 7.5.0 升版、PR #36 合并及不可改写正式 Tag／Release；根包、Flutter 包、契约与 Manifest 同步，schemaVersion 保持 3。消费者在正式发布后独立锁定 Tag，发布不触发产品部署。

## 7.3.0

- `shared`：新增文件上传、紧凑正文播放器、点击加载、单页互斥播放、后台暂停和显式重试的共享体验契约；默认展开工具栏，主题与回复共用本机布局。
- `icons`：新增 `editor.audio`、`media.play`、`media.pause`，从固定 `lucide-static@1.28.0` 生成 Web 与 Flutter 资产。
- `release`：负责人已明确批准发布 `v7.3.0`；根包、Flutter 包与契约版本一致，`schemaVersion` 保持 `3`。客户端在正式 Tag 后独立升级，不改写旧 Tag，不触发产品部署。

## 未发布文档

- `shared`／`web`／`mobile`：补齐[登录、游客入口与连续使用](docs/experience-guidance.md)的操作规则和离线验收向量。明确主次按钮、会话隔离、安全回跳、搜索正文、本机续读、单侧未读、码点计数、草稿统计与减少动态效果。增加 Backend 5.46 与 5.47 的未读翻页、私聊引用、首条未读、楼层收藏和首页关系回归，提供 `test:experience`、分组结果比对及只读 Git 来源检查。沿用正式 `v7.6.1`，不改机器契约、发布版本或生成物。

- `shared`／`web`／`mobile`：固定 Backend 完整实现 `fe8bab7a7d64c661136ad87ada41c0c3d14ead50`（API `5.46.0-dev.20261217.1`）的导出协议夹具、规范原字节镜像与最小 OpenAPI 投影；核对初始实现与整合版的导出协议一致。明确 ZIP、精确图片超限重试、v6 身份源和资源边界，保留原 11 个共享 ID 并扩展为 13 项；增加只读 Git 来源对照和离线防漂移检查。正文断言仍由生产者测试拥有，通用 413 未列入源错误码枚举的风险显式登记。无机器契约、生成物或版本变化，不需要 Foundation 发版。

- `shared`／`web`／`mobile`：补齐全项目动效与加载语义、两端映射、入口清点和 20 项消费者验收用例；约束真实进度、快速完成、连续编辑回填、定位、末段帧耗时、资源复用、减少动态效果及生命周期。新增 `test:motion` 防漂移检查并纳入 `pnpm check`，继续使用正式 `v7.6.0`，机器契约、生成物、包版本及 Backend API 不变；共享静态检查不代替消费者运行与视觉验收。

- `shared`／`web`／`mobile`：同步 Backend `2db4ef1254c7738966dc28b1cd1fc10dcb19da47`（HTTP `5.44.0-dev.20261024.3`）的 Wenyou 自动样张默认文案，保留旧提交、失败重试及自定义样张快照；归档旧 `.2` 语料并核验 HTTP 形状不变，记录两端 PNG 消费与 Web 管理页回退同步依据。字体协议、上传格式、历史不可变资产和 Foundation 版本不变。

- `shared`／`web`：固定 Backend `2b8abf3b6ae23c94dd843dfd6ce72865554a657e` 的后台三字段上传、授权确认、恢复及原子多语言顺序契约；新增三份原字节镜像和共享检查，覆盖跨页筛选、许可原文、版本复用与发布历史。补充可选／可空的 job submissionId 与准确绑定恢复语料，同步旧补充资料、自定义样张及兼容回退边界；最终运行来源已同步，OpenAPI／夹具与恢复契约逐字节不变，更新排序上限处理和实现状态；消费者联验独立进行，协议、历史镜像及正式版本不变。

- `shared`／`web`／`mobile`：固定 Backend 运行时提交 `62a0313a75c85e42dfa39cd09b7cc90ae5c34186`（HTTP `5.43.0-dev.20261022.3`），同步审计动作／目标枚举投影和来源摘要，区分后端实现与隔离验收、公共部署及尚待 Android 的联合同会话验收；运行时不再描述为固定 503 占位。

- `shared`／`web`／`mobile`：同步动态支持就绪门槛与 v1 固定映射防降级契约；同会话激活后禁止退回旧资源通道，墓碑优先，暂时失败保留可信状态。补充 9 条状态路由与 6 条能力降级语料，记录旧二进制公共字节不可追撤限制。

- `shared`／`web`／`mobile`：同步可信 v1 导入保留原 family 的契约，manifest v2 同时接受新构建与已核验历史 alias；共享相同 SHA＋family 零新增原生注册语料，跨协议共用账本，不将静态检查当成 Android 原生证据。

- `shared`／`web`／`mobile`：同步 Backend `62a0313a75c85e42dfa39cd09b7cc90ae5c34186` 的动态正文 v2／运行策略 v3、七份原字节镜像与独立测试；明确不可变版本、三个状态权限、64 KiB 截页、30 秒负缓存及追加账本。保留 17 项跨仓验收矩阵，旧协议镜像、运行时产物及版本不变；后端运行时已实现且通过后端验收，公共部署及两端联合会话验收另行记录。

- `shared`／`web`／`mobile`：明确历史小城粘贴时仅过滤插入片段的退役字体，保留文字和受支持格式；原帖解码／编辑保源及动态目标去全部字体的规则不变。

- `shared`／`web`／`mobile`：同步目录／manifest `1.2.0` 与显式进度超时策略，移除小城当前选择及 v2 原件槽，保留历史身份和旧资源审计。合法分片持续有进度可超过 15 秒，停顿 15 秒或总传输达到 600,000 毫秒取消，预算不立即退款；新增生产者传输轨迹镜像，旧 29 款 Android 数据不转作新 28 款验收。

- `shared`／`web`／`mobile`：同步 Backend `f27898ec3b168b9e027b5d5abef43a0d3dafa242` 的独立运行策略 v2、原字节测试镜像及持续加载验收矩阵，区分窗口网络额度、Web 可见 lease／无引用回收及 Mobile 固定快照去重注册；临时错误静默恢复，完整性／解码／撤回隔离。目录／策略元数据共用网络窗口并流式限长，Web 以 SFNT 估算记驻留，Mobile 按本地接受边界重算固定快照；旧不可变 manifest 与累计语义、正文／剪贴板格式及 Foundation 版本不变。

- `shared`／`web`／`mobile`：明确自定义字体只作用于主题正文阅读／编辑，各类列表、搜索、通知和分享摘要使用默认字体且不加载字库；按粘贴目标保留合法字体或移除字体并保留受支持格式，纯文本、未知身份及外部 CSS 回默认。保留源正文身份和 Mobile 系统剪贴板纯文本边界，不修改协议、固定语料或版本。
- `shared`／`web`／`mobile`：同步 Backend 当前目录 `1.2.0` 的 28 款与 `designLanguage`，中文／日文／英文分别 12／10／6 款；缺失或未知值保留未分类／系统回退，分组和扩充不触发全量预载。补充假名额外分片、真实缺字与小城历史身份保源规则，不放宽通用上限。
- `shared`／`web`／`mobile`：测试镜像固定 Backend `f27898ec3b168b9e027b5d5abef43a0d3dafa242`（OpenAPI `5.42.0-dev.20261022.1`，28 款全部 `ready`），保留原字节和哈希，补齐怪盗原包锁定及资源就绪状态。四种字体／颜色协商、所有正文写入 DTO 能力、关闭新写保源、未发布资源不请求及许可归属规则继续生效；无 Foundation 运行时或版本变化。
- `shared`／`web`／`mobile`：补充[主题帖正文字体](docs/thread-fonts.md)的业务边界，保留 UI 与默认正文系统字体；字体目录、资源及与颜色组合的存储协议归 Backend。规定局部选字、格式保留、轻量预览、最近使用、按需加载、失败可读与滚动稳定，以及安装包、磁盘、内存和流量验收；不增加 Token、运行时导出、生成物或 Foundation 版本。
- `shared`／`web`／`mobile`：编辑器段落对齐改为居中、居右两个独立 Toggle，居左为隐式默认，再点已选项恢复居左；统一互斥、混合选区及宽工具栏／“更多”的交互。明确编辑器格式与段落 Toggle 使用既有 accent 色对和平台控件圆角角色作为选中态，保留通用互动图标、禁用与平台触控规则；不变更 Markdown 协议、机器契约、Token 或包版本。
- `shared`／`mobile`：私密邀请界面收敛为单一“复制邀请链接”，移除标题、说明、重置和 Mobile 邀请抽屉；只有剪贴板失败时就地提供手动复制。明确设置页待保存修改、全部标签展示、切号与迟到响应边界，旧 POST 和成员语义保留兼容。仅文档变化，无 Foundation 版本或生成物变化。
- `shared`：资料关注／粉丝计数与同一查看者的关系列表采用可见且未注销账号口径，引用 Backend 已提交契约，保留游客既有缓存边界；无字段弃用、关系删除、迁移、客户端补数或 Foundation 包版本变化。
- `shared`／`mobile`：更新说明改为更新前与升级后的一次性弹窗，App 移除独立查看与历史入口。明确目标／实际安装身份、旧忽略兼容、本机去重、失败重试和强制优先的串行规则；Backend 历史／详情 HTTP、数据、后台维护与发布门禁保留，原方案留作历史。不修改机器契约、HTTP Schema 或包版本，不自动合并或发包。
- `shared`：补充后台预览与移动端更新说明的共享展示语义，覆盖人工纯文本摘要与条目、版本身份、已确认快照、推荐与强制更新、已发布历史及读取失败。Web 与 Mobile 复用现有平台样式和无障碍规则；不变更机器契约、生成物或包版本，不代表消费者已实现或上线。

## 7.2.1

- `breaking`：移动端阅读进度、手动快翻和自适应阅读滑块迁回 Mobile `ReadingScrollSpec`；移除 `experiences.readingQuickScroll`、`experiences.adaptiveReadingScroll`、对应 TypeScript／Flutter 公开常量、专属 `action.reading-quick-scroll` 语义与现行规范文档。通用主题、动效、普通表单滑块和无障碍基础保持不变。
- `release`：负责人明确决定将本次破坏性职责清理作为小版本 `7.2.1` 发布，`schemaVersion` 保持 `3`。Mobile `origin/dev` 仍固定 `v7.2.0` 并引用旧 API，因此新 Tag 不会自动影响当前消费者；Mobile 后续必须先清除引用，再通过独立 chore 固定新正式 Tag。旧消费者须继续锁定 `v7.2.0`，不得直接升级。

## 7.2.0

- `mobile`：主题详情、独立楼中楼和动态详情以右侧自适应细条替代主题帖右上角快翻按钮；动态信息流排除。细态 2×24dp、展开态 8×56dp、展开命中区至少 48×64dp；展开态保留 24×64dp、surface 0.92 的局部底衬，细态无底衬且不增加整轨背景。滑块沿全部可用阅读高度映射且不改变正文视口。
- `interaction`：机器化快滑采样、排除唤醒源、手势归属、180ms 展开、直接跟手、冻结拖动几何、松手最后输入、1500/240/600/180ms 收细淡出时序、慢读 1500/180ms 时序、动画中续展开和 reduced motion。
- `accessibility`：TalkBack 持续提供 adjustable slider、每次移动一个视口；键盘焦点保持展开并支持方向键及 Home/End。无可滚动内容隐藏。
- `compatibility`：新增独立 `experiences.adaptiveReadingScroll.mobile`、`ADAPTIVE_READING_SCROLL_MOBILE_PROFILE`、`AdaptiveReadingScrollMobileProfile` 与 `WenyouAdaptiveReadingScrollContract`；v7.1.2 的 `experiences.readingQuickScroll.mobile`、`READING_QUICK_SCROLL_MOBILE_PROFILE`、`WenyouReadingQuickScrollContract` 及 `action.reading-quick-scroll` 完整保留字段、数值和源码 API，不添加 Dart 弃用注解，也不别名到新形状。
- `release`：根包、Flutter 包、契约与 Manifest 同步为 `7.2.0`，`schemaVersion` 保持 `3`；新增能力为可选机器字段，旧消费者可稳定升级。Mobile 仅在正式 `v7.2.0` Tag 发布后通过独立提交接入自适应能力。

## 7.1.2

- `profiles`：统一圆角角色，Web compact/control/card/panel 为 6/8/10/12px，Flutter 为 8/8/10/12dp；增加 `radiusUsage` 映射，让按钮、表单、内容卡片、账户区块及浮层各用对应角色。
- `generated`：同步 Web CSS、`RADIUS_USAGE` TypeScript 导出和 Flutter 常量；头像圆形、语义胶囊及行内 em 圆角保留。根包、Flutter 包、契约与 Manifest 同步为 7.1.2，`schemaVersion` 保持 3；客户端锁定正式 `v7.1.2` Tag。

## 7.1.1

- `collections`：Web 与 Flutter 的独立内容卡片间距统一为 8px/8dp；连续列表行继续通过分隔线组织，不加行距。新增 Web CSS、JS/TypeScript 和 Flutter 生成常量。
- `profiles`：两端内容卡片与列表外框圆角统一为 10px/10dp；新增 Web `--radius-card` 和 Flutter `radiusCard`，保留控件、面板圆角及通用 spacing。
- `compatibility`：按负责人明确决定以补丁版本发布；根包、Flutter 包、契约与 Manifest 同步为 7.1.1，`schemaVersion` 保持 3。消费者仅锁定正式 `v7.1.1` Tag，旧 `v7.1.0` Tag 保持不变；无 HTTP API、存储或数据迁移。

## 未发布文档

- `web`：补充综合管理后台的信息结构、PC 紧凑表格、精简文案、详情返回状态恢复及体验验收要求；只限定后台，不新增 Token、不修改机器契约或包版本，Backend 继续拥有接口和业务事实源。

## 7.1.0

- `formatting`：普通内容不足 72 小时保留相对时间，满 72 小时与未来时间按同年 `MM-dd`、跨年 `yyyy-MM-dd` 回退；悬停与读屏只暴露完整日期。
- `api`：新增 JS/TypeScript 和 Dart 等价 `formatWenyouDate`；保留 `formatWenyouTime` 签名与 `formatWenyouExactTime` 完整日期及时分行为。安全、审计、温油账务、预约和到期时刻保留精确呈现，已有秒精度不降低。
- `validation`：新增跨语言共享时间用例，覆盖相对阈值、未来、跨年、本地时区与 DST；JavaScript 测试纳入 `pnpm check`，Dart 验证命令见 `tests/README.md`。
- `compatibility`：根包、Flutter 包、契约和 Manifest 同步为 7.1.0，`schemaVersion` 保持 3。原始 API/存储时间戳保持不变；消费者锁定正式 `v7.1.0` Tag，并配套迁移普通内容悬停与读屏、核验精确记录正文。既有发布与回滚路径保留。

## 7.0.0

- `breaking`：`schemaVersion` 升为 3，三个排版角色均使用系统字体，fallback 为通用无衬线；保留支持字重、字号、行高和使用场景。
- `package`：`fonts` 为空，移除捆绑字体、字体加载 CSS 入口、字体依赖、字形校验脚本及字体许可证；保留图标及其许可证。
- `brand`：品牌来源以 `displayTypographyRole: "display"` 替代具体字形与字体许可字段。
- `api`：TypeScript 保留家族角色、家族定义、使用语境和类型尺度；Flutter 删除具体家族名与中文 fallback 常量，保留语义映射和尺寸、行高、字重 API。
- `validation`：新增系统字体 Schema 反向用例与实际 tarball 内容检查，平台文档明确消费者迁移和验收要求。
- `compatibility`：根包、Flutter 包、契约和 Manifest 同步为 7.0.0；通过正式 `v7.0.0` Tag 发布，消费者独立升级。旧 v6.x Tag 不可变，继续供未迁移消费者及回滚使用。下列历史记录保留原版本行为，具体旧家族与资产可从对应 Tag 追溯。

### 随本版本包含的既有文档

- `shared`：补充发布后主贴发言权限的管理表单体验，关联 Backend `5.21.0-dev.20260911.1` 契约；复用现有权限用语与字段层级，说明主贴和子贴权限边界，不增加设计 Token 或提升版本。
- `web`：主贴权限融入现有选择控件和统一保存表单，保留桌面密度、键盘操作与焦点。
- `mobile`：主贴权限融入既有设置行、通用选项 Sheet、自动保存和离开等待，保留小屏、字体缩放与触控体验。

## 6.11.0

- `docs`：本版本包含 main 已通过 PR #4 合入的主题封面播放文档（`docs/images.md`）；这是既有合入内容，不属于本次纵向快翻新增实现。

- `mobile`：新增右侧纵向阅读快翻的几何、颜色角色、局部底衬透明度、手势和无障碍机器契约，以悬浮滑块和局部操作卡替换底部工具栏开启反馈，保持正文视口不变；松手允许最后输入在下一帧完成，但不继续跟随新增内容，取消、关闭和作用域切换清除待执行更新。
- `shared`：生成 `WenyouReadingQuickScrollContract` 与 `READING_QUICK_SCROLL_MOBILE_PROFILE`，图标语义与资产保持不变；新增 Schema 反向用例及主题后景对比、生成同源检查。
- `compatibility`：旧消费者继续锁定已发布 Tag；移动端需独立升级后迁移布局和验收。无 HTTP API 或存储变化；根包、Flutter 包与契约同步至 6.11.0，消费者通过正式 Tag v6.11.0 独立升级。

## 6.10.0

- `shared`：兼容新增 `action.reading-quick-scroll`，映射固定 Lucide 1.28.0 的 `move-vertical`；生成 Web SVG、类型、Flutter 常量与同源资产。
- `mobile`：规定阅读快翻图标位于“定位最新回复”右侧，无常驻“快翻”文字；tooltip/无障碍名称为“快翻”，底部位置状态与“收起”提供可见开启反馈。
- `compatibility`：既有图标语义保持不变；根包、Flutter 包和契约同步至 `6.10.0`，消费者通过正式 Tag `v6.10.0` 独立升级。无 HTTP API 或存储协议变化，见 [兼容登记](docs/deprecation-register.md)。

- `shared`：补充 Backend Markdown v5 既有对齐块的跨端可观察语义；合法顶层块不要求前置空行，阅读、编辑、草稿和复制保持逐块对齐、文字及可见空白行，不泄漏或增殖隐藏标记。
- `web`：要求阅读与 Milkdown 编辑共享协议边界语义，覆盖紧接前文与连续对齐块。
- `mobile`：以共享用例验证 Markdown↔Quill Delta、阅读与真实编辑往返，保留独立图片已有对齐语义。
- `shared`：正文保留实际连续空格、行首和行尾空格及可见行；摘要保持紧凑，不把空格布局自动推断为竖排、表格或等宽字体，也不承诺不同字体与容器逐像素一致。
- `shared`：当前编辑内容转换或校验失败时阻止旧正文提交，保留可编辑内容和明确错误；真实页面验收覆盖无写请求及修正后保存。
- `docs`：语法事实源仍归 Backend；该文档补充本身不修改数值或机器契约，随本次版本发布。

- `shared`：包含 main 已合入的动态帖动态图播放契约及回归 fixtures，详见 [图片呈现契约](docs/images.md#动态帖动态图播放)。

## 6.9.0

- `shared`：补充功能页面、区块与子区块标题语境；资料与账号设置、帖子管理和站务界面统一使用当时捆绑的 body 字体 600，保留字号、行高及内容阅读标题的当时捆绑的 display 字体。
- `web`：功能标题覆盖站务登录、邀请接受、管理中的帖子名称与操作弹窗；不改变普通认证、创建/草稿续写及内容浏览界面。
- `mobile`：记录 Windows 消费端接入要求；保留既有全局排版角色，本次不升级移动端客户端。

## 6.8.0

- `editor`：Web 标准与无草稿密度将行内代码提升到常用工具栏，并把链接收进“更多”；宽栏继续同时直出两项，紧凑栏继续同时收纳，能力与 Markdown v4 契约均不改变。

## 6.7.0

- `editor`：新增普通段落与 H2/H3 的左、中、右对齐能力；Web 宽栏使用单一对齐入口，收纳栏和 Flutter 通过“更多”展开，列表、引用、图片与分隔线不参与。
- `icons`：新增左对齐、居中和右对齐语义图标，Web 与 Flutter 继续消费同源 Lucide SVG。
- `contract`：编辑器绑定 Markdown v4；具体块级存储、剪贴板与兼容规则仍由后端正文契约拥有。

## 6.6.2

- `elements`：修正可点击主题标签为仅保留 `#` 与 `brandStrong` 粉色文字的纯文字入口，移除常驻底色、描边和胶囊形状；悬停下划线、焦点环与平台最小命中区继续提供可点击反馈。
- `compatibility`：Web 与 Flutter 继续生成原有主题标签 surface、border 与 hover surface 常量，但统一为透明值，避免消费者升级时发生符号级破坏。

## 6.6.1

- `elements`：正文分隔线首选占正文可用宽度的 50%，继续以居中短线与圆点区别于楼层、卡片和列表项的满宽边界；5em 保留为旧渲染器兼容回退。
- `elements`：可点击主题标签改用 `accent/onAccent` 粉色色对、`primary` 描边与悬停底色，以 `#`、颜色、命中区和焦点共同表达标签浏览入口，不借用点赞专色。
- `generated`：Web 新增主题标签颜色与字重 Token，Flutter 新增分隔线宽度比例和主题标签颜色常量；实际 Flutter 客户端升级仍须在 Windows 环境完成。

## 6.6.0

- `elements`：正文分隔线改为居中的 5em 短线与品牌圆点，以长度、位置和形状区别于楼层、卡片和列表项的满宽边界；Markdown thematic break 语义保持不变。
- `web`：新增分隔线颜色、短线宽度、圆点与纵向节奏 Token，供阅读态和编辑态统一消费，并同时覆盖亮色与黑夜模式。
- `mobile`：生成等价的线宽、短线宽度、圆点和间距常量；实际 Flutter 客户端升级仍须在 Windows 环境完成。
- `compatibility`：保留既有 `divider.color` 与 `divider.widthPx` 字段，新布局字段为兼容新增。

## 6.5.1

- `web`：修正黑夜系统偏好回退生成 CSS 末尾的多余闭合花括号，并新增 CSS 块结构门禁，避免无效 Token 样式进入消费者构建。

## 6.5.0

- `shared`：新增“跟随系统、亮色、黑夜”主题偏好契约与温暖墨紫黑夜色板；默认跟随系统，显式偏好由客户端本机持久化，图片与内容结构不随主题改变。
- `color`：拆分柔和容器 `primary`、主要行动 `actionPrimary` 与结构强调 `brandStrong`，并为两种模式校验正文、色对、控件边界和等级层次的对比度。
- `web`：生成显式主题选择器、系统偏好回退、`color-scheme`、黑夜阴影/遮罩和图片查看背景，并新增 `@wenyousite/foundation/theme` 供首屏解析与切换器消费。
- `mobile`：生成 `WenyouFoundationDarkPalette`、`WenyouFoundationTheme` 与黑夜等级契约；实际 Flutter 客户端升级仍须在 Windows 环境完成。
- `icons`：新增系统、亮色和黑夜三个外观语义图标，继续复用固定 Lucide 母版。
- `compatibility`：亮色视觉与既有公开 Token 保持兼容；新主题能力和主要行动角色均为兼容新增。

## 6.4.0

- `brand`：发布“文”与油管加油枪组合标识、应用图标和“最温油的文字共创社区”正式文案，资源按源稿、Android、Apple、Web 与 Flutter 运行时分层治理。
- `mobile`：固定启动页 96dp、认证入口 48dp、首页标题栏 24dp 的品牌尺寸与可访问性语义；原生启动层保持静态，完整文案进入 Flutter 第一帧。
- `generated`：新增 `@wenyousite/foundation/brand`、Flutter `WenyouBrandContract` / `WenyouBrandMark`、平台同步资源与品牌 Manifest。
- `governance`：新增 PNG 尺寸、透明度、Android adaptive 安全区、主色和全量哈希门禁，设计导出目录不再作为客户端依赖。

## 6.3.0

- `elements`：普通 Markdown 引用统一为中性浅底的书签纸条，以 2px/2dp 深莓起始侧线、近端直角和平台 compact 远端圆角取代厚线整卡呈现。
- `elements`：引用继承正文排版，收紧为 `0.5em/0.75em` 内边距并固定无生成引号、图标、阴影或强制斜体；首尾内容收口、多段结构保留正常节奏。
- `generated`：Web 补齐引用颜色与圆角 Token，Flutter `WenyouElementContract` 补齐引用颜色、尺寸、方向性形状和排版常量，客户端不再复制数字。

## 6.2.0

- `dice`：已结算原子节点保持 `{notation} = {total}` 无图标主文案，并新增无可见提示的逐骰明细披露；Web 使用锚定 Popover，Flutter 使用安全区 Bottom Sheet，长骰池按服务端顺序进入可滚动数字骰盘。
- `dice`：明细计算区统一显示骰面小计、非零正负修正和服务端总计；触发器改用简洁按钮语义，逐骰点数只在明细内逐项朗读，待掷与编辑态仍不可激活。
- `editor`：骰子插入器统一为骰子数、面数、修正三个字段，保留常用面数并实时预览 canonical 待掷表达式；业务范围仍由后端协议拥有。
- `elements`：骰子与站内传送门统一收紧为 1.5 内部行高和 0.04em 垂直内边距，不改变正文行高、字号、基线与既有色对。

## 6.1.0

- `collections`：移动端继续以单列为默认布局，并将动态主信息流双列瀑布流登记为唯一正式领域例外。
- `editor`：允许 Flutter Quill 编辑态行内代码使用渲染器原生背景边界；字体、字号、颜色、圆角以及所有阅读态内边距要求保持不变。
- `generated`：TypeScript 与 Flutter 导出移动领域布局例外和编辑器渲染例外，客户端无需复制例外字符串。

## 6.0.1

- `dice`：补齐跨端渲染合同。正文主文案统一为 `{notation} = {total}`，待掷统一为 `{notation} = ?`；逐骰点数与修正值进入完整可访问描述，不再让多骰明细撑破正文行宽。
- `dice`：固定为无图标、基线对齐、内部不换行且不截断的内联原子节点；阅读态与编辑态等价，节点仅按 `nodeId` 绑定服务端不可变结果，缺失结果不得由客户端伪造。

## 6.0.0

- `typography`：当时捆绑的 display 字体收敛到品牌、结构标题、详情内容标题和文字封面，并统一使用真实 500 字重；列表项、弹层、状态、用户名、控件和富文本标题使用当时捆绑的 body 字体。
- `content`：新增列表/详情语义槽位与内容优先表面规则，详情正文保持连续阅读流，禁止无意义嵌套卡片。
- `controls`：新增操作层级、字段骨架、选择模式、进度与跨端命中区合同。
- `interaction`：固定 Skeleton/Spinner 分工、刷新保留内容、浮层任务重量、风险分级确认与克制功能型动效。
- `identity`：新增头像降级、职责型角色 tone 和内容状态 tone；邮箱验证明确不作为公开身份展示。
- `level`：Lv.1–9 使用雾灰、杏桃、玫瑰、珊瑚、深莓五档暖色渐进，等级进度跟随当前档并通过对比度校验。
- `formatting`：列表与详情统一使用 72 小时相对时间窗口，之后按是否跨年回退绝对时间；新增“万/亿”紧凑计数及 TS/Dart 等价格式化接口。
- `generated`：新增 `controls`、`formatting` 导出、等级 CSS Token、Flutter 等级/身份合同和格式化函数；Schema 升级为 2。

## 5.1.0

- `shared`：图标 Toggle 改为透明静止容器；hover/focus 使用 10% 当前语义色圆形状态层，pressed 使用 15%，选中关系只由图标颜色、填充和平台状态语义表达。
- `icons`：点赞保留鲜粉实心心形，收藏保留金色实心书签，新增品牌深紫实心铃铛的主题帖订阅 tone 与 `action.subscribe` / `action.unsubscribe` 语义。
- `generated`：删除 `likeSoft`、`bookmarkSoft`，为 heart、bookmark、bell 生成同路径实心 SVG 变体，并向 TypeScript 与 Flutter 图标接口公开 outline/filled 选择。
- `accessibility`：专色互动图标限制在已校验的中性表面；无图形变化的普通 Toggle 必须提供可见状态文字，计数和辅助文字保持中性。
- `compatibility`：本次按产品版本要求保留在 5.x；删除的两个公开色彩 Token 需要消费者升级时同步迁移。

## 5.0.0

- `elements`：主题帖分类 API 删除颜色字段后，移除 Foundation 中用于兼容历史字段的 `apiColorBehavior` 语义。
- 分类线路与 Badge 继续使用 Foundation 中性呈现，不改变既有布局和文字线索。

## 4.0.0

- `elements`：移除主题帖分类专属色语义；分类线路统一使用中性前景，分类 Badge 复用 neutral tone，客户端忽略 API 历史颜色值。
- `generated`：以 `--element-category-marker-foreground` 与跨端中性呈现常量替代分类 Badge 透明度常量。

## 3.2.0

- `shared`：新增核心元素系统，统一传送门、普通链接、提及、行内代码、骰子、引用、分隔线以及五类元数据元素的语义、状态和跨端边界。
- `web`：站内传送门改为可换行的轻量内联胶囊；Badge、主题标签、等级、未读数与分类线路获得统一尺寸和无障碍线索。
- `mobile`：生成 `WenyouElementContract` 供本地 Windows 客户端后续升级消费；本次不修改移动端仓库。
- `generated`：新增 `@wenyousite/foundation/elements`、`--element-*` CSS Token、`content.internal-reference` 同源 Lucide 图标与 Manifest `elements` 能力。

## 3.1.0

- `shared`：新增点赞鲜粉与收藏金色的互动语义色对，未选中、普通选中、危险命令、状态层、禁用与 pending 行为进入机器契约。
- `icons`：点赞与收藏选中态使用同一 Lucide 图形的实心状态和极浅同色容器；只读指标、导航目的地和辅助计数不继承互动色。
- `generated`：Web 新增互动色与状态层 CSS Token，TypeScript 导出 `ICON_CONTROL_STATES`，Flutter 生成对应色彩与 `WenyouIconControlContract`。
- `accessibility`：校验互动图标在白底和选中容器上的非文字对比度，并要求辅助文字保持普通文字对比度。

## 3.0.1

- `mobile`：语义 SVG 在输入框、图标按钮与导航等较大约束容器内保持声明尺寸居中，不再被 48dp 触控区拉伸。

## 3.0.0

- `editor`：结构化正文能力改为工具栏能力白名单，移除任务列表、代码块和表格的产品能力声明。
- `shared`：绑定 Markdown v3；客户端对工具栏外结构静默降为字面文本，API 严格拒绝，列表嵌套最多三层。
- `generated`：Web 与 Flutter 编辑器契约导出新的内容策略，不再生成 `syntaxOnly` 或源码保留生命周期。
- `governance`：这是删除既有表格原生渲染与工具栏外语法承诺的主版本变更。

## 2.4.1

- `shared`：补齐确认、拖动排序和移除标签三个交互语义，避免全量迁移时误用状态类图标。

## 2.4.0

- `shared`：扩展移动端全量迁移所需的业务语义图标，明确回复、评论、浏览、点赞、参与者与加油等指标的跨端映射。
- `shared`：补齐内容类型、身份、经济、审核、安全和状态语义；交互动作与只读指标不再共用含义相近但方向不同的图形。
- `mobile`：Flutter 生成物新增完整语义常量与同源 Lucide SVG 资产，为产品代码禁止直连 Material 图标提供唯一事实源。

## 2.3.0

- `mobile`：编辑器一级栏改为按实际宽度逐项提升能力，固定“正文草稿、引用、分隔线、表情包”的提升顺序。
- `mobile`：提升后的能力从“更多”中去重，并以 48dp 最小操作尺寸计算容量；存在提交按钮时自动减少提升项，保持单行无横向滚动。
- `generated`：Flutter `WenyouEditorContract` 新增核心操作、提升顺序与最小操作尺寸常量。

## 2.2.0

- `shared`：新增语义排版、资源与 Mutation 反馈状态、无障碍最低要求、浮层层级、导航目的地和稳定界面词汇契约。
- `web`：生成排版、断点、阴影、遮罩与九级浮层 CSS Token，并固定桌面导航和账户快捷入口语义。
- `mobile`：生成语义排版、页面宽度、反馈、无障碍、elevation、导航与界面语言常量；实际客户端升级仍须在 Windows 环境完成。
- `generated`：新增 `typography`、`interaction`、`navigation`、`language` Web 模块及类型声明，Manifest 记录全部生成产物校验和。
- `governance`：Foundation Schema 严格覆盖全部契约分支，`pnpm check` 同时执行正向校验和反向失败用例；生成器不再写死阴影与贴纸上限。

## 2.1.0

- `shared`：通知中心固定为“互动、订阅、系统”三组筛选，并明确“全部”默认入口与未知事件降级语义。
- `generated`：新增 Web 通知契约导出和 Flutter `WenyouNotificationContract`，客户端不再复制分组名称与事件成员。
- `governance`：通知事件协议继续由后端拥有，Foundation 只负责跨端展示分组。

## 2.0.0

- `shared`：新增 Lucide 1.28.0 双层图标契约，以产品语义映射到固定 SVG 母版，并统一尺寸、状态与无障碍策略。
- `web`：生成类型化图标节点和编辑器 SVG 字符串，普通组件与第三方编辑器可以消费同一图形来源。
- `mobile`：由 Material Icons Rounded 迁移到 Foundation 打包的同源 SVG，并提供语义化 `WenyouIcon` 组件。
- `governance`：图标来源、版本、许可证与每个 SVG 校验和进入发布清单，避免跨端封装或手写路径漂移。

## 1.3.1

- `mobile`：内容编辑器固定 `page`、`expandableSheet`、`inline` 三种承载面，软键盘可见时将核心工具栏 dock 在键盘上方。
- `mobile`：核心工具保持响应式单行且禁止横向滚动；次级能力改为编辑器内部 inline 渐进披露，展开和执行时保留选区、焦点与软键盘。

## 1.3.0

- `shared`：扩充编辑器能力生命周期，逐项固定创建入口、结构化/原子编辑、渲染与往返保障；未知协议和暂不支持语法必须保留源码。
- `web`：固定 50rem 编辑器框架、680px 正文测量宽度、正文与工具栏首列基线，以及四档工具栏收纳矩阵。
- `mobile`：统一阅读态与编辑态为 17sp、1.8 倍行高，记录紧凑/常规正文内边距，并补充提及与表情包条件能力。
- `generated`：Web 与 Flutter 产物新增编辑器布局、上下文能力和平台能力生命周期常量。

## 1.2.1

- `flutter`：将包描述改为 ASCII，避免 Windows 上 Dart Pub 通过 `git show` 读取含中文的 `pubspec.yaml` 时错误吞并换行，确保 Git tag 依赖可以稳定解析。

## 1.2.0

- `shared`：新增集合布局契约，固定列表容器与列表项占满分配列，短内容不得改变卡片宽度。
- `shared`：明确消息气泡、标签、徽标与紧凑操作是允许按内容收缩的语义例外。
- `web/mobile`：分别固定 Tabs 面板/明确网格与移动单列的列表宽度边界。

## 1.1.0

- `shared`：新增头像、封面、正文、画廊缩略图和收藏表情的跨端图片呈现契约。
- `web/mobile`：分别固定 lightbox 与全屏手势查看的等价体验边界。
- `skill`：图片任务强制读取图片契约并检查裁切、占位、状态、替代文本和退出路径。

## 1.0.2

- Web 包与 Flutter package 随自托管字体分发对应 OFL 文本。
- Flutter Token 生成具名间距常量，消费者不再依赖数组位置。

## 1.0.1

- 为编辑器契约补充通用默认导出条件，兼容 `tsx` 等运行时解析器。

## 1.0.0

- `shared`：确立纯白画布、柔粉主色、三角色自托管字体与克制的线路视觉语言。
- `web`：迁入桌面布局、阅读排版、控件密度与编辑器自适应工具栏规范。
- `mobile`：由高饱和粉白主题切换为共享色板和字体，保留 48dp 触控、单列布局与底部面板。
- `shared`：集中编辑器能力矩阵；HTTP 与 Markdown 存储协议继续由后端维护。
