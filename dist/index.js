const c = "chat-agent-name", i = "智能体";
window.QwenPaw.chat.response.set(c, {
  nick: i
});
function e() {
  const t = document.title;
  t.includes("QwenPaw") && (document.title = t.replaceAll("QwenPaw", i));
}
e();
const n = document.querySelector("title");
n && new MutationObserver(e).observe(n, {
  childList: !0,
  characterData: !0,
  subtree: !0
});
new MutationObserver(e).observe(document.head, {
  childList: !0,
  subtree: !0
});
