(function () {
  "use strict";
  var filtersEl=document.getElementById("filters"), articlesEl=document.getElementById("articles"),
      featuredEl=document.getElementById("featured"), popularEl=document.getElementById("popular-articles"),
      searchEl=document.getElementById("search"), countEl=document.getElementById("results-count"),
      emptyEl=document.getElementById("empty"), activeCategory="Все материалы", articles=[];
  function esc(v){return String(v||"").replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
  function dateLabel(v){var d=new Date(v+"T12:00:00");return isNaN(d)?v:d.toLocaleDateString("ru-RU",{day:"numeric",month:"long",year:"numeric"});}
  function artClass(a){return ["science","practice","tech","research"].indexOf(a.cover)>=0?a.cover:"science";}
  function meta(a){return '<div class="article-meta">'+esc(a.category)+' <i>·</i> '+esc(dateLabel(a.date))+' <i>·</i> '+esc(a.readTime)+'</div><div class="byline">Автор: '+esc(a.author||"Редакция DR.TIMING")+'</div>';}
  function art(a,extra){return '<div class="'+(extra||"card-art")+' '+artClass(a)+'"><span class="art-word">'+esc(a.coverLabel||"DR / TIMING")+'</span><span class="art-stamp">DR.TIMING JOURNAL</span></div>';}
  function makeCard(a){return '<a class="article-card" href="article.html?id='+encodeURIComponent(a.id)+'">'+art(a,"card-art")+'<div class="card-copy">'+meta(a)+'<h3>'+esc(a.title)+'</h3><p>'+esc(a.excerpt)+'</p><span class="read-link">Читать <span>↗</span></span></div></a>';}
  function makePopular(a,i){return '<a class="popular-card" href="article.html?id='+encodeURIComponent(a.id)+'"><span class="popular-number">0'+(i+1)+'</span>'+art(a,"popular-art")+'<div class="popular-copy">'+meta(a)+'<h3>'+esc(a.title)+'</h3><span class="read-link">Читать <span>↗</span></span></div></a>';}
  function renderFilters(categories){filtersEl.innerHTML=categories.map(function(c){return '<button class="filter-btn'+(c===activeCategory?' active':'')+'" type="button" data-category="'+esc(c)+'">'+esc(c)+'</button>';}).join("");}
  function matches(a,q){var hay=(a.title+" "+a.excerpt+" "+a.category+" "+(a.author||"")).toLowerCase();return (!q||hay.indexOf(q)!==-1)&&(activeCategory==="Все материалы"||a.category===activeCategory);}
  function render(){
    var q=searchEl.value.trim().toLowerCase(),visible=articles.filter(function(a){return matches(a,q);}),featured=articles.find(function(a){return a.featured;});
    if(popularEl) popularEl.innerHTML=articles.filter(function(a){return a.popular;}).slice(0,3).map(makePopular).join("");
    if(featured&&activeCategory==="Все материалы"&&!q){
      featuredEl.innerHTML='<a class="featured-card" href="article.html?id='+encodeURIComponent(featured.id)+'">'+art(featured,"featured-art")+'<div class="featured-copy"><div class="eyebrow muted">В ФОКУСЕ / '+esc(featured.category)+'</div>'+meta(featured)+'<h3>'+esc(featured.title)+'</h3><p>'+esc(featured.excerpt)+'</p><span class="read-link">Открыть материал <span>↗</span></span></div></a>';
      visible=visible.filter(function(a){return a.id!==featured.id;});
    }else featuredEl.innerHTML="";
    articlesEl.innerHTML=visible.map(makeCard).join("");
    countEl.textContent=visible.length+(visible.length===1?" МАТЕРИАЛ":" МАТЕРИАЛОВ");
    emptyEl.hidden=visible.length>0||!!featuredEl.innerHTML;
  }
  filtersEl.addEventListener("click",function(e){var b=e.target.closest("button[data-category]");if(!b)return;activeCategory=b.getAttribute("data-category");renderFilters(["Все материалы","Наука","Практика","Технологии","Исследования"]);render();});
  searchEl.addEventListener("input",render);
  fetch("blog-data.json",{cache:"no-cache"}).then(function(r){if(!r.ok)throw new Error("data");return r.json();}).then(function(d){articles=Array.isArray(d.articles)?d.articles:[];renderFilters(d.categories||["Все материалы","Наука","Практика","Технологии","Исследования"]);render();}).catch(function(){featuredEl.innerHTML="";articlesEl.innerHTML="";emptyEl.hidden=false;emptyEl.textContent="Не удалось загрузить материалы. Проверьте blog-data.json.";});
})();