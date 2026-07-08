# 1013V V1 R97B Visual Baseline And Shell Tokens

本包是 `1013V_VISUAL_SYSTEM_POLISH_LINE` 的 V1 视觉系统基础包。

V1 结论先行：

```text
current_visual_baseline = R97B
frontend/home.html = historical_homepage_reference only
R220A/R220B/R220D = shell/slot contract evidence
R220E-P1 = center-body readability reference only
R221G = decision-card / field-slot reference only
```

## Scope

本轮只做 R97B 四层壳视觉底座、tokens、组件权重规则和一张轻 polish after 截图。

允许内容：

- 生成 R97B 派生视觉预览页 `r97b_v1_polish_preview.html`
- 注入 V1 visual tokens 和局部 CSS 权重规则
- 在派生页中清理教师主视图可见的工程词
- 输出 before / after 截图
- validator 验证 R220B shell binding 与 render slots 未破坏

禁止内容：

- 不改原始 R97B shell 文件
- 不接 provider/model
- 不写数据库
- 不接飞书
- 不 formal apply
- 不改 R21/R36 核心业务合同
- 不把 R221G 或 R220E-P1 替换进 R97B
- 不把 `frontend/home.html` 当作当前底座
- 不删除字段，只做视觉降权

## Key Files

- `r97b_visual_baseline_decision.md`: V1 视觉基准判断
- `r97b_four_layer_visual_rules.md`: 四层壳视觉规则
- `r97b_design_tokens_v1.md`: V1 token 草案
- `r97b_teacher_facing_copy_rules.md`: 教师可见文案规则
- `r97b_component_weight_rules.md`: 组件权重规则
- `r97b_v1_polish_preview.html`: 从 R97B 派生的轻 polish 预览页
- `screenshots/before_r97b.png`: 原始 R97B 截图
- `screenshots/after_r97b_v1_polish.png`: V1 after 截图
- `screenshot_manifest.json`: 截图与 DOM 证据
- `validator_result.json`: validator 输出

## Acceptance

V1 验收点：

- R97B 仍是当前视觉底座
- 四层壳可见，render slots 未丢
- 中心教案正文成为第一视觉层
- 左侧备课本、右侧下游影响预览、底部小教都保留但不抢正文
- 字段、证据、状态保留但降权
- 教师主视图不暴露 `affected_fields`、`downstream_dirty_fields`、`preview_delta`、`static only`、`preview only`、`preview_only`、`formal_apply`
- 原始 R97B 文件不被修改
