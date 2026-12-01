/* ============================================================
   交互模式逻辑
   classic 经典 / focus 沉浸 / explore 探索
   仅注入模式专属 UI，不改动原有页面渲染
   ============================================================ */
(function(){
  'use strict';
  const D=window.SITE_DATA, icon=window.icon, esc=window.esc||(s=>String(s==null?'':s));
  const root=document.documentElement, KEY='kangles-mode';
  const APP=document.getElementById('app');
  const MODES=[
    {id:'classic',name:'经典浏览',desc:'自由滚动 · 信息完整'},
    {id:'focus',name:'沉浸聚焦',desc:'全屏分章 · 叙事引导'},
    {id:'explore',name:'探索工作台',desc:'服务矩阵 · 交互体验'}
  ];
  const FOCUS_SECTIONS=[
    {id:'top',label:'首页'}, {id:'platform',label:'系统服务'},
    {id:'events',label:'会务服务'}, {id:'cases',label:'客户案例'},
    {id:'news',label:'资讯动态'}
  ];

  function current(){return root.getAttribute('data-mode')||'classic'}

  /* ---------- 注入 focus 进度导航 ---------- */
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

  /* ---------- 注入 explore 控制台 ---------- */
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

    const console_=document.createElement('div');
    console_.className='explore-console';console_.id='exploreConsole';
    console_.innerHTML=`
      <div class="explore-matrix" role="tablist" aria-label="系统模块">
        ${D.services.slice(0,9).map((s,i)=>`<button class="explore-cell ${i===0?'active':''}" data-svc="${i}" role="tab" aria-selected="${i===0}">
          <span class="ec-live"></span>
          <span class="ec-idx">${String(i+1).padStart(2,'0')}</span>
          <span class="ec-ico">${icon(s.icon,26)}</span>
          <span class="ec-name">${esc(s.name)}</span>
        </button>`).join('')}
      </div>
      <div class="explore-detail" id="exploreDetail"></div>`;
    container.appendChild(console_);

    console_.querySelectorAll('.explore-cell').forEach(cell=>{
      cell.addEventListener('click',()=>selectService(Number(cell.dataset.svc)));
    });
    selectService(0);
  }

  function selectService(i){
    const s=D.services[i];
    const cells=document.querySelectorAll('.explore-cell');
    cells.forEach((c,idx)=>{const on=idx===i;c.classList.toggle('active',on);c.setAttribute('aria-selected',String(on))});
    const detail=document.getElementById('exploreDetail');
    if(!detail||!s)return;
    detail.setAttribute('data-big',String(i+1).padStart(2,'0'));
    detail.innerHTML=`
      <div class="ed-eyebrow">${esc(s.en)}</div>
      <h3 class="ed-title">${esc(s.name)}</h3>
      <p class="ed-desc">${esc(s.desc)}</p>
      <div class="ed-features">${s.features.map(f=>`<span>${esc(f)}</span>`).join('')}</div>
      <div class="ed-cta"><a href="#/services" class="btn btn-ghost">查看模块详情 →</a></div>`;
  }

  /* ---------- focus 滚动状态 ---------- */
  let ticking=false;
  function onScroll(){
    if(current()!=='focus'||ticking)return;
    ticking=true;
    requestAnimationFrame(()=>{
      const y=window.scrollY+window.innerHeight*.35;
      let active=FOCUS_SECTIONS[0].id;
      FOCUS_SECTIONS.forEach(s=>{const el=document.getElementById(s.id);if(el&&el.offsetTop<=y)active=s.id});
      document.querySelectorAll('#focusRail button').forEach(b=>b.classList.toggle('active',b.dataset.target===active));
      const dark=['top','platform','events'].includes(active);
      const rail=document.getElementById('focusRail'),bar=document.getElementById('focusProgress');
      if(rail)rail.classList.toggle('on-dark',dark);
      if(bar)bar.classList.toggle('on-dark',dark);
      const max=document.body.scrollHeight-window.innerHeight;
      const pct=max>0?Math.min(100,window.scrollY/max*100):0;
      if(bar)bar.style.width=pct+'%';
      ticking=false;
    });
  }

  /* ---------- 应用模式 ---------- */
  function apply(mode,animate){
    if(!MODES.some(m=>m.id===mode))return;
    const changed=current()!==mode;
    if(animate&&changed){
      root.classList.add('mode-transition');
      setTimeout(()=>root.classList.remove('mode-transition'),220);
    }
    root.setAttribute('data-mode',mode);
    try{localStorage.setItem(KEY,mode)}catch(e){}
    if(changed){
      injectForMode();
      window.dispatchEvent(new CustomEvent('modechange',{detail:{mode}}));
    }
  }

  function injectForMode(){
    // 每次视图重渲染后重新注入
    if(current()==='focus')injectFocusChrome();
    if(current()==='explore')injectExploreConsole();
  }

  function init(){
    if(!root.getAttribute('data-mode'))root.setAttribute('data-mode','classic');
    window.addEventListener('scroll',onScroll,{passive:true});
    // app.js 每次 render 后触发视图更新
    window.addEventListener('viewrender',injectForMode);
    window.addEventListener('modechange',onScroll);
    injectForMode();
    onScroll();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();

  window.MODES=MODES;
  window.getMode=current;
  window.setMode=apply;
})();
