# 温油站设计基础

本仓库是温油站 Web 与 Flutter 的唯一审美和跨端体验事实源。它发布共享品牌语言、分平台 profile、语义 Token、系统排版与编辑器体验契约；客户端仓库只实现并锁定一个明确版本，不再复制规范正文。

- [共享设计基础](docs/foundation.md)
- [品牌标识与应用图标](docs/brand.md)
- [Web profile](docs/platforms/web.md)
- [Flutter profile](docs/platforms/mobile.md)
- [图片呈现契约](docs/images.md)
- [正文音频体验契约](docs/audio.md)
- [主题帖正文字体](docs/thread-fonts.md)
- [图标目录与治理](docs/icons.md)
- [核心元素系统](docs/elements.md)
- [通知分组契约](docs/notifications.md)
- [导出帖子](docs/thread-export.md)
- [后台预览与移动端更新说明](docs/mobile-releases.md)
- [字体后台上传与列表管理](docs/thread-font-admin.md)
- [公开 APP 下载与兼容更新](docs/app-downloads.md)
- [反馈、无障碍与浮层契约](docs/interaction.md)
- [全项目动效与加载语义](docs/motion.md)
- [控件、内容与格式化呈现](docs/presentation.md)
- [导航与界面语言契约](docs/navigation-language.md)
- [登录、游客入口与连续使用](docs/experience-guidance.md)
- [机器契约](contracts/foundation.v1.json)
- [Codex 审美指导 Skill](skills/wenyou-design/SKILL.md)

HTTP API、错误码、Markdown 存储协议和推送协议仍由 `wenyousite-backend` 负责。本仓库不包含密钥、账号、业务数据或私密截图。

[主题帖正文字体](docs/thread-fonts.md)补充作者选择字体的业务内容边界；应用 UI 与默认正文仍使用系统字体。字体目录、文件与字体／颜色组合协议由 Backend 拥有，本次补充规范与测试依据，不新增 Foundation 运行时产物或版本，消费者继续固定各自已发布版本。

## v7.3.0 正文音频

新增音频文件上传入口、正文播放器及按需加载的共享体验契约，提供 `editor.audio`、`media.play`、`media.pause` 语义图标。主题与回复共用本机工具栏布局，音频默认放在展开工具栏；不增加录音功能。

根包、Flutter 包和契约版本为 `7.3.0`，`schemaVersion` 保持 `3`。本次为兼容新增；客户端在正式 Tag 后分别升级并验证，发布 Foundation 不代表音频后端或客户端已上线。

## v7.2.1 移动端阅读滑块职责边界清理

移动端阅读进度、手动快翻和自适应阅读滑块由 Mobile 的 `ReadingScrollSpec` 独立拥有；Foundation 只继续提供通用主题 Token、动效尺度、普通表单滑块和无障碍基础。`v7.2.1` 从当前事实源、Schema、生成 API、专属图标语义与现行规范中移除两套阅读滑块定义，不改写已经发布的 `v7.2.0` Tag。

