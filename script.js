const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
if(menuButton&&nav){menuButton.addEventListener('click',()=>{const opened=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(opened));});}
document.querySelectorAll('.nav details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)document.querySelectorAll('.nav details').forEach(other=>{if(other!==d)other.open=false;});}));
document.querySelectorAll('.faq-item').forEach(item=>item.addEventListener('toggle',()=>{if(item.open){const group=item.parentElement;group.querySelectorAll('.faq-item').forEach(other=>{if(other!==item)other.open=false;});}}));

// Scroll reveals: observe at 15%, stagger siblings by 80ms, and reveal only once.
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduceMotion&&'IntersectionObserver'in window){
  const revealGroups=[
    '.feature-grid .feature-card',
    '.flow-grid .flow-card',
    '.faq-list .faq-item',
    '.home-grid .home-card',
    '.home-solutions-grid .home-solution-card'
  ];
  revealGroups.forEach(selector=>document.querySelectorAll(selector).forEach((el,index)=>{
    el.classList.add('reveal-on-scroll');
    el.style.setProperty('--reveal-delay',`${index*80}ms`);
  }));
  document.querySelectorAll('.section-head,.challenge-layout,.contact-band,.faq-head,.disclaimer,.home-challenges-copy,.home-map-art,.home-solutions>.container>.home-section-kicker,.home-solutions h2,.home-solutions-intro,.home-why-content,.home-support-content').forEach(el=>el.classList.add('reveal-on-scroll'));
  const revealObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target);}
    });
  },{threshold:0.15});
  document.querySelectorAll('.reveal-on-scroll').forEach(el=>revealObserver.observe(el));
}

// Back-to-top: visible only after one viewport of scrolling; 500ms controlled scroll.
const backToTop=document.createElement('button');
backToTop.className='back-to-top';
backToTop.type='button';
backToTop.setAttribute('aria-label','Back to top');
backToTop.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
document.body.appendChild(backToTop);
let scrollTick=false;
const updateBackToTop=()=>{
  const shouldShow=window.scrollY>window.innerHeight;
  backToTop.classList.toggle('is-visible',shouldShow);
  scrollTick=false;
};
window.addEventListener('scroll',()=>{if(!scrollTick){window.requestAnimationFrame(updateBackToTop);scrollTick=true;}},{passive:true});
window.addEventListener('resize',updateBackToTop,{passive:true});
updateBackToTop();
backToTop.addEventListener('click',()=>{
  if(reduceMotion){window.scrollTo(0,0);return;}
  const start=window.scrollY;
  const duration=500;
  const started=performance.now();
  const easeInOut=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
  const step=now=>{
    const progress=Math.min(1,(now-started)/duration);
    window.scrollTo(0,start*(1-easeInOut(progress)));
    if(progress<1)window.requestAnimationFrame(step);
  };
  window.requestAnimationFrame(step);
});

// Magnetic Contact Us buttons: pointer attraction within an 80px perimeter, capped at 12px.
if(!reduceMotion&&window.matchMedia('(hover: hover) and (pointer: fine)').matches){
  document.querySelectorAll('.btn').forEach(button=>{
    button.classList.add('magnetic');
    button.addEventListener('pointermove',event=>{
      const rect=button.getBoundingClientRect();
      const centerX=rect.left+rect.width/2;
      const centerY=rect.top+rect.height/2;
      const dx=event.clientX-centerX;
      const dy=event.clientY-centerY;
      const distance=Math.hypot(dx,dy);
      if(distance<=Math.max(rect.width,rect.height)/2+80){
        const x=Math.max(-12,Math.min(12,dx*.3));
        const y=Math.max(-12,Math.min(12,dy*.3));
        button.classList.remove('is-returning');
        button.style.setProperty('--mag-x',`${x.toFixed(2)}px`);
        button.style.setProperty('--mag-y',`${y.toFixed(2)}px`);
      }
    });
    const resetMagnet=()=>{
      button.classList.add('is-returning');
      button.style.setProperty('--mag-x','0px');
      button.style.setProperty('--mag-y','0px');
    };
    button.addEventListener('pointerleave',resetMagnet);
    button.addEventListener('blur',resetMagnet);
  });
}
