
const T=[...document.querySelectorAll('template')],N=T.length,stage=document.querySelector('.stage'),view=document.querySelector('.view'),grid=document.querySelector('.grid'),count=document.getElementById('count');
let n=0,k=0,groups=[];
const hash=()=>Math.min(N,Math.max(1,parseInt(location.hash.slice(1))||1))-1;
function fit(){const s=Math.min(view.clientWidth/1920,view.clientHeight/1080);stage.style.transform=`scale(${s}) translate(-50%,-50%)`}
function paint(){groups.forEach((g,i)=>g.forEach(e=>{e.classList.toggle('visible',i<k);e.classList.toggle('current-fragment',i===k-1)}))}
function show(i,back){const old=stage.lastElementChild;n=i;const s=T[i].content.firstElementChild.cloneNode(true);
 const m={};s.querySelectorAll('.fragment').forEach(e=>(m[e.dataset.fragmentIndex]??=[]).push(e));groups=Object.keys(m).sort((a,b)=>a-b).map(x=>m[x]);
 k=back?groups.length:0;paint();if(back)s.classList.add('back');else if(old)s.classList.add(s.dataset.transitionStyle?'in-wipe':s.dataset.transition==='push'?'in-push':'in-fade');
 if(old&&!back&&s.dataset.transitionStyle){stage.replaceChildren(old,s);setTimeout(()=>old.remove(),720)}else stage.replaceChildren(s);count.textContent=(i+1)+' / '+N;history.replaceState(null,'','#'+(i+1));document.title=T[i].dataset.title+' - '+document.body.dataset.day;
 document.querySelectorAll('.grid button').forEach((b,j)=>j===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));
 if(T[i+1])T[i+1].content.querySelectorAll('img').forEach(e=>{new Image().src=e.getAttribute('src')})}
function next(){if(k<groups.length){k++;paint()}else if(n<N-1)show(n+1)}
function prev(){if(k>0){k--;paint()}else if(n>0)show(n-1,true)}
function over(o){grid.hidden=!o;if(o){const b=grid.children[n];b.scrollIntoView({block:'center'});b.focus()}}
const full=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();
document.getElementById('next').onclick=next;document.getElementById('prev').onclick=prev;document.getElementById('all').onclick=()=>over(grid.hidden);
const fb=document.getElementById('full');if(document.fullscreenEnabled)fb.onclick=full;else fb.hidden=true;
[...grid.children].forEach((b,i)=>b.onclick=()=>{over(false);show(i)});
view.onclick=e=>e.target.closest('a')?0:e.clientX<innerWidth*.3?prev():next();
let x0=null;view.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});view.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>45){e.preventDefault();d<0?next():prev()}});
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const a=e.key;if(a==='o'||a==='O')return over(grid.hidden);if(a==='Escape')return over(false);if(a==='f'||a==='F')return full();if(!grid.hidden)return;
 if((a===' '||a==='Enter')&&e.target.closest('button,a'))return;
 if(['ArrowRight','ArrowDown','PageDown',' '].includes(a)){e.preventDefault();next()}else if(['ArrowLeft','ArrowUp','PageUp'].includes(a)){e.preventDefault();prev()}else if(a==='Home')show(0);else if(a==='End')show(N-1)});
stage.addEventListener('error',e=>{if(e.target.tagName!=='IMG'||!navigator.onLine)return;let t=0;try{t=+sessionStorage.r||0;if(Date.now()-t<6e4)return;sessionStorage.r=Date.now()}catch{return}location.reload()},true);
addEventListener('resize',fit);document.addEventListener('fullscreenchange',fit);addEventListener('hashchange',()=>{if(hash()!==n)show(hash())});fit();show(hash());
