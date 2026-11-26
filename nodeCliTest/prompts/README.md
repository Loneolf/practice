# prompts

命令行交互提示实践：使用 [`prompts`](https://www.npmjs.com/package/prompts) 库，并手写一个自定义的 `TextPrompt`。

本子项目演示 `prompts` 支持的多种提示类型（文本、数字、密码、确认、开关、单选 / 多选、日期），并从零实现一个具备实时校验提示的文本输入组件，帮助理解交互提示器的底层原理。

## 依赖

- `prompts` —— 交互式提示库
- `ansi-escapes` —— 光标与行清除控制
- `chalk` —— 输入与提示信息的彩色样式

## 目录结构

```
prompts/
├── src/
│   ├── index.ts               # prompts 库多种提示类型的综合示例
│   ├── test.ts                # 键盘事件监听基础示例
│   └── myPrompt/
│       ├── Prompt.ts          # 自定义提示器抽象基类
│       └── textPrompt.ts      # 自定义文本提示器实现
└── tsconfig.json
```

## 运行

```bash
# 仓库根目录执行
pnpm install
# prompts 库全类型示例（tsx watch，监听 src 下所有 ts 文件，保存即重启）
pnpm --filter prompts dev
# 键盘事件监听入门
pnpm --filter prompts exec tsx src/test.ts
```

## `prompts` 支持的提示类型（`index.ts`）

| 类型 | 说明 |
| --- | --- |
| `text` | 文本输入（可设默认值） |
| `number` | 数字输入（`validate` 校验年龄） |
| `password` | 密码输入（隐藏字符） |
| `confirm` | 是 / 否确认 |
| `toggle` | 二选一开关（如性别） |
| `select` | 单选列表 |
| `multiselect` | 多选列表 |
| `date` | 日期选择（`validate` 校验不能为未来日期） |

## 自定义提示器（`myPrompt/`）

`Prompt` 抽象基类封装了通用的键盘监听与生命周期：

- 构造时调用 `readline.emitKeypressEvents` 并 `setRawMode(true)`，监听 `keypress`。
- `onKeypress` 中处理 `\x03`（Ctrl+C 退出）与 `return`（回车提交），其余按键交给子类的 `onKeyInput`。
- `close` 时移除监听、恢复 raw 模式、关闭 `readline`，并通过 `EventEmitter` 触发 `submit` 事件传出最终值。

`TextPrompt` 继承 `Prompt`，实现文本输入：

- `backspace` 删除并回退光标，可打印字符追加到 `value`。
- `render` 每次先 `eraseLine` 再重绘「消息 › 输入值」，并下行显示校验提示（值为空时用 `chalk.red` 提示「请输入名字」）。

## 关键点

- 自定义提示器的核心是「监听按键 → 更新内部状态 → 原位重绘」，与 `keyboard-control` 中的列表交互思路一致。
- 使用 `EventEmitter` 在回车提交时向外传递结果，是构建可组合提示器的基础。
