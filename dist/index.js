const d = "chat-agent-name", u = "智能体", r = "QA Agent", c = "使用助手";
window.QwenPaw.chat.response.set(d, {
  nick: u
});
function i() {
  const t = document.title, e = t.replaceAll("QwenPaw", u).replaceAll(r, c);
  e !== t && (document.title = e);
}
i();
const l = document.querySelector("title");
l && new MutationObserver(i).observe(l, {
  childList: !0,
  characterData: !0,
  subtree: !0
});
new MutationObserver(i).observe(document.head, {
  childList: !0,
  subtree: !0
});
const E = /* @__PURE__ */ new Set([
  "SCRIPT",
  "STYLE",
  "NOSCRIPT",
  "TEXTAREA",
  "INPUT",
  "CODE",
  "PRE",
  "KBD",
  "SAMP"
]);
function T(t) {
  let e = t.parentElement;
  for (; e; ) {
    if (E.has(e.tagName) || e.isContentEditable)
      return !0;
    e = e.parentElement;
  }
  return !1;
}
function a(t) {
  const e = t.nodeValue;
  e && e.includes(r) && !T(t) && (t.nodeValue = e.replaceAll(r, c));
}
function o(t) {
  for (const e of Array.from(t.attributes))
    e.value.includes(r) && t.setAttribute(
      e.name,
      e.value.replaceAll(r, c)
    );
}
function s(t) {
  if (t.nodeType === Node.TEXT_NODE) {
    a(t);
    return;
  }
  if (t.nodeType !== Node.ELEMENT_NODE)
    return;
  o(t);
  const e = document.createTreeWalker(
    t,
    NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT
  );
  let n;
  for (; n = e.nextNode(); )
    n.nodeType === Node.TEXT_NODE ? a(n) : o(n);
}
s(document.documentElement);
new MutationObserver((t) => {
  for (const e of t)
    if (e.type === "characterData")
      a(e.target);
    else if (e.type === "attributes")
      o(e.target);
    else
      for (const n of Array.from(e.addedNodes))
        s(n);
}).observe(document.documentElement, {
  subtree: !0,
  childList: !0,
  characterData: !0,
  attributes: !0
});