这会移除已发布过的公开符号，属于破坏性变化；负责人明确决定本次以 Patch `7.2.1` 发布，此例外不表示 API 兼容。Mobile 当前仍固定 `v7.2.0` 并引用旧 API，新 Tag 不会自动升级消费者；旧实现必须继续锁定 `v7.2.0`，后续先迁移到 `ReadingScrollSpec` 并清除引用，再通过独立 chore 固定 `v7.2.1`。详细边界见[兼容登记](docs/deprecation-register.md#移动端阅读滑块职责迁出v721)。

## v7.1.2 全局圆角层级

Web 的 `compact/control/card/panel` 为 6/8/10/12px，Flutter 为 8/8/10/12dp；按钮、表单、选择控件使用 `control`，内容卡片、列表外框和“我的温油”等独立区块使用 `card`，Dialog、Popover、Sheet 与菜单外框使用 `panel`。卡片间距保持 8px/8dp，头像圆形、语义胶囊与行内 em 圆角保留。用途由 `profiles.radiusUsage` 定义，Web 导出 `RADIUS_USAGE`，Flutter 导出 `WenyouFoundationMobile.radiusUsage`。

根包、Flutter 包与契约版本均为 `7.1.2`，`schemaVersion` 保持 `3`。本仓库提供同一 Git Tag/Release 供 Web 和 Mobile 各自锁定依赖与验收；不发布独立安装包，也不触发产品部署。旧 `v7.1.1` Tag 不改写，可用于回滚。

## v7.1.1 内容卡片

根包、Flutter 包与契约版本为 `7.1.1`，`schemaVersion` 保持 `3`。浏览内容卡片与列表外框圆角为 10px/10dp，彼此独立的内容卡片间距为 8px/8dp；连续列表仍由分隔线组织，不改变卡片内部留白、页面边距、控件圆角或触控尺寸。Web 使用 `--radius-card`、`--collection-card-gap` 和 `COLLECTION_WEB_PROFILE.cardGap`，Flutter 使用 `WenyouFoundationMobile.radiusCard` 和 `WenyouCollectionContract.cardGap`。

消费者在正式发布后锁定 `v7.1.1` Tag，并在各自环境完成亮色、黑夜、窄屏、骨架屏、封面裁切与瀑布流验收；回滚时恢复旧 Tag 及对应消费实现。

## v7.1.0 时间展示

根包、Flutter 包与契约版本为 `7.1.0`，`schemaVersion` 保持 `3`。普通内容不足 72 小时显示相对时间，之后与未来时间显示同年 `MM-dd`、跨年 `yyyy-MM-dd`；新增 `formatWenyouDate` 提供完整日期用于悬停和读屏。安全、审计、温油账务、预约和到期时刻保留精确时间，已有秒精度不降低。

消费者锁定正式 `v7.1.0` Tag，并同步普通内容悬停与读屏调用、精确记录正文。JavaScript 回归已纳入 `pnpm check`；Dart 使用同一组用例，运行方式与 SDK 要求见 [格式化回归](tests/README.md)。

## v7 系统字体迁移

系统字体迁移从 `v7.0.0` 起生效，`schemaVersion` 为 `3`。`body`、`display`、`utility` 均声明 `system-ui`，fallback 为 `sans-serif`；角色、字重、字号、行高与使用场景继续由契约定义。Foundation 不分发字体文件、字体依赖或字体 CSS 入口。品牌文字消费 `displayTypographyRole`，具体字形由系统决定。

TypeScript 保留 `TypographyFamilyRole`、`TYPOGRAPHY_FAMILIES`、`TYPOGRAPHY_USAGE` 和两端类型尺度。Flutter 保留 `WenyouFoundationTypography.mobileFamilies/mobileSizes/mobileLineHeights/mobileWeights`，其中 `mobileFamilies` 返回语义角色，不能传给 `TextStyle.fontFamily`；已删除旧家族名和中文 fallback 常量。平台接入与验收见对应 profile 和[兼容登记](docs/deprecation-register.md)。

系统字体属于 v7 的破坏性升级。合并、Tag 与正式发布须由负责人明确决定；消费者通过独立提交锁定已发布 Tag 升级。旧 `v6.x` Tag 不可变，继续作为未迁移消费者与回滚来源。

## 使用

```bash
pnpm install --frozen-lockfile
pnpm check
pnpm check:package
```

Web 通过 Git tag 安装根 npm package；Flutter 通过同一 tag 安装 `packages/flutter`。主题消费者使用生成的 Web Token、`@wenyousite/foundation/theme` 或 Flutter 主题合同，不复制调色板。发布遵循 SemVer：语义删除或改变为 Major，兼容新增通常为 Minor，文字修正为 Patch；经负责人明确决定的兼容视觉 Token 调整可按 Patch 发布。

Codex 可将 `skills/wenyou-design` 以符号链接或技能安装器接入本地。Skill 只定义审美工作流，每次使用时读取本仓库契约和对应平台 profile，不复制 Token 数值。


## v7.4.0 主题帖文字颜色

App 在现有正文样式面板提供默认色、五个固定预设、自定义 RGB 和按账号本地保存的最近色；只对有效文字选区应用，原子元素跳过，取消不改正文，应用作为单次可撤销事务。Web 提供阅读与无损编辑，不新增取色入口。正文颜色在明暗主题均保留原始 RGB。

根包、Flutter 包及契约版本同步为 7.4.0，schemaVersion 保持 3。消费者锁定正式 Tag 后升级；Foundation 发布不代表后端或消费者已合并部署，兼容协议与验收边界见[文字颜色规则](docs/text-color.md)。

## v7.5.0 先选色后输入

App 在有效折叠光标支持先选择颜色再输入；文字选区仍只修改选中范围。默认色、取消、输入色生命周期、粘贴和撤销边界见[文字颜色规则](docs/text-color.md)。最近自定义色保持最多四个，HTTP 与 Markdown 文本颜色 v1 不变。根包、Flutter 包、契约与 Manifest 同步为 7.5.0，消费者仅在正式 Tag 发布后独立升级。

## Web 正文颜色编辑（7.6.0）

Web 在现有正文菜单提供 RGB 自定义取色与先选色后输入，保持主工具栏和原有正文保源能力。默认 T、预设与自定义同排，最近色按需显示；交互与兼容边界见[文字颜色规则](docs/text-color.md)。根包、Flutter 包、契约与 Manifest 同步为 7.6.0，Web 仅在正式 Tag 发布后独立升级；Foundation 发布不触发 Web 部署。

## v7.6.1 等级徽标

[等级徽标](docs/elements.md#元数据元素)沿用五档分界。浅色主题由灰白逐步转为浅粉，深色主题由灰紫逐步转为柔和的暗粉。经验条使用本档文字色，等级数字、尺寸与现有标识保持不变。

根包、Flutter 包、契约及 Manifest 的版本为 `7.6.1`，`schemaVersion` 保持 `3`。Web 和 Mobile 在正式 Tag 发布后分别锁定 `v7.6.1` 并验证明暗主题。
