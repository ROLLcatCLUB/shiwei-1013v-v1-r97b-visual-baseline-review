# R97B Design Tokens V1

V1 token 目标不是建立最终设计系统，而是先把 R97B 的视觉语言收敛到可复用底座。

## Color

```text
paper = #fffdf8
paper_soft = #f7f7f1
ink = #1f2925
muted = #68766f
hairline = #dfe6df
green = #2f7668
green_deep = #24584f
blue = #3f6485
amber = #b8752a
```

使用规则：

- `ink`: 正文和主标题
- `green_deep`: 当前空间、当前课例、主要动作
- `muted`: 字段说明、来源、状态
- `blue`: 下游影响、课件、大屏相关
- `amber`: 待确认、风险、缺口

## Type

```text
page_title = 23px / 1.25 / 850
lesson_title = 30px / 1.18 / 850
section_title = 20px / 1.35 / 830
body_text = 16px / 1.9 / 400
meta_text = 12-13px / 1.45 / 620
```

规则：

- 教案正文优先可读
- chip 和状态字不超过正文视觉重量
- 不用 viewport width 缩放字号
- 不使用负 letter spacing

## Spacing

```text
shell_gap = 12-16px
canvas_padding = 16px 10px 22px
lesson_padding = 34px 42px 32px 52px
section_padding = 20px 0 24px
composer_height = 70px
```

## Radius And Shadow

```text
radius_sm = 8px
radius_md = 10px
shadow_low = 0 8px 22px rgba(38, 58, 44, 0.08)
shadow_paper = 0 18px 36px rgba(39, 50, 43, 0.10)
```

规则：

- 页面大区不做卡片嵌套
- 只给具体工具面板、文档纸面、右侧预览轻阴影
- 圆角保持克制，避免通用 SaaS 感

## Density

R97B V1 的密度原则：

```text
正文宽松
字段安静
证据可信
工具收边
小教常驻但不遮挡
```
