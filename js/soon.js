(function () {
  var btn = document.getElementById("open-chat");
  var note = document.getElementById("chat-note");
  if (!btn) return;
  btn.addEventListener("click", function () {
    var c = window.$crisp;
    if (c) { c.push(["do", "chat:show"]); c.push(["do", "chat:open"]); }
    setTimeout(function () {
      if (note && (!window.$crisp || typeof window.$crisp.is !== "function")) note.hidden = false;
    }, 3000);
  });
})();
