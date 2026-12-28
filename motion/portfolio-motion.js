/* Progressive enhancement for PortfolioWebDev; no credentials, key handlers, or form interception. */
(() => {
  'use strict';
  const config = Object.freeze({enabled:true,network:true,cursor:true,tilt:true,loader:true,typing:true,speed:1,density:1,glow:.75,mobile:true});
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover:hover) and (pointer:fine)');
  const small = matchMedia('(max-width:800px)');
  const root = document.documentElement;
  const all = (s,el=document) => [...el.querySelectorAll(s)];
  let initialized=false, canvas, observer, mutation, frame=0, scrollFrame=0, spotlight, progress, hero, visible=true, last=0;
  let ctx, width=0,height=0,dpr=1, nodes=[], mouse={x:-1000,y:-1000}, scrollPct=0, lastResize=0;
  const random = (min,max)=>min+Math.random()*(max-min);
  const allowed = ()=>config.enabled && !reduced.matches && (config.mobile || !small.matches);
  function announceLoader(){
    if(!config.loader || !allowed() || document.visibilityState==='hidden') return;
    try { if(sessionStorage.getItem('pv-motion-seen'))return;sessionStorage.setItem('pv-motion-seen','1'); } catch {}
    const el=document.createElement('div');el.className='pm-loader';el.setAttribute('aria-hidden','true');
    el.innerHTML='<div class="pm-loader-box"><div class="pm-loader-logo">p<b>.</b>v</div>'+['Initializing Portfolio...','Loading Developer Profile...','Establishing Neural Connections...','Rendering Interface...','System Ready.'].map((line,i)=>'<div class="pm-loader-line" style="--i:'+i+'">&gt; '+line+'</div>').join('')+'<div class="pm-loader-track"><i></i></div></div>';
    document.body.append(el);setTimeout(()=>el.remove(),1350);
    // The overlay is pointer-transparent; dismiss if the visitor starts navigating immediately.
    const dismiss=()=>el.remove();window.addEventListener('pointerdown',dismiss,{once:true,passive:true});
  }
  function placeCanvas(){
    if(!canvas||!hero)return;
    const b=hero.getBoundingClientRect();width=Math.max(1,Math.round(b.width));height=Math.max(1,Math.round(b.height));
    Object.assign(canvas.style,{left:(b.left+scrollX)+'px',top:(b.top+scrollY)+'px',width:width+'px',height:height+'px'});
    const slow=(navigator.hardwareConcurrency||4)<=4 || navigator.connection?.saveData;
    dpr=Math.min(devicePixelRatio||1,slow?1.25:1.7);
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
    const count=Math.round(Math.max(14,Math.min(small.matches?24:66,width/18))*(slow?.66:1)*config.density);
    nodes=Array.from({length:count},()=>({x:random(0,width),y:random(0,height),vx:random(-.21,.21),vy:random(-.18,.18),r:random(1,2.25),phase:random(0,6.28),purple:Math.random()<.32}));
  }
  function draw(now){
    frame=0;if(!allowed()||!visible||document.hidden||!canvas||!ctx)return;
    if(now-last< (small.matches?32:15)){frame=requestAnimationFrame(draw);return;}
    const dt=Math.min((now-last)/16.7,2);last=now;
    const light=root.dataset.theme==='light';ctx.clearRect(0,0,width,height);
    const radius=small.matches?88:160;
    for(let i=0;i<nodes.length;i++){
      const n=nodes[i];n.x+=n.vx*dt;n.y+=n.vy*dt;
      const dx=n.x-mouse.x,dy=n.y-mouse.y,dist=Math.hypot(dx,dy);
      if(fine.matches&&dist<110&&dist>1){n.x+=dx/dist*.34*(1-dist/110);n.y+=dy/dist*.34*(1-dist/110)}
      if(n.x<-5)n.x=width+5;if(n.x>width+5)n.x=-5;if(n.y<-5)n.y=height+5;if(n.y>height+5)n.y=-5;
      for(let j=i+1;j<nodes.length;j++){const m=nodes[j],dd=Math.hypot(n.x-m.x,n.y-m.y);if(dd<radius){const alpha=(1-dd/radius)*(.18+.04*Math.sin(now/850+n.phase));ctx.strokeStyle=light?'rgba(0,125,153,'+alpha+')':'rgba(0,217,255,'+alpha+')';ctx.lineWidth=.65;ctx.beginPath();ctx.moveTo(n.x,n.y);ctx.lineTo(m.x,m.y);ctx.stroke()}}
      const a=.35+.18*Math.sin(now/950+n.phase);ctx.fillStyle=n.purple?'rgba(169,138,255,'+a+')':(light?'rgba(0,125,153,'+a+')':'rgba(0,217,255,'+a+')');ctx.beginPath();ctx.arc(n.x,n.y,n.r,0,Math.PI*2);ctx.fill();
      if(!small.matches&&n.x>width*.55){ctx.fillStyle=n.purple?'#a98aff0d':'#00d9ff0d';ctx.beginPath();ctx.arc(n.x,n.y,n.r*4,0,Math.PI*2);ctx.fill()}
    }
    frame=requestAnimationFrame(draw);
  }
  function syncCanvas(){if(!allowed()||!visible||document.hidden){if(frame)cancelAnimationFrame(frame);frame=0;return}if(canvas&&!frame){last=performance.now();frame=requestAnimationFrame(draw)}}
  function createNetwork(){
    hero=document.querySelector('#home');if(!hero||!config.network||!allowed())return;
    canvas=document.createElement('canvas');canvas.className='pm-network';canvas.setAttribute('aria-hidden','true');
    document.body.append(canvas);ctx=canvas.getContext('2d',{alpha:true});if(!ctx){canvas.remove();canvas=null;return;}
    placeCanvas();if('ResizeObserver' in window){new ResizeObserver(()=>{clearTimeout(lastResize);lastResize=setTimeout(placeCanvas,100)}).observe(hero)}
    if('IntersectionObserver' in window){new IntersectionObserver(es=>{visible=es[0].isIntersecting;syncCanvas()},{rootMargin:'40px'}).observe(hero)}
    syncCanvas();
  }
  function reveal(el,i=0){
    if(el.dataset.pmSeen)return;el.dataset.pmSeen='yes';el.style.setProperty('--pm-delay',Math.min(i%3,2)*85+'ms');el.classList.add('pm-reveal');
  }
  function refreshReveals(){
    if(!observer||!allowed())return;
    all('.section-title,.skill-card,.project-card,.timeline-item,.terminal-layout,.github-panel,.contribution-panel,.education-grid,.contact-section').forEach((el,i)=>{
      if(el.dataset.pmSeen||el.dataset.pmObserved)return;el.dataset.pmObserved='yes';el.dataset.pmIndex=i;observer.observe(el);
    })
  }
  function scrollUpdate(){
    scrollFrame=0;const extent=Math.max(1,document.documentElement.scrollHeight-innerHeight);scrollPct=Math.min(1,Math.max(0,scrollY/extent));
    if(progress)progress.style.transform='scaleX('+scrollPct+')';root.classList.toggle('pm-scrolled',scrollY>24);
  }
  function pointerMove(e){
    if(!allowed()||!fine.matches)return;
    if(spotlight){root.style.setProperty('--mx',e.clientX+'px');root.style.setProperty('--my',e.clientY+'px');spotlight.classList.add('is-active')}
    if(hero){const b=hero.getBoundingClientRect();mouse.x=e.clientX-b.left;mouse.y=e.clientY-b.top}
    const card=e.target.closest?.('.project-card');if(card&&config.tilt){const b=card.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;
      card.style.setProperty('--card-x',x*100+'%');card.style.setProperty('--card-y',y*100+'%');card.style.transform='perspective(950px) rotateX('+((.5-y)*5)+'deg) rotateY('+((x-.5)*5)+'deg) translateY(-3px)';
    }
    const btn=e.target.closest?.('.hero-actions .button,.nav-resume');if(btn&&config.cursor){const b=btn.getBoundingClientRect();btn.style.transform='translate('+((e.clientX-b.left-b.width/2)*.035)+'px,'+((e.clientY-b.top-b.height/2)*.08-2)+'px)'}
  }
  function resetPointer(e){const card=e.target.closest?.('.project-card,.hero-actions .button,.nav-resume');if(card&&!card.contains(e.relatedTarget)){card.style.removeProperty('transform');card.style.removeProperty('--card-x');card.style.removeProperty('--card-y')}}
  function setMotion(){
    root.classList.toggle('pm-motion',allowed());root.classList.toggle('pm-disabled',!allowed());root.classList.toggle('pm-no-typing',!config.typing);
    document.querySelectorAll('.pm-network,.pm-spotlight').forEach(el=>el.hidden=!allowed()); if(allowed()&&!canvas)createNetwork();syncCanvas();
    if(!allowed())document.querySelectorAll('.project-card,.hero-actions .button,.nav-resume').forEach(el=>el.style.removeProperty('transform'));
  }
  function init(){
    if(initialized)return;initialized=true;
    root.style.setProperty('--motion-speed',config.speed);root.style.setProperty('--motion-glow',config.glow);
    root.classList.toggle('pm-motion',allowed());root.classList.toggle('pm-disabled',!allowed());root.classList.toggle('pm-no-typing',!config.typing);
    announceLoader();
    if(allowed()){createNetwork();progress=document.createElement('div');progress.className='pm-progress';progress.setAttribute('aria-hidden','true');document.body.append(progress);}
    if(config.cursor&&fine.matches&&allowed()){spotlight=document.createElement('div');spotlight.className='pm-spotlight';spotlight.setAttribute('aria-hidden','true');document.body.append(spotlight);}
    if('IntersectionObserver' in window){observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){reveal(e.target,Number(e.target.dataset.pmIndex));observer.unobserve(e.target)}}),{threshold:.12});refreshReveals();}
    mutation=new MutationObserver(()=>refreshReveals());const main=document.querySelector('main');if(main)mutation.observe(main,{childList:true,subtree:true});
    addEventListener('scroll',()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(scrollUpdate)},{passive:true});scrollUpdate();
    if(fine.matches){document.addEventListener('pointermove',pointerMove,{passive:true});document.addEventListener('pointerout',resetPointer,{passive:true});document.addEventListener('pointerleave',()=>spotlight?.classList.remove('is-active'),{passive:true});}
    document.addEventListener('visibilitychange',syncCanvas);reduced.addEventListener('change',setMotion);small.addEventListener('change',setMotion);
  }
  // Wait for existing Next.js scripts and hydration; no handlers override app behavior.
  if(document.readyState==='complete')setTimeout(init,0);else addEventListener('load',init,{once:true});
})();
