var L=(function(){try{var s=localStorage.getItem("lang");if(s)return s}catch(e){}var ls=(navigator.languages||[navigator.language||""]).map(function(x){return(x||"").toLowerCase()});return ls.some(function(x){return x.indexOf("kk")==0||x.indexOf("kz")==0})?"kz":"ru"})();
var I18N=[];
function setLang(l){L=l;try{localStorage.setItem("lang",l)}catch(e){}
 document.documentElement.lang=l=="kz"?"kk":"ru";
 I18N.forEach(function(e){e.innerHTML=l=="kz"?e.dataset.kz:e.dataset.ru});
 document.querySelectorAll(".lang button").forEach(function(b){b.classList.toggle("on",b.dataset.l==l)});
 document.dispatchEvent(new CustomEvent("lang"))}
function wa(num,text){window.open("https://wa.me/"+num+"?text="+encodeURIComponent(text),"_blank")}
document.addEventListener("DOMContentLoaded",function(){
 I18N=[].slice.call(document.querySelectorAll("[data-ru]"));I18N.forEach(function(e){e.dataset.kz=e.innerHTML});
 document.querySelectorAll(".lang button").forEach(function(b){b.onclick=function(){setLang(b.dataset.l)}});
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.08});
 document.querySelectorAll(".rv").forEach(function(e){io.observe(e)});
 setLang(L);
});
