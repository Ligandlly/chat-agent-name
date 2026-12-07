/**
 * Chat Agent Name plugin.
 *
 * 1. The assistant header on the chat page renders `<span>QwenPaw</span>` next to
 *    the avatar. The host reads the display name from `chat.response` (which
 *    reuses welcome.nick), so setting it here renames that span to 智能体.
 * 2. The browser page title also contains "QwenPaw". The host may reset
 *    `document.title`, so we rewrite it now and whenever the <title> changes.
 */
const pluginId = "chat-agent-name";
const AGENT_NAME = "智能体";

window.QwenPaw.chat.response.set(pluginId, {
  nick: AGENT_NAME,
});

function fixTitle(): void {
  const title = document.title;
  if (title.includes("QwenPaw")) {
    document.title = title.replaceAll("QwenPaw", AGENT_NAME);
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
