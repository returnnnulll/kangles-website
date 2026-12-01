/* ============================================================
   完整方案预设 · 视觉 + 交互 + 优缺点
   一键切换整套设计方向，保留默认方案
   ============================================================ */
(function(){
  'use strict';
  const root=document.documentElement, KEY='kangles-proposal';

  const PROPOSALS=[
    {
      id:'editorial', name:'学术年刊', en:'Editorial',
      theme:'editorial', mode:'classic',
      tagline:'像一本严谨的学术年刊',
      glyph:'Aa',
      strengths:['学术权威感强，与医学会/协会客户调性高度契合','信息完整、SEO 友好，符合大多数访客习惯','朱红印章 + 期刊编号是独特记忆点','长期稳定，不挑内容类型'],
      weaknesses:['视觉冲击力中等，第一眼不如强风格抓人','偏稳重，年轻受众可能觉得保守','自由滚动缺乏引导，重点需靠排版强调'],
      best:'官网默认、以信息传达为主的场景'
    },
    {
      id:'venue', name:'会议现场', en:'Venue',
      theme:'venue', mode:'focus',
      tagline:'像置身一场高能的会议现场',
      glyph:'//',
      strengths:['近黑 + 安全橙 + 粗黑大字，视觉冲击极强','全屏分章 + 吸附滚动，叙事引导有力','警示条纹与硬边方块辨识度高','展台大屏、投标路演现场效果突出'],
      weaknesses:['信息密度低，访客无法快速扫读','风格强烈，未必适合所有医学学术细分客户','长内容（资讯列表）阅读体验受限'],
      best:'展会现场、销售演示、品牌造势'
    },
    {
      id:'archive', name:'国际学术典藏', en:'Archive',
      theme:'archive', mode:'classic',
      tagline:'像一部值得收藏的国际学术典籍',
      glyph:'Aa',
      strengths:['象牙白 + 深墨绿 + 古金，高端克制','衬线大标题 + 金线细框，典籍气质突出','中心对称构图，庄重感强','适合突出国际会议与高端论坛定位'],
      weaknesses:['金色与墨绿对对比度要求高，需精细把控','居中构图信息密度偏低','偏"典雅"，技术平台属性表达较弱'],
      best:'高端论坛、国际会议、品牌溢价场景'
    },
    {
      id:'atlas', name:'数字会务台', en:'Atlas',
      theme:'tech', mode:'explore',
      tagline:'像操作一套专业的会务操作系统',
      glyph:'01',
      strengths:['九宫格服务矩阵 + 即时详情，交互参与感最强','等宽数字 + 网格 + 荧光青，技术平台属性鲜明','直接体现"我们做 SaaS 平台"的核心卖点','让客户亲手体验 12 个模块，说服力强'],
      weaknesses:['首屏信息少，需主动点击才能看到细节','交互最复杂，传统行业访客可能不适应','对内容数据质量依赖高'],
      best:'产品推介、技术评估、平台招商'
    }
  ];

  function current(){return root.getAttribute('data-proposal')||'editorial'}

  function apply(id,animate){
    const p=PROPOSALS.find(x=>x.id===id);if(!p)return;
    const changed=current()!==id;
    if(animate&&changed){
      root.classList.add('theme-transition','mode-transition');
      setTimeout(()=>root.classList.remove('theme-transition','mode-transition'),500);
    }
    root.setAttribute('data-proposal',id);
    root.setAttribute('data-theme',p.theme);
    if(window.setMode)window.setMode(p.mode,false);
    try{
      localStorage.setItem(KEY,id);
      localStorage.setItem('kangles-theme',p.theme);
      localStorage.setItem('kangles-mode',p.mode);
    }catch(e){}
    render();
    if(changed)window.dispatchEvent(new CustomEvent('proposalchange',{detail:{proposal:id}}));
  }

  function render(){
    const box=document.getElementById('proposalOptions');
    if(!box)return;
    const cur=current();
    box.innerHTML=PROPOSALS.map(p=>`
      <button class="proposal-option ${cur===p.id?'active':''}" data-proposal-id="${p.id}" role="menuitem" aria-label="切换到${p.name}方案">
        <span class="proposal-glyph pg-${p.id}">${p.glyph}</span>
        <span class="proposal-meta">
          <span class="proposal-name">${p.name} <em>${p.en}</em></span>
          <span class="proposal-tagline">${p.tagline}</span>
        </span>
        <span class="proposal-check">${cur===p.id?'✓':''}</span>
      </button>`).join('');
    box.querySelectorAll('.proposal-option').forEach(b=>b.addEventListener('click',()=>apply(b.dataset.proposalId,true)));
    renderDetail();
  }

  function renderDetail(){
    const box=document.getElementById('proposalDetail');
    if(!box)return;
    const p=PROPOSALS.find(x=>x.id===current());if(!p)return;
    box.innerHTML=`
      <div class="pd-head"><span class="pd-name">${p.name}</span><span class="pd-en">${p.en}</span></div>
      <div class="pd-best"><span>最适合</span>${p.best}</div>
      <div class="pd-cols">
        <div class="pd-col pd-plus"><h5>✓ 优势</h5><ul>${p.strengths.map(s=>`<li>${s}</li>`).join('')}</ul></div>
        <div class="pd-col pd-minus"><h5>! 局限</h5><ul>${p.weaknesses.map(s=>`<li>${s}</li>`).join('')}</ul></div>
      </div>`;
  }

  function init(){
    if(!root.getAttribute('data-proposal'))root.setAttribute('data-proposal','editorial');
    render();
    // 与其他维度同步：用户单独改了主题/模式时，方案高亮取消
    window.addEventListener('themechange',()=>{ /* 保留方案高亮，主题是方案的一部分 */ });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();

  window.PROPOSALS=PROPOSALS;
  window.getProposal=current;
  window.setProposal=apply;
})();
