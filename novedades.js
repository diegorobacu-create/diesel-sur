// Galería autoactualizable desde las figuras HTML; reproducción pausada fuera de pantalla.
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
  if(slides.length<2) return;
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
  let current=0, active=!reduce.matches, visible=false, hovered=false, focused=false, timer=null, settle=null;
  controls.hidden=false;
  gallery.classList.add('is-enhanced');
  slides.forEach((slide,i)=>{
    const btn=document.createElement('button');btn.type='button';btn.className='news-dot';
    btn.setAttribute('aria-label','Ver imagen '+(i+1)+': '+slide.querySelector('figcaption').textContent);
    btn.addEventListener('click',()=>manual(i));dots.append(btn);
  });
  const buttons=[...dots.children];
  function setCurrent(index,announce){
    current=Math.max(0,Math.min(slides.length-1,index));
    count.textContent=(current+1)+' / '+slides.length;
    buttons.forEach((button,i)=>button.setAttribute('aria-current',String(current===i)));
    if(announce) live.textContent='Imagen '+(current+1)+' de '+slides.length+': '+slides[current].querySelector('figcaption').textContent;
  }
  function show(index,announce=false,instant=false){
    const target=(index+slides.length)%slides.length;
    setCurrent(target,announce);
    track.scrollTo({left:slides[target].offsetLeft-slides[0].offsetLeft,behavior:instant||reduce.matches?'auto':'smooth'});
  }
  function updatePause(){
    pause.textContent=active?'Pausar':'Reproducir';
    pause.setAttribute('aria-label',active?'Pausar reproducción automática':'Reproducir imágenes automáticamente');
  }
  function stopTimer(){if(timer!==null){clearInterval(timer);timer=null;}}
  function refresh(){
    stopTimer();
    if(active&&visible&&!hovered&&!focused&&!document.hidden)timer=setInterval(()=>show(current+1,false,current===slides.length-1),8500);
  }
  function manual(index){active=false;updatePause();show(index,true);refresh();}
  prev.addEventListener('click',()=>manual(current-1));
  next.addEventListener('click',()=>manual(current+1));
  pause.addEventListener('click',()=>{active=!active;updatePause();refresh();});
  track.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();manual(current+(event.key==='ArrowRight'?1:-1));}});
  track.addEventListener('touchstart',()=>{active=false;updatePause();refresh();},{passive:true});
  track.addEventListener('pointerdown',event=>{if(event.pointerType==='mouse' && event.target===track){active=false;updatePause();refresh();}});
  track.addEventListener('scroll',()=>{
    clearTimeout(settle);
    settle=setTimeout(()=>{let closest=slides.reduce((best,slide,i)=>Math.abs(slide.offsetLeft-slides[0].offsetLeft-track.scrollLeft)<Math.abs(slides[best].offsetLeft-slides[0].offsetLeft-track.scrollLeft)?i:best,0);setCurrent(closest,false);},180);
  },{passive:true});
  gallery.addEventListener('mouseenter',()=>{hovered=true;refresh()});
  gallery.addEventListener('mouseleave',()=>{hovered=false;refresh()});
  gallery.addEventListener('focusin',()=>{focused=true;refresh()});
  gallery.addEventListener('focusout',event=>{if(!gallery.contains(event.relatedTarget)){focused=false;refresh();}});
  document.addEventListener('visibilitychange',refresh);
  if(reduce.addEventListener)reduce.addEventListener('change',event=>{if(event.matches){active=false;updatePause();}refresh();});
  if('IntersectionObserver' in window){
    new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;refresh()},{threshold:0.3}).observe(gallery);
  }else{visible=true;refresh();}
  window.addEventListener('resize',()=>show(current,false,true));
  setCurrent(0,false);updatePause();
}());
