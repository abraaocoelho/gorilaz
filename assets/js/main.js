// Letras surgindo uma a uma
document.querySelectorAll('.letras').forEach(el=>{
  const txt=el.textContent;el.textContent='';el.setAttribute('aria-label',txt);
  let i=0;
  txt.split(' ').forEach((pal,pi,arr)=>{
    const w=document.createElement('span');w.className='palavra';w.setAttribute('aria-hidden','true');
    [...pal].forEach(c=>{const s=document.createElement('span');s.className='letra';s.textContent=c;s.style.transitionDelay=(i++*35)+'ms';w.appendChild(s)});
    el.appendChild(w);if(pi<arr.length-1){el.appendChild(document.createTextNode(' '));i++}
  });
});
const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visivel');obs.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.letras,.fade').forEach(el=>obs.observe(el));

// Menu que vira barra flutuante embaixo
const nav=document.getElementById('nav'),lugar=document.getElementById('navLugar');
const hero=document.getElementById('inicio');function navCheck(){nav.classList.toggle('flutuante',innerWidth<=900||hero.getBoundingClientRect().bottom<0)}addEventListener('scroll',navCheck,{passive:true});addEventListener('resize',navCheck);navCheck();

// Carrossel infinito
const trilho=document.getElementById('trilho');let ocupado=false;
function passo(){const c=trilho.children[0];return c.offsetWidth+parseFloat(getComputedStyle(trilho).gap||0)}
function rolar(d){
  if(ocupado)return;ocupado=true;const w=passo();
  if(d>0){
    trilho.style.transition='transform .45s ease';trilho.style.transform=`translateX(${-w}px)`;
    setTimeout(()=>{trilho.style.transition='none';trilho.appendChild(trilho.firstElementChild);trilho.style.transform='none';ocupado=false},460);
  }else{
    trilho.style.transition='none';trilho.prepend(trilho.lastElementChild);trilho.style.transform=`translateX(${-w}px)`;
    requestAnimationFrame(()=>requestAnimationFrame(()=>{trilho.style.transition='transform .45s ease';trilho.style.transform='none'}));
    setTimeout(()=>{ocupado=false},460);
  }
}
let x0=null;
trilho.addEventListener('pointerdown',e=>{x0=e.clientX});
trilho.addEventListener('pointerup',e=>{if(x0===null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>40){rolar(dx<0?1:-1);trilho.dataset.arrastou='1';setTimeout(()=>delete trilho.dataset.arrastou,50)}});

// Imagem em tela cheia
trilho.addEventListener('click',e=>{
  if(trilho.dataset.arrastou)return;const img=e.target.closest('.produto:not(.vazio)')?.querySelector('img');if(!img)return;
  const z=document.getElementById('zoomImg');z.src=img.src;z.alt=img.alt;document.getElementById('zoom').showModal();
});

// Reflective card: tilt 3D, holografico e glare (mouse, toque e giroscopio)
document.querySelectorAll('.escudo').forEach(e=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const MAX=14;function set(nx,ny){e.style.setProperty('--ry',(nx*MAX).toFixed(2)+'deg');e.style.setProperty('--rx',(-ny*MAX).toFixed(2)+'deg');e.style.setProperty('--mx',(50+nx*50)+'%');e.style.setProperty('--my',(50+ny*50)+'%');e.style.setProperty('--px',(50+nx*40)+'%');e.style.setProperty('--py',(50+ny*40)+'%');e.style.setProperty('--ang',(115+nx*40)+'deg')}
function mov(ev){const r=e.getBoundingClientRect();set(Math.max(-1,Math.min(1,(ev.clientX-r.left)/r.width*2-1)),Math.max(-1,Math.min(1,(ev.clientY-r.top)/r.height*2-1)))}
e.addEventListener('pointerenter',()=>e.classList.add('ativo'));e.addEventListener('pointermove',mov);
e.addEventListener('pointerleave',()=>{e.classList.remove('ativo');set(0,0)});
let gyro=false;function ori(ev){if(ev.gamma==null)return;gyro=true;set(Math.max(-1,Math.min(1,ev.gamma/30)),Math.max(-1,Math.min(1,(ev.beta-45)/30)));e.style.setProperty('--holo','.35')}
if('DeviceOrientationEvent'in window){if(typeof DeviceOrientationEvent.requestPermission==='function'){e.addEventListener('click',()=>DeviceOrientationEvent.requestPermission().then(r=>{if(r==='granted')addEventListener('deviceorientation',ori)}).catch(()=>{}),{once:true})}else addEventListener('deviceorientation',ori)}
let t=0;(function idle(){if(!e.classList.contains('ativo')&&!gyro){t+=.012;set(Math.sin(t)*.35,Math.cos(t*.8)*.25)}requestAnimationFrame(idle)})();
});

