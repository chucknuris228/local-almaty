(function(){
var WA="77479444626",r=document.getElementById("range"),out=document.getElementById("n"),svg=document.getElementById("tbl"),cap=document.getElementById("tcap"),why="Корпоратив";
var NS="http://www.w3.org/2000/svg";
function el(t,a){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);return e}
var prev=0;
function draw(){
  var n=+r.value;out.textContent=n;
  var side=Math.ceil(n/2),gap=34,len=Math.max(2,side)*gap+20,W=Math.max(400,len+80),H=280;
  svg.setAttribute("viewBox","0 0 "+W+" "+H);svg.innerHTML="";
  var x0=(W-len)/2,y0=H/2-55;
  svg.appendChild(el("rect",{x:x0,y:y0,width:len,height:110,rx:18,fill:"#f7efe4",stroke:"#c9a35a","stroke-width":3}));
  for(var c=0;c<Math.min(side,8);c++){var cx=x0+len*(c+.5)/Math.min(side,8);
    svg.appendChild(el("line",{x1:cx,y1:y0+40,x2:cx,y2:y0+70,stroke:"#c8202c","stroke-width":3,"stroke-linecap":"round"}));
    svg.appendChild(el("circle",{cx:cx,cy:y0+34,r:5,fill:"#ffcf6b",class:"flame"}))}
  for(var i=0;i<n;i++){var top=i%2==0,k=Math.floor(i/2),cx=x0+20+gap*(k+.5),cy=top?y0-26:y0+136;
    var g=el("g",{class:i>=prev?"chair new":"chair"});
    g.appendChild(el("circle",{cx:cx,cy:cy,r:13,fill:"#c8202c"}));
    g.appendChild(el("circle",{cx:cx,cy:cy,r:5,fill:"#3d0a0e"}));
    g.style.transformOrigin=cx+"px "+cy+"px";svg.appendChild(g)}
  prev=n;
  cap.textContent=L=="kz"?(n+" қонақ · "+(n<=10?"жайлы үстел":n<=24?"үлкен компания":"бүкіл қабат")):(n+" "+(n%10==1&&n%100!=11?"гость":(n%10>=2&&n%10<=4&&(n%100<10||n%100>=20))?"гостя":"гостей")+" · "+(n<=10?"уютный стол":n<=24?"большая компания":"весь этаж"));
}
r.addEventListener("input",draw);document.addEventListener("lang",draw);
document.querySelectorAll("#why button").forEach(function(b){b.onclick=function(){document.querySelectorAll("#why button").forEach(function(x){x.classList.remove("on")});b.classList.add("on");why=b.dataset.ru||b.textContent}});
document.getElementById("send").onclick=function(){
  var d=document.getElementById("date").value,ds=d?d.split("-").reverse().join("."):"(дату уточню)";
  wa(WA,"Здравствуйте! Хотим забронировать второй этаж в Local.\nДата: "+ds+"\nГостей: "+r.value+"\nПовод: "+why+"\n(с сайта)");
};
draw();
})();
