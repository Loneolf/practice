# keyboard-control

终端键盘事件监听与可滚动列表交互 UI 实践。

本子项目演示如何通过 Node.js 的 `readline` 捕获键盘输入，并基于 ANSI 转义码实现一个支持上 / 下方向键选择、超出视口自动滚动的终端列表组件。

## 依赖

- `ansi-escapes` —— 光标定位、行清除、清屏等转义码
- `chalk` —— 选中行高亮背景

## 目录结构

```
keyboard-control/
├── src/
│   ├── baseUi.ts      # 抽象基类：封装光标定位、行内打印、清行、终端尺寸获取
│   ├── scrollList.ts  # 可滚动列表组件（核心）
│   ├── listTest.ts    # 列表使用示例：名著列表交互选择
│   ├── index.ts       # 键盘事件监听入门：打印按键信息
│   ├── test1.ts       # 内存演示：setInterval 持续分配
│   └── test2.ts       # 内存演示：while 同步分配
└── tsconfig.json
```

## 运行

```bash
# 仓库根目录执行
pnpm install
# 键盘事件监听入门（tsx watch，监听 src 下所有 ts 文件，保存即重启）
pnpm --filter keyboard-control dev
# 可滚动列表交互（方向键选择，Ctrl+C 退出）
pnpm --filter keyboard-control exec tsx src/listTest.ts
```

## 核心实现（`scrollList.ts`）

`ScrollList` 继承自 `BaseUi`，维护两个状态：

- `curSeletecIndex`：当前选中项索引
- `scrollTop`：滚动偏移（视口顶部对应列表的索引）

**交互流程：**

1. `listTest.ts` 中 `readline.emitKeypressEvents(process.stdin)` 开启按键事件，`setRawMode(true)` 禁用默认行缓冲（使方向键等可被捕获）。
2. 按下 `up` / `down` 时调用 `cursorUp` / `cursorDown`，更新 `curSeletecIndex` 并夹紧到 `[0, length-1]`。
3. `fitScroll` 判断选中项是否超出当前视口（`scrollTop ~ scrollTop + rows - 2`），若超出则滚动 `scrollTop`。
4. `render` 截取可见区间，逐行 `clearLine` 后 `printAt`，对选中行用 `chalk.bgBlue` 高亮整行背景。

## 关键点

- `process.stdin.setRawMode(true)` 后，`Ctrl+C` 不再默认退出进程，需手动监听 `\x03` 序列调用 `process.exit`。
- `BaseUi` 抽象出通用的坐标打印与清行能力，便于扩展其他终端 UI 组件。
