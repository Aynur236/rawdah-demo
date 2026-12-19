(function(){
var C=window.RAWDAH, MN={12:"Декабрь",1:"Январь",2:"Февраль",3:"Март"};
var st={route:"all",cls:"all",m:"all"};
function wa(t){return "https://wa.me/"+C.wa+(t?"?text="+encodeURIComponent(t):"");}
function money(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,"\u00a0")+"\u00a0₽";}
function nights(n){return n+" ночей";}
function msg(t){var r=C.routes[t.route];
  return "Ассаламу алейкум! Хочу на умру "+t.dates+", "+t.cls+", "+money(t.price)+". Вылет из "+(t.route==="moscow"?"Москвы":"Махачкалы")+", "+r.name.charAt(0).toLowerCase()+r.name.slice(1)+". Подскажите, пожалуйста, есть ли места?";}
function chips(id,key,items){var el=document.getElementById(id);
  el.innerHTML=items.map(function(i){return '<button type="button" data-v="'+i[0]+'" class="'+(st[key]===i[0]?"on":"")+'">'+i[1]+'</button>';}).join("");
  el.onclick=function(e){var b=e.target.closest("button");if(!b)return;var v=b.dataset.v;st[key]=(key==="m"&&v!=="all")?+v:v;chips(id,key,items);render();};}
function det(t){
  if(!t.d) return '<div class="det"><p class="tbd">Отели и программа — уточните в WhatsApp</p></div>';
  var d=t.d;function row(k,a){return '<li><span>'+k+'</span><b>'+nights(a[0])+', '+a[1]+(a[2]?'. '+a[2]:'')+'</b></li>';}
  return '<div class="det"><ul><li><span>Маршрут</span><b>'+d.way+'</b></li>'+row("Медина",d.med)+row("Мекка",d.mek)+'</ul></div>';}
function render(){
  var list=C.tours.filter(function(t){return (st.route==="all"||t.route===st.route)&&(st.cls==="all"||t.cls===st.cls)&&(st.m==="all"||t.m===st.m);});
  document.getElementById("count").textContent=list.length?"Найдено туров: "+list.length:"";
  var g=document.getElementById("grid");
  if(!list.length){g.innerHTML='<p class="empty">По этим фильтрам туров нет. Сбросьте один из фильтров.</p>';return;}
  g.innerHTML=list.map(function(t){var r=C.routes[t.route];
    var tags=(t.ramadan?'<i class="tag ram">Рамадан · '+t.ramadan+'</i>':'')+(t.now?'<i class="tag now">Идёт сейчас</i>':'');
    return '<article class="card glass"><div class="ctop"><div><h3>'+t.dates+'</h3><p class="rt">'+r.name+' · вылет из '+(t.route==="moscow"?"Москвы":"Махачкалы")+'</p></div><span class="cls '+(t.cls==="стандарт"?"std":"")+'">'+t.cls+'</span></div>'
    +(tags?'<div class="tags">'+tags+'</div>':'')
    +'<details><summary>Подробнее о туре</summary>'+det(t)+'</details>'
    +'<div class="cbot"><div class="price">'+money(t.price)+'<small>всё включено, кроме питания</small></div>'
    +(t.now?'<span class="btn off">Тур уже в пути</span>':'<a class="btn gold" target="_blank" rel="noopener" href="'+wa(msg(t))+'">Забронировать</a>')+'</div></article>';}).join("");}
chips("fRoute","route",[["all","Все"],["uae","ОАЭ"],["jordan","Иордания"],["moscow","Москва"]]);
chips("fCls","cls",[["all","Все"],["эконом","Эконом"],["стандарт","Стандарт"]]);
chips("fMonth","m",[["all","Все"]].concat([12,1,2,3].map(function(m){return [m,MN[m]];})));
["heroWa","cWa"].forEach(function(i){document.getElementById(i).href=wa("Ассаламу алейкум! Хочу узнать про туры на умру.");document.getElementById(i).target="_blank";});
document.getElementById("cTg").href=C.tg;document.getElementById("cIg").href=C.ig;
render();
})();
