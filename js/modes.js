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

  /* ---------- agenda：议程翻页 ---------- */
  function injectAgenda(){
    const platform=document.getElementById('platform');
    if(!platform||document.getElementById('agendaDeck'))return;
    const container=platform.querySelector('.container');if(!container)return;
    const box=document.createElement('div');
    box.className='agenda-deck';box.id='agendaDeck';
    const pages=D.services.slice(0,8).map((s,i)=>`
      <article class="agenda-page">
        <div class="ag-side">
          <div class="ag-no">${String(i+1).padStart(2,'0')}</div>
          <div class="ag-label">${esc(s.en)}</div>
          <div class="ag-ico">${icon(s.icon,48)}</div>
        </div>
        <div class="ag-main">
          <h3>${esc(s.name)}</h3>
          <p>${esc(s.desc)}</p>
          <div class="ag-features">${s.features.map(f=>`<span>${esc(f)}</span>`).join('')}</div>
        </div>
      </article>`).join('');
    box.innerHTML=`<div class="agenda-track" id="agendaTrack">${pages}</div>
      <div class="agenda-nav">
        <button id="agPrev" aria-label="上一项">← 上一项</button>
        <span class="agenda-counter"><b id="agCur">01</b> / 08</span>
        <button id="agNext" aria-label="下一项">下一项 →</button>
      </div>`;
    container.appendChild(box);
    let idx=0;const track=document.getElementById('agendaTrack');
    function go(n){
      idx=Math.max(0,Math.min(7,n));
      track.style.transform=`translateX(-${idx*100}%)`;
      document.getElementById('agCur').textContent=String(idx+1).padStart(2,'0');
      document.getElementById('agPrev').disabled=idx===0;
      document.getElementById('agNext').disabled=idx===7;
    }
    document.getElementById('agPrev').addEventListener('click',()=>go(idx-1));
    document.getElementById('agNext').addEventListener('click',()=>go(idx+1));
    go(0);
  }

  /* ---------- poster：壁报画廊 ---------- */
  function injectPoster(){
    const casesSec=document.getElementById('cases');
    if(!casesSec||document.getElementById('posterGallery'))return;
    const container=casesSec.querySelector('.container');if(!container)return;
    const imgs=D.images.cases;
    const box=document.createElement('div');
    box.className='poster-gallery';box.id='posterGallery';
    box.innerHTML=`<div class="poster-stage"><figure class="poster-frame" id="posterFrame">
        <img id="posterImg" src="${imgs[0]}" alt="会议壁报 1">
        <figcaption><small id="posterNo">POSTER 01</small>学术会议案例</figcaption>
      </figure></div>
      <div class="poster-controls">
        <button id="posterPrev" aria-label="上一张壁报">← 上一张</button>
        <span class="pc-count" id="posterCount">01 / ${String(imgs.length).padStart(2,'0')}</span>
        <button id="posterNext" aria-label="下一张壁报">下一张 →</button>
      </div>
      <div class="poster-thumbs" id="posterThumbs">
        ${imgs.map((src,i)=>`<button data-i="${i}" class="${i===0?'active':''}" aria-label="查看第${i+1}张"><img src="${src}" alt="" loading="lazy"></button>`).join('')}
      </div>`;
    container.appendChild(box);
    let idx=0;
    function show(n){
      idx=(n+imgs.length)%imgs.length;
      document.getElementById('posterImg').src=imgs[idx];
      document.getElementById('posterNo').textContent='POSTER '+String(idx+1).padStart(2,'0');
      document.getElementById('posterCount').textContent=String(idx+1).padStart(2,'0')+' / '+String(imgs.length).padStart(2,'0');
      document.querySelectorAll('#posterThumbs button').forEach((b,i)=>b.classList.toggle('active',i===idx));
    }
    document.getElementById('posterPrev').addEventListener('click',()=>show(idx-1));
    document.getElementById('posterNext').addEventListener('click',()=>show(idx+1));
    document.querySelectorAll('#posterThumbs button').forEach(b=>b.addEventListener('click',()=>show(Number(b.dataset.i))));
    show(0);
  }

  /* ---------- atlas：会场导览图 ---------- */
  function injectAtlas(){
    const platform=document.getElementById('platform');
    if(!platform||document.getElementById('atlasMap'))return;
    const container=platform.querySelector('.container');if(!container)return;
    const svcs=D.services.slice(0,12);
    const box=document.createElement('div');
    box.className='atlas-map';box.id='atlasMap';
    box.innerHTML=`<div class="atlas-floor">
        ${svcs.map((s,i)=>`<button class="atlas-node ${i===0?'active':''}" data-i="${i}" aria-label="${esc(s.name)}">
          <span class="an-ico">${icon(s.icon,22)}</span><span class="an-name">${esc(s.name)}</span>
        </button>`).join('')}
      </div>
      <div class="atlas-info" id="atlasInfo"></div>`;
    container.appendChild(box);
    function select(i){
      const s=svcs[i];if(!s)return;
      document.querySelectorAll('.atlas-node').forEach((n,j)=>n.classList.toggle('active',i===j));
      document.getElementById('atlasInfo').innerHTML=`<div class="ai-no">${String(i+1).padStart(2,'0')}</div>
        <h3>${esc(s.name)}</h3><p>${esc(s.desc)}</p>
        <ul>${s.features.map(f=>`<li>${esc(f)}</li>`).join('')}</ul>`;
    }
    document.querySelectorAll('.atlas-node').forEach(n=>n.addEventListener('click',()=>select(Number(n.dataset.i))));
    select(0);
  }

  /* ---------- calendar：会议日历 ---------- */
  function injectCalendar(){
    const newsSec=document.getElementById('news');
    if(!newsSec||document.getElementById('confCalendar'))return;
    const container=newsSec.querySelector('.container');if(!container)return;
    // 从真实文章标题解析日期
    const events=D.articles.slice(0,40).map(a=>{
      const m=a.title.match(/(?:(\d{4})年)?(\d{1,2})月(\d{1,2})(?:[—\-至~](\d{1,2}))?日/);
      if(!m)return null;
      return {day:Number(m[3]),month:Number(m[2]),title:a.title.replace(/^\d{4}-\d{2}-\d{2}\s*\/\s*/,''),url:a.url};
    }).filter(Boolean);
    const box=document.createElement('div');
    box.className='conf-calendar';box.id='confCalendar';
    box.innerHTML=`<div class="cal-head"><h3>近期学术会议</h3>
        <div class="cal-nav"><button id="calPrev" aria-label="上个月">←</button><button id="calNext" aria-label="下个月">→</button></div>
      </div>
      <div class="cal-grid" id="calGrid"></div>
      <div class="cal-legend"><span>有会议安排的日期</span><span>共 ${events.length} 场会议</span></div>`;
    container.appendChild(box);
    let month=9; // 原站最新会议在9月
    function renderCal(){
      const first=new Date(2026,month-1,1).getDay();
      const days=new Date(2026,month,0).getDate();
      let html=['日','一','二','三','四','五','六'].map(d=>`<div class="cal-dow">${d}</div>`).join('');
      for(let i=0;i<first;i++)html+='<div class="cal-cell"></div>';
      for(let d=1;d<=days;d++){
        const evs=events.filter(e=>e.month===month&&e.day===d);
        html+=`<div class="cal-cell ${evs.length?'has-event':''}">
          <div class="cd-num">${d}</div>
          ${evs.slice(0,2).map(e=>`<a class="cal-event" href="${esc(e.url)}" target="_blank" rel="noopener" title="${esc(e.title)}">${esc(e.title)}</a>`).join('')}
        </div>`;
      }
      document.getElementById('calGrid').innerHTML=html;
    }
    document.getElementById('calPrev').addEventListener('click',()=>{month=month<=1?12:month-1;renderCal()});
    document.getElementById('calNext').addEventListener('click',()=>{month=month>=12?1:month+1;renderCal()});
    renderCal();
  }

  /* ---------- broadcast：直播节目单 ---------- */
  function injectBroadcast(){
    const platform=document.getElementById('platform');
    if(!platform||document.getElementById('broadcastPanel'))return;
    const container=platform.querySelector('.container');if(!container)return;
    const channels=D.services.slice(0,8);
    const box=document.createElement('div');
    box.className='broadcast';box.id='broadcastPanel';
    box.innerHTML=`<div class="bc-screen" id="bcScreen"></div>
      <div class="bc-list">
        ${channels.map((s,i)=>`<div class="bc-channel ${i===0?'active':''}" data-i="${i}">
          <span class="bc-num">CH ${String(i+1).padStart(2,'0')}</span>
          <div><h4>${esc(s.name)}</h4><p>${esc(s.en)}</p></div>
        </div>`).join('')}
      </div>`;
    container.appendChild(box);
    function select(i){
      const s=channels[i];if(!s)return;
      document.querySelectorAll('.bc-channel').forEach((n,j)=>n.classList.toggle('active',i===j));
      document.getElementById('bcScreen').innerHTML=`<span class="bc-live">LIVE CHANNEL ${String(i+1).padStart(2,'0')}</span>
        <div class="bc-icon">${icon(s.icon,64)}</div>
        <h3>${esc(s.name)}</h3><p>${esc(s.desc)}</p>`;
    }
    document.querySelectorAll('.bc-channel').forEach(n=>n.addEventListener('click',()=>select(Number(n.dataset.i))));
    select(0);
  }

  /* ---------- index：学术索引 ---------- */
  function injectIndex(){
    const appEl=document.getElementById('app');
    if(!appEl||document.getElementById('acadIndex'))return;
    // 首页有 platform 区块，内页用第一个 section
    const target=document.getElementById('platform')||appEl.querySelector('section');
    if(!target)return;
    const container=target.querySelector('.container');if(!container)return;
    const items=D.cases.slice(0,60);
    const box=document.createElement('div');
    box.className='acad-index';box.id='acadIndex';
    box.innerHTML=`<div class="idx-search"><input type="search" id="idxInput" placeholder="搜索会议名称或年份，如 2025 骨科" aria-label="搜索会议"><button id="idxBtn">检索</button></div>
      <div class="idx-groups">
        <div class="idx-letters" id="idxLetters">
          ${['全部','2025','2024','2023','2022'].map((y,i)=>`<button data-y="${y}" class="${i===0?'active':''}">${y}</button>`).join('')}
        </div>
        <div class="idx-results"><h4 id="idxTitle">会议微站索引 · ${items.length} 条</h4><div id="idxRows"></div></div>
      </div>`;
    container.appendChild(box);
    function renderRows(list){
      document.getElementById('idxRows').innerHTML=list.slice(0,30).map((c,i)=>`<div class="idx-row">
        <span class="ir-no">${String(i+1).padStart(3,'0')}</span>
        <a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.name)}</a>
        <span class="ir-tag">${esc(c.host.replace('.tiemeeting.com',''))}</span>
      </div>`).join('');
    }
    renderRows(items);
    document.querySelectorAll('#idxLetters button').forEach(b=>b.addEventListener('click',()=>{
      document.querySelectorAll('#idxLetters button').forEach(x=>x.classList.toggle('active',x===b));
      const y=b.dataset.y;
      const list=y==='全部'?items:items.filter(c=>c.name.includes(y)||c.host.includes(y));
      document.getElementById('idxTitle').textContent=`会议微站索引 · ${list.length} 条`;
      renderRows(list);
    }));
    document.getElementById('idxBtn').addEventListener('click',doSearch);
    document.getElementById('idxInput').addEventListener('keydown',e=>{if(e.key==='Enter')doSearch()});
    function doSearch(){
      const q=document.getElementById('idxInput').value.trim().toLowerCase();
      const list=q?items.filter(c=>c.name.toLowerCase().includes(q)||c.host.includes(q)):items;
      document.getElementById('idxTitle').textContent=`检索结果 · ${list.length} 条`;
      renderRows(list);
    }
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
    const ag=document.getElementById('agendaDeck');if(ag)ag.remove();
    const pg=document.getElementById('posterGallery');if(pg)pg.remove();
    const am=document.getElementById('atlasMap');if(am)am.remove();
    const cal=document.getElementById('confCalendar');if(cal)cal.remove();
    const bc=document.getElementById('broadcastPanel');if(bc)bc.remove();
    const idx=document.getElementById('acadIndex');if(idx)idx.remove();
  }

  /* ---------- 统一注入 ---------- */
  function injectForMode(){
    cleanModeUI();
    const mode=root.getAttribute('data-mode')||'classic';
    if(mode==='focus')injectFocusChrome();
    if(mode==='explore')injectExploreConsole();
    if(mode==='timeline')injectTimeline();
    if(mode==='columns')injectColumns();
    if(mode==='agenda')injectAgenda();
    if(mode==='poster')injectPoster();
    if(mode==='atlas')injectAtlas();
    if(mode==='calendar')injectCalendar();
    if(mode==='broadcast')injectBroadcast();
    if(mode==='index')injectIndex();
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
