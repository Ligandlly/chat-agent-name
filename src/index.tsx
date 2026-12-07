/**
 * Chat Agent Name plugin.
 *
 * The assistant header on the chat page renders `<span>QwenPaw</span>` next to
 * the avatar. The host reads the display name from `chat.response` (which
 * reuses welcome.nick), so setting it here renames that span to 智能体.
 */
const pluginId = "chat-agent-name";
const AGENT_NAME = "智能体";

window.QwenPaw.chat.response.set(pluginId, {
  nick: AGENT_NAME,
});
