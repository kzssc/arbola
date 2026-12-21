(function () {
  var img = document.querySelector(".soon__visual img");
  if (img) {
    if (img.complete) img.classList.add("loaded");
    else img.addEventListener("load", function () { img.classList.add("loaded"); });
  }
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
