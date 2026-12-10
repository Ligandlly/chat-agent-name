# Chat Agent Name

QwenPaw 前端插件，只改界面上的显示名称，不改后端配置。

## 重命名规则

| 位置 | 原文 | 改为 |
| --- | --- | --- |
| 聊天页头像旁的助手名 | `QwenPaw` | `智能体` |
| 浏览器标签页标题 | `QwenPaw` | `智能体` |
| 自带智能体（ID `QwenPaw_QA_Agent_0.2`） | `QA Agent` | `使用助手` |

自带智能体的名称会出现在智能体选择器、侧栏、描述文字，以及 `aria-label`、`title`、`placeholder` 等属性里，这些位置都会替换。

## 安装

```sh
npm install
npm run package                                  # 生成 chat-agent-name-1.1.0.zip
qwenpaw plugin install chat-agent-name-1.1.0.zip --force
```

安装后刷新浏览器页面。

## 工作方式

- 助手名：通过 `window.QwenPaw.chat.response.set` 设置 `nick`，宿主用它渲染头像旁的名字。
- 页面标题：加载时改写一次，并用 `MutationObserver` 监听 `<title>` 和 `<head>`，宿主重置标题后会再改回。
- `QA Agent`：加载时遍历一遍 `document.documentElement` 的文本节点和属性，之后用 `MutationObserver` 监听子节点、文本、属性的变化，宿主重新渲染后仍保持重命名。

## 不改的地方

- 输入框、文本域和 `contenteditable` 里的内容，以及 `code`、`pre` 等代码块，避免改掉用户输入或代码原文。
- 智能体 ID `QwenPaw_QA_Agent_0.2` 不会被动到。

## 开发

```sh
npm run build   # 输出 dist/index.js
```
