# Emotional editing 桌面端

## 运行

Windows x64 上使用 Node.js 24 和 npm。在仓库根目录执行：

```powershell
npm ci
npm start
```

启动时会检查 TypeScript、构建 React，并在 Electron 窗口内加载本地页面。完成一次构建后可用 `npm run desktop` 直接打开。生成独立运行目录使用 `npm run package:win`，双击 `release/win-x64/Emotional editing.exe` 启动，移动时需保留整个目录。

## 编辑器

启动项目为 Outfit Check pt.07。左栏调整文字、音频、效果和滤镜，中间预览区下方为四轨时间轴，右栏提供 AI 导演建议。选择片段后可以拖动位置，点击或拖动时间刻度可定位。时间轴聚焦时，方向键前后移动 0.1 秒，Shift 加方向键移动 1 秒，Home 和 End 跳到边界。预览支持 Esc 返回。导入的媒体仅在当前会话中本地读取。

AI 建议和提示词反馈为确定性演示逻辑。导出生成剪辑决策 JSON。工程未集成视频编码或在线模型。

## 文件

- [设计索引及 Figma 源稿](docs/design/README.md)
- [React 编辑器](apps/web/src/outfit.tsx) 与 [时间轴组件](apps/web/src/OutfitTimeline.tsx)
- [Electron 入口](apps/desktop/main.cjs)
- [工程规范](ENGINEERING_RULES.md) 与 [依赖登记](third_party/REGISTRY.md)
