(function(){
var __chartPromise = null;
function loadChart(){
  if(window.Chart) return Promise.resolve();
  if(__chartPromise) return __chartPromise;
  __chartPromise = new Promise(function(resolve, reject){
    var s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js';
    s.async = true;
    s.onload = resolve;
    s.onerror = reject;
    document.head.appendChild(s);
  });
  return __chartPromise;
}
var SCAFFOLD = `<div class="wsx-stage" id="stage">

  <div class="wsx-filter-bar" id="filterBar"></div>

  <button class="wsx-mobile-start" id="mobileStart" type="button" title="Start a project" aria-label="Start a project">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
  </button>

  <div class="wsx-viewport-bar" id="viewportBar">
    <button data-device="desktop" class="wsx-active" aria-label="Desktop view">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
      <span>Desktop</span>
    </button>
    <button data-device="mobile" aria-label="Mobile view">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg>
      <span>Mobile</span>
    </button>
  </div>

  <div class="wsx-carousel" id="carousel"></div>

  <div class="wsx-backdrop" id="backdrop"></div>

  <div class="wsx-zone wsx-left" id="zoneLeft"></div>
  <div class="wsx-zone wsx-right" id="zoneRight"></div>

  <button class="wsx-mnav wsx-mnav-prev" id="mnavPrev" type="button" aria-label="Previous project">&#8249;</button>
  <button class="wsx-mnav wsx-mnav-next" id="mnavNext" type="button" aria-label="Next project">&#8250;</button>

  <div class="wsx-progress" id="progress"></div>
</div>`;
function boot(){
  var root=document.getElementById("work-showcase-root");
  if(!root || root.getAttribute("data-ws-init")) return;
  root.setAttribute("data-ws-init","1");
  root.innerHTML = SCAFFOLD;

function readWorkCMS(){
  var nodes = document.querySelectorAll('.wf-work-source .work-item');
  if(!nodes.length) return null;
  function g(el,k){ var n=el.querySelector('[data-k="'+k+'"]'); return n ? n.textContent.trim() : ''; }
  var projects=[], statsData=[], buildData=[], testimonials=[];
  nodes.forEach(function(el){
    var nav=(g(el,'nav-links')||'').split(',').map(function(s){return s.trim();}).filter(Boolean);
    projects.push({
      name:g(el,'name'), url:g(el,'url'), tag:g(el,'tag'), result:g(el,'result'),
      category:g(el,'category'), year:g(el,'year'), role:g(el,'role'),
      color:g(el,'base-color')||'#1f1a33', accent:g(el,'accent')||'#8f6bff',
      hero:g(el,'hero'), lead:g(el,'lead'), nav:nav.length?nav:['Home','About','Work'], cta:g(el,'cta')||'Get started'
    });
    statsData.push({
      perf:parseInt(g(el,'perf'),10)||0, seo:parseInt(g(el,'seo'),10)||0,
      acc:parseInt(g(el,'accessibility'),10)||0, bp:parseInt(g(el,'best-practices'),10)||0,
      lcp:parseFloat(g(el,'lcp'))||0, si:parseFloat(g(el,'speed-index'))||0
    });
    var stack=(g(el,'stack')||'').split(',').map(function(s){return s.trim();}).filter(Boolean);
    var phases=(g(el,'phases')||'').split(',').map(function(s){var p=s.split(':');return {n:(p[0]||'').trim(), w:parseInt(p[1],10)||1};}).filter(function(p){return p.n;});
    if(!phases.length) phases=[{n:'Discovery',w:1},{n:'Design',w:2},{n:'Build',w:3},{n:'Launch',w:1}];
    var b={stack:stack.length?stack:['Webflow'], phases:phases}; b.weeks=phases.reduce(function(s,p){return s+p.w;},0);
    buildData.push(b);
    testimonials.push({ quote:g(el,'quote'), author:g(el,'author'), role:g(el,'author-role') });
  });
  return {projects:projects, statsData:statsData, buildData:buildData, testimonials:testimonials};
}
var __cms = readWorkCMS();

const projects = [
  {name:"Aether Health", url:"aetherhealth.com", tag:"Breakthrough discoveries to transform mental healthcare", result:"+38% patient engagement", category:"Healthcare", year:"2025", role:"Brand + Webflow", color:"#2a1f4d", accent:"#a78bff", hero:"Care that meets you where you are", lead:"Personalized mental health support, backed by clinical research.", nav:["Science","Care","Team"], cta:"Get started"},
  {name:"Codent", url:"codent.io", tag:"Creating happier workplaces by putting appreciation first", result:"3x team adoption", category:"HR Tech", year:"2024", role:"Product design", color:"#3a2a1f", accent:"#f4b45a", hero:"Recognition that actually sticks", lead:"Build a culture of appreciation your whole team feels.", nav:["Product","Pricing","Blog"], cta:"Book a demo"},
  {name:"Reefline", url:"reefline.org", tag:"222 solutions uncovering impact beneath the surface", result:"Launched in 6 weeks", category:"Non-profit", year:"2025", role:"Full build", color:"#1f3a3a", accent:"#5dd6b4", hero:"Restoring the reef, one solution at a time", lead:"222 tested interventions protecting our oceans.", nav:["Mission","Impact","Donate"], cta:"Support us"},
  {name:"Fluxo", url:"fluxo.travel", tag:"Travel and meetings management that moves business", result:"+52% bookings", category:"Travel", year:"2023", role:"UX + dev", color:"#3a1f2f", accent:"#ff7ba3", hero:"Travel and meetings, handled", lead:"One platform for booking, budgets, and business trips.", nav:["Features","Teams","Login"], cta:"Try Fluxo"},
  {name:"Homeward", url:"homeward.finance", tag:"Find your way home with smarter local lending", result:"$4.2M funded in 90 days", category:"Fintech", year:"2024", role:"Webflow build", color:"#2a2a1f", accent:"#e9c46a", hero:"Find your way home", lead:"Smarter local lending built around your neighborhood.", nav:["Rates","How it works","Apply"], cta:"Get pre-approved"},
  {name:"Local First", url:"localfirst.community", tag:"Empowering local food response in emergencies", result:"120 communities served", category:"Civic", year:"2023", role:"Brand + site", color:"#1f2a3a", accent:"#7fb3ff", hero:"Local food, when it matters most", lead:"Coordinating emergency food response across communities.", nav:["Program","Partners","Give"], cta:"Join us"},
];

const statsData = [
  {perf:97, seo:96, acc:93, bp:95, lcp:1.1, si:0.9, tbt:60},
  {perf:94, seo:92, acc:90, bp:93, lcp:1.4, si:1.2, tbt:110},
  {perf:99, seo:98, acc:95, bp:97, lcp:0.9, si:0.8, tbt:40},
  {perf:92, seo:90, acc:88, bp:91, lcp:1.6, si:1.4, tbt:150},
  {perf:96, seo:94, acc:92, bp:94, lcp:1.2, si:1.0, tbt:80},
  {perf:95, seo:97, acc:93, bp:96, lcp:1.3, si:1.1, tbt:95},
];

const buildData = [
  {stack:['Webflow','GSAP','CMS','Memberstack'], phases:[{n:'Discovery',w:1},{n:'Design',w:2},{n:'Build',w:3},{n:'Launch',w:1}]},
  {stack:['Webflow','React','Figma','Zapier'],    phases:[{n:'Discovery',w:1},{n:'Design',w:2},{n:'Build',w:4},{n:'Launch',w:1}]},
  {stack:['Webflow','CMS','GSAP','Finsweet'],     phases:[{n:'Discovery',w:1},{n:'Design',w:1},{n:'Build',w:3},{n:'Launch',w:1}]},
  {stack:['Next.js','Webflow','Stripe','GSAP'],   phases:[{n:'Discovery',w:2},{n:'Design',w:3},{n:'Build',w:4},{n:'Launch',w:1}]},
  {stack:['Webflow','CMS','HubSpot','GSAP'],      phases:[{n:'Discovery',w:1},{n:'Design',w:2},{n:'Build',w:3},{n:'Launch',w:1}]},
  {stack:['Webflow','CMS','Airtable','GSAP'],     phases:[{n:'Discovery',w:1},{n:'Design',w:2},{n:'Build',w:2},{n:'Launch',w:1}]},
];
buildData.forEach(b => b.weeks = b.phases.reduce((s,p) => s + p.w, 0));

const testimonials = [
  {quote:"They translated complex clinical science into a site our patients actually trust.", author:"Dr. Nadia Ellison", role:"Chief Medical Officer, Aether Health"},
  {quote:"Adoption tripled in a quarter. This team genuinely understands culture-led product.", author:"Marcus Lee", role:"Head of People, Codent"},
  {quote:"Launched in six weeks and it still feels completely bespoke. Remarkable work.", author:"Sofia Marin", role:"Programme Director, Reefline"},
  {quote:"Bookings jumped 52%. It's the best booking flow we have ever shipped.", author:"Tom Bright", role:"VP Product, Fluxo"},
  {quote:"$4.2M funded in 90 days — the site does the selling for us now.", author:"Priya Shah", role:"Growth Lead, Homeward"},
  {quote:"They helped us reach 120 communities. Mission-critical work, delivered on time.", author:"Daniel Osei", role:"Founder, Local First"},
];

function relatedProjects(i){
  const me = projects[i];
  const scored = projects.map((p, j) => {
    if(j === i) return null;
    let score = 0;
    if(p.category === me.category) score += 3;
    score += buildData[j].stack.filter(t => buildData[i].stack.includes(t)).length;
    return { j, score };
  }).filter(Boolean).sort((a,b) => b.score - a.score);
  return scored.slice(0, 3).map(s => s.j);
}

let current = 0;
let order = projects.map((_, i) => i);
function activeIdx(){ return order[current]; }
let timer;
const carousel = document.getElementById('carousel');
const progress = document.getElementById('progress');

function siteMockup(p, i){
  const nav = `
    <div class="wsx-site-nav">
      <div></div>
      <div class="wsx-site-links"><span class="wsx-lnk"></span><span class="wsx-lnk"></span><span class="wsx-lnk"></span><span class="wsx-pill"></span></div>
    </div>`;
  const copy = `
    <div class="wsx-site-copy">
      <div class="wsx-site-eyebrow"></div>
      <div class="wsx-bar wsx-b1"></div><div class="wsx-bar wsx-b2"></div>
      <div class="wsx-thin wsx-t1"></div><div class="wsx-thin wsx-t2"></div>
      <div class="wsx-site-btns"><span class="wsx-site-btn wsx-solid"></span><span class="wsx-site-btn wsx-ghost"></span></div>
    </div>`;
  const variant = i % 2;
  let body;
  if(variant === 0){
    body = `<div class="wsx-site-hero">${copy}<div class="wsx-site-shot"></div></div>`;
  } else {
    body = `<div class="wsx-site-hero wsx-center">${copy}<div class="wsx-site-shot"></div></div>`;
  }
  const layout = nav + body;
  return `<div class="wsx-site" style="--site-accent:${p.accent}"><div class="wsx-site-wire">${layout}</div><div class="wsx-site-photo"><div class="wsx-photo-scroll">${photoPage(p, i, nav, copy)}</div></div></div>`;
}

function photoPage(p, i, nav, copy){
  const heroA = `<div class="wsx-site-hero">${copy}<div class="wsx-site-shot"></div></div>`;
  const band = `<div class="wsx-photo-band"></div>`;
  const cards3 = `<div class="wsx-site-cards"><div class="wsx-site-card"></div><div class="wsx-site-card"></div><div class="wsx-site-card"></div></div>`;
  const heroB = `<div class="wsx-site-hero wsx-center">${copy}<div class="wsx-site-shot"></div></div>`;
  const cards2 = `<div class="wsx-site-cards"><div class="wsx-site-card"></div><div class="wsx-site-card"></div></div>`;
  const band2 = `<div class="wsx-photo-band wsx-tall"></div>`;
  return nav + heroA + band + cards3 + heroB + cards2 + band2;
}

function cardHTML(p, i){
  return `
    <div class="wsx-browser-bar">
      <b class="wsx-dot-close" title="Close">&times;</b>
      <b class="wsx-dot-min" title="Minimize">&minus;</b>
      <b class="wsx-dot-max" title="Expand">+</b>
      <div class="wsx-browser-url">
        <span class="wsx-lock">&#128274;</span>
        <input class="wsx-url-input" value="${p.url}" spellcheck="false" placeholder="yourwebsite.com" aria-label="Enter your website URL" />
        <span class="wsx-url-hint">Press enter &#8629;</span>
      </div>
    </div>
    <div class="wsx-card-bg" style="background:linear-gradient(160deg, ${p.color}, #08060f 82%)">${siteMockup(p, i)}</div>
    <div class="wsx-card-tint"></div>
    <div class="wsx-corner-tag">${p.category}</div>
    <button class="wsx-reveal-btn" type="button">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
      <span class="wsx-reveal-label">View design</span>
    </button>
    <div class="wsx-card-form">
      <button class="wsx-panel-close wsx-form-close" type="button" aria-label="Close form">&times;</button>
      <div class="wsx-form-left">
        <p class="wsx-form-kicker">Let's build yours</p>
        <h2 class="wsx-form-title">Start your project</h2>
        <p class="wsx-form-sub">Tell us where you're starting from and we'll come back with a plan.</p>
        <div class="wsx-form-url"><span class="wsx-lock">&#128279;</span><input class="wsx-form-url-input" value="yourwebsite.com" spellcheck="false" placeholder="yourwebsite.com" aria-label="Your website URL" /></div>
      </div>
      <div class="wsx-form-right">
        <div class="wsx-form-field"><label>Name</label><input type="text" placeholder="Jane Doe" /></div>
        <div class="wsx-form-field"><label>Email</label><input type="email" placeholder="jane@company.com" /></div>
        <div class="wsx-form-field"><label>What do you need?</label><textarea placeholder="A redesign, a new build…"></textarea></div>
        <button class="wsx-form-submit">Request a proposal &#8594;</button>
      </div>
      <div class="wsx-form-confirm">
        <div class="wsx-fc-check"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></div>
        <h2 class="wsx-fc-title">Request received</h2>
        <p class="wsx-fc-sub">Thanks<span class="wsx-fc-name"></span> — we'll review <span class="wsx-fc-url">your site</span> and come back within one business day.</p>
        <div class="wsx-fc-speed">
          <div class="wsx-fc-speed-default">
            <span class="wsx-fc-speed-label">In a hurry? Skip the queue.</span>
            <button class="wsx-fc-book" type="button">Book a 15-min intro call <span aria-hidden="true">&#8594;</span></button>
          </div>
          <div class="wsx-fc-speed-done"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>Call request sent — check your inbox for a link.</div>
        </div>
        <button class="wsx-fc-restart" type="button">Send another request</button>
      </div>
    </div>
    <div class="wsx-card-stats">
      <button class="wsx-panel-close wsx-stats-close-btn" type="button" aria-label="Close stats">&times;</button>
      <div class="wsx-cstats-wrap">
        <div class="wsx-cstats-head">
          <div><h3>${p.name} — performance</h3><p>${p.url}</p></div>
        </div>
        <div class="wsx-cstats-body">
          <div class="wsx-cstats-left">
            <div class="wsx-donut-wrap"><canvas class="wsx-cstats-donut"></canvas><div class="wsx-donut-center"><span class="wsx-dn">${statsData[i].perf}</span><span class="wsx-dl">Performance</span></div></div>
          </div>
          <div class="wsx-cstats-right">
            <div class="wsx-cstats-chips">
              <div class="wsx-stat-chip"><div class="wsx-num">${statsData[i].seo}</div><div class="wsx-lab">SEO score</div></div>
              <div class="wsx-stat-chip"><div class="wsx-num">${statsData[i].acc}</div><div class="wsx-lab">Accessibility</div></div>
              <div class="wsx-stat-chip"><div class="wsx-num">${statsData[i].lcp}s</div><div class="wsx-lab">LCP</div></div>
              <div class="wsx-stat-chip"><div class="wsx-num">${statsData[i].si}s</div><div class="wsx-lab">Speed index</div></div>
            </div>
            <div class="wsx-bar-wrap"><canvas class="wsx-cstats-bar"></canvas></div>
          </div>
        </div>
        <div class="wsx-stats-foot"><span class="wsx-dot"></span>Lighthouse audit by <b>3SIX5 Digital</b></div>
      </div>
    </div>
    <div class="wsx-card-stack">
      <button class="wsx-panel-close wsx-stack-close-btn" type="button" aria-label="Close">&times;</button>
      <div class="wsx-cstack-wrap">
        <div class="wsx-cstack-head"><h3>${p.name} — how we built it</h3><p>${buildData[i].weeks}-week engagement</p></div>
        <div class="wsx-cstack-section">
          <div class="wsx-cstack-label">Tech stack</div>
          <div class="wsx-cstack-chips">${buildData[i].stack.map(t => `<span>${t}</span>`).join('')}</div>
        </div>
        <div class="wsx-cstack-section">
          <div class="wsx-cstack-label">Build timeline</div>
          <div class="wsx-cstack-timeline" style="--maxw:${Math.max(...buildData[i].phases.map(x => x.w))}">${buildData[i].phases.map(ph => `<div class="wsx-tl-phase" style="flex:${ph.w}; --pw:${ph.w}"><div class="wsx-tl-track"><div class="wsx-tl-bar"></div></div><div class="wsx-tl-meta"><span class="wsx-tl-name">${ph.n}</span><span class="wsx-tl-weeks">${ph.w}w</span></div></div>`).join('')}</div>
        </div>
        <div class="wsx-stats-foot"><span class="wsx-dot"></span>Built by <b>3SIX5 Digital</b></div>
      </div>
    </div>
    <div class="wsx-card-quote">
      <button class="wsx-panel-close wsx-quote-close-btn" type="button" aria-label="Close">&times;</button>
      <div class="wsx-cquote-wrap">
        <div class="wsx-cquote-mark">&ldquo;</div>
        <blockquote class="wsx-cquote-text">${testimonials[i].quote}</blockquote>
        <div class="wsx-cquote-author"><span class="wsx-ca-name">${testimonials[i].author}</span><span class="wsx-ca-role">${testimonials[i].role}</span></div>
      </div>
    </div>
    <div class="wsx-similar-rail" aria-label="Related projects">
      <div class="wsx-similar-label">More like this</div>
      <div class="wsx-similar-items">${relatedProjects(i).map(j => `<button class="wsx-similar-item" data-target="${j}" style="--sc:${projects[j].accent}"><span class="wsx-si-dot"></span><span class="wsx-si-text"><span class="wsx-si-name">${projects[j].name}</span><span class="wsx-si-cat">${projects[j].category}</span></span></button>`).join('')}</div>
    </div>
    <div class="wsx-card-content">
      <p class="wsx-card-index">${String(i+1).padStart(2,'0')} / ${String(projects.length).padStart(2,'0')}</p>
      <div class="wsx-card-row">
        <div class="wsx-card-left">
          <h2 class="wsx-card-title">${p.name}</h2>
          <p class="wsx-card-tag">${p.tag}</p>
          <div class="wsx-card-cta-row">
            <span class="wsx-card-result">${p.result}</span>
            <div class="wsx-cta-icons">
            <button class="wsx-stats-btn" type="button" title="View site stats" aria-label="View site performance stats">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>
            </button>
            <button class="wsx-stack-btn" type="button" title="How we built it" aria-label="How we built it: tech stack and timeline">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
            </button>
            <button class="wsx-quote-btn" type="button" title="Client testimonial" aria-label="Read client testimonial">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/></svg>
            </button>
            <a class="wsx-card-visit-mini" href="https://${p.url}" target="_blank" rel="noopener" title="Visit ${p.url}" aria-label="Visit ${p.name} (opens in new tab)">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 L17 7"/><path d="M8 7 h9 v9"/></svg>
            </a>
            </div>
          </div>
        </div>
        <div class="wsx-card-meta">
          <div class="wsx-meta-facts">
            <div><div class="wsx-label">Year</div><div class="wsx-value">${p.year}</div></div>
            <div><div class="wsx-label">Role</div><div class="wsx-value">${p.role}</div></div>
          </div>
        </div>
      </div>
    </div>
  `;
}

if(__cms){
  projects.length=0; __cms.projects.forEach(function(x){projects.push(x);});
  statsData.length=0; __cms.statsData.forEach(function(x){statsData.push(x);});
  buildData.length=0; __cms.buildData.forEach(function(x){buildData.push(x);});
  testimonials.length=0; __cms.testimonials.forEach(function(x){testimonials.push(x);});
}
projects.forEach((p, i) => {
  const card = document.createElement('div');
  card.className = 'card';
  card.dataset.index = i;
  card.innerHTML = cardHTML(p, i);
  carousel.appendChild(card);

  const dot = document.createElement('span');
  dot.innerHTML = '<i></i>';
  progress.appendChild(dot);
});

const cards = [...carousel.children];
const backdrop = document.getElementById('backdrop');
const stage = document.getElementById('stage');
let maximized = false;
let formMode = false;
let dragging = false;
let suppressClick = false;

cards.forEach((card, i) => {
  card.querySelector('.wsx-dot-max').addEventListener('click', (e) => { e.stopPropagation(); if(i === activeIdx()) maximize(); });
  card.querySelector('.wsx-dot-close').addEventListener('click', (e) => { e.stopPropagation(); if(statsMode) closeStats(); else if(stackMode) closeStack(); else if(quoteMode) closeQuote(); else if(maximized || formMode) restore(); });
  card.querySelector('.wsx-dot-min').addEventListener('click', (e) => { e.stopPropagation(); if(statsMode) closeStats(); else if(stackMode) closeStack(); else if(quoteMode) closeQuote(); else if(maximized || formMode) restore(); });

  const urlInput = card.querySelector('.wsx-url-input');
  const formUrlInput = card.querySelector('.wsx-form-url-input');
  urlInput.addEventListener('input', () => { formUrlInput.value = urlInput.value; });
  formUrlInput.addEventListener('input', () => { urlInput.value = formUrlInput.value; });
  card.querySelector('.wsx-browser-url').addEventListener('click', () => { if(i === activeIdx()) urlInput.focus(); });
  urlInput.addEventListener('focus', () => { if(i === activeIdx()) { clearInterval(timer); urlInput.select(); } });
  urlInput.addEventListener('blur', () => { if(!maximized && !formMode) resetTimer(); });
  urlInput.addEventListener('keydown', (e) => {
    if(e.key === 'Enter'){
      e.preventDefault();
      const val = urlInput.value.trim();
      if(val && i === activeIdx()) openForm(card, val);
    }
  });

  card.querySelector('.wsx-form-submit').addEventListener('click', (e) => {
    e.preventDefault();
    const formEl = card.querySelector('.wsx-card-form');
    const nameVal = (card.querySelectorAll('.wsx-form-right .wsx-form-field input')[0].value || '').trim();
    const urlVal = (card.querySelector('.wsx-form-url-input').value || '').trim();
    card.querySelector('.wsx-fc-name').textContent = nameVal ? (', ' + nameVal.split(' ')[0]) : '';
    card.querySelector('.wsx-fc-url').textContent = urlVal || 'your site';
    card.querySelector('.wsx-fc-speed').classList.remove('wsx-booked');
    formEl.classList.add('wsx-confirmed');
    const items = card.querySelectorAll('.wsx-fc-title, .wsx-fc-sub, .wsx-fc-speed, .wsx-fc-restart');
    gsap.killTweensOf(items);
    gsap.fromTo(items, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power2.out', stagger: 0.08, delay: 0.1, overwrite: true });
    gsap.fromTo(card.querySelector('.wsx-fc-check'), { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.5, ease: 'back.out(1.8)' });
  });
  card.querySelector('.wsx-fc-book').addEventListener('click', (e) => {
    e.preventDefault();
    card.querySelector('.wsx-fc-speed').classList.add('wsx-booked');
  });
  card.querySelector('.wsx-fc-restart').addEventListener('click', (e) => {
    e.stopPropagation();
    card.querySelector('.wsx-card-form').classList.remove('wsx-confirmed');
  });

  card.querySelector('.wsx-reveal-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    if(i !== activeIdx()) return;
    const on = card.classList.toggle('wsx-show-photo');
    card.querySelector('.wsx-reveal-label').textContent = on ? 'Show wireframe' : 'View design';
  });

  card.querySelector('.wsx-stats-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    if(i === activeIdx()) openStats(i);
  });
  card.querySelector('.wsx-stats-close-btn').addEventListener('click', (e) => { e.stopPropagation(); if(statsMode) closeStats(); });
  card.querySelector('.wsx-form-close').addEventListener('click', (e) => { e.stopPropagation(); if(formMode) restore(); });
  card.querySelector('.wsx-stack-btn').addEventListener('click', (e) => { e.stopPropagation(); if(i === activeIdx()) openStack(i); });
  card.querySelector('.wsx-stack-close-btn').addEventListener('click', (e) => { e.stopPropagation(); if(stackMode) closeStack(); });
  card.querySelector('.wsx-quote-btn').addEventListener('click', (e) => { e.stopPropagation(); if(i === activeIdx()) openQuote(i); });
  card.querySelector('.wsx-quote-close-btn').addEventListener('click', (e) => { e.stopPropagation(); if(quoteMode) closeQuote(); });
  card.querySelectorAll('.wsx-similar-item').forEach(btn => {
    btn.addEventListener('click', (e) => { e.stopPropagation(); if(maximized) jumpToMaximized(+btn.dataset.target); });
  });

  card.addEventListener('pointerenter', () => { if(i === activeIdx() && !navBlocked()) clearInterval(timer); });
  card.addEventListener('pointerleave', () => {
    if(i === activeIdx() && !navBlocked() && !(document.activeElement && document.activeElement.classList.contains('wsx-url-input'))) resetTimer();
  });

  card.addEventListener('click', () => {
    if(dragging || suppressClick) return;
    if(navBlocked()) return;
    const pos = order.indexOf(i);
    if(pos === -1 || pos === current) return;
    const n = order.length;
    let off = pos - current;
    if(off > n/2) off -= n;
    if(off < -n/2) off += n;
    go(off > 0 ? 1 : -1);
  });
});

let deviceMode = 'desktop';
const viewportBar = document.getElementById('viewportBar');
viewportBar.querySelectorAll('button').forEach(btn => {
  btn.addEventListener('click', () => {
    deviceMode = btn.dataset.device;
    viewportBar.querySelectorAll('button').forEach(b => b.classList.toggle('wsx-active', b === btn));
    cards.forEach(c => c.classList.toggle('wsx-device-mobile', deviceMode === 'mobile'));
    stage.classList.toggle('wsx-mobile-mode', deviceMode === 'mobile');
    setTimeout(() => startPan(cards[activeIdx()]), 650);
  });
});

function renderDots(){
  progress.innerHTML = '';
  order.forEach(() => { const d = document.createElement('span'); d.innerHTML = '<i></i>'; progress.appendChild(d); });
}

const filterBar = document.getElementById('filterBar');
const cats = ['All', ...[...new Set(projects.map(p => p.category))]];
let activeFilter = 'All';
cats.forEach(cat => {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = cat;
  b.classList.toggle('wsx-active', cat === activeFilter);
  b.addEventListener('click', () => applyFilter(cat));
  filterBar.appendChild(b);
});

function applyFilter(cat){
  if(maximized || formMode || statsMode) return;
  activeFilter = cat;
  [...filterBar.children].forEach(b => b.classList.toggle('wsx-active', b.textContent === cat));
  order = projects.map((_, i) => i).filter(i => cat === 'All' || projects[i].category === cat);
  if(order.length === 0) order = projects.map((_, i) => i);
  current = 0;
  renderDots();
  render();
  resetTimer();
}

let statsMode = false;
let donutChart, barChart;
function countUp(el, to, { decimals = 0, suffix = '', delay = 0, duration = 1.1 } = {}){
  if(!el) return;
  gsap.killTweensOf(el);
  const obj = { v: 0 };
  el.textContent = (0).toFixed(decimals) + suffix;
  gsap.to(obj, { v: to, duration, delay, ease: 'power2.out',
    onUpdate(){ el.textContent = obj.v.toFixed(decimals) + suffix; },
    onComplete(){ el.textContent = to.toFixed(decimals) + suffix; } });
}

function openStats(i){
  const p = projects[i], s = statsData[i];
  statsMode = true;
  clearInterval(timer);
  stage.classList.add('wsx-panel-open');
  const card = cards[i];
  card.classList.add('wsx-stats-mode');
  gsap.set(card.querySelector('.wsx-card-stats'), { autoAlpha: 1 });
  const items = card.querySelectorAll('.wsx-cstats-head, .wsx-stat-chip, .wsx-donut-wrap, .wsx-bar-wrap, .wsx-card-stats .wsx-stats-foot');
  gsap.killTweensOf(items);
  gsap.fromTo(items, { autoAlpha: 0, y: 16 },
    { autoAlpha: 1, y: 0, duration: 0.5, ease:'power2.out', stagger: 0.05, delay: 0.15, overwrite: true });

  if(reduceMotion){
    card.querySelector('.wsx-donut-center .wsx-dn').textContent = s.perf;
  } else {
    countUp(card.querySelector('.wsx-donut-center .wsx-dn'), s.perf, { delay: 0.2, duration: 1.1 });
    const chipNums = card.querySelectorAll('.wsx-cstats-chips .wsx-stat-chip .wsx-num');
    countUp(chipNums[0], s.seo, { delay: 0.3 });
    countUp(chipNums[1], s.acc, { delay: 0.4 });
    countUp(chipNums[2], s.lcp, { decimals: 1, suffix: 's', delay: 0.5 });
    countUp(chipNums[3], s.si, { decimals: 1, suffix: 's', delay: 0.6 });
  }

  const acc = p.accent;
  loadChart().then(function(){
    if(!statsMode || activeIdx() !== i) return; // panel was closed / navigated before Chart loaded
    if(donutChart) donutChart.destroy();
    if(barChart) barChart.destroy();
    donutChart = new Chart(card.querySelector('.wsx-cstats-donut'), {
      type:'doughnut',
      data:{ datasets:[{ data:[s.perf, 100-s.perf], backgroundColor:[acc, 'rgba(255,255,255,0.08)'], borderWidth:0 }] },
      options:{ responsive:true, maintainAspectRatio:false, cutout:'74%', rotation:-90, circumference:360, plugins:{legend:{display:false}, tooltip:{enabled:false}}, animation:{animateRotate:true, duration:1100, easing:'easeOutCubic'} }
    });
    barChart = new Chart(card.querySelector('.wsx-cstats-bar'), {
      type:'bar',
      data:{ labels:['Performance','SEO','Accessibility','Best practices'],
        datasets:[{ data:[s.perf, s.seo, s.acc, s.bp], backgroundColor:acc, borderRadius:5, barThickness: maximized ? 26 : 16 }] },
      options:{ responsive:true, maintainAspectRatio:false, indexAxis:'y', layout:{padding:{right:6}}, scales:{
          x:{ min:0, max:100, ticks:{color:'rgba(255,255,255,0.4)', font:{size: maximized ? 12 : 9}, stepSize:25}, grid:{color:'rgba(255,255,255,0.06)'} },
          y:{ ticks:{color:'rgba(255,255,255,0.72)', font:{size: maximized ? 13 : 10}, crossAlign:'far'}, grid:{display:false} } },
        plugins:{legend:{display:false}, tooltip:{enabled:false}},
        animation:{ duration: reduceMotion ? 0 : 900, easing:'easeOutCubic',
          delay: reduceMotion ? 0 : (ctx) => (ctx.type === 'data' && ctx.mode === 'default') ? 250 + ctx.dataIndex * 160 : 0 } }
    });
  });
}
function closeStats(){
  statsMode = false;
  if(!maximized && !formMode && !stackMode && !quoteMode) stage.classList.remove('wsx-panel-open');
  cards.forEach(c => { c.classList.remove('wsx-stats-mode'); gsap.set(c.querySelector('.wsx-card-stats'), { autoAlpha: 0 }); });
  if(donutChart){ donutChart.destroy(); donutChart = null; }
  if(barChart){ barChart.destroy(); barChart = null; }
  if(!maximized && !formMode) resetTimer();
}

let stackMode = false;
function openStack(i){
  stackMode = true;
  clearInterval(timer);
  stage.classList.add('wsx-panel-open');
  const card = cards[i];
  card.classList.add('wsx-stack-mode');
  gsap.set(card.querySelector('.wsx-card-stack'), { autoAlpha: 1 });
  const items = card.querySelectorAll('.wsx-card-stack .wsx-cstack-head, .wsx-card-stack .wsx-cstack-section, .wsx-card-stack .wsx-stats-foot');
  gsap.killTweensOf(items);
  gsap.fromTo(items, { autoAlpha: 0, y: 16 },
    { autoAlpha: 1, y: 0, duration: 0.5, ease:'power2.out', stagger: 0.07, delay: 0.15, overwrite: true });
  const bars = card.querySelectorAll('.wsx-card-stack .wsx-tl-bar');
  gsap.killTweensOf(bars);
  if(reduceMotion){ gsap.set(bars, { scaleX: 1 }); }
  else { gsap.fromTo(bars, { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease:'power2.out', stagger: 0.09, delay: 0.4 }); }
}
function closeStack(){
  stackMode = false;
  if(!maximized && !formMode && !statsMode && !quoteMode) stage.classList.remove('wsx-panel-open');
  cards.forEach(c => { c.classList.remove('wsx-stack-mode'); gsap.set(c.querySelector('.wsx-card-stack'), { autoAlpha: 0 }); });
  if(!maximized && !formMode) resetTimer();
}

let quoteMode = false;
function openQuote(i){
  quoteMode = true;
  clearInterval(timer);
  stage.classList.add('wsx-panel-open');
  const card = cards[i];
  card.classList.add('wsx-quote-mode');
  gsap.set(card.querySelector('.wsx-card-quote'), { autoAlpha: 1 });
  const items = card.querySelectorAll('.wsx-cquote-mark, .wsx-cquote-text, .wsx-cquote-author');
  gsap.killTweensOf(items);
  gsap.fromTo(items, { autoAlpha: 0, y: 16 },
    { autoAlpha: 1, y: 0, duration: 0.55, ease:'power2.out', stagger: 0.1, delay: 0.15, overwrite: true });
}
function closeQuote(){
  quoteMode = false;
  if(!maximized && !formMode && !statsMode && !stackMode) stage.classList.remove('wsx-panel-open');
  cards.forEach(c => { c.classList.remove('wsx-quote-mode'); gsap.set(c.querySelector('.wsx-card-quote'), { autoAlpha: 0 }); });
  if(!maximized && !formMode) resetTimer();
}

function jumpToMaximized(pi){
  const oldCard = cards[activeIdx()];
  gsap.to(oldCard, { autoAlpha: 0, duration: 0.26, ease: 'power2.out', onComplete: () => {
    oldCard.classList.remove('wsx-maximized');
    gsap.set(oldCard, { clearProps: 'opacity,visibility' });
    let pos = order.indexOf(pi);
    if(pos === -1){
      order = projects.map((_, k) => k);
      activeFilter = 'All';
      [...filterBar.children].forEach(b => b.classList.toggle('wsx-active', b.textContent === 'All'));
      renderDots();
      pos = order.indexOf(pi);
    }
    current = pos;
    cards.forEach(c => { c.style.transition = 'none'; });
    render();
    maximized = false;
    maximize();
    const newCard = cards[pi];
    gsap.set(newCard, { autoAlpha: 0 });
    requestAnimationFrame(() => {
      cards.forEach(c => { c.style.transition = ''; });
      gsap.to(newCard, { autoAlpha: 1, duration: 0.34, ease: 'power2.out' });
    });
  }});
}

function maximize(){
  maximized = true;
  clearInterval(timer);
  backdrop.classList.add('wsx-show');
  stage.classList.add('wsx-modal');
  const card = cards[activeIdx()];
  if(formMode){
    formMode = false;
    unmountWebflowForm();
    card.classList.remove('wsx-form-mode');
    card.querySelector('.wsx-card-form').classList.remove('wsx-wf');
    gsap.set(card.querySelector('.wsx-card-form'), { autoAlpha: 0 });
  }
  if(statsMode){
    statsMode = false;
    card.classList.remove('wsx-stats-mode');
    gsap.set(card.querySelector('.wsx-card-stats'), { autoAlpha: 0 });
    if(donutChart){ donutChart.destroy(); donutChart = null; }
    if(barChart){ barChart.destroy(); barChart = null; }
  }
  if(stackMode){
    stackMode = false;
    card.classList.remove('wsx-stack-mode');
    gsap.set(card.querySelector('.wsx-card-stack'), { autoAlpha: 0 });
  }
  if(quoteMode){
    quoteMode = false;
    card.classList.remove('wsx-quote-mode');
    gsap.set(card.querySelector('.wsx-card-quote'), { autoAlpha: 0 });
  }
  card.classList.add('wsx-maximized');
  const items = contentItems(card);
  gsap.killTweensOf(items);
  gsap.fromTo(items, { autoAlpha: 0, y: 18 },
    { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out", stagger: 0.05, delay: 0.35, overwrite: true });
  setTimeout(() => startPan(card), 850);
}

// ---- Webflow form bridge ----
var wfForm = document.querySelector('.work-form-source');
var wfPark = document.createElement('div');
wfPark.className = 'wsx-wf-park';
document.body.appendChild(wfPark);
if(wfForm) wfPark.appendChild(wfForm);
function resetWebflowForm(){
  if(!wfForm) return;
  var f = wfForm.querySelector('form');
  var done = wfForm.querySelector('.w-form-done');
  var fail = wfForm.querySelector('.w-form-fail');
  if(f) f.style.display = '';
  if(done) done.style.display = 'none';
  if(fail) fail.style.display = 'none';
  try{ if(window.grecaptcha && typeof grecaptcha.reset === 'function') grecaptcha.reset(); }catch(e){}
}
function mountWebflowForm(card, url){
  if(!wfForm) return;
  resetWebflowForm();
  var w = wfForm.querySelector('[name="website"]');
  if(w) w.value = url || '';
  var right = card.querySelector('.wsx-form-right');
  if(right) right.appendChild(wfForm);
}
function unmountWebflowForm(){
  if(wfForm && wfPark) wfPark.appendChild(wfForm);
}

function openForm(card, url){
  formMode = true;
  clearInterval(timer);
  stage.classList.add('wsx-panel-open');
  const shown = (url && url.trim()) ? url : '';
  card.querySelector('.wsx-form-url-input').value = shown || 'yourwebsite.com';
  card.classList.add('wsx-form-mode');
  const formEl = card.querySelector('.wsx-card-form');
  formEl.classList.remove('wsx-confirmed');
  formEl.classList.add('wsx-wf');
  card.querySelector('.wsx-fc-speed').classList.remove('wsx-booked');
  mountWebflowForm(card, shown);
  const formItems = card.querySelectorAll('.wsx-form-kicker, .wsx-form-title, .wsx-form-sub, .wsx-form-url, .work-form-source');
  gsap.set(formEl, { autoAlpha: 1 });
  gsap.killTweensOf(formItems);
  gsap.fromTo(formItems, { autoAlpha: 0, y: 20 },
    { autoAlpha: 1, y: 0, duration: 0.55, ease: "power2.out", stagger: 0.07, delay: 0.35, overwrite: true });
}

function restore(){
  maximized = false; formMode = false; statsMode = false; stackMode = false; quoteMode = false;
  if(donutChart){ donutChart.destroy(); donutChart = null; }
  if(barChart){ barChart.destroy(); barChart = null; }
  backdrop.classList.remove('wsx-show');
  stage.classList.remove('wsx-modal');
  stage.classList.remove('wsx-panel-open');
  unmountWebflowForm();
  cards.forEach(c => {
    c.classList.remove('wsx-maximized', 'wsx-form-mode', 'wsx-show-photo', 'wsx-stats-mode', 'wsx-stack-mode', 'wsx-quote-mode');
    c.querySelector('.wsx-card-form').classList.remove('wsx-wf');
    const lbl = c.querySelector('.wsx-reveal-label'); if(lbl) lbl.textContent = 'View design';
    gsap.set(c.querySelector('.wsx-card-form'), { autoAlpha: 0 });
    gsap.set(c.querySelector('.wsx-card-stats'), { autoAlpha: 0 });
    gsap.set(c.querySelector('.wsx-card-stack'), { autoAlpha: 0 });
    gsap.set(c.querySelector('.wsx-card-quote'), { autoAlpha: 0 });
  });
  render();
  resetTimer();
}
backdrop.addEventListener('click', () => { if(statsMode) closeStats(); else if(stackMode) closeStack(); else if(quoteMode) closeQuote(); else restore(); });
document.addEventListener('keydown', (e) => {
  if(e.key === 'Escape' && statsMode){ closeStats(); if(!maximized && !formMode) return; }
  if(e.key === 'Escape' && stackMode){ closeStack(); if(!maximized && !formMode) return; }
  if(e.key === 'Escape' && quoteMode){ closeQuote(); if(!maximized && !formMode) return; }
  if(e.key === 'Escape' && (maximized || formMode)){ restore(); return; }
  if(navBlocked()) return;
  if(document.activeElement && document.activeElement.classList.contains('wsx-url-input')) return;
  if(e.key === 'ArrowLeft') go(-1);
  if(e.key === 'ArrowRight') go(1);
});

function positionClass(offset){
  if(offset === 0) return 'wsx-pos-active';
  if(offset === -1) return 'wsx-pos-prev1';
  if(offset === 1) return 'wsx-pos-next1';
  if(offset === -2) return 'wsx-pos-prev2';
  if(offset === 2) return 'wsx-pos-next2';
  return 'wsx-pos-hidden';
}

function contentItems(card){
  return card.querySelectorAll('.wsx-card-index, .wsx-card-title, .wsx-card-tag, .wsx-card-cta-row, .wsx-meta-facts');
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let panTween;
function startPan(card){
  if(panTween){ panTween.kill(); panTween = null; }
  cards.forEach(c => { const s = c.querySelector('.wsx-photo-scroll'); if(s) gsap.set(s, { y: 0 }); });
  if(reduceMotion || !card) return;
  const scroll = card.querySelector('.wsx-photo-scroll');
  const wrap = card.querySelector('.wsx-site-photo');
  if(!scroll || !wrap) return;
  const dist = scroll.scrollHeight - wrap.clientHeight;
  if(dist > 20){
    panTween = gsap.to(scroll, { y: -dist, duration: Math.max(6, dist / 55), ease: 'sine.inOut', yoyo: true, repeat: -1 });
  }
}

function render(){
  const n = order.length;
  const activePI = order[current];
  cards.forEach((card) => {
    const pi = +card.dataset.index;
    const pos = order.indexOf(pi);
    if(pos === -1){
      card.className = 'card wsx-pos-hidden wsx-filtered';
      gsap.killTweensOf(contentItems(card));
      gsap.set(card.querySelector('.wsx-card-content'), { autoAlpha: 0 });
      return;
    }
    let offset = pos - current;
    if(offset > n/2) offset -= n;
    if(offset < -n/2) offset += n;
    card.className = 'card ' + positionClass(offset);
    if(deviceMode === 'mobile') card.classList.add('wsx-device-mobile');

    if(pi !== activePI){
      gsap.killTweensOf(contentItems(card));
      gsap.set(card.querySelector('.wsx-card-content'), { autoAlpha: 0 });
      card.classList.remove('wsx-show-photo');
      const lbl = card.querySelector('.wsx-reveal-label'); if(lbl) lbl.textContent = 'View design';
    }
  });

  const active = cards[activePI];
  const content = active.querySelector('.wsx-card-content');
  const items = contentItems(active);
  gsap.killTweensOf(items);
  gsap.set(content, { autoAlpha: 1 });
  gsap.fromTo(items,
    { autoAlpha: 0, y: 16 },
    { autoAlpha: 1, y: 0, duration: 0.55, ease: "power2.out", stagger: 0.06, delay: 0.35, overwrite: true }
  );

  [...progress.children].forEach((dot, i) => dot.classList.toggle('wsx-active', i === current));
  requestAnimationFrame(() => startPan(active));
}

function go(dir){
  if(order.length < 2) return;
  current = (current + dir + order.length) % order.length;
  render();
  resetTimer();
}

function resetTimer(){
  clearInterval(timer);
  timer = setInterval(() => go(1), 5000);
}

document.getElementById('mobileStart').addEventListener('click', (e) => {
  e.stopPropagation();
  if(!navBlocked()) openForm(cards[activeIdx()], '');
});

function navBlocked(){ return maximized || formMode || statsMode || stackMode || quoteMode; }
document.getElementById('zoneLeft').addEventListener('click', () => { if(!navBlocked() && !suppressClick) go(-1); });
document.getElementById('zoneRight').addEventListener('click', () => { if(!navBlocked() && !suppressClick) go(1); });
document.getElementById('mnavPrev').addEventListener('click', (e) => { e.stopPropagation(); if(!navBlocked()) go(-1); });
document.getElementById('mnavNext').addEventListener('click', (e) => { e.stopPropagation(); if(!navBlocked()) go(1); });

// Drag / swipe navigation
let dragStartX = 0, dragStartY = 0, dragActive = false;
stage.addEventListener('pointerdown', (e) => {
  if(navBlocked()) return;
  if(e.target.closest('input, textarea, button, a, .wsx-browser-bar, .wsx-filter-bar, .wsx-viewport-bar')) return;
  dragActive = true; dragging = false;
  dragStartX = e.clientX; dragStartY = e.clientY;
  stage.classList.add('wsx-grabbing');
});
window.addEventListener('pointermove', (e) => {
  if(!dragActive) return;
  if(Math.abs(e.clientX - dragStartX) > 6) dragging = true;
});
window.addEventListener('pointerup', (e) => {
  if(!dragActive) return;
  dragActive = false;
  stage.classList.remove('wsx-grabbing');
  const dx = e.clientX - dragStartX, dy = e.clientY - dragStartY;
  if(!navBlocked() && Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy)){
    go(dx < 0 ? 1 : -1);
    suppressClick = true;
    setTimeout(() => { suppressClick = false; }, 130);
  }
  setTimeout(() => { dragging = false; }, 30);
});

// Cursor parallax on the whole deck
const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
if(canHover && !reduceMotion){
  stage.addEventListener('pointermove', (e) => {
    if(navBlocked() || dragActive){ carousel.style.setProperty('--px', '0px'); return; }
    const nx = (e.clientX / window.innerWidth) - 0.5;
    carousel.style.setProperty('--px', (nx * 16).toFixed(1) + 'px');
  });
  stage.addEventListener('pointerleave', () => { carousel.style.setProperty('--px', '0px'); });
}

render();
resetTimer();

}
function ready(){ if(window.gsap){ boot(); } else { setTimeout(ready,80); } }
if(document.readyState!=="loading") ready(); else document.addEventListener("DOMContentLoaded", ready);
})();
