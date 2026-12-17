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
new IntersectionObserver(([e])=>{nav.classList.toggle('flutuante',!e.isIntersecting&&e.boundingClientRect.top<0)}).observe(lugar);

// Carrossel
function rolar(d){const t=document.getElementById('trilho');t.scrollBy({left:d*t.querySelector('.produto').offsetWidth*1.05,behavior:'smooth'})}
