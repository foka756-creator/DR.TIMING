(function () {
  "use strict";
  var dataUrl = "blog-data.json";
  var filtersEl = document.getElementById("filters");
  var articlesEl = document.getElementById("articles");
  var featuredEl = document.getElementById("featured");
  var searchEl = document.getElementById("search");
  var countEl = document.getElementById("results-count");
  var emptyEl = document.getElementById("empty");
  var activeCategory = "Все материалы";
  var articles = [];

  function esc(value) {
    return String(value || "").replace(/[&<>"']/g, function (c) {
      return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
    });
  }
  function dateLabel(value) {
    var d = new Date(value + "T12:00:00");
    return isNaN(d) ? value : d.toLocaleDateString("ru-RU", {day:"numeric", month:"long", year:"numeric"});
  }
  function artClass(article) {
    return ["science","practice","tech","research"].indexOf(article.cover) >= 0 ? article.cover : "science";
  }
  function makeCard(a) {
    return '<a class="article-card" href="article.html?id=' + encodeURIComponent(a.id) + '">' +
      '<div class="card-art ' + artClass(a) + '"><span class="art-word">DT/0' + esc(a.id.length) + '</span></div>' +
      '<div class="card-copy"><div class="article-meta">' + esc(a.category) + ' &nbsp; / &nbsp; ' + esc(a.readTime) + '</div>' +
      '<h3>' + esc(a.title) + '</h3><p>' + esc(a.excerpt) + '</p>' +
      '<span class="read-link">Читать <span>↗</span></span></div></a>';
  }
  function renderFilters(categories) {
    filtersEl.innerHTML = categories.map(function (category) {
      return '<button class="filter-btn' + (category === activeCategory ? ' active' : '') + '" type="button" data-category="' + esc(category) + '">' + esc(category) + '</button>';
    }).join("");
  }
  function matches(a, query) {
    var haystack = (a.title + " " + a.excerpt + " " + a.category).toLowerCase();
    return (!query || haystack.indexOf(query) !== -1) &&
      (activeCategory === "Все материалы" || a.category === activeCategory);
  }
  function render() {
    var q = searchEl.value.trim().toLowerCase();
    var visible = articles.filter(function (a) { return matches(a, q); });
    var featured = articles.find(function (a) { return a.featured; });
    if (featured && activeCategory === "Все материалы" && !q) {
      featuredEl.innerHTML = '<a class="featured-card" href="article.html?id=' + encodeURIComponent(featured.id) + '">' +
        '<div class="featured-art"><span class="art-word">BIO / FEEDBACK</span></div>' +
        '<div class="featured-copy"><div class="article-meta">В ФОКУСЕ &nbsp; / &nbsp; ' + esc(featured.category) + '</div>' +
        '<h3>' + esc(featured.title) + '</h3><p>' + esc(featured.excerpt) + '</p>' +
        '<span class="read-link">Открыть материал <span>↗</span></span></div></a>';
      visible = visible.filter(function (a) { return a.id !== featured.id; });
    } else {
      featuredEl.innerHTML = "";
    }
    articlesEl.innerHTML = visible.map(makeCard).join("");
    countEl.textContent = visible.length + (visible.length === 1 ? " МАТЕРИАЛ" : " МАТЕРИАЛОВ");
    emptyEl.hidden = visible.length > 0 || !!featuredEl.innerHTML;
  }
  filtersEl.addEventListener("click", function (event) {
    var button = event.target.closest("button[data-category]");
    if (!button) return;
    activeCategory = button.getAttribute("data-category");
    renderFilters(["Все материалы", "Наука", "Практика", "Технологии", "Исследования"]);
    render();
  });
  searchEl.addEventListener("input", render);

  fetch(dataUrl, {cache:"no-cache"}).then(function (response) {
    if (!response.ok) throw new Error("Не удалось загрузить каталог");
    return response.json();
  }).then(function (data) {
    articles = Array.isArray(data.articles) ? data.articles : [];
    renderFilters(data.categories || ["Все материалы", "Наука", "Практика", "Технологии", "Исследования"]);
    render();
  }).catch(function () {
    featuredEl.innerHTML = "";
    articlesEl.innerHTML = "";
    emptyEl.hidden = false;
    emptyEl.textContent = "Не удалось загрузить материалы. Обновите страницу или проверьте blog-data.json.";
  });
})();