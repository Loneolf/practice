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
├── package.json         # 根工程：只声明公共工具链（typescript、@types/node、tsx）
├── pnpm-workspace.yaml  # workspace 成员 + 共用依赖版本 catalog
├── ansi-test/           # ANSI 转义码实践（纯 JS）
├── cli-progress-test/   # 进度条实践
├── keyboard-control/    # 键盘控制与列表 UI
├── my-create/           # 脚手架工具
├── prompts/             # 交互提示器实践
└── README.md
```

## 运行方式

这是一个 pnpm workspace 单仓（monorepo），依赖只在仓库根目录安装一次：

```bash
pnpm install
```

```bash
# JS 子项目
node ansi-test/index.js
node ansi-test/index3.js

# TS 子项目：开发模式，tsx watch 直接运行源码并监听 src 下所有 ts 文件，保存即重启（无需先编译）
pnpm --filter cli-progress-test dev
pnpm --filter keyboard-control dev
pnpm --filter prompts dev
pnpm --filter my-create dev

# 运行子项目里的其他示例文件
pnpm --filter keyboard-control exec tsx src/listTest.ts

# 编译全部 TS 子项目，输出到各自 dist/
pnpm build
```

### 开发调试方式选择

| 场景 | 命令 | 说明 |
| --- | --- | --- |
| 改代码即时看效果 | `pnpm --filter <子项目> dev` | `tsx watch --include 'src/**/*.ts'` 直接执行 TS，监听 `src` 下全部 ts 文件（含未被入口 import 的文件），保存即重启，不产出 js 文件 |
| 提交前校验类型 | `pnpm typecheck` | `tsc --noEmit`，只报类型错误不写文件，比 `tsc -w` 轻 |
| 需要真实编译产物（如验证 dist、给他人复用） | `pnpm build` → `node cli-progress-test/dist/src/index.js` | 已开启 `incremental`，二次构建只重编改动文件 |

> `tsx` 只剥离类型不做类型检查，所以类型错误要靠 `pnpm typecheck` 或编辑器发现；`tsc -w` 常驻时建议只在确实要跑 `node dist/*.js` 时使用。

> 各子项目的具体用法与示例详见其目录下的 `README.md`。

## Monorepo 与依赖管理

- **依赖只装一份**：所有依赖的物理文件存放在根 `node_modules/.pnpm`，各子项目的 `node_modules` 仅是指向它的软链（体积约 0）。
- **公共工具链放根目录**：`typescript`、`@types/node`、`tsx` 只在根 `package.json` 声明，子项目自动向上查找复用。
- **共用依赖版本集中管理**：`ansi-escapes`、`chalk`、`prompts` 等版本写在 `pnpm-workspace.yaml` 的 `catalog` 中，子项目 `package.json` 用 `"catalog:"` 引用。
- **新增子项目**：目录内创建 `package.json`，把目录名加入 `pnpm-workspace.yaml` 的 `packages`，然后在根目录执行 `pnpm install`。

## 学习路径建议

1. `ansi-test` —— 理解终端如何通过转义码控制光标与样式
2. `cli-progress-test` —— 基于光标控制实现进度条
3. `keyboard-control` —— 加入键盘监听，实现可交互的滚动列表
4. `prompts` —— 学习交互式提示，并手写一个 TextPrompt
5. `my-create` —— 综合运用，实现一个完整的项目脚手架
