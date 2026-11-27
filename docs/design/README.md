# 设计源文件与交付索引

每次修改 Emotional editing 的界面，先阅读本索引与[品牌规范](品牌视觉设计规范-v1.0.md)，打开对应 Figma 画板，再检查现有渲染器与交互。以当前浅色工作台、深色标题栏和蓝紫品牌强调色为准。黑底情绪板用于品牌、流体造型与情绪色参考。

| 设计内容 | 仓库内文件 | 可编辑设计 |
|---|---|---|
| 情绪板、流体形态与颜色 | [定稿方向](moodboard-v3.png) | [品牌规范](品牌视觉设计规范-v1.0.md) |
| 主标、横标、图形标、黑白及单色 | [Logo 系统](logo-system-v2.png) | [前端矢量标](../../apps/web/public/outfit/logo.svg) |
| 桌面图标与情绪扩展 | [App Icon 系统](app-icon-system-v2.png) | 概念板 |
| 基础变量与控件 | [本地画板](boards/foundations.png) | [Figma](https://www.figma.com/design/pdrJi5r0QFNZ5l43vnq2nd/Untitled?node-id=3-2) |
| 时间轴与 AI 组件 | [本地画板](boards/editing-ai.png) | [Figma](https://www.figma.com/design/pdrJi5r0QFNZ5l43vnq2nd/Untitled?node-id=4-2) |
| 决策与模式 | [本地画板](boards/decisions.png) | [Figma](https://www.figma.com/design/pdrJi5r0QFNZ5l43vnq2nd/Untitled?node-id=5-2) |
| 导演工作台、建议预览与应用 | [初始](boards/director.png)、[预览](boards/director-preview.png)、[应用后](boards/director-applied.png) | [初始](https://www.figma.com/design/pdrJi5r0QFNZ5l43vnq2nd/Untitled?node-id=13-2)、[预览](https://www.figma.com/design/pdrJi5r0QFNZ5l43vnq2nd/Untitled?node-id=14-2)、[应用](https://www.figma.com/design/pdrJi5r0QFNZ5l43vnq2nd/Untitled?node-id=14-182) |
| 浅色桌面版布局 | [本地画板](boards/reference-edition.png) | [Figma](https://www.figma.com/design/pdrJi5r0QFNZ5l43vnq2nd/Untitled?node-id=31-11) |

[参考原图](references/)保留用户提供的造型、配色与桌面布局依据。前缀 emotional-editing 的规范和图板为历史探索。boards 内保留 Figma 页面图层索引以及各画板快照，可编辑 Figma 主文件由上表链接访问。

## 桌面实现对照

当前前端落实后续评审批注：移除 Template 与平台标识，提供四类属性面板，字幕样式直接反映在预览上，轨道片段可平移，时间轴可缩放。播放头使用独立时间刻度，拖动片段时维持当前时间。四个固定区域沿用参考版的比例。界面标签按仓库要求采用简体中文，项目名和示例字幕保留素材原文。

导入素材及替换音轨采用系统文件选择器。编辑与 AI 操作仅在本次窗口会话生效。参考图与人物缩略图用于本地设计演示，公开发行前需核实素材授权。

[Windows 桌面程序实机截图](desktop-windows.png)
