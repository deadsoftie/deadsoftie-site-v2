// Theme switcher (footer): classic <-> gruvbox, remembered per browser
(function () {
  var root = document.documentElement;
  var btns = document.querySelectorAll("[data-theme-choice]");

  function apply(theme) {
    if (theme === "gruvbox") root.dataset.theme = "gruvbox";
    else delete root.dataset.theme;
    btns.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.themeChoice === theme));
    });
  }

  apply(root.dataset.theme === "gruvbox" ? "gruvbox" : "classic");

  btns.forEach(function (b) {
    b.addEventListener("click", function () {
      var theme = b.dataset.themeChoice;
      apply(theme);
      try {
        localStorage.setItem("theme", theme);
      } catch (e) {}
    });
  });
})();

// Copy buttons for code blocks
document.querySelectorAll("[data-copy], .copy").forEach(function (btn) {
  btn.addEventListener("click", function () {
    const pre = btn.closest(".codeblock, figure").querySelector("pre");
    if (!pre) return;
    navigator.clipboard.writeText(pre.innerText).then(function () {
      const orig = btn.textContent;
      btn.textContent = "copied";
      setTimeout(function () {
        btn.textContent = orig;
      }, 1200);
    });
  });
});
