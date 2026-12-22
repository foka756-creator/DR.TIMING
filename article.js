(function () {
  "use strict";
  var root = document.getElementById("article-page");
  var id = new URLSearchParams(window.location.search).get("id");
  function esc(value) {
    return String(value || "").replace(/[&<>"']/g, function (c) {
      return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
    });
  }
  function dateLabel(value) {
    var d = new Date(value + "T12:00:00");
    return isNaN(d) ? value : d.toLocaleDateString("ru-RU", {day:"numeric", month:"long", year:"numeric"});
  }
  fetch("blog-data.json", {cache:"no-cache"}).then(function (r) {
    if (!r.ok) throw new Error("data");
    return r.json();
  }).then(function (data) {
    var article = (data.articles || []).find(function (a) { return a.id === id; });
    if (!article) throw new Error("missing");
    document.title = article.title + " — DR.TIMING";
    var body = (article.body || []).map(function (block) {
      if (block.type === "lead") return '<p class="article-lead">' + esc(block.text) + '</p>';
      if (block.type === "h2") return '<h2>' + esc(block.text) + '</h2>';
      if (block.type === "callout") return '<aside class="article-callout">' + esc(block.text) + '</aside>';
      return '<p>' + esc(block.text) + '</p>';
    }).join("");
    root.innerHTML = '<a class="article-back" href="../blog.html">← Все материалы</a>' +
      '<header class="article-header"><div class="article-meta">' + esc(article.category) + ' &nbsp; / &nbsp; ' + esc(dateLabel(article.date)) + ' &nbsp; / &nbsp; ' + esc(article.readTime) + '</div>' +
      '<h1>' + esc(article.title) + '</h1><p class="article-deck">' + esc(article.excerpt) + '</p></header>' +
      '<article class="article-body">' + body + '</article>' +
      '<a class="article-back" href="../blog.html">← Вернуться в журнал</a>';
  }).catch(function () {
    root.innerHTML = '<p>Материал не найден.</p><a class="article-back" href="../blog.html">← Вернуться в журнал</a>';
  });
})();