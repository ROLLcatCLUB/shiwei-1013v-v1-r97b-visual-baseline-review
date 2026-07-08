# R97B Visual Baseline Decision

## Decision

V1 将 R97B 锁定为当前视觉系统底座：

```text
outputs/PREP_ROOM_RENDER_CANVAS_DEEPEN_V1/
1013R_R97B_TEACHER_SHELL_EXPERIENCE_POLISH_AND_STALE_CONTENT_CLEANUP/
r97b_clean_shell_context_preview.html
```

`frontend/home.html` 只保留为 historical homepage / lobby reference，不作为当前备课室核心壳层底座。

## Why R97B

R97B 不是单张首页或静态展示页。它已经包含：

- Layer 0: App Shell
- Layer 1: Prep Room Workspace Shell
- Layer 2: Render Surface / Canvas
- Layer 3: Lesson Content Renderer
- Right Rail: 大屏 / 课件 / 下游影响预览
- Bottom Xiaojiao: 全局小教输入入口

R220B 证据链已经在 R97B 上提供：

- `data-r220b-current-shell="R97B"`
- `data-r220b-shell-layer-slot-ownership-binding="true"`
- `window.__R220B_SHELL_SLOT_OWNERSHIP_MAP__`
- `window.resolveShellLayer(layerId)`
- `window.resolveRenderSlot(slotId)`

## Version Relationship

| Object | V1 Position | Usage |
| --- | --- | --- |
| R97B | current active baseline | 主审、主改、主验收 |
| R220A / R220B / R220D | shell/slot contract evidence | 守结构合同 |
| R220E-P1 | center-body readability reference | 借鉴正文排版 |
| R221G | decision-card / field-slot reference | 借鉴字段和决策组织 |
| `frontend/home.html` | historical homepage reference | 只作品牌历史参考 |
| R100-P1 / R36 / 1013L M1 | historical or contract references | 不作为当前实现靶子 |

## V1 Implementation Shape

本轮不直接改原始 R97B 文件，而是生成派生预览页：

```text
r97b_v1_polish_preview.html
```

派生页用于视觉审核、截图和 validator，不改变真实业务链路。
