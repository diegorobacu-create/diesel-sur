// Carrusel de novedades: 3 s de lectura y recorrido circular con aceleración y frenado.
(function () {
  'use strict';
  const gallery=document.querySelector('.news-carousel');
  if(!gallery) return;
  const track=gallery.querySelector('.news-track');
  const slides=Array.from(track.querySelectorAll('.news-slide'));
  const controls=gallery.querySelector('.news-controls');
  const prev=gallery.querySelector('[data-news-prev]');
  const next=gallery.querySelector('[data-news-next]');
  const pause=gallery.querySelector('[data-news-pause]');
  const count=gallery.querySelector('[data-news-count]');
  const dots=gallery.querySelector('.news-dots');
  const live=gallery.querySelector('[data-news-live]');
  const total=slides.length;
  if(total<2)return;
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
  const HOLD=3000, TRANSITION=680;
  let current=0,active=!reduce.matches,visible=false,hovered=false,focused=false,touching=false;
  let timer=null,settle=null,frame=null,moving=false;
  // Copias en los extremos permiten continuar en la misma dirección al cerrar la vuelta.
  function cloneSlide(slide){
    const clone=slide.cloneNode(true);
    clone.setAttribute('aria-hidden','true');
    clone.setAttribute('inert','');
    clone.querySelectorAll('a,button,[tabindex]').forEach(e=>e.setAttribute('tabindex','-1'));
    clone.querySelectorAll('img').forEach(img=>{img.alt='';img.loading='lazy';});
    return clone;
  }
  const lastClone=cloneSlide(slides[total-1]),firstClone=cloneSlide(slides[0]);
  track.prepend(lastClone);track.append(firstClone);
  const all=Array.from(track.children);
  controls.hidden=false;gallery.classList.add('is-enhanced');
  slides.forEach((slide,i)=>{
    const btn=document.createElement('button');btn.type='button';btn.className='news-dot';
    btn.setAttribute('aria-label','Ver imagen '+(i+1)+': '+slide.querySelector('figcaption').textContent);
    btn.addEventListener('click',()=>navigate(i,true));dots.append(btn);
  });
  const buttons=[...dots.children];
  function setCurrent(index,announce){
    current=(index+total)%total;
    count.textContent=(current+1)+' / '+total;
    buttons.forEach((button,i)=>button.setAttribute('aria-current',String(current===i)));
    if(announce)live.textContent='Imagen '+(current+1)+' de '+total+': '+slides[current].querySelector('figcaption').textContent;
  }
  function leftAt(physical){return all[physical].offsetLeft-all[0].offsetLeft;}
  function clearTimer(){if(timer!==null){clearTimeout(timer);timer=null;}}
  function refresh(){
    clearTimer();
    if(active&&visible&&!hovered&&!focused&&!touching&&!moving&&!document.hidden)timer=setTimeout(()=>navigate(current+1,false),HOLD);
  }
  function jump(physical){
    track.classList.add('is-moving');
    track.scrollLeft=leftAt(physical);
    track.classList.remove('is-moving');
  }
  function cancelMotion(){
    if(frame!==null)cancelAnimationFrame(frame);
    frame=null;moving=false;track.classList.remove('is-moving');
  }
  function finish(physical,announce){
    frame=null;
    let logical=physical-1;
    if(physical===0){logical=total-1;track.scrollLeft=leftAt(total);}
    else if(physical===total+1){logical=0;track.scrollLeft=leftAt(1);}
    else track.scrollLeft=leftAt(physical);
    moving=false;track.classList.remove('is-moving');
    setCurrent(logical,announce);
    refresh();
  }
  function navigate(index,announce){
    clearTimer();clearTimeout(settle);cancelMotion();
    const logical=(index+total)%total;
    let physical=logical+1;
    if(index===total&&current===total-1)physical=total+1;
    if(index===-1&&current===0)physical=0;
    const start=track.scrollLeft,end=leftAt(physical);
    track.classList.add('is-moving');moving=true;
    if(reduce.matches||Math.abs(end-start)<1){finish(physical,announce);return;}
    let started;
    function tick(now){
      if(started===undefined)started=now;
      const t=Math.min(1,(now-started)/TRANSITION);
      // Cubic ease-in-out: comienza suave, acelera y frena sin un salto.
      const eased=t<0.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
      track.scrollLeft=start+(end-start)*eased;
      if(t<1)frame=requestAnimationFrame(tick);else finish(physical,announce);
    }
    frame=requestAnimationFrame(tick);
  }
  function updatePause(){
    pause.textContent=active?'Pausar carrusel':'Reanudar carrusel';
    pause.setAttribute('aria-label',active?'Pausar reproducción automática':'Reanudar reproducción automática');
  }
  prev.addEventListener('click',()=>navigate(current-1,true));
  next.addEventListener('click',()=>navigate(current+1,true));
  pause.addEventListener('click',()=>{active=!active;updatePause();refresh();});
  track.addEventListener('keydown',event=>{
    if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
      event.preventDefault();navigate(current+(event.key==='ArrowRight'?1:-1),true);
    }
  });
  function hold(){touching=true;clearTimer();clearTimeout(settle);cancelMotion();}
  function release(){if(touching){touching=false;refresh();}}
  // Touch events remain active during a native swipe; pointercancel must not resume it early.
  track.addEventListener('touchstart',hold,{passive:true});
  window.addEventListener('touchend',event=>{if(!event.touches.length)release();},{passive:true});
  window.addEventListener('touchcancel',release,{passive:true});
  track.addEventListener('pointerdown',event=>{if(event.pointerType==='pen')hold();},{passive:true});
  window.addEventListener('pointerup',event=>{if(event.pointerType==='pen')release();},{passive:true});
  window.addEventListener('pointercancel',event=>{if(event.pointerType==='pen')release();},{passive:true});
  track.addEventListener('scroll',()=>{
    if(moving)return;
    clearTimer();clearTimeout(settle);
    settle=setTimeout(()=>{
      if(moving||touching)return;
      const physical=all.reduce((best,slide,i)=>Math.abs(leftAt(i)-track.scrollLeft)<Math.abs(leftAt(best)-track.scrollLeft)?i:best,0);
      if(physical===0){jump(total);setCurrent(total-1,false);}
      else if(physical===total+1){jump(1);setCurrent(0,false);}
      else setCurrent(physical-1,false);
      refresh();
    },120);
  },{passive:true});
  gallery.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse'){hovered=true;refresh();}});
  gallery.addEventListener('pointerleave',event=>{if(event.pointerType==='mouse'){hovered=false;refresh();}});
  gallery.addEventListener('focusin',event=>{focused=event.target.matches(':focus-visible');refresh();});
  gallery.addEventListener('focusout',event=>{if(!gallery.contains(event.relatedTarget)){focused=false;refresh();}});
  document.addEventListener('visibilitychange',refresh);
  if(reduce.addEventListener)reduce.addEventListener('change',event=>{if(event.matches){active=false;cancelMotion();jump(current+1);updatePause();}refresh();});
  if('IntersectionObserver' in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;refresh();},{threshold:0.3}).observe(gallery);
  else visible=true;
  window.addEventListener('resize',()=>{cancelMotion();jump(current+1);refresh();});
  jump(1);setCurrent(0,false);updatePause();refresh();
}());
