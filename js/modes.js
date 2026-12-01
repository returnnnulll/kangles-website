/* ============================================================
   模式 UI 注入器
   根据 html[data-mode] 注入模式专属 UI（进度条/控制台/时间轴/双栏）
   模式切换由 proposals.js 统一管理，这里只负责呈现
   ============================================================ */
(function(){
  'use strict';
  const D=window.SITE_DATA, icon=window.icon;
  const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const root=document.documentElement;
  const FOCUS_SECTIONS=[
    {id:'top',label:'首页'}, {id:'platform',label:'系统服务'},
    {id:'events',label:'会务服务'}, {id:'cases',label:'客户案例'},
    {id:'news',label:'资讯动态'}
  ];

  /* ---------- focus：进度导航 ---------- */
  function injectFocusChrome(){
    if(document.getElementById('focusRail'))return;
    const rail=document.createElement('nav');
    rail.id='focusRail';rail.className='focus-rail';rail.setAttribute('aria-label','章节导航');
    rail.innerHTML=FOCUS_SECTIONS.map((s,i)=>`<button data-target="${s.id}" aria-label="跳转到${s.label}">
      <span class="rail-label">${String(i+1).padStart(2,'0')} ${s.label}</span><span class="rail-dot"></span></button>`).join('');
    document.body.appendChild(rail);
    const bar=document.createElement('div');bar.id='focusProgress';bar.className='focus-progress';
    document.body.appendChild(bar);
    rail.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{
      const el=document.getElementById(b.dataset.target);
      if(el)el.scrollIntoView({behavior:'smooth',block:'start'});
    }));
  }

  /* ---------- explore：服务控制台 ---------- */
  function injectExploreConsole(){
    const platform=document.getElementById('platform');
    if(!platform||document.getElementById('exploreConsole'))return;
    const container=platform.querySelector('.container');
    if(!container)return;
    const hint=document.createElement('div');
    hint.className='explore-hint';
    hint.innerHTML='<span class="pulse"></span>点击左侧模块，探索各项系统能力';
    const head=container.querySelector('.section-head');
    if(head)head.after(hint);else container.prepend(hint);
    const box=document.createElement('div');
    box.className='explore-console';box.id='exploreConsole';
    box.innerHTML=`
      <div class="explore-matrix" role="tablist" aria-label="系统模块">
        ${D.services.slice(0,9).map((s,i)=>`<button class="explore-cell ${i===0?'active':''}" data-svc="${i}" role="tab" aria-selected="${i===0}">
          <span class="ec-live"></span><span class="ec-idx">${String(i+1).padStart(2,'0')}</span>
          <span class="ec-ico">${icon(s.icon,26)}</span><span class="ec-name">${esc(s.name)}</span>
        </button>`).join('')}
      </div>
      <div class="explore-detail" id="exploreDetail"></div>`;
    container.appendChild(box);
    box.querySelectorAll('.explore-cell').forEach(c=>c.addEventListener('click',()=>selectService(Number(c.dataset.svc))));
    selectService(0);
  }
  function selectService(i){
    const s=D.services[i],cells=document.querySelectorAll('.explore-cell');
    cells.forEach((c,idx)=>{const on=idx===i;c.classList.toggle('active',on);c.setAttribute('aria-selected',String(on))});
    const d=document.getElementById('exploreDetail');if(!d||!s)return;
    d.setAttribute('data-big',String(i+1).padStart(2,'0'));
    d.innerHTML=`<div class="ed-eyebrow">${esc(s.en)}</div><h3 class="ed-title">${esc(s.name)}</h3>
      <p class="ed-desc">${esc(s.desc)}</p>
      <div class="ed-features">${s.features.map(f=>`<span>${esc(f)}</span>`).join('')}</div>
      <div class="ed-cta"><a href="#/services" class="btn btn-ghost">查看模块详情 →</a></div>`;
  }

  /* ---------- timeline：贯穿时间轴 ---------- */
  function injectTimeline(){
    const appEl=document.getElementById('app');
    if(!appEl||appEl.querySelector('.page-timeline'))return;
    const sections=appEl.querySelectorAll(':scope > section');
    if(sections.length<2)return;
    const axis=document.createElement('div');
    axis.className='page-timeline';axis.setAttribute('aria-hidden','true');
    axis.innerHTML='<span class="tl-line"></span>';
    appEl.insertBefore(axis,sections[0]);
    sections.forEach((sec,i)=>{
      const node=document.createElement('div');
      node.className='tl-node';
      node.innerHTML=`<span class="tl-dot"></span><span class="tl-tag">${String(i+1).padStart(2,'0')}</span>`;
      sec.insertBefore(node,sec.firstChild);
    });
  }

  /* ---------- columns：双栏排版标记 ---------- */
  function injectColumns(){
    const appEl=document.getElementById('app');
    if(!appEl)return;
    appEl.querySelectorAll('.about-copy, .detail-panel').forEach(el=>el.classList.add('is-columns'));
  }

  /* ---------- 清理旧的模式专属 UI ---------- */
  function cleanModeUI(){
    const rail=document.getElementById('focusRail');if(rail)rail.remove();
    const bar=document.getElementById('focusProgress');if(bar)bar.remove();
    const cons=document.getElementById('exploreConsole');if(cons)cons.remove();
    const hint=document.querySelector('#platform .explore-hint');if(hint)hint.remove();
    const axis=document.querySelector('.page-timeline');if(axis)axis.remove();
    document.querySelectorAll('.tl-node').forEach(n=>n.remove());
    document.querySelectorAll('.is-columns').forEach(el=>el.classList.remove('is-columns'));
  }

  /* ---------- 统一注入 ---------- */
  function injectForMode(){
    cleanModeUI();
    const mode=root.getAttribute('data-mode')||'classic';
    if(mode==='focus')injectFocusChrome();
    if(mode==='explore')injectExploreConsole();
    if(mode==='timeline')injectTimeline();
    if(mode==='columns')injectColumns();
  }

  /* ---------- focus 滚动状态 ---------- */
  let ticking=false;
  function onScroll(){
    if((root.getAttribute('data-mode')||'classic')!=='focus'||ticking)return;
    ticking=true;
    requestAnimationFrame(()=>{
      const y=window.scrollY+window.innerHeight*.35;
      let active=FOCUS_SECTIONS[0].id;
      FOCUS_SECTIONS.forEach(s=>{const el=document.getElementById(s.id);if(el&&el.offsetTop<=y)active=s.id});
      document.querySelectorAll('#focusRail button').forEach(b=>b.classList.toggle('active',b.dataset.target===active));
      const rail=document.getElementById('focusRail'),bar=document.getElementById('focusProgress');
      if(rail)rail.classList.toggle('on-dark',['top','platform','events'].includes(active));
      if(bar)bar.classList.toggle('on-dark',['top','platform','events'].includes(active));
      const max=document.body.scrollHeight-window.innerHeight;
      if(bar)bar.style.width=(max>0?Math.min(100,window.scrollY/max*100):0)+'%';
      ticking=false;
    });
  }

  function init(){
    window.addEventListener('viewrender',injectForMode);
    window.addEventListener('scroll',onScroll,{passive:true});
    injectForMode();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
