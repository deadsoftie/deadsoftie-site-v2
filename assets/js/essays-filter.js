// Client-side tag filter for /essays. No search box, no sort; the
// redesigns dropped both. Supports a preselected tag via
// ?tag=<name> so links like a project card can deep-link into a filtered
// view (see /projects "porting notes →").
(function () {
  var essays = window.__essays || [];
  if (!essays.length) return;

  var listEl = document.getElementById("essays-list");
  var tagBtns = document.querySelectorAll("[data-tag]");
  var activeTag = "all";

  function escapeHtml(s) {
    return (s || "").replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function render() {
    var data = essays.slice().sort(function (a, b) {
      return b.date.localeCompare(a.date);
    });

    if (activeTag !== "all") {
      data = data.filter(function (e) {
        return e.tags && e.tags.indexOf(activeTag) !== -1;
      });
    }

    listEl.innerHTML = data
      .map(function (e) {
        var mins = e.read_time || Math.ceil(e.words / 220) || 1;
        var tagsText = (e.tags || []).join(", ");
        var pin = e.pinned ? ' <span class="pin-tag">[pinned]</span>' : "";
        var desc = e.summary ? '<span class="entry-desc">' + escapeHtml(e.summary) + "</span><br>" : "";
        return (
          '<li class="post-row">' +
          '<a href="' + e.url + '" class="post-title">' + escapeHtml(e.title) + "</a>" + pin + "<br>" +
          desc +
          '<span class="entry-meta">' + escapeHtml(e.dateLong) + " &middot; " + mins + " min" +
          (tagsText ? " &middot; filed under " + escapeHtml(tagsText) : "") +
          "</span></li>"
        );
      })
      .join("");
  }

  tagBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeTag = btn.dataset.tag;
      tagBtns.forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      render();
    });
  });

  var urlTag = new URLSearchParams(window.location.search).get("tag");
  if (urlTag) {
    activeTag = urlTag;
    tagBtns.forEach(function (b) {
      b.classList.toggle("is-active", b.dataset.tag === urlTag);
    });
  }

  render();
})();
