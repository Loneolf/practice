# cli-progress-test

命令行进度条实现实践。

本子项目演示两种实现终端进度条的方式：一是基于 ANSI 光标控制手写一个 `ProgressBar` 类，二是使用第三方库 [`cli-progress`](https://www.npmjs.com/package/cli-progress)，并包含一个带进度展示的文件下载示例。

## 依赖

- `cli-progress` —— 第三方进度条库
- `ansi-escapes` —— 光标隐藏 / 保存 / 恢复等转义码
- `ansi-colors` —— 进度条颜色主题
- `chalk` —— 终端文本样式

## 目录结构

```
cli-progress-test/
├── src/
│   ├── index.ts          # 手写 ProgressBar 类的使用示例
│   ├── index2.ts         # cli-progress 库的使用示例（带速度 payload）
│   ├── processBar.ts     # 手写 ProgressBar 实现（核心）
│   ├── testbar.ts        # 原生 ANSI 实现静态进度条刷新演示
│   ├── donwload.ts       # 手写进度条 + HTTPS 下载示例
│   └── donwload2.ts      # cli-progress + HTTPS 下载示例
├── test1.ts              # cli-progress 基础用法（shades_classic 主题）
├── test2.ts              # cli-progress + ansi-colors 自定义格式
└── tsconfig.json
```

## 运行

```bash
# 仓库根目录执行
pnpm install
# 开发模式：tsx watch 直接运行 src/index.ts，并监听 src 下所有 ts 文件，保存即重启
pnpm --filter cli-progress-test dev
# 运行其他示例
pnpm --filter cli-progress-test exec tsx src/index2.ts
pnpm --filter cli-progress-test exec tsx test1.ts
pnpm --filter cli-progress-test exec tsx test2.ts
# 下载示例会写入 ./chromium.zip
pnpm --filter cli-progress-test exec tsx src/donwload.ts
pnpm --filter cli-progress-test exec tsx src/donwload2.ts
```

## 手写进度条原理（`processBar.ts`）

核心在于利用 ANSI 转义码在原位刷新输出，避免进度条不断向下滚动：

1. `start` 时隐藏光标（`cursorHide`）并保存当前光标位置（`cursorSavePosition`）。
2. `render` 时先恢复光标位置（`cursorRestorePosition`），再按进度比例输出 `█`（已完成）与 `░`（未完成），并附上 `value / total`。
3. `update` 更新当前值后重新 `render`。
4. `stop` 时恢复光标显示并输出换行（兼容系统换行符 `EOL`）。

## 关键点

- 使用 `os` 的 `EOL` 兼容 Windows（`\r\n`）与 Unix（`\n`）。
- 下载示例通过 `response.headers['content-length']` 获取总字节数，在 `data` 事件中累加并更新进度条。
