(()=>{
const $=(s,c=document)=>[...c.querySelectorAll(s)];
const spot=$('.w section,.facts div');
spot.forEach(el=>{el.classList.add('spot');el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--x',e.clientX-r.left+'px');el.style.setProperty('--y',e.clientY-r.top+'px')})});

function slider(box){
  const pill=box.appendChild(Object.assign(document.createElement('i'),{className:'pill'}));
  const go=a=>{pill.style.width=a?a.offsetWidth+'px':0;if(a)pill.style.translate=a.offsetLeft+'px'};
  const on=()=>box.querySelector('a.on,a.active');let cur;
  const rest=()=>{const a=on();if(a!==cur)go(cur=a)};
  $('a',box).forEach(a=>a.addEventListener('mouseenter',()=>go(a)));
  box.addEventListener('mouseleave',()=>go(cur=on()));
  addEventListener('load',()=>go(cur=on()));rest();
  return rest;
}

const nav=document.querySelector('.w>nav');
if(nav){ /* páginas de projeto */
  const mv=document.createElement('div');mv.className='mv';
  mv.innerHTML='<a class="logo" href="index.html">Dev. <em>Alecrim</em></a><nav class="links"></nav><button class="burger" aria-label="Menu" aria-expanded="false">☰</button>';
  const links=mv.querySelector('.links'),burger=mv.querySelector('.burger');
  const secs=$('.w>section');
  secs.forEach((s,i)=>{s.id='s'+i;links.insertAdjacentHTML('beforeend',`<a href="#s${i}">${s.querySelector('h2').textContent}</a>`)});
  links.insertAdjacentHTML('beforeend','<a href="index.html#portfolio">Voltar</a>');
  nav.remove();document.body.append(mv);
  burger.onclick=()=>burger.setAttribute('aria-expanded',mv.classList.toggle('open'));
  links.addEventListener('click',()=>{mv.classList.remove('open');burger.setAttribute('aria-expanded',false)});
  const rest=slider(links);
  let last=0,busy=false;
  addEventListener('scroll',()=>{if(busy)return;busy=true;requestAnimationFrame(()=>{busy=false;
    mv.classList.toggle('off',scrollY>last&&scrollY>300);mv.classList.toggle('scrolled',scrollY>40);last=scrollY;
    const cur=secs.filter(s=>s.getBoundingClientRect().top<innerHeight*.4).pop();
    $('a',links).forEach(a=>a.classList.toggle('on',!!cur&&a.hash==='#'+cur.id));rest();
  })},{passive:true});

  const pages=[['circutron','Circutron'],['sweetmirror','Sweet Mirror']];
  const i=pages.findIndex(p=>location.pathname.includes(p[0]));
  if(i>-1){const l=(n,t)=>`<a href="${pages[(i+n+2)%2][0]}.html">${t}: ${pages[(i+n+2)%2][1]}</a>`;
    document.querySelector('.w').insertAdjacentHTML('beforeend',`<div class="pn">${l(1,'Próximo projeto')}</div>`)}
}else{ /* site principal */
  const menu=document.querySelector('#header nav');
  if(menu){const rest=slider(menu);addEventListener('scroll',rest,{passive:true});
    const h=document.getElementById('header'),b=document.getElementById('menu-btn');
    b.onclick=()=>b.setAttribute('aria-expanded',h.classList.toggle('open'));
    $('a',menu).forEach(a=>a.addEventListener('click',()=>{h.classList.remove('open');b.setAttribute('aria-expanded',false)}))}
}

/* galeria em tela cheia */
const imgs=$('.g img');
if(imgs.length){
  const d=document.body.appendChild(document.createElement('dialog'));d.className='lb';d.innerHTML='<img alt="">';
  d.onclick=()=>d.close();
  imgs.forEach(im=>{im.tabIndex=0;const open=()=>{d.firstChild.src=im.src;d.firstChild.alt=im.alt;d.showModal()};im.onclick=open;im.onkeydown=e=>e.key==='Enter'&&open()});
}

/* vídeos em sequência */
const vids=$('.reel video');
if(vids.length){
  let cur=0,seen=false,sound=false,paused=false;const som=document.getElementById('som');
  const sync=()=>vids.forEach((v,i)=>{v.parentNode.classList.toggle('live',i===cur);v.muted=!sound||i!==cur;if(i===cur&&seen&&!paused)v.play().catch(()=>{});else v.pause()});
  const pick=i=>{cur=i;paused=false;vids[i].currentTime=0;vids.forEach(v=>v.nextElementSibling.firstChild.style.width=0);sync()};
  vids.forEach((v,i)=>{v.onclick=()=>{if(i!==cur)return pick(i);paused=!paused;sync()};
    v.addEventListener('ended',()=>pick((i+1)%vids.length));
    v.addEventListener('timeupdate',()=>v.nextElementSibling.firstChild.style.width=v.currentTime/v.duration*100+'%')});
  som.onclick=()=>{sound=!sound;som.textContent=sound?'Desativar som':'Ativar som';som.setAttribute('aria-pressed',sound);sync()};
  new IntersectionObserver(([e])=>{seen=e.isIntersecting;sync()},{threshold:.25}).observe(vids[0].closest('.reel'));
}

/* animações */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
  /* botões magnéticos */
  $('.btn-primary,.btn-ghost,.social-icon,.btn-submit,.btn,.gh,.footer-social-icon').forEach(b=>{
    b.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.left-r.width/2)*.18}px ${(e.clientY-r.top-r.height/2)*.3}px`});
    b.addEventListener('pointerleave',()=>b.style.translate='')});

  /* nome entra depois da abertura */
  $('.hero-left h3,.hero-name,.hero-right-col>*').forEach((e,i)=>e.animate([{opacity:0,translate:'0 60px',clipPath:'inset(0 0 100% 0)'},{opacity:1,translate:'0 0',clipPath:'inset(-20% -20% -20% -20%)'}],{duration:900,delay:(document.documentElement.dataset.visto?80:1100)+i*110,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'}));
}
})();

/* v6.7: usabilidade */
(()=>{
const $=s=>[...document.querySelectorAll(s)],store={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}};

const top=document.body.appendChild(Object.assign(document.createElement('button'),{className:'top',type:'button',ariaLabel:'Voltar ao topo'}));
top.onclick=()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
let busy=false;
addEventListener('scroll',()=>{if(busy)return;busy=true;requestAnimationFrame(()=>{busy=false;
  top.style.setProperty('--p',scrollY/(document.documentElement.scrollHeight-innerHeight)*100);
  top.classList.toggle('show',scrollY>600)})},{passive:true});

/* nomes para leitores de tela nos ícones */
$('.social-icon,.footer-social-icon,.btn-card-ghost').forEach(a=>a.setAttribute('aria-label',['instagram','github','tiktok','wa.me'].find(n=>a.href.includes(n))?.replace('wa.me','WhatsApp')||'Link'));

/* atalhos clicáveis */
const ir=id=>document.querySelector(`#header a[href="${id}"]`)?.click();
const faixa=document.querySelector('.marquee-strip'),cue=document.querySelector('.scroll-cue');
if(faixa)faixa.onclick=()=>ir('#contact');
if(cue){cue.style.cursor='pointer';cue.onclick=()=>ir('#about')}

/* tema fica salvo */
const tema=document.getElementById('theme-btn');
if(tema){if(store.get('tema')==='claro')tema.click();tema.addEventListener('click',()=>store.set('tema',document.body.classList.contains('light')?'claro':'escuro'))}

/* envio sem sair da página; se falhar, usa o envio normal */
const form=document.getElementById('contactForm');
if(form){
  const btn=document.getElementById('submitBtn'),html=btn.innerHTML;
  const msg=form.appendChild(Object.assign(document.createElement('p'),{className:'form-msg'}));msg.setAttribute('role','status');
  form.addEventListener('submit',async e=>{
    if(e.defaultPrevented)return;e.preventDefault();msg.textContent='';
    try{
      const r=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});
      if(!r.ok)throw 0;
      form.reset();msg.textContent='Mensagem enviada! Respondo assim que puder.';
      btn.innerHTML=html;btn.style.opacity=btn.style.pointerEvents='';
    }catch{form.submit()}
  });
}

/* setas na galeria */
const d=document.querySelector('dialog.lb');
if(d){const g=$('.g img');d.addEventListener('keydown',e=>{const s={ArrowRight:1,ArrowLeft:-1}[e.key];if(!s)return;const i=g.findIndex(x=>x.src===d.firstChild.src);d.firstChild.src=g[(i+s+g.length)%g.length].src})}
})();
