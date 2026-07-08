# R97B Four Layer Visual Rules

## Layer 0: App Shell

承载全局品牌、空间导航、搜索、通知、账号。

视觉规则：

- 稳定、低噪、不过度装饰
- 品牌可见，但不抢当前工作内容
- 当前空间高亮明确
- 不出现调试状态和实现术语

## Layer 1: Prep Room Workspace Shell

承载备课室上下文、学期、教材、年级、视图切换和工具条。

视觉规则：

- 表达“我现在在哪个备课空间”
- 工具条是二级操作，不压过正文
- 上下文 chip 可见但低饱和
- 视图切换保持明确边界

## Layer 2: Render Surface / Canvas

承载左侧备课本、中心教案正文、右侧下游影响预览。

视觉规则：

- 中心教案正文是第一视觉层
- 左侧备课本保留“册页/目录”气质，但降权
- 右侧预览表达课堂联动和课件草稿，不做字段堆叠
- 画布背景只提供空间秩序，不成为装饰主角

## Layer 3: Lesson Content Renderer

承载正式教师文本、字段、证据、过程环节、确认入口。

视觉规则：

- 教案正文像正式教师文本，而不是表格字段
- 字段、来源、缺口、派生对象保留但降权
- 教师可操作按钮在第二层，不与正文争夺主焦点
- 确认门要像审核工作流，不像系统报错

## Slot Preservation

V1 必须保留以下 render slots：

- `app-topbar`
- `render-stage`
- `active-render-layer`
- `left-unit-tree`
- `lesson-body`
- `teaching-process`
- `right-rail`
- `bottom-xiaojiao`

Validator 必须证明这些 slot 在 before 和 after 中都存在。
