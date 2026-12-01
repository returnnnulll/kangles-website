/* ============================================================
   康歌莱斯官网 · Editorial Edition
   数据驱动 / Hash 路由 / 视图层与数据层分离（预留小程序）
   ============================================================ */
(function(){
  'use strict';
  const D=window.SITE_DATA, icon=window.icon;
  const app=document.getElementById('app'), header=document.getElementById('siteHeader');
  const navMenu=document.getElementById('navMenu'), navToggle=document.getElementById('navToggle');
  const footer=document.getElementById('siteFooter');
  const modalOverlay=document.getElementById('modalOverlay'), modalContent=document.getElementById('modalContent');

  const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const stripDate=t=>t.replace(/^\d{4}-\d{2}-\d{2}\s*\/\s*/,'');
  // 从真实文章标题提取会议日期与地点（原站把它们写在标题里）
  function parseEvent(title){
    const t=stripDate(title);
    let date='';let city='';
    const dm=t.match(/(?:(\d{4})年)?(\d{1,2})月(\d{1,2})(?:[—\-至~](\d{1,2}))?日/);
    if(dm){date=(dm[1]?dm[1]+'年':'')+dm[2]+'月'+dm[3]+(dm[4]?'-'+dm[4]:'')+'日'}
    const cm=t.match(/【?((?:北京|上海|天津|重庆|西安|郑州|南昌|银川|石家庄|广州|深圳|南京|杭州|成都|武汉|长沙|济南|青岛|大连|沈阳|哈尔滨|昆明|贵阳|福州|厦门|合肥|太原|兰州|乌鲁木齐|呼和浩特|南宁|海口)[^\]】|，| |｜]{0,8})/);
    if(cm)city=cm[1].replace(/(市|省)$/,'');
    const isLive=/直播/.test(t);
    return {date,city,isLive,clean:t};
  }
  const arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  /* ---------- 导航 ---------- */
  function renderNav(){
    navMenu.innerHTML=D.nav.map(n=>`<a class="nav-link" href="#/${n.id}" data-nav="${n.id}">${esc(n.label)}</a>`).join('');
  }

  /* ---------- 页脚 ---------- */
  function renderFooter(){
    const c=D.company;
    footer.innerHTML=`<div class="container"><div class="footer-grid">
      <div class="footer-brand">
        <img src="${D.images.brand}" alt="${esc(c.name)}" onerror="this.style.display='none'">
        <p>${esc(c.desc)}</p>
      </div>
      <div class="footer-col"><h4>系统服务</h4>${D.services.slice(0,5).map(s=>`<a href="#/services">${esc(s.name)}</a>`).join('')}<a href="#/services">查看全部 →</a></div>
      <div class="footer-col"><h4>快速导航</h4>${D.nav.filter(n=>n.id!=='home').map(n=>`<a href="#/${n.id}">${esc(n.label)}</a>`).join('')}</div>
      <div class="footer-col"><h4>联络商务</h4><ul class="footer-contact">
        <li>${icon('phone',15)}<span>${esc(c.phone)}<br>${esc(c.mobile)}</span></li>
        <li>${icon('mail',15)}<span>${esc(c.email)}</span></li>
        <li>${icon('pin',15)}<span>${esc(c.address)}</span></li>
      </ul></div>
    </div>
    <div class="footer-bottom"><span>© ${new Date().getFullYear()} ${esc(c.name)} 版权所有</span>
      <span><a href="https://beian.miit.gov.cn" target="_blank" rel="noopener">${esc(c.icp)}</a> · ${esc(c.police)}</span></div></div>`;
  }

  /* 章节头 —— 编辑式编号 */
  function sectionHead(no,label,title,desc){
    return `<div class="section-head" data-reveal>
      <div class="col-no"><span class="num">${no}</span><span class="bar"></span><span class="eyebrow">${esc(label)}</span></div>
      <div class="col-main"><h2 class="section-title">${esc(title)}</h2><p class="section-desc">${esc(desc)}</p></div>
    </div>`;
  }

  // 资讯行：结构化显示日期/地点/直播（来自原站真实标题）
  function newsRow(a,delay){
    const e=parseEvent(a.title);
    return `<a class="news-item" href="${esc(a.url)}" target="_blank" rel="noopener" data-reveal ${delay?`data-reveal-delay="${delay}"`:''}>
      <span class="news-date">${esc(e.date||a.date||'通知')}</span>
      <span class="news-cat">${esc(a.cat)}${e.isLive?' · 直播':''}</span>
      <span class="news-title">${esc(e.clean)}</span>
      ${e.city?`<span class="news-city">${esc(e.city)}</span>`:''}
      <span class="news-arrow">${arrow}</span>
    </a>`;
  }

  function pageHero(chapter,label,title,desc){
    return `<section class="page-hero atmosphere"><div class="container">
      <div class="breadcrumb"><a href="#/home">首页</a><span>/</span><span>${esc(title)}</span></div>
      <span class="chapter-no">${esc(chapter)} — ${esc(label)}</span>
      <h1 class="page-title">${esc(title)}</h1>
      <p class="page-desc">${esc(desc)}</p>
    </div></section>`;
  }

  /* ---------- 首页 ---------- */
  function pageHome(){
    return `
    <section class="hero" id="top">
      <div class="hero-media"><img src="${D.images.desk}" alt="" onerror="this.style.display='none'"></div>
      <div class="hero-veil"></div><div class="hero-bg-grid"></div><div class="hero-grain"></div>
      <span class="hero-ghost" aria-hidden="true">Congress</span>
      <div class="container hero-inner">
        <div class="hero-grid">
          <div class="hero-copy">
            <div class="hero-kicker" data-enter="1"><span class="num">01</span><span class="bar"></span><span>学术会议数字化服务专家</span></div>
            <h1 class="hero-title" data-enter="2">让每一场学术会议<br>成为<em>智慧碰撞</em><br>的契机</h1>
            <p class="hero-desc" data-enter="3">十二大服务系统，助力学术会议迈向更加高效、便捷、环保的未来。覆盖会前、会中、会后全流程，为学会、协会与医疗机构提供一站式会务管理 SaaS 云平台解决方案。</p>
            <div class="hero-proof" data-enter="3"><span>主办方共同选择</span><span class="dp-sep"></span><span>参会人累计签到</span></div>
            <div class="hero-actions" data-enter="4">
              <a href="#/services" class="hero-primary">探索系统服务 ${arrow}</a>
              <a href="#/cases" class="hero-secondary">查看客户案例</a>
            </div>
            <div class="hero-foot" data-enter="5"><span>Scroll to explore</span><span class="line"></span></div>
          </div>
          <aside class="hero-aside" data-enter="4">
            <div class="hero-stat"><span class="hero-stat-num">12</span><span class="hero-stat-label">核心会议系统</span></div>
            <div class="hero-stat"><span class="hero-stat-num">100<span style="font-size:.5em">+</span></span><span class="hero-stat-label">服务学术会议</span></div>
            <div class="hero-stat"><span class="hero-stat-num">07</span><span class="hero-stat-label">专业会务类别</span></div>
          </aside>
        </div>
      </div>
    </section>

    <section class="section atmosphere" id="platform">
      <div class="container">
        ${sectionHead('02','Platform & Systems','一站式数字化会议平台','覆盖会议全生命周期的 SaaS 解决方案，让办会更轻松、更高效。')}
        <div class="service-list">
          ${D.services.slice(0,8).map((s,i)=>`
            <div class="service-row" data-reveal data-reveal-delay="${(i%2)+1}" onclick="location.hash='#/services'">
              <span class="service-num">${String(i+1).padStart(2,'0')}</span>
              <div class="service-body">
                <span class="en">${esc(s.en)}</span>
                <h3>${esc(s.name)}</h3>
                <p>${esc(s.desc)}</p>
                <div class="service-tags">${s.features.slice(0,3).map(f=>`<span>${esc(f)}</span>`).join('')}</div>
              </div>
              <span class="service-arrow">${arrow}</span>
            </div>`).join('')}
        </div>
        <div style="text-align:center;margin-top:48px" data-reveal><a href="#/services" class="btn btn-ghost">查看全部 12 项系统服务 ${arrow}</a></div>
      </div>
    </section>

    <section class="section" style="background:var(--paper-deep)" id="events">
      <div class="container">
        ${sectionHead('03','Event Services','专业会务，全程无忧','从策划到落地，7 大服务类别为每一场会议提供坚实后盾。')}
        <div class="event-grid">
          ${D.events.map((e,i)=>`
            <div class="event-cell" data-reveal data-reveal-delay="${(i%4)+1}">
              <div class="en">${esc(e.en)}</div>
              <div class="ico">${icon(e.icon,32)}</div>
              <h3>${esc(e.name)}</h3>
              <p>${esc(e.desc)}</p>
              <ul>${e.items.map(it=>`<li>${esc(it)}</li>`).join('')}</ul>
            </div>`).join('')}
        </div>
      </div>
    </section>

    <section class="section atmosphere" id="cases">
      <div class="container">
        ${sectionHead('04','Selected Cases','见证每一次精彩相聚','服务覆盖医学、教育、科技等多个领域，沉淀真实会议案例。')}
        <div class="case-mosaic">
          ${D.images.cases.map((src,i)=>`
            <div class="case-item" data-reveal data-reveal-delay="${(i%3)+1}" data-case="${i}">
              <img src="${src}" alt="会议案例 ${i+1}" loading="lazy">
              <div class="case-caption"><span class="num">${String(i+1).padStart(2,'0')}</span>学术会议案例</div>
            </div>`).join('')}
        </div>
        <div style="text-align:center;margin-top:48px" data-reveal><a href="#/cases" class="btn btn-ink">浏览全部案例 ${arrow}</a></div>
      </div>
    </section>

    <section class="section" style="background:var(--paper-deep)" id="news">
      <div class="container">
        ${sectionHead('05','Latest News','资讯动态','会议通知、学术发布、继续教育与公司动态，一手掌握。')}
        <div class="news-list">
          ${D.articles.slice(0,6).map((a,i)=>`
            <a class="news-item" href="${esc(a.url)}" target="_blank" rel="noopener" data-reveal data-reveal-delay="${(i%3)+1}">
              <span class="news-date">${esc(a.date||'2026')}</span>
              <span class="news-cat">${esc(a.cat)}</span>
              <span class="news-title">${esc(stripDate(a.title))}</span>
              <span class="news-arrow">${arrow}</span>
            </a>`).join('')}
        </div>
        <div style="text-align:center;margin-top:40px" data-reveal><a href="#/news" class="link-more">进入资讯中心 ${arrow}</a></div>
      </div>
    </section>

    <section class="section-sm" style="padding-block:var(--sp-10)">
      <div class="container"><div class="cta" data-reveal>
        <div class="cta-kicker">Let's build something lasting</div>
        <h2>准备筹备下一场学术会议？</h2>
        <p>让我们用专业的系统与丰富的经验，为您的会议保驾护航。从方案咨询到落地执行，一对一专属服务。</p>
        <div class="cta-actions">
          <a href="tel:01069251615" class="btn btn-light">${icon('phone',16)} 立即咨询</a>
          <a href="#/about" class="btn btn-outline-light">了解更多 ${arrow}</a>
        </div>
      </div></div>
    </section>`;
  }

  /* ---------- 系统服务 ---------- */
  function pageServices(){
    return `${pageHero('02','Platform & Systems','系统服务','12 大核心系统，覆盖学术会议全流程，以云计算与流媒体技术驱动高效会务管理。')}
    <section class="section atmosphere"><div class="container">
      <div class="service-list">
        ${D.services.map((s,i)=>`
          <div class="service-row" data-reveal data-reveal-delay="${(i%2)+1}">
            <span class="service-num">${String(i+1).padStart(2,'0')}</span>
            <div class="service-body">
              <span class="en">${esc(s.en)}</span>
              <h3>${esc(s.name)}</h3>
              <p>${esc(s.desc)}</p>
              <div class="service-tags">${s.features.map(f=>`<span>${esc(f)}</span>`).join('')}</div>
            </div>
            <span class="service-arrow">${arrow}</span>
          </div>`).join('')}
      </div>
    </div></section>
    <section class="section" style="background:var(--paper-deep)"><div class="container">
      ${sectionHead('','Our Philosophy','价值主张','深耕学术会议领域，以技术与服务双轮驱动。')}
      <div class="quote-grid">
        ${D.culture.map((c,i)=>`
          <div class="quote-cell" data-reveal data-reveal-delay="${i+1}">
            <div class="idx">0${i+1}</div>
            <div class="en">${esc(c.en)}</div>
            <h3>${esc(c.title)}</h3>
            <p>${esc(c.desc)}</p>
          </div>`).join('')}
      </div>
    </div></section>`;
  }

  /* ---------- 会务服务 ---------- */
  function pageEvents(){
    return `${pageHero('03','Event Services','会务服务','专业团队提供从项目策划、会场管理到接待执行的全方位会务服务。')}
    <section class="section atmosphere"><div class="container">
      <div class="event-grid">
        ${D.events.map((e,i)=>`
          <div class="event-cell" data-reveal data-reveal-delay="${(i%4)+1}">
            <div class="en">${esc(e.en)}</div>
            <div class="ico">${icon(e.icon,32)}</div>
            <h3>${esc(e.name)}</h3>
            <p>${esc(e.desc)}</p>
            <ul>${e.items.map(it=>`<li>${esc(it)}</li>`).join('')}</ul>
          </div>`).join('')}
      </div>
    </div></section>
    <section class="section-sm" style="padding-block:var(--sp-10)"><div class="container">
      <div class="cta" data-reveal><div class="cta-kicker">Tailored to your needs</div>
        <h2>定制化会务解决方案</h2>
        <p>无论是高端论坛、小型研讨会，还是线上直播、线下会议，我们都将根据您的具体需求量身定制方案。</p>
        <div class="cta-actions"><a href="tel:01069251615" class="btn btn-light">${icon('phone',16)} 联系我们</a></div>
      </div>
    </div></section>`;
  }

  /* ---------- 客户案例 ---------- */
  function pageCases(){
    return `${pageHero('04','Client Cases','客户案例','服务覆盖医学、教育、科技等领域，每一场会议都是智慧与信任的见证。')}
    <section class="section atmosphere"><div class="container">
      <div class="filter-bar" data-reveal>
        <button class="filter-chip active" data-case-filter="all">全部案例</button>
        <button class="filter-chip" data-case-filter="poster">会议海报</button>
        <button class="filter-chip" data-case-filter="site">会议微站</button>
        <button class="filter-chip" data-case-filter="live">在线直播</button>
      </div>
      <div class="case-mosaic" id="caseGrid">
        ${D.images.cases.map((src,i)=>`
          <div class="case-item" data-case-type="poster" data-reveal data-reveal-delay="${(i%3)+1}" data-case="${i}">
            <img src="${src}" alt="会议案例 ${i+1}" loading="lazy">
            <div class="case-caption"><span class="num">${String(i+1).padStart(2,'0')}</span>学术会议案例</div>
          </div>`).join('')}
        ${D.cases.slice(0,6).map((c,i)=>`
          <a class="case-item" data-case-type="site" href="${esc(c.url)}" target="_blank" rel="noopener" data-reveal data-reveal-delay="${(i%3)+1}"
             style="background:var(--navy);display:flex;align-items:center;justify-content:center;padding:32px;text-align:center">
            <div><div style="color:var(--seal);margin-bottom:14px">${icon('globe',36)}</div>
              <div style="font-family:var(--font-display);font-size:var(--fs-md);color:#fff;line-height:1.5">${esc(c.name.slice(0,40))}</div>
              <div style="font-family:var(--font-mono);font-size:var(--fs-xs);color:rgba(255,255,255,.5);margin-top:12px">${esc(c.host)}</div></div>
          </a>`).join('')}
      </div>
    </div></section>
    <section class="section" style="background:var(--paper-deep)"><div class="container">
      ${sectionHead('','Trusted Partners','携手同行','与众多学会、协会及医疗机构建立长期合作关系。')}
      <div data-reveal style="box-shadow:var(--sh-2)"><img src="${D.images.partners}" alt="合作机构" loading="lazy" style="width:100%"></div>
    </div></section>`;
  }

  /* ---------- 会议列表 ---------- */
  function pageConferences(){
    return `${pageHero('05','Conference Archive','会议列表','历年服务会议归档，见证每一次学术相聚。')}
    <section class="section atmosphere"><div class="container">
      <div class="filter-bar" data-reveal>
        ${D.years.map((y,i)=>`<button class="filter-chip ${i===0?'active':''}" data-year="${y}">${y}</button>`).join('')}
      </div>
      <div class="news-list" id="confList"></div>
      <div style="text-align:center;margin-top:40px"><button class="btn btn-ghost" id="loadMoreConf">加载更多 ${arrow}</button></div>
    </div></section>`;
  }

  /* ---------- 资讯中心 ---------- */
  function pageNews(){
    return `${pageHero('06','News & Insights','资讯中心','会议通知、学术发布、继续教育与公司动态。')}
    <section class="section atmosphere"><div class="container">
      <div class="filter-bar" data-reveal>
        <button class="filter-chip active" data-cat="all">全部</button>
        ${D.newsCats.map(c=>`<button class="filter-chip" data-cat="${esc(c.name)}">${esc(c.name)}</button>`).join('')}
      </div>
      <div class="news-list" id="newsList"></div>
      <div style="text-align:center;margin-top:40px"><button class="btn btn-ghost" id="loadMoreNews">加载更多 ${arrow}</button></div>
    </div></section>`;
  }

  /* ---------- 关于我们 ---------- */
  function pageAbout(){
    const c=D.company;
    return `${pageHero('07','About Us','关于我们','以专业、创新与热情，成为您会议旅途中的坚实后盾。')}
    <section class="section atmosphere"><div class="container">
      <div class="about-grid">
        <div class="about-copy" data-reveal>
          <span class="eyebrow">Who we are</span>
          <h2 class="section-title" style="margin:20px 0 32px">专注学术会议<br>全流程服务</h2>
          <p class="dropcap">${esc(c.desc)}</p>
          <p>公司拥有全面的会议管理系统，覆盖会前、会中、会后的全会议周期，集成网站建设、信息发布、征文投稿、网上论文评审、注册报名、日程管理、现场签到、会场管理等多项功能。我们的目标是打造全新的数字化会议模式，提升会议组织效率并优化参会体验。</p>
          <p>我们一贯秉持"尽最大努力，尽最大责任，创最佳业绩，获最优效益"的企业精神，以灵活的用人管理机制和艰苦奋斗的工作作风，持续帮助客户创造新的佳绩。</p>
        </div>
        <figure class="about-figure" data-reveal data-reveal-delay="2" style="margin:0">
          <img src="${D.images.signin}" alt="会议服务现场" loading="lazy">
          <figcaption class="about-figcaption">On site · 会议服务现场</figcaption>
        </figure>
      </div>
    </div></section>

    <section class="section" style="background:var(--paper-deep)"><div class="container">
      ${sectionHead('','Our Strengths','服务亮点','以细节铸就品质，以创新驱动体验。')}
      <div class="quote-grid">
        ${D.culture.map((x,i)=>`<div class="quote-cell" data-reveal data-reveal-delay="${i+1}">
          <div class="idx">0${i+1}</div><div class="en">${esc(x.en)}</div><h3>${esc(x.title)}</h3><p>${esc(x.desc)}</p></div>`).join('')}
      </div>
    </div></section>

    <section class="section atmosphere"><div class="container">
      ${sectionHead('','Contact Us','联系我们','期待与您携手，共同创造更多令人难忘的成功瞬间。')}
      <div class="contact-grid">
        <div class="contact-block" data-reveal>
          <div class="contact-row"><div class="ico">${icon('phone',18)}</div><div><div class="lbl">联系电话</div><div class="val">${esc(c.phone)}</div><div style="font-size:var(--fs-sm);color:var(--ink-muted)">${esc(c.mobile)}</div></div></div>
          <div class="contact-row"><div class="ico">${icon('mail',18)}</div><div><div class="lbl">电子邮箱</div><div class="val">${esc(c.email)}</div></div></div>
          <div class="contact-row"><div class="ico">${icon('pin',18)}</div><div><div class="lbl">联系地址</div><div class="val">${esc(c.address)}</div></div></div>
        </div>
        <div class="qr-card" data-reveal data-reveal-delay="2">
          <img src="${D.images.qr}" alt="微信订阅号二维码">
          <h3>关注我们</h3>
          <p>扫描二维码，关注微信订阅号<br>了解更多会议资讯与服务动态</p>
        </div>
      </div>
    </div></section>`;
  }

  /* ---------- 路由与状态 ---------- */
  const routes={home:pageHome,services:pageServices,events:pageEvents,cases:pageCases,conferences:pageConferences,news:pageNews,about:pageAbout};
  let newsState={cat:'all',shown:10}, confState={year:D.years[0],shown:12};

  function newsRows(){
    const list=document.getElementById('newsList'); if(!list)return;
    const pool=D.articles.filter(a=>newsState.cat==='all'||a.cat===newsState.cat);
    list.innerHTML=pool.slice(0,newsState.shown).map(a=>newsRow(a)).join('');
    const b=document.getElementById('loadMoreNews'); if(b)b.style.display=newsState.shown>=pool.length?'none':'inline-flex';
    observeReveal();
  }
  function confRows(){
    const list=document.getElementById('confList'); if(!list)return;
    const pool=D.cases.filter(c=>c.name.includes(String(confState.year))||c.host.includes(String(confState.year)));
    const final=pool.length?pool:D.cases.slice(0,24);
    list.innerHTML=final.slice(0,confState.shown).map(c=>`
      <a class="news-item" href="${esc(c.url)}" target="_blank" rel="noopener">
        <span class="news-date">${esc(confState.year)}</span><span class="news-cat">会议微站</span>
        <span class="news-title">${esc(c.name)}</span><span class="news-arrow">${arrow}</span>
      </a>`).join('');
    const b=document.getElementById('loadMoreConf'); if(b)b.style.display=confState.shown>=final.length?'none':'inline-flex';
    observeReveal();
  }

  /* ---------- 入场动效 ---------- */
  let observer;
  function observeReveal(){
    if(!window.matchMedia('(prefers-reduced-motion: no-preference)').matches){
      document.querySelectorAll('[data-reveal]').forEach(el=>el.style.opacity=1);
      return;
    }
    if(observer)observer.disconnect();
    observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');observer.unobserve(e.target)}}),{threshold:.1,rootMargin:'0px 0px -40px 0px'});
    document.querySelectorAll('[data-reveal]').forEach(el=>observer.observe(el));
  }
  // 入场编排：data-enter 组错峰
  function playEnter(){
    if(!window.matchMedia('(prefers-reduced-motion: no-preference)').matches)return;
    document.querySelectorAll('[data-enter]').forEach(el=>{
      el.style.opacity='0';el.style.transform='translateY(20px)';
      const d=Number(el.dataset.enter)*90;
      setTimeout(()=>{el.style.transition='opacity 700ms cubic-bezier(.16,1,.3,1),transform 700ms cubic-bezier(.16,1,.3,1)';el.style.opacity=1;el.style.transform='none'},120+d);
    });
  }

  /* ---------- 渲染 ---------- */
  function render(){
    const hash=location.hash.replace(/^#\/?/,'')||'home';
    const id=routes[hash]?hash:'home';
    document.title=(D.nav.find(n=>n.id===id)?.label||'首页')+' · 康歌莱斯';
    app.innerHTML=routes[id]();
    document.querySelectorAll('.nav-link').forEach(a=>a.classList.toggle('active',a.dataset.nav===id));
    window.scrollTo(0,0);
    handleHeader(); bindPageEvents();
    if(id==='news')newsRows(); if(id==='conferences')confRows();
    observeReveal(); playEnter(); closeMenu();
    window.dispatchEvent(new CustomEvent('viewrender'));
  }
  function handleHeader(){header.classList.toggle('scrolled',window.scrollY>40)}
  function closeMenu(){navMenu.classList.remove('open');navToggle.setAttribute('aria-expanded','false');document.getElementById('menuIcon').setAttribute('d','M4 7h16M4 12h16M4 17h16')}

  function bindPageEvents(){
    document.querySelectorAll('[data-case-filter]').forEach(btn=>btn.addEventListener('click',()=>{
      document.querySelectorAll('[data-case-filter]').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
      const f=btn.dataset.caseFilter;
      document.querySelectorAll('#caseGrid [data-case-type]').forEach(el=>el.style.display=(f==='all'||el.dataset.caseType===f)?'':'none');
    }));
    document.querySelectorAll('[data-cat]').forEach(btn=>btn.addEventListener('click',()=>{
      document.querySelectorAll('[data-cat]').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
      newsState.cat=btn.dataset.cat;newsState.shown=10;newsRows();
    }));
    const ln=document.getElementById('loadMoreNews'); if(ln)ln.addEventListener('click',()=>{newsState.shown+=10;newsRows()});
    document.querySelectorAll('[data-year]').forEach(btn=>btn.addEventListener('click',()=>{
      document.querySelectorAll('[data-year]').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
      confState.year=Number(btn.dataset.year);confState.shown=12;confRows();
    }));
    const lc=document.getElementById('loadMoreConf'); if(lc)lc.addEventListener('click',()=>{confState.shown+=12;confRows()});
    document.querySelectorAll('.case-item[data-case]').forEach(t=>t.addEventListener('click',()=>openModal(t.dataset.case)));
    injectExtras();
  }
  function injectExtras(){
    let s=document.getElementById('extras');
    if(!s){s=document.createElement('style');s.id='extras';document.head.appendChild(s)}
    s.textContent=`
      .link-more{display:inline-flex;align-items:center;gap:10px;font-size:var(--fs-sm);font-weight:600;color:var(--seal);border-bottom:1px solid var(--seal);padding-bottom:5px}
      .link-more svg{width:16px;height:16px;transition:transform var(--dur-fast)}
      .link-more:hover svg{transform:translateX(4px)}
      [data-reveal].is-visible{opacity:1;transform:none;transition:opacity var(--dur-slow) var(--ease-out),transform var(--dur-slow) var(--ease-out)}
      [data-reveal-delay="1"]{transition-delay:80ms}
      [data-reveal-delay="2"]{transition-delay:160ms}
      [data-reveal-delay="3"]{transition-delay:240ms}
      [data-reveal-delay="4"]{transition-delay:320ms}
      @media(max-width:767px){.link-more{font-size:var(--fs-sm)}}`;
  }
  function openModal(i){
    modalContent.innerHTML=`<button class="modal-close" aria-label="关闭">${icon('close',20)}</button>
      <img src="${D.images.cases[i]}" alt="会议案例" style="width:100%">
      <div style="padding:28px 36px 36px"><span class="chapter-no">${String(i+1).padStart(2,'0')}</span>
      <h3 style="font-family:var(--font-display);font-size:var(--fs-2xl);margin:12px 0">学术会议案例</h3>
      <p style="color:var(--ink-muted)">康歌莱斯会议服务案例展示</p></div>`;
    modalOverlay.classList.add('open');document.body.style.overflow='hidden';
    modalContent.querySelector('.modal-close').addEventListener('click',closeModal);
  }
  function closeModal(){modalOverlay.classList.remove('open');document.body.style.overflow=''}

  function init(){
    renderNav();renderFooter();
    window.addEventListener('hashchange',render);
    window.addEventListener('scroll',handleHeader,{passive:true});
    navToggle.addEventListener('click',()=>{
      const open=navMenu.classList.toggle('open');navToggle.setAttribute('aria-expanded',String(open));
      document.getElementById('menuIcon').setAttribute('d',open?'M18 6L6 18M6 6l12 12':'M4 7h16M4 12h16M4 17h16');
    });
    document.querySelectorAll('.nav-link').forEach(a=>a.addEventListener('click',closeMenu));
    modalOverlay.addEventListener('click',e=>{if(e.target===modalOverlay)closeModal()});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
    render();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
