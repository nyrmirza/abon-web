(function(){var L=['kk','ru','en'],k='abon:lang',cur;
try{cur=localStorage.getItem(k)}catch(e){}
if(L.indexOf(cur)<0){var n=(navigator.language||'ru').slice(0,2);cur=n==='kk'?'kk':n==='en'?'en':'ru'}
window.abonLang=function(){return cur};
function show(l){cur=l;try{localStorage.setItem(k,l)}catch(e){}document.documentElement.lang=l;
document.querySelectorAll('[data-l]').forEach(function(e){e.classList.toggle('on',e.getAttribute('data-l')===l)});
document.querySelectorAll('.langs button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.set===l)});
if(window.onAbonLang)window.onAbonLang(l)}
document.addEventListener('DOMContentLoaded',function(){var w=document.querySelector('.langs');
if(w){[['kk','Қазақша'],['ru','Русский'],['en','English']].forEach(function(x){var b=document.createElement('button');b.type='button';b.dataset.set=x[0];b.textContent=x[1];b.onclick=function(){show(x[0])};w.appendChild(b)})}
show(cur)})})();
