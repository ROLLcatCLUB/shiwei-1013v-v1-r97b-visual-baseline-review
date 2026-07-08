# R97B Teacher-Facing Copy Rules

## Principle

教师主视图只出现教师能直接理解和行动的文案。工程状态、协议字段、内部布尔值只保留在审计包、manifest 或折叠调试区。

## Forbidden In Teacher Main View

以下词不应出现在教师主视图：

```text
affected_fields
downstream_dirty_fields
preview_delta
static only
preview only
preview_only
formal_apply
```

可替代表达：

| Internal copy | Teacher-facing copy |
| --- | --- |
| `preview only` | 待教师确认 |
| `static only` | 静态审阅 |
| `preview_only=true` | 候选预览 |
| `formal_apply=false` | 确认前不写回 |
| `affected_fields` | 影响字段 |
| `downstream_dirty_fields` | 下游待确认 |
| `preview_delta` | 预览变化 |

## Xiaojiao Copy

小教输入条应表达当前空间和下一步动作，不做聊天产品化膨胀。

建议：

```text
告诉小教你要推进哪一步
上传资料给小教
发送
```

## Right Rail Copy

右侧不叫“字段列表”，而叫：

```text
下游影响预览
课堂联动
课件草稿摘要
待教师确认
```

## Debug Visibility

`小教判断区`、`preview_only=true`、`formal_apply_allowed=false` 等内容：

- 审计模式可见
- 教师默认模式隐藏
- 如需保留，应折叠到“系统依据”或 review manifest
- R97A3/R97B 的 `.r97a3-bottom-context` / `.r97b-bottom-context` 属于审计上下文，V1 教师默认模式不直接展示
- 历史 `r35-product-panel` 的“小教判断区”也属于审计/产品提示，不进入教师默认主视图
