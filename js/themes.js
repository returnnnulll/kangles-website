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
