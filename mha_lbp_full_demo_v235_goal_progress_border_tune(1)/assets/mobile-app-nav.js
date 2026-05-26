(function(){
  const current = (document.currentScript && document.currentScript.dataset.active) || '';
  const icons = {
    home:'<svg viewBox="0 0 24 24"><path d="M4 11.5 12 5l8 6.5"/><path d="M6.5 10.5V20h11v-9.5"/><path d="M10 20v-5h4v5"/></svg>',
    insights:'<svg viewBox="0 0 24 24"><path d="M9 18h6"/><path d="M10 21h4"/><path d="M8.4 14.7A5.5 5.5 0 1 1 15.6 14.7c-.8.6-1.1 1.3-1.2 2H9.6c-.1-.7-.4-1.4-1.2-2Z"/></svg>',
    plan:'<svg viewBox="0 0 24 24"><rect x="5" y="6" width="14" height="13" rx="3"/><path d="M8 4v4M16 4v4M5 10h14"/><path d="M8.5 14h.1M12 14h.1M15.5 14h.1M8.5 17h.1M12 17h.1"/></svg>',
    support:'<svg viewBox="0 0 24 24"><path d="M12 20.2s-7.1-4.27-7.1-10.07A4.08 4.08 0 0 1 12 7.29a4.08 4.08 0 0 1 7.1 2.84c0 5.8-7.1 10.07-7.1 10.07Z"/></svg>',
    profile:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M5.5 20a6.5 6.5 0 0 1 13 0"/></svg>'
  };
  const items = [
    ['home','dashboard.html','Home'],
    ['insights','risk-insights.html','Insights'],
    ['plan','weekly-plan.html','Plan'],
    ['support','get-involved.html','Support'],
    ['profile','profile.html','Profile']
  ];
  function guessActive(){
    const file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    if (current) return current;
    if (file.includes('dashboard')) return 'home';
    if (file.includes('risk-insights')) return 'insights';
    if (file.includes('weekly-plan')) return 'plan';
    if (file.includes('get-involved') || file.includes('support')) return 'support';
    if (file.includes('profile') || file.includes('signup') || file.includes('login')) return 'profile';
    return 'home';
  }
  function installStyle(){
    if (document.getElementById('mobileAppNavStyleV150')) return;
    const style = document.createElement('style');
    style.id = 'mobileAppNavStyleV150';
    style.textContent = `
      :root{--app-nav-bottom: max(12px, env(safe-area-inset-bottom)); --app-nav-height: 64px;}
      .mobile-app-nav-v150{position:fixed;left:50%;bottom:var(--app-nav-bottom);transform:translateX(-50%);width:min(394px, calc(100vw - 36px));min-height:var(--app-nav-height);border-radius:26px;background:rgba(255,255,255,.78);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(20,25,80,.07);display:grid;grid-template-columns:repeat(5,1fr);align-items:center;box-shadow:0 10px 24px rgba(20,25,80,.07);z-index:99999;box-sizing:border-box;padding:4px 6px;}
      .mobile-app-nav-v150 a{text-align:center;font-family:Calibri,"Segoe UI",Arial,sans-serif;font-size:11px;line-height:1;color:#7B8394;text-decoration:none;font-weight:500;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-width:0;}
      .mobile-app-nav-v150 .nav-ico{width:31px;height:27px;border-radius:17px;display:grid;place-items:center;color:#8B94A5;}
      .mobile-app-nav-v150 svg{width:22px;height:22px;display:block;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;}
      .mobile-app-nav-v150 .nav-item-support svg{width:19px;height:19px;stroke-width:1.85;}
      .mobile-app-nav-v150 a.active{color:#5F794F;font-weight:700;}
      .mobile-app-nav-v150 a.active .nav-ico{background:#E7F1C8;color:#5F794F;}
      .has-mobile-app-nav .dash-app,.has-mobile-app-nav .wp-wrap,.has-mobile-app-nav .support-app,.has-mobile-app-nav .profile-app,.has-mobile-app-nav .plan-app{padding-bottom:108px!important;}
      @media(max-width:430px){.mobile-app-nav-v150{width:calc(100vw - 36px);}}
    `;
    document.head.appendChild(style);
  }

  function reminderState(){
    const keys=['mha.reminders.mobile.v203','mha.reminders.mobile.v202','mha.reminders'];
    for(const key of keys){
      try{const raw=localStorage.getItem(key); if(raw){const o=JSON.parse(raw); if(o) return o;}}catch(e){}
    }
    return {};
  }
  function appShell(){
    return document.querySelector('.dash-app,.plan-app,.rem-app,.profile-app,.support-app,.ins-app,.buddy-app,.privacy-app,.q-app,.login-screen,.signup-screen') || document.body;
  }
  function installFloatingKoala(){
    const state=reminderState();
    const enabled=!!state.sitOn;
    let bubble=document.getElementById('koalaReminderFloatV210');
    const old=document.getElementById('koalaReminderFloatV203');
    if(old) old.remove();
    if(!enabled){ if(bubble) bubble.remove(); return; }
    if(!document.getElementById('koalaReminderFloatStyleV210')){
      const style=document.createElement('style');
      style.id='koalaReminderFloatStyleV210';
      style.textContent=`
        .koala-reminder-float-v210{position:absolute;right:0;top:48%;transform:translateY(-50%);width:52px;height:64px;border-radius:24px 0 0 24px;background:rgba(255,255,255,.82);border:1px solid rgba(20,25,80,.08);border-right:0;display:grid;place-items:center;z-index:80;box-shadow:0 10px 22px rgba(20,25,80,.08);text-decoration:none;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);animation:koalaFloatBobV210 2.6s ease-in-out infinite;touch-action:none;cursor:grab;}
        @keyframes koalaFloatBobV210{0%,100%{transform:translateY(-50%)}50%{transform:translateY(calc(-50% - 7px))}}
        .koala-reminder-float-v210.dragging{animation:none;cursor:grabbing;}
        .koala-reminder-float-v210 img{width:46px;height:46px;object-fit:contain;display:block;filter:drop-shadow(0 4px 7px rgba(20,25,80,.06));pointer-events:none;}
        .koala-reminder-float-v210:active{animation:none;}
      `;
      document.head.appendChild(style);
    }
    const shell=appShell();
    if(shell && getComputedStyle(shell).position==='static') shell.style.position='relative';
    if(!bubble){
      bubble=document.createElement('a');
      bubble.id='koalaReminderFloatV210';
      bubble.className='koala-reminder-float-v210';
      bubble.href='koala-buddy.html';
      bubble.setAttribute('aria-label','Open Koala Buddy');
      bubble.innerHTML='<img src="assets/koala-buddy-bell-head.png" alt="" />';
    }
    if(bubble.parentElement!==shell) shell.appendChild(bubble);
    const saved=parseFloat(localStorage.getItem('mha.koalaFloatTopPct')||'');
    if(Number.isFinite(saved)) bubble.style.top=Math.min(82,Math.max(18,saved))+'%';
    if(!bubble.dataset.dragReady){
      bubble.dataset.dragReady='1';
      let startY=0,startTop=0,dragged=false;
      bubble.addEventListener('pointerdown',function(e){
        startY=e.clientY; dragged=false;
        const rect=bubble.getBoundingClientRect();
        const host=bubble.parentElement.getBoundingClientRect();
        startTop=((rect.top+rect.height/2)-host.top)/host.height*100;
        bubble.classList.add('dragging');
        bubble.setPointerCapture(e.pointerId);
      });
      bubble.addEventListener('pointermove',function(e){
        if(!bubble.classList.contains('dragging')) return;
        const host=bubble.parentElement.getBoundingClientRect();
        const delta=(e.clientY-startY)/host.height*100;
        const pct=Math.min(82,Math.max(18,startTop+delta));
        if(Math.abs(e.clientY-startY)>3) dragged=true;
        bubble.style.top=pct+'%';
        localStorage.setItem('mha.koalaFloatTopPct',String(pct));
      });
      function endDrag(e){
        if(!bubble.classList.contains('dragging')) return;
        bubble.classList.remove('dragging');
        try{bubble.releasePointerCapture(e.pointerId);}catch(err){}
      }
      bubble.addEventListener('pointerup',endDrag);
      bubble.addEventListener('pointercancel',endDrag);
      bubble.addEventListener('click',function(e){
        if(dragged){e.preventDefault(); dragged=false;}
      });
    }
  }

  function installNav(){
    installStyle();
    document.body.classList.add('has-mobile-app-nav');
    document.querySelectorAll('.tabbar,.mobile-tabbar-v149,.mobile-app-nav-v150').forEach(el => el.remove());
    const active = guessActive();
    const nav = document.createElement('nav');
    nav.className = 'mobile-app-nav-v150';
    nav.setAttribute('aria-label','Main navigation');
    nav.innerHTML = items.map(([key,href,label]) => `<a class="nav-item nav-item-${key} ${key===active?'active':''}" href="${href}" ${key===active?'aria-current="page"':''}><span class="nav-ico" aria-hidden="true">${icons[key]}</span>${label}</a>`).join('');
    document.body.appendChild(nav);
    installFloatingKoala();
    window.addEventListener('smartback-reminders-updated', installFloatingKoala);
    window.addEventListener('storage', installFloatingKoala);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installNav);
  else installNav();
})();