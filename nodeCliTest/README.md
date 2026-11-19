# nodeCliTest

Node.js CLI（命令行界面）开发学习与实践项目集合。

本项目通过多个独立子项目，循序渐进地演示终端 CLI 开发的核心知识点：从最底层的 ANSI 转义码、到终端 UI 组件（进度条、可滚动列表）、再到交互式脚手架工具与提示器（prompt）的实现。

## 子项目一览

| 子项目 | 说明 | 主要技术 |
| --- | --- | --- |
| [ansi-test](./ansi-test) | 终端 ANSI 转义码与 `chalk` 样式实践 | `ansi-escapes`、`chalk`、`readline` |
| [cli-progress-test](./cli-progress-test) | 命令行进度条实现：手写与第三方库结合，含下载进度示例 | `cli-progress`、`ansi-escapes`、`chalk` |
| [keyboard-control](./keyboard-control) | 键盘事件监听与终端可滚动列表交互 UI | `readline`、`ansi-escapes`、`chalk` |
| [my-create](./my-create) | 类 `create-vite` 的交互式项目脚手架工具 | `prompts`、`minimist`、`chalk` |
| [prompts](./prompts) | `prompts` 交互提示实践及自定义 TextPrompt 实现 | `prompts`、`ansi-escapes`、`chalk` |

## 目录结构

```
nodeCliTest/
├── ansi-test/          # ANSI 转义码实践
├── cli-progress-test/  # 进度条实践
├── keyboard-control/  # 键盘控制与列表 UI
├── my-create/         # 脚手架工具
├── prompts/           # 交互提示器实践
└── README.md
```

## 运行方式

各子项目相互独立，进入对应目录后安装依赖并运行：

```bash
cd <子项目目录>
npm install
# JS 项目（ansi-test）
node ./dist/index.js
# TS 项目需先编译或使用 tsx / ts-node 运行
npx tsc -w
```

> 各子项目的具体用法与示例详见其目录下的 `README.md`。

## 学习路径建议

1. `ansi-test` —— 理解终端如何通过转义码控制光标与样式
2. `cli-progress-test` —— 基于光标控制实现进度条
3. `keyboard-control` —— 加入键盘监听，实现可交互的滚动列表
4. `prompts` —— 学习交互式提示，并手写一个 TextPrompt
5. `my-create` —— 综合运用，实现一个完整的项目脚手架
