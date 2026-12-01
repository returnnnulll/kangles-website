/* ============================================================
   主题切换逻辑
   四套主题共享同一 DOM 结构，仅切换 data-theme 属性
   ============================================================ */
(function(){
  'use strict';
  const THEMES=[
    {id:'editorial',name:'学术年刊',desc:'暖纸 · 墨蓝 · 朱砂印章',swatch:'sw-editorial',glyph:'Aa'},
    {id:'tech',     name:'科技深蓝',desc:'深空 · 电光蓝 · 科技感',swatch:'sw-tech',glyph:'01'},
    {id:'minimal',  name:'极简留白',desc:'纯白 · 近黑 · 克制精确',swatch:'sw-minimal',glyph:'O'},
    {id:'oriental', name:'墨韵东方',desc:'宣纸 · 墨黑 · 古铜金',swatch:'sw-oriental',glyph:'墨'}
  ];
  const KEY='kangles-theme';
  const root=document.documentElement;
  const dock=document.getElementById('themeDock');
  const panel=document.getElementById('themePanel');
  const trigger=document.getElementById('themeTrigger');
  const options=document.getElementById('themeOptions');
  const metaTheme=document.querySelector('meta[name="theme-color"]');

  const themeColors={editorial:'#12203a',tech:'#0a1d38',minimal:'#111111',oriental:'#1c1a17'};
  const check='<svg class="theme-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M20 6L9 17l-5-5"/></svg>';
  const MODE_ICONS={
    classic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    focus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/></svg>',
    explore:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>'
  };
  const MODES=[
    {id:'classic',name:'经典浏览',desc:'自由滚动 · 信息完整'},
    {id:'focus',name:'沉浸聚焦',desc:'全屏分章 · 叙事引导'},
    {id:'explore',name:'探索工作台',desc:'服务矩阵 · 交互体验'}
  ];

  function current(){return root.getAttribute('data-theme')||'editorial'}

  function render(){
    options.innerHTML=THEMES.map(t=>`
      <button class="theme-option ${current()===t.id?'active':''}" data-theme-id="${t.id}" role="menuitem" aria-label="切换到${t.name}风格">
        <span class="theme-swatch ${t.swatch}" aria-hidden="true">${t.glyph}</span>
        <span class="theme-meta"><span class="theme-name">${t.name}</span><span class="theme-desc">${t.desc}</span></span>
        ${check}
      </button>`).join('');
    options.querySelectorAll('.theme-option').forEach(btn=>{
      btn.addEventListener('click',()=>apply(btn.dataset.themeId));
    });
    // 交互方式选项
    const modeOpts=document.getElementById('modeOptions');
    if(modeOpts){
      const curMode=window.getMode?window.getMode():'classic';
      modeOpts.innerHTML=MODES.map(m=>`
        <button class="theme-option ${curMode===m.id?'active':''}" data-mode-id="${m.id}" role="menuitem" aria-label="切换到${m.name}交互">
          <span class="theme-swatch sw-mode">${MODE_ICONS[m.id]}</span>
          <span class="theme-meta"><span class="theme-name">${m.name}</span><span class="theme-desc">${m.desc}</span></span>
          ${check}
        </button>`).join('');
      modeOpts.querySelectorAll('.theme-option').forEach(btn=>{
        btn.addEventListener('click',()=>{
          if(window.setMode)window.setMode(btn.dataset.modeId,true);
          renderModes();
        });
      });
    }
  }

  function renderModes(){
    const modeOpts=document.getElementById('modeOptions');
    if(!modeOpts)return;
    const curMode=window.getMode?window.getMode():'classic';
    modeOpts.querySelectorAll('.theme-option').forEach(b=>{
      const on=b.dataset.modeId===curMode;
      b.classList.toggle('active',on);
      b.setAttribute('aria-selected',String(on));
    });
  }

  function apply(id,animate){
    if(!THEMES.some(t=>t.id===id))return;
    const changed=current()!==id;
    if(animate&&changed){
      root.classList.add('theme-transition');
      setTimeout(()=>root.classList.remove('theme-transition'),500);
    }
    root.setAttribute('data-theme',id);
    try{localStorage.setItem(KEY,id)}catch(e){}
    if(metaTheme)metaTheme.setAttribute('content',themeColors[id]);
    render();
    close();
    if(changed)window.dispatchEvent(new CustomEvent('themechange',{detail:{theme:id}}));
  }

  function open(){dock.classList.add('open');trigger.setAttribute('aria-expanded','true')}
  function close(){dock.classList.remove('open');trigger.setAttribute('aria-expanded','false')}

  function init(){
    if(!root.getAttribute('data-theme'))root.setAttribute('data-theme','editorial');
    render();
    if(metaTheme)metaTheme.setAttribute('content',themeColors[current()]);
    trigger.addEventListener('click',()=>dock.classList.contains('open')?close():open());
    document.addEventListener('click',e=>{if(!dock.contains(e.target))close()});
    // 响应外部主题变化（如脚本直接设置 data-theme），保持面板选中态同步
    window.addEventListener('themechange',render);
    window.addEventListener('modechange',renderModes);
    // 双标签切换
    document.querySelectorAll('.panel-tab').forEach(tab=>{
      tab.addEventListener('click',()=>{
        document.querySelectorAll('.panel-tab').forEach(t=>{t.classList.toggle('active',t===tab);t.setAttribute('aria-selected',String(t===tab))});
        document.querySelectorAll('.panel-pane').forEach(p=>p.classList.toggle('active',p.id===tab.dataset.tab+'Pane'));
      });
    });
    document.addEventListener('keydown',e=>{
      if(e.key==='Escape')close();
      // 键盘可达：触发按钮聚焦时，方向键切换主题
      if(document.activeElement===trigger&&(e.key==='ArrowDown'||e.key==='ArrowUp')){
        e.preventDefault();
        const i=THEMES.findIndex(t=>t.id===current());
        const next=e.key==='ArrowDown'?(i+1)%THEMES.length:(i-1+THEMES.length)%THEMES.length;
        apply(THEMES[next].id,true);
        trigger.focus();
      }
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
