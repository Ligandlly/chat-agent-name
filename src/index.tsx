/**
 * Chat Agent Name plugin.
 *
 * 1. The assistant header on the chat page renders `<span>QwenPaw</span>` next to
 *    the avatar. The host reads the display name from `chat.response` (which
 *    reuses welcome.nick), so setting it here renames that span to 智能体.
 * 2. The browser page title also contains "QwenPaw". The host may reset
 *    `document.title`, so we rewrite it now and whenever the <title> changes.
 * 3. The builtin agent is named "QA Agent" (id `QwenPaw_QA_Agent_0.2`). The host
 *    renders that name from its own config, so we rename it to 使用助手 wherever
 *    it is shown: text nodes (agent selector, sidebar, headers, descriptions)
 *    and attributes (aria-label, title, placeholder, ...). A MutationObserver
 *    keeps the rename applied as the host re-renders.
 */
const pluginId = "chat-agent-name";
const AGENT_NAME = "智能体";
const QA_AGENT_NAME = "QA Agent";
const QA_AGENT_NEW_NAME = "使用助手";

window.QwenPaw.chat.response.set(pluginId, {
  nick: AGENT_NAME,
});

function fixTitle(): void {
  const title = document.title;
  const next = title
    .replaceAll("QwenPaw", AGENT_NAME)
    .replaceAll(QA_AGENT_NAME, QA_AGENT_NEW_NAME);
  if (next !== title) {
    document.title = next;
  }
}

fixTitle();
const titleEl = document.querySelector("title");
if (titleEl) {
  new MutationObserver(fixTitle).observe(titleEl, {
    childList: true,
    characterData: true,
    subtree: true,
  });
}
new MutationObserver(fixTitle).observe(document.head, {
  childList: true,
  subtree: true,
});

// Text inside these elements is typed by the user or is verbatim code, so the
// agent name there is left alone.
const SKIP_TEXT_TAGS = new Set([
  "SCRIPT",
  "STYLE",
  "NOSCRIPT",
  "TEXTAREA",
  "INPUT",
  "CODE",
  "PRE",
  "KBD",
  "SAMP",
]);

function skipText(node: Node): boolean {
  let el = node.parentElement;
  while (el) {
    if (SKIP_TEXT_TAGS.has(el.tagName) || el.isContentEditable) {
      return true;
    }
    el = el.parentElement;
  }
  return false;
}

function renameText(node: Text): void {
  const value = node.nodeValue;
  if (value && value.includes(QA_AGENT_NAME) && !skipText(node)) {
    node.nodeValue = value.replaceAll(QA_AGENT_NAME, QA_AGENT_NEW_NAME);
  }
}

function renameAttributes(el: Element): void {
  for (const attr of Array.from(el.attributes)) {
    if (attr.value.includes(QA_AGENT_NAME)) {
      el.setAttribute(
        attr.name,
        attr.value.replaceAll(QA_AGENT_NAME, QA_AGENT_NEW_NAME),
      );
    }
  }
}

function renameTree(root: Node): void {
  if (root.nodeType === Node.TEXT_NODE) {
    renameText(root as Text);
    return;
  }
  if (root.nodeType !== Node.ELEMENT_NODE) {
    return;
  }
  renameAttributes(root as Element);
  const walker = document.createTreeWalker(
    root,
    NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
  );
  let node: Node | null;
  while ((node = walker.nextNode())) {
    if (node.nodeType === Node.TEXT_NODE) {
      renameText(node as Text);
    } else {
      renameAttributes(node as Element);
    }
  }
}

renameTree(document.documentElement);
new MutationObserver((records) => {
  for (const record of records) {
    if (record.type === "characterData") {
      renameText(record.target as Text);
    } else if (record.type === "attributes") {
      renameAttributes(record.target as Element);
    } else {
      for (const node of Array.from(record.addedNodes)) {
        renameTree(node);
      }
    }
  }
}).observe(document.documentElement, {
  subtree: true,
  childList: true,
  characterData: true,
  attributes: true,
});