// Chuva de banana da terra
(()=>{const c=document.createElement('div');c.className='chuva';c.setAttribute('aria-hidden','true');
const n=innerWidth<700?10:18;
for(let i=0;i<n;i++){const b=document.createElement('i');const r=Math.random;
b.style.cssText=`left:${r()*100}%;--s:${34+r()*26}px;--d:${9+r()*9}s;--a:${-r()*18}s;--x:${(r()-.5)*120}px;--r:${(r()<.5?-1:1)*(180+r()*360)}deg`;c.appendChild(b)}
document.body.appendChild(c)})();

// Menu acompanha a seção atual
(()=>{const links=[...nav.querySelectorAll('a')];const secs=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
let atual=null;function marcar(){const y=innerHeight*.35;let s=null;for(const sec of secs){if(sec.getBoundingClientRect().top<=y)s=sec}
if(s===atual)return;atual=s;links.forEach(a=>{const on=s&&a.getAttribute('href')==='#'+s.id;a.classList.toggle('ativo',on);if(on&&nav.scrollWidth>nav.clientWidth)nav.scrollTo({left:a.offsetLeft-nav.clientWidth/2+a.offsetWidth/2,behavior:'smooth'})})}
addEventListener('scroll',marcar,{passive:true});marcar()})();

// Eventos <-> CAV 2027 a cada 5s
(()=>{const ev=document.getElementById('navEv');if(ev)setInterval(()=>ev.classList.toggle('cav'),5000)})();

/* Hero em vídeo: toca ao abrir, conteúdo entra no fim, botão "Chamar o gorila" repete */
(()=>{const hero=document.getElementById('inicio'),v=document.getElementById('heroVideo'),b=document.getElementById('callGorilla');if(!v)return;
const reduz=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fim=()=>{if(isFinite(v.duration))v.currentTime=Math.max(v.duration-.05,0)};
const mostra=()=>{hero.classList.remove('is-playing');hero.classList.add('is-done');b.textContent='Chamar o gorila de novo'};
const toca=()=>{hero.classList.remove('is-done');hero.classList.add('is-playing');v.currentTime=0;v.play().catch(()=>{fim();mostra()})};
v.addEventListener('ended',mostra);b.addEventListener('click',toca);
hero.addEventListener('click',e=>{if(hero.classList.contains('is-playing')&&!e.target.closest('a,button')){v.pause();fim();mostra()}});
if(reduz){v.removeAttribute('autoplay');v.pause();hero.classList.remove('is-playing');mostra();b.textContent='Chamar o gorila';v.readyState>=1?fim():v.addEventListener('loadedmetadata',fim)}
else{toca();setTimeout(()=>{if(hero.classList.contains('is-playing')&&v.paused&&v.currentTime===0){fim();mostra()}},3000)}})();

(()=>{const c=document.getElementById('heroBlur'),v=document.getElementById('heroVideo');if(!c||!v)return;const x=c.getContext('2d'),mq=matchMedia('(min-width:1500px)');let t=0;
const f=n=>{requestAnimationFrame(f);if(!mq.matches||n-t<66||v.readyState<2)return;t=n;try{x.drawImage(v,0,0,48,27)}catch(e){}};requestAnimationFrame(f)})();
