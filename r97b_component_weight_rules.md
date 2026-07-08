# R97B Component Weight Rules

## Visual Weight Order

```text
1. Lesson body / teacher-readable lesson text
2. Teacher actions
3. Evidence, source, gaps, downstream state
4. Debug and audit status
```

## Left Unit Tree

定位：备课本目录、课例导航。

V1 规则：

- 保留备课本感
- 当前课例明确突出
- 非当前单元降权
- 大单元标签保留
- 预留可折叠方向
- 不与中心正文争抢阅读焦点

## Lesson Body

定位：教师正式文本的第一视觉层。

V1 规则：

- 正文宽度控制在可读范围
- 标题、段落、环节层级清楚
- 状态 chip、来源 chip 和按钮降权
- 教师编辑入口可见但不抢正文

## Evidence And Field Status

定位：可信证据和待确认状态。

V1 规则：

- 不删除字段
- 来源、缺口、派生对象保留
- 用低饱和 chip / inline note 表达
- 避免表格感和调试感

## Right Rail

定位：下游影响预览，而不是第二份教案。

V1 规则：

- 标题改为“下游影响预览”
- 强调课堂联动、课件草稿、待确认风险
- 降低卡片相似度和正文密度
- 使用蓝灰辅助色与中心正文区分

## Bottom Xiaojiao

定位：全局小教意图入口。

V1 规则：

- 常驻底部
- 高度克制
- 不遮挡主内容
- placeholder 指向下一步行动
- 不展开成侧边大聊天框

## Audit Debug Strip

定位：审计证据，不进入教师主视觉。

V1 规则：

- 教师默认模式隐藏
- manifest 中保留 evidence
- validator 检查教师主视图无工程词
