# ansi-test

终端 ANSI 转义码与 `chalk` 样式实践。

本子项目演示如何在不依赖高级 UI 库的情况下，直接通过 ANSI 转义序列控制终端：光标定位、清屏、行清除，以及使用 `chalk` 进行彩色文本输出。

## 依赖

- [`ansi-escapes`](https://www.npmjs.com/package/ansi-escapes) —— 常用 ANSI 转义码封装
- [`chalk`](https://www.npmjs.com/package/chalk) —— 终端字符串样式库

## 文件说明

| 文件 | 说明 |
| --- | --- |
| `index.js` | 演示原生 ANSI 序列 `\u001B[1K`（清除光标至行首）的效果：`123` 被清除后接输出 `456`，最后 `console.clear()` 全屏清屏 |
| `index2.js` | 通过 `node:readline` 的 `cursorTo(0, 0)` 移到左上角、`clearScreenDown` 清空下方屏幕；先按终端高度输出空行将旧内容顶出视口，避免内容被截断 |
| `index3.js` | 使用 `ansi-escapes` 的 `cursorTo(x, y)` 在指定坐标写入文本，1 秒后用 `eraseEndLine` 清除第 2 行末尾并将第 3 行重写为 `444`，演示「坐标定位写入 + 行末清除重写」 |
| `index4.js` | `chalk` 样式合集：颜色、背景、修饰（bold/underline）、嵌套样式、ES2015 模板字符串、RGB 与 Hex 颜色 |

## 运行

```bash
# 仓库根目录执行
pnpm install
node ansi-test/index.js
node ansi-test/index2.js
node ansi-test/index3.js
node ansi-test/index4.js
```

## 关键概念

- **ANSI 转义码**：以 `\u001B[`（ESC `[`）开头的控制序列，用于指挥终端执行光标移动、清屏、着色等操作。
  - `[1K` 清除从行首到光标，`[2K` 清除整行，`[0K` 或 `K` 清除光标到行末。
- **光标控制**：`cursorTo(x, y)` 定位、`cursorSavePosition` / `cursorRestorePosition` 保存与恢复光标位置，是后续实现进度条与交互 UI 的基础。
- **`chalk`**：以链式 API 组合颜色、背景、修饰（bold/underline 等），支持 RGB 与 Hex。
