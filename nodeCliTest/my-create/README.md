# my-create

类 [`create-vite`](https://github.com/vitejs/vite) 的交互式项目脚手架工具。

本子项目综合运用 `prompts`（交互问答）、`minimist`（命令行参数解析）与 `chalk`（彩色输出），实现一个可交互或通过参数指定模板的脚手架，从内置 `template/` 目录拷贝对应模板到目标目录，完成项目初始化。

## 依赖

- `prompts` —— 交互式提示（项目名 / 框架 / 变体选择）
- `minimist` —— 解析命令行参数（`-t/--template`、`-h/--help`）
- `chalk` —— 框架与变体选项的彩色展示

## 目录结构

```
my-create/
├── src/
│   └── index.ts          # 脚手架入口与核心逻辑
├── template/              # 内置模板
│   ├── template-react/       # React (JS) 模板
│   ├── template-react-ts/    # React (TS) 模板
│   ├── template-vue/          # Vue (JS) 模板
│   └── template-vue-ts/       # Vue (TS) 模板
├── aaa/                  # 运行脚手架生成的示例工程（Vue）
└── tsconfig.json
```

## 使用方式

```bash
# 仓库根目录执行
pnpm install
# 交互式创建（tsx watch，监听 src 下所有 ts 文件，保存即重启）
pnpm --filter my-create dev
# 指定目录名（生成目录位于当前工作目录下）
pnpm --filter my-create exec tsx src/index.ts my-app
# 指定模板（跳过框架选择）
pnpm --filter my-create exec tsx src/index.ts my-app --template vue-ts
# 查看帮助
pnpm --filter my-create exec tsx src/index.ts --help
```

## 工作流程（`src/index.ts`）

1. **解析参数**：`minimist` 解析 `argv`，支持 `-t/--template`、`-h/--help` 与首个位置参数作为目标目录。
2. **交互问答**：若未通过参数指定，则使用 `prompts` 依次询问项目名、框架（`vue` / `react`）与变体（TS / JS）；`onCancel` 时抛出取消提示。
3. **定位模板**：根据变体名拼接 `template/template-<variant>` 目录路径。
4. **拷贝文件**：递归创建目标目录，遍历模板文件并复制；其中 `_gitignore` 会被重命名为 `.gitignore`。
5. **输出后续命令**：提示 `cd <dir>` → `npm install` → `npm run dev`。

## 支持的模板

| 框架 | 变体 |
| --- | --- |
| Vue | `vue-ts`、`vue` |
| React | `react-ts`、`react-swc-ts`、`react`、`react-swc` |

> 注：`react-swc` / `react-swc-ts` 变体在选项中列出，`template/` 目录下目前提供 `react`、`react-ts`、`vue`、`vue-ts` 四套模板。
