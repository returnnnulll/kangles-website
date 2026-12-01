/* ============================================================
   统一方案系统
   每套方案 = 配色主题 + 交互模式 + 视觉签名 + 内容呈现
   点击一张卡片即切换整套体验
   ============================================================ */
(function(){
  'use strict';
  const root=document.documentElement, KEY='kangles-proposal';
  const dock=document.getElementById('themeDock');
  const trigger=document.getElementById('themeTrigger');
  const panel=document.getElementById('themePanel');
  const grid=document.getElementById('proposalOptions');
  const detail=document.getElementById('proposalDetail');

  /* 10 套方案：学术年刊为主（5套），其余整合（5套） */
  const PROPOSALS=[
    {
      id:'editorial', name:'学术年刊', en:'Editorial', family:'学术年刊',
      theme:'editorial', mode:'classic', sign:'editorial',
      tag:'经典长页滚动，期刊式编号与朱砂印章',
      tags:['经典浏览','衬线','暖纸'],
      idea:'学术会议的参会邀请与学术期刊 → 页面的编号与印章',
      best:'官网默认、信息完整传达',
      strengths:['学术权威感强，与医学会/协会客户调性高度契合','信息完整、SEO 友好，符合大多数访客习惯','朱红印章+期刊编号是独特记忆点','长期稳定，不挑内容类型'],
      weaknesses:['视觉冲击力中等，第一眼不如强风格抓人','自由滚动缺乏引导，重点需靠排版强调']
    },
    {
      id:'editorial-focus', name:'学术年刊 · 沉浸', en:'Focus', family:'学术年刊',
      theme:'editorial', mode:'focus', sign:'editorial',
      tag:'同样的年刊气质，改为全屏分章与进度引导',
      tags:['沉浸分章','衬线','暖纸'],
      idea:'学术会议的议程章节 → 一屏一章的沉浸叙事',
      best:'销售演示、展会大屏、边讲边看',
      strengths:['保留学术年刊的全部视觉资产，只换浏览节奏','一屏一章，讲解时不会被无关内容干扰','右侧菱形进度导航让访客清楚在第几章'],
      weaknesses:['长内容（资讯列表）阅读会累','平板以下自动关闭吸附，体验一致性略降']
    },
    {
      id:'editorial-explore', name:'学术年刊 · 工作台', en:'Workbench', family:'学术年刊',
      theme:'editorial', mode:'explore', sign:'editorial',
      tag:'年刊配色 + 九宫格服务矩阵，点击展开详情',
      tags:['服务矩阵','衬线','暖纸'],
      idea:'12 个会议系统模块 → 可点击的服务控制台',
      best:'突出系统平台、让客户亲手体验',
      strengths:['学术年刊的稳重配色 + 产品化交互，专业与功能兼得','九宫格矩阵让 12 个系统一目了然','点击即时反馈，参与感强'],
      weaknesses:['首屏信息少，需主动点击','传统行业访客可能不习惯探索式交互']
    },
    {
      id:'editorial-timeline', name:'学术年刊 · 长卷', en:'Scroll', family:'学术年刊',
      theme:'editorial', mode:'timeline', sign:'editorial',
      tag:'一条贯穿的时间轴，像展开的会议日程长卷',
      tags:['时间轴叙事','衬线','暖纸'],
      idea:'学术会议按时间推进的日程 → 贯穿全页的时间轴',
      best:'展示服务流程、会议全周期',
      strengths:['时间轴是学术会议最自然的组织方式','章节沿轴展开，叙事连贯且独特','保留年刊配色，视觉延续性好'],
      weaknesses:['时间轴在窄屏需改为紧凑布局','内容需按流程排列，不适合纯并列信息']
    },
    {
      id:'editorial-columns', name:'学术年刊 · 双栏', en:'Columns', family:'学术年刊',
      theme:'editorial', mode:'columns', sign:'editorial',
      tag:'报纸式双栏排版，回归印刷阅读质感',
      tags:['报纸排版','衬线','暖纸'],
      idea:'学术会议论文集的双栏版式 → 网页正文排版',
      best:'资讯密集、强调阅读质感',
      strengths:['双栏排版直接呼应学术论文集，行业感极强','大段文字的可读性优于单栏','与年刊配色天然一致'],
      weaknesses:['双栏在小屏必须回退为单栏','图片展示空间受限']
    },
    {
      id:'editorial-agenda', name:'学术年刊 · 议程', en:'Agenda', family:'颠覆交互',
      theme:'editorial', mode:'agenda', sign:'editorial',
      tag:'像翻阅会议手册，左右翻页浏览服务',
      tags:['议程翻页','衬线','暖纸'],
      idea:'学术会议手册的翻页 → 服务模块的议程卡',
      best:'展会演示、逐项介绍服务',
      strengths:['翻页交互契合会议议程的语境','一页一项，讲解节奏清晰','保留学术年刊的视觉资产'],
      weaknesses:['内容需按页拆分，横向信息少','用户需主动翻页才能看全']
    },
    {
      id:'editorial-poster', name:'学术年刊 · 壁报', en:'Poster', family:'颠覆交互',
      theme:'editorial', mode:'poster', sign:'editorial',
      tag:'像逛学术壁报区，全屏浏览会议案例',
      tags:['壁报画廊','衬线','暖纸'],
      idea:'学术会议的电子壁报展区 → 案例画廊',
      best:'案例展示、视觉冲击力优先',
      strengths:['壁报是学术会议标志性形式，行业感极强','大图展示案例，视觉冲击好','缩略图条让浏览有掌控感'],
      weaknesses:['图片质量决定效果','文字信息展示有限']
    },
    {
      id:'editorial-atlas', name:'学术年刊 · 导览', en:'Atlas Map', family:'颠覆交互',
      theme:'editorial', mode:'atlas', sign:'editorial',
      tag:'像会场导览图，点击节点探索系统',
      tags:['导览图','衬线','暖纸'],
      idea:'学术会议的会场导览图 → 系统服务地图',
      best:'平台概览、技术评估',
      strengths:['导览图形式让12个系统关系一目了然','点击节点的探索感强','会场导览与学术会议天然契合'],
      weaknesses:['节点多时在小屏需紧凑布局','不适合长文本阅读']
    },
    {
      id:'editorial-calendar', name:'学术年刊 · 会议日历', en:'Calendar', family:'会议门户',
      theme:'editorial', mode:'calendar', sign:'editorial',
      tag:'资讯变成日历，按日期定位学术会议',
      tags:['会议日历','衬线','暖纸'],
      idea:'原站会议通知的日期+地点 → 可浏览的会议日历',
      best:'会议信息门户、按时间找会',
      strengths:['直接还原原站最核心的"日期+地点"内容','日历是找会议最自然的入口','真实文章链接可点击'],
      weaknesses:['依赖文章标题里的日期格式','无日期的通知不会出现在日历']
    },
    {
      id:'editorial-broadcast', name:'学术年刊 · 直播台', en:'Broadcast', family:'会议门户',
      theme:'editorial', mode:'broadcast', sign:'editorial',
      tag:'系统变成频道，像切换直播节目',
      tags:['直播频道','衬线','暖纸'],
      best:'突出直播能力、在线服务',
      strengths:['直播是原站明确提供的服务，交互与业务一致','频道切换Instant反馈，参与感强','深色屏幕+暖纸列表对比清晰'],
      weaknesses:['频道内容是系统模块，非真实直播流','需明确标注为演示，避免误解']
    },
    {
      id:'editorial-index', name:'学术年刊 · 索引', en:'Index', family:'会议门户',
      theme:'editorial', mode:'index', sign:'editorial',
      tag:'像图书馆检索系统，搜索会议微站',
      tags:['检索索引','衬线','暖纸'],
      idea:'原站 117 个会议微站 → 图书馆式检索索引',
      best:'海量会议存档、快速查找',
      strengths:['还原原站 117 个微站的规模感','搜索+年份筛选，实用性强','真实链接直达会议微站'],
      weaknesses:['首屏是工具界面，品牌形象表达弱','索引内容需持续维护']
    },
    {
      id:'venue', name:'会议现场', en:'Venue', family:'其他方向',
      theme:'venue', mode:'focus', sign:'venue',
      tag:'近黑+安全橙+粗黑大字，高能现场感',
      tags:['沉浸分章','粗黑','近黑'],
      idea:'会场的安全标识与警示条纹 → 全站视觉张力',
      best:'展会现场、销售演示、品牌造势',
      strengths:['视觉冲击最强，辨识度极高','全屏分章，演示场景出色'],
      weaknesses:['信息密度低，长内容阅读受限','风格强烈，未必适合所有学术客户']
    },
    {
      id:'archive', name:'国际学术典藏', en:'Archive', family:'其他方向',
      theme:'archive', mode:'classic', sign:'archive',
      tag:'象牙白+深墨绿+古金，高端典籍气质',
      tags:['经典浏览','衬线','墨绿'],
      idea:'国际学术会议的典藏论文集 → 高端典籍气质',
      best:'高端论坛、国际会议、品牌溢价',
      strengths:['高端克制，传递国际级会议承接能力','衬线+金线细框，典籍感突出'],
      weaknesses:['居中构图信息密度偏低','技术平台属性表达较弱']
    },
    {
      id:'atlas', name:'数字会务台', en:'Atlas', family:'其他方向',
      theme:'tech', mode:'explore', sign:'atlas',
      tag:'深空+荧光青+等宽数字，产品化体验',
      tags:['服务矩阵','无衬线','深空'],
      idea:'会议管理系统的数据面板 → 产品化官网',
      best:'产品推介、技术评估、平台招商',
      strengths:['产品属性最鲜明','交互参与感最强'],
      weaknesses:['首屏信息少，需主动点击','传统行业访客可能不适应']
    },
    {
      id:'invitation', name:'会议邀请函', en:'Invitation', family:'其他方向',
      theme:'invitation', mode:'classic', sign:'invitation',
      tag:'暗桌上的白色邀请卡，票根式统计',
      tags:['经典浏览','板状衬线','邀请卡'],
      idea:'学术会议的参会邀请函 → 整个页面',
      best:'品牌宣传、给主办方的第一印象',
      strengths:['想法来自行业独有印刷物','邀请卡的层级清晰，视觉温暖'],
      weaknesses:['卡片首屏容量有限','暗背景占比高']
    },
    {
      id:'statement', name:'文字宣言', en:'Statement', family:'其他方向',
      theme:'statement', mode:'classic', sign:'statement',
      tag:'首屏无图，巨型文字撑起整屏',
      tags:['经典浏览','无衬线','牛血红'],
      idea:'12 个系统模块的名字 → 巨型排版宣言',
      best:'突出专业能力、品牌宣言式表达',
      strengths:['纯排版宣言，观点感极强','在同行官网中辨识度极高'],
      weaknesses:['对字体精度要求高','首屏无图，部分访客觉得单薄']
    }
  ];

  function current(){return root.getAttribute('data-proposal')||'editorial'}

  /* ---------- 应用方案：一次性设置主题+交互+视觉签名 ---------- */
  function apply(id,animate){
    const p=PROPOSALS.find(x=>x.id===id);if(!p)return;
    const changed=current()!==id;
    if(animate&&changed){
      root.classList.add('theme-transition','mode-transition');
      setTimeout(()=>root.classList.remove('theme-transition','mode-transition'),500);
    }
    root.setAttribute('data-proposal',id);
    root.setAttribute('data-theme',p.theme);
    root.setAttribute('data-mode',p.mode);
    root.setAttribute('data-sign',p.sign);
    try{localStorage.setItem(KEY,id)}catch(e){}
    window.dispatchEvent(new CustomEvent('viewrender'));
    render();
    close();
    if(changed)window.dispatchEvent(new CustomEvent('proposalchange',{detail:{proposal:id,theme:p.theme,mode:p.mode}}));
  }

  function open(){dock.classList.add('open');trigger.setAttribute('aria-expanded','true')}
  function close(){dock.classList.remove('open');trigger.setAttribute('aria-expanded','false')}

  /* ---------- 渲染紧凑换肤列表 ---------- */
  function render(){
    if(!grid)return;
    const cur=current();
    const countEl=document.getElementById('skinCount');
    if(countEl)countEl.textContent=PROPOSALS.length+' 款';
    grid.innerHTML=PROPOSALS.map(p=>`
      <button class="skin-item" data-id="${p.id}" role="menuitemradio" aria-pressed="${cur===p.id}" title="${p.tag}｜${p.best}">
        <span class="skin-swatch sw-${p.id}" aria-hidden="true"></span>
        <span class="skin-name">${p.name}<small>${p.en}</small></span>
        <span class="skin-check" aria-hidden="true">✓</span>
      </button>`).join('');
    grid.querySelectorAll('.skin-item').forEach(b=>b.addEventListener('click',()=>apply(b.dataset.id,true)));
    renderDetail(cur);
  }

  function renderDetail(id){
    if(!detail)return;
    const p=PROPOSALS.find(x=>x.id===id);if(!p)return;
    detail.innerHTML=`<strong>${p.name}</strong> · ${p.best}`;
  }

  function init(){
    if(!root.getAttribute('data-proposal'))root.setAttribute('data-proposal','editorial');
    const p=PROPOSALS.find(x=>x.id===current())||PROPOSALS[0];
    root.setAttribute('data-theme',p.theme);
    root.setAttribute('data-mode',p.mode);
    root.setAttribute('data-sign',p.sign);
    render();
    // 通知模式注入器：页面首次渲染完成后注入当前方案的专属 UI
    requestAnimationFrame(()=>window.dispatchEvent(new CustomEvent('viewrender')));
    trigger.addEventListener('click',()=>dock.classList.contains('open')?close():open());
    document.addEventListener('click',e=>{if(dock.classList.contains('open')&&!dock.contains(e.target))close()});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();

  window.PROPOSALS=PROPOSALS;
  window.getProposal=current;
  window.setProposal=apply;
})();
