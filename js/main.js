(function(){
  'use strict';
  const supported=['kk','ru','en'];
  const translations=window.SITE_I18N;
  const params=new URLSearchParams(window.location.search);
  const storage={
    get(key){try{return window.localStorage.getItem(key)}catch(_){return null}},
    set(key,value){try{window.localStorage.setItem(key,value)}catch(_){}}
  };
  const browser=(navigator.language||'en').toLowerCase().slice(0,2);
  let current=supported.includes(params.get('lang'))?params.get('lang'):supported.includes(storage.get('akhmet-site-language'))?storage.get('akhmet-site-language'):supported.includes(browser)?browser:'en';
  const form=document.getElementById('contact-form');
  const themeButton=document.getElementById('theme-toggle');
  const themeLabel=document.getElementById('theme-label');
  const themeMeta=document.querySelector('meta[name="theme-color"]');
  const timeline=document.querySelector('[data-timeline]');
  const timelineInfo=document.getElementById('timeline-info');
  let selectedTimelineStep='past';
  const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
  let theme=storage.get('akhmet-site-theme')==='light'?'light':'dark';

  function updateThemeCopy(){
    const dict=translations[current];
    const dark=theme==='dark';
    if(themeLabel) themeLabel.textContent=dark?dict.themeToLight:dict.themeToDark;
    if(themeButton) themeButton.setAttribute('aria-label',dark?dict.themeAriaDark:dict.themeAriaLight);
    if(themeMeta) themeMeta.content=dark?'#101311':'#f7f7f4';
  }
  function applyTheme(next,save){
    theme=next==='light'?'light':'dark';
    document.documentElement.dataset.theme=theme;
    if(themeButton) themeButton.setAttribute('aria-pressed',String(theme==='light'));
    updateThemeCopy();
    if(save) storage.set('akhmet-site-theme',theme);
  }
  function applyLanguage(lang,save){
    if(!supported.includes(lang)) return;
    current=lang;
    const dict=translations[lang];
    document.documentElement.lang=lang;
    document.title=dict.title;
    const description=document.querySelector('meta[name="description"]');
    if(description) description.content=dict.description;
    document.querySelectorAll('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(dict[key]!==undefined)el.textContent=dict[key]});
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{const key=el.dataset.i18nPlaceholder;if(dict[key]!==undefined)el.placeholder=dict[key]});
    document.querySelectorAll('[data-i18n-aria]').forEach(el=>{const key=el.dataset.i18nAria;if(dict[key]!==undefined)el.setAttribute('aria-label',dict[key])});
    document.querySelectorAll('[data-lang]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.lang===lang)));
    updateThemeCopy();
    updateTimeline(selectedTimelineStep);
    if(save) storage.set('akhmet-site-language',lang);
    if(form) clearErrors();
  }

  function clearErrors(){
    ['name','email','message'].forEach(name=>{
      const field=form.elements[name],error=document.getElementById(name+'-error');
      field.removeAttribute('aria-invalid');error.textContent='';
    });
    document.getElementById('form-status').textContent='';
  }
  document.querySelectorAll('[data-lang]').forEach(button=>button.addEventListener('click',()=>applyLanguage(button.dataset.lang,true)));
  if(themeButton) themeButton.addEventListener('click',()=>applyTheme(theme==='dark'?'light':'dark',true));

  function updateTimeline(step){
    if(!timeline||!supported.includes(current)) return;
    const changed=step!==selectedTimelineStep;
    selectedTimelineStep=step;
    const dict=translations[current];
    const capitalized=step.charAt(0).toUpperCase()+step.slice(1);
    timeline.querySelectorAll('[data-timeline-step]').forEach(button=>{
      const active=button.dataset.timelineStep===step;
      button.classList.toggle('is-active',active);
      button.setAttribute('aria-pressed',String(active));
    });
    document.getElementById('timeline-kicker').textContent=dict['timeline'+capitalized];
    document.getElementById('timeline-detail-title').textContent=dict['timeline'+capitalized+'Title'];
    document.getElementById('timeline-detail-copy').textContent=dict['timeline'+capitalized+'Detail'];
    timeline.style.setProperty('--timeline-progress',step==='past'?'0':step==='now'?'.5':'1');
    if(changed&&timelineInfo&&typeof timelineInfo.animate==='function'&&!reducedMotion.matches){
      timelineInfo.animate([{opacity:.55,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:360,easing:'cubic-bezier(.2,.7,.2,1)'});
    }
  }
  function setupTimeline(){
    if(!timeline) return;
    timeline.querySelectorAll('[data-timeline-step]').forEach(button=>{
      const activate=()=>updateTimeline(button.dataset.timelineStep);
      button.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse'||event.pointerType==='pen')activate()});
      button.addEventListener('focus',activate);
      button.addEventListener('click',activate);
    });
  }
  function setupOrbit(){
    const orbit=document.querySelector('.orbit');
    if(!orbit||reducedMotion.matches) return;
    const points=[...orbit.querySelectorAll('[data-orbit-marker]')];
    const states=points.map((element,index)=>({
      element,
      angle:index===0?-Math.PI/2:Math.PI/2,
      radius:index===0?108:121,
      size:index===0?8:5,
      speed:index===0?.72:.48
    }));
    let direction=1,lastTime=0,frame=0,width=orbit.clientWidth,height=orbit.clientHeight,inView=true;
    function draw(){
      const cx=width/2,cy=height/2;
      states.forEach(point=>{
        const x=cx+Math.cos(point.angle)*point.radius-point.size/2;
        const y=cy+Math.sin(point.angle)*point.radius-point.size/2;
        point.element.style.transform=`translate3d(${x}px,${y}px,0)`;
      });
    }
    function animate(time){
      frame=0;
      if(!inView||document.visibilityState==='hidden') return;
      const dt=lastTime?Math.min((time-lastTime)/1000,.04):0;
      lastTime=time;
      states.forEach(point=>{point.angle+=point.speed*direction*dt});
      draw();
      frame=window.requestAnimationFrame(animate);
    }
    function start(){if(!frame&&inView&&document.visibilityState!=='hidden')frame=window.requestAnimationFrame(animate)}
    function pause(){if(frame)window.cancelAnimationFrame(frame);frame=0;lastTime=0}
    function resize(){width=orbit.clientWidth;height=orbit.clientHeight;draw()}
    function pointerEnter(event){if(event.pointerType==='mouse'||event.pointerType==='pen')direction=-1}
    function pointerLeave(){direction=1}
    function visibilityChange(){if(document.visibilityState==='hidden')pause();else start()}
    orbit.addEventListener('pointerenter',pointerEnter);
    orbit.addEventListener('pointerleave',pointerLeave);
    window.addEventListener('resize',resize,{passive:true});
    document.addEventListener('visibilitychange',visibilityChange);
    let intersectionObserver=null,resizeObserver=null;
    if('IntersectionObserver' in window){
      intersectionObserver=new IntersectionObserver(entries=>{
        inView=entries.some(entry=>entry.isIntersecting);
        if(inView)start();else pause();
      });
      intersectionObserver.observe(orbit);
    }
    if('ResizeObserver' in window){resizeObserver=new ResizeObserver(resize);resizeObserver.observe(orbit)}
    resize();start();
    cleanup.push(()=>{
      pause();intersectionObserver?.disconnect();resizeObserver?.disconnect();
      orbit.removeEventListener('pointerenter',pointerEnter);
      orbit.removeEventListener('pointerleave',pointerLeave);
      window.removeEventListener('resize',resize);
      document.removeEventListener('visibilitychange',visibilityChange);
    });
  }

  if(form) form.addEventListener('submit',event=>{
    event.preventDefault();clearErrors();const dict=translations[current];
    const name=form.elements.name.value.trim(),email=form.elements.email.value.trim(),message=form.elements.message.value.trim();
    const errors={};
    if(!name)errors.name=dict.errName;
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))errors.email=dict.errEmail;
    if(!message)errors.message=dict.errMessage;
    const first=Object.keys(errors)[0];
    Object.entries(errors).forEach(([field,text])=>{form.elements[field].setAttribute('aria-invalid','true');document.getElementById(field+'-error').textContent=text});
    if(first){form.elements[first].focus();return}
    const subject=encodeURIComponent('Website message from '+name);
    const body=encodeURIComponent('From: '+name+' ('+email+')\n\n'+message);
    document.getElementById('form-status').textContent=dict.statusReady;
    window.location.href='mailto:ak_tolegen@kbtu.kz?subject='+subject+'&body='+body;
    window.setTimeout(()=>{
      const status=document.getElementById('form-status');
      if(status && document.visibilityState==='visible') status.textContent=dict.statusFallback;
    },1200);
  });

  const cleanup=[];
  function setupReveal(){
    if(reducedMotion.matches||!('IntersectionObserver' in window)) return;
    const items=document.querySelectorAll('[data-reveal]');
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('reveal-in');entry.target.classList.remove('reveal-pending');observer.unobserve(entry.target)}
    }),{threshold:.08,rootMargin:'0px 0px -30px 0px'});
    items.forEach(item=>{item.classList.add('reveal-pending');observer.observe(item)});
    cleanup.push(()=>observer.disconnect());
  }
  function setupActiveNavigation(){
    if(!('IntersectionObserver' in window)) return;
    const links=[...document.querySelectorAll('.primary-nav a[href^="#"]')];
    const targets=links.map(link=>document.querySelector(link.getAttribute('href'))).filter(Boolean);
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){
        links.forEach(link=>link.removeAttribute('aria-current'));
        const active=links.find(link=>link.getAttribute('href')==='#'+entry.target.id);
        if(active) active.setAttribute('aria-current','location');
      }
    }),{rootMargin:'-25% 0px -65% 0px',threshold:0});
    targets.forEach(target=>observer.observe(target));
    cleanup.push(()=>observer.disconnect());
  }
  function setupPhysicsCursor(){
    const capable=window.matchMedia('(pointer: fine) and (min-width: 641px)');
    const cursor=document.getElementById('physics-cursor');
    const glow=document.getElementById('cursor-glow');
    if(!cursor||!capable.matches||reducedMotion.matches) return;
    let targetX=-100,targetY=-100,x=targetX,y=targetY,vx=0,vy=0,frame=0,activeTarget=null,activeRect=null;
    const stiffness=210,damping=25;
    function animate(){
      frame=0;
      const dt=1/60;
      const ax=(targetX-x)*stiffness-vx*damping;
      const ay=(targetY-y)*stiffness-vy*damping;
      vx+=ax*dt;vy+=ay*dt;x+=vx*dt;y+=vy*dt;
      cursor.style.transform=`translate3d(${x-9}px,${y-9}px,0)`;
      if(glow) glow.style.transform=`translate3d(${x-190}px,${y-190}px,0)`;
      if(Math.abs(targetX-x)+Math.abs(targetY-y)+Math.abs(vx)+Math.abs(vy)>.15) frame=window.requestAnimationFrame(animate);
    }
    function move(event){
      targetX=event.clientX;targetY=event.clientY;
      document.body.classList.add('physics-ready');
      if(activeTarget){
        const rect=activeRect;
        const dx=(event.clientX-(rect.left+rect.width/2))/Math.max(rect.width/2,1);
        const dy=(event.clientY-(rect.top+rect.height/2))/Math.max(rect.height/2,1);
        activeTarget.style.setProperty('--mag-x',`${Math.max(-5,Math.min(5,dx*5))}px`);
        activeTarget.style.setProperty('--mag-y',`${Math.max(-5,Math.min(5,dy*5))}px`);
      }
      if(!frame) frame=window.requestAnimationFrame(animate);
    }
    function over(event){
      const candidate=event.target.closest('a,button,summary');
      if(activeTarget&&activeTarget!==candidate){activeTarget.style.removeProperty('--mag-x');activeTarget.style.removeProperty('--mag-y')}
      activeTarget=candidate;activeRect=candidate?candidate.getBoundingClientRect():null;
    }
    function out(event){
      if(activeTarget&&!activeTarget.contains(event.relatedTarget)){
        activeTarget.style.removeProperty('--mag-x');activeTarget.style.removeProperty('--mag-y');activeTarget=null;activeRect=null;
      }
    }
    function leave(){document.body.classList.remove('physics-ready');targetX=-100;targetY=-100;if(!frame)frame=window.requestAnimationFrame(animate)}
    document.addEventListener('pointermove',move,{passive:true});
    document.addEventListener('pointerover',over,{passive:true});
    document.addEventListener('pointerout',out,{passive:true});
    document.addEventListener('pointerleave',leave);
    const stop=()=>{document.removeEventListener('pointermove',move);document.removeEventListener('pointerover',over);document.removeEventListener('pointerout',out);document.removeEventListener('pointerleave',leave);if(frame)window.cancelAnimationFrame(frame);if(activeTarget){activeTarget.style.removeProperty('--mag-x');activeTarget.style.removeProperty('--mag-y')}};
    cleanup.push(stop);
  }
  function setupMotionPreference(){
    const onChange=()=>{
      if(reducedMotion.matches){document.querySelectorAll('[data-reveal]').forEach(el=>{el.classList.remove('reveal-pending');el.classList.add('reveal-in')});cleanup.splice(0).forEach(fn=>fn())}
    };
    reducedMotion.addEventListener?.('change',onChange);
    cleanup.push(()=>reducedMotion.removeEventListener?.('change',onChange));
  }

  const year=document.getElementById('year');if(year)year.textContent=String(new Date().getFullYear());
  applyTheme(theme,false);
  applyLanguage(current,false);
  setupMotionPreference();setupReveal();setupActiveNavigation();setupPhysicsCursor();setupTimeline();setupOrbit();
  window.addEventListener('pagehide',()=>cleanup.splice(0).forEach(fn=>fn()),{once:true});
})();
