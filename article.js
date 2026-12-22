(function () {
  "use strict";
  var root=document.getElementById("article-page"),id=new URLSearchParams(window.location.search).get("id");
  function esc(v){return String(v||"").replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
  function dateLabel(v){var d=new Date(v+"T12:00:00");return isNaN(d)?v:d.toLocaleDateString("ru-RU",{day:"numeric",month:"long",year:"numeric"});}
  function artClass(a){return ["science","practice","tech","research"].indexOf(a.cover)>=0?a.cover:"science";}
  fetch("blog-data.json",{cache:"no-cache"}).then(function(r){if(!r.ok)throw new Error("data");return r.json();}).then(function(data){
    var a=(data.articles||[]).find(function(x){return x.id===id;});if(!a)throw new Error("missing");
    document.title=a.title+" — DR.TIMING";
    var body=(a.body||[]).map(function(b){if(b.type==="lead")return '<p class="article-lead">'+esc(b.text)+'</p>';if(b.type==="h2")return '<h2>'+esc(b.text)+'</h2>';if(b.type==="callout")return '<aside class="article-callout">'+esc(b.text)+'</aside>';return '<p>'+esc(b.text)+'</p>';}).join("");
    root.innerHTML='<a class="article-back" href="blog.html">← Все материалы</a><div class="article-cover '+artClass(a)+'"><span>'+esc(a.coverLabel||"DR.TIMING JOURNAL")+'</span><b>DR / TIMING</b></div>'+
      '<header class="article-header"><div class="article-meta">'+esc(a.category)+' <i>·</i> '+esc(dateLabel(a.date))+' <i>·</i> '+esc(a.readTime)+'</div><div class="byline">Автор: '+esc(a.author||"Редакция DR.TIMING")+'</div><h1>'+esc(a.title)+'</h1><p class="article-deck">'+esc(a.excerpt)+'</p></header>'+
      '<article class="article-body">'+body+'</article><a class="article-back" href="blog.html">← Вернуться в журнал</a>';
  }).catch(function(){root.innerHTML='<p>Материал не найден.</p><a class="article-back" href="blog.html">← Вернуться в журнал</a>';});
})();