(() => {
  const enhanceFinancialCenterFooters = () => {
    document.querySelectorAll('.tv-footer-grid').forEach((grid, index) => {
      const column = Array.from(grid.querySelectorAll('.tv-footer-column')).find((candidate) => {
        const heading = candidate.querySelector('.tv-footer-heading');
        return candidate.dataset.fintechFooter === 'true' || heading?.textContent.trim() === 'Financial Centers';
      });
      if (!column || column.dataset.fintechFooterEnhanced === 'true') return;
      const links = Array.from(column.querySelectorAll(':scope > a'));
      if (!links.length) return;
      const panelId = `tv-footer-financial-centers-${index}`;
      column.classList.add('tv-footer-accordion');
      column.dataset.fintechFooterEnhanced = 'true';
      column.innerHTML = `<button type="button" class="tv-footer-accordion-toggle" data-footer-accordion-toggle aria-expanded="false" aria-controls="${panelId}"><span>Financial Centers</span><svg class="tv-footer-chevron" viewBox="0 0 20 20" aria-hidden="true"><path d="m5 7.5 5 5 5-5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"></path></svg></button><p class="tv-footer-heading" role="heading" aria-level="2">Financial Centers</p><div class="tv-footer-accordion-panel" id="${panelId}" data-footer-accordion-panel hidden>${links.map((link) => link.outerHTML).join('')}</div>`;
    });
  };
  const enhanceFinancialCenterMobile = () => {
    document.querySelectorAll('[data-mobile-accordion-group="tools"]').forEach((group) => {
      if (group.querySelector('[data-fintech-mobile-category]')) return;
      const section = document.createElement('section');
      section.className = 'tv-mobile-category';
      section.dataset.fintechMobileCategory = 'true';
      section.innerHTML = '<button class="tv-mobile-category-toggle" type="button" data-mobile-accordion-toggle aria-expanded="false" aria-controls="tv-mobile-tools-financial-centers-panel"><span>Financial Centers</span><svg class="tv-mobile-category-chevron" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M7 6l6 4-6 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg></button><div class="tv-mobile-category-panel" id="tv-mobile-tools-financial-centers-panel" data-mobile-accordion-panel hidden><a href="debt-consolidation-vs-settlement-calculator.html">Debt Consolidation vs. Settlement</a><a href="auto-loan-refinance-negative-equity-calculator.html">Auto Refinance &amp; Negative Equity</a><a href="tax-withholding-refund-gap-calculator.html">Tax Withholding &amp; Refund Gap</a><a href="aca-net-premium-total-cost-calculator.html">ACA Net Premium &amp; Total Cost</a><a href="credit-utilization-interest-simulator.html">Credit Utilization &amp; Interest</a><a href="mortgage-refinance-break-even-calculator.html">Mortgage Refinance Break-Even</a><a href="emergency-fund-income-shock-calculator.html">Emergency Fund &amp; Income Shock</a></div>';
      group.appendChild(section);
    });
  };
  enhanceFinancialCenterFooters();
  enhanceFinancialCenterMobile();

  // Calculator number fields: keep typed values intact. Selecting a field on
  // focus means typing replaces the old value instead of inserting digits
  // into the middle of it, and nothing rewrites the field while typing.
  const selectCalculatorNumbersOnFocus = () => {
    document.querySelectorAll('input[type="number"]').forEach((input) => {
      if (input.dataset.tvSelectOnFocus === 'true') return;
      input.dataset.tvSelectOnFocus = 'true';
      input.addEventListener('focus', () => {
        try { input.select(); } catch (error) { /* selection unsupported; keep the caret */ }
      });
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', selectCalculatorNumbersOnFocus, { once: true });
  else selectCalculatorNumbersOnFocus();

  const menus = Array.from(document.querySelectorAll('[data-tv-menu]'));
  const categoryToggles = Array.from(document.querySelectorAll('[data-mobile-accordion-toggle]'));
  const footerToggles = Array.from(document.querySelectorAll('[data-footer-accordion-toggle]'));
  if (!menus.length && !categoryToggles.length && !footerToggles.length) return;

  const closeOtherMenus = (active) => {
    menus.forEach((menu) => {
      if (menu !== active) menu.removeAttribute('open');
    });
  };

  const setPanelState = (toggle, expanded) => {
    const panelId = toggle.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;
    if (!panel) return;
    toggle.setAttribute('aria-expanded', String(expanded));
    panel.hidden = !expanded;
  };

  const setFooterState = (toggle, expanded) => {
    setPanelState(toggle, expanded);
  };

  const bindFooterToggle = (toggle) => {
    if (toggle.dataset.tvBound === 'true') return;
    const panelId = toggle.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;
    if (!panel) return;
    toggle.dataset.tvBound = 'true';
    toggle.addEventListener('click', () => {
      setFooterState(toggle, toggle.getAttribute('aria-expanded') !== 'true');
    });
  };

  const syncFooterAccordions = () => {
    const mobile = window.matchMedia ? window.matchMedia('(max-width: 980px)').matches : window.innerWidth <= 980;
    footerToggles.forEach((toggle) => {
      setFooterState(toggle, mobile ? toggle.getAttribute('aria-expanded') === 'true' : true);
    });
  };

  const closeMobileCategories = (mobileMenu) => {
    mobileMenu.querySelectorAll('[data-mobile-accordion-toggle]').forEach((toggle) => {
      setPanelState(toggle, false);
    });
  };

  const closeFooterAccordions = () => {
    footerToggles.forEach((toggle) => setFooterState(toggle, false));
  };

  const bindMobileToggle = (toggle) => {
    if (toggle.dataset.tvBound === 'true') return;
    const panelId = toggle.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;
    if (!panel) return;
    toggle.dataset.tvBound = 'true';
    setPanelState(toggle, false);
    toggle.addEventListener('click', () => {
      setPanelState(toggle, toggle.getAttribute('aria-expanded') !== 'true');
    });
  };

  categoryToggles.forEach(bindMobileToggle);
  window.tvEnhanceMobileAccordions = () => {
    document.querySelectorAll('[data-mobile-accordion-toggle]').forEach(bindMobileToggle);
  };

  footerToggles.forEach(bindFooterToggle);

  syncFooterAccordions();
  window.addEventListener('resize', syncFooterAccordions, { passive: true });
  window.tvEnhanceFinancialCenterFooters = () => {
    enhanceFinancialCenterFooters();
    document.querySelectorAll('[data-footer-accordion-toggle]').forEach((toggle) => {
      bindFooterToggle(toggle);
      const mobile = window.matchMedia ? window.matchMedia('(max-width: 980px)').matches : window.innerWidth <= 980;
      setFooterState(toggle, mobile ? toggle.getAttribute('aria-expanded') === 'true' : true);
    });
  };

  menus.forEach((menu) => {
    menu.addEventListener('toggle', () => {
      if (menu.open) {
        closeOtherMenus(menu);
      } else if (menu.classList.contains('tv-mobile-nav')) {
        closeMobileCategories(menu);
      }
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      menus.forEach((menu) => menu.removeAttribute('open'));
      closeFooterAccordions();
    }
  });

  document.addEventListener('click', (event) => {
    if (!menus.some((menu) => menu.contains(event.target))) {
      menus.forEach((menu) => menu.removeAttribute('open'));
    }
  });
})();

(() => {
  const basePath = '/ToolVerse/';
  const swPath = `${basePath}sw.js`;
  const isStandalone = () => window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true;
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const dismissedKey = 'tv-pwa-install-dismissed';
  let deferredPrompt = null;
  let promptCard = null;
  let usefulResultSeen = false;

  const addStyles = () => {
    if (document.getElementById('tv-pwa-install-styles')) return;
    const style = document.createElement('style');
    style.id = 'tv-pwa-install-styles';
    style.textContent = `
      .tv-pwa-install-card{position:relative;width:min(22rem,calc(100% - 2rem));margin:1rem auto;padding:1rem;border:1px solid rgba(103,232,249,.24);border-radius:1rem;background:rgba(8,18,35,.96);box-shadow:0 18px 50px rgba(0,0,0,.35);color:#e2e8f0;font:500 .875rem/1.45 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
      .tv-pwa-install-card strong{display:block;margin-bottom:.25rem;color:#fff;font-size:.95rem}
      .tv-pwa-install-card p{margin:0 2rem .75rem 0;color:#a8b6cc}
      .tv-pwa-install-actions{display:flex;align-items:center;gap:.6rem}
      .tv-pwa-install-action{border:0;border-radius:.65rem;padding:.55rem .8rem;background:linear-gradient(135deg,#67e8f9,#a78bfa);color:#07111f;font-weight:800;cursor:pointer}
      .tv-pwa-install-dismiss{border:0;padding:.45rem;background:transparent;color:#94a3b8;cursor:pointer}
      .tv-pwa-install-close{position:absolute;top:.55rem;right:.65rem;border:0;background:transparent;color:#94a3b8;font-size:1.2rem;line-height:1;cursor:pointer}
      
      
    `;
    document.head.appendChild(style);
  };

  const removeCard = () => {
    if (promptCard) promptCard.remove();
    promptCard = null;
    
  };

  const rememberDismissal = () => {
    try { localStorage.setItem(dismissedKey, String(Date.now())); } catch (_) { /* optional preference only */ }
  };

  const wasDismissedRecently = () => {
    try {
      const value = Number(localStorage.getItem(dismissedKey));
      return Number.isFinite(value) && Date.now() - value < 1000 * 60 * 60 * 24 * 30;
    } catch (_) { return false; }
  };

  const showCard = ({ ios = false } = {}) => {
    if (!usefulResultSeen || promptCard || isStandalone() || wasDismissedRecently()) return;
    addStyles();
    promptCard = document.createElement('aside');
    promptCard.className = 'tv-pwa-install-card';
    promptCard.setAttribute('aria-label', 'Install ToolVerse');
    promptCard.innerHTML = ios
      ? '<button class="tv-pwa-install-close" type="button" aria-label="Dismiss install instructions">×</button><strong>Install ToolVerse</strong><p>Open ToolVerse faster from your home screen. In Safari, tap Share → Add to Home Screen. If available, choose Open as Web App.</p><div class="tv-pwa-install-actions"><button class="tv-pwa-install-dismiss" type="button">Not now</button></div>'
      : '<button class="tv-pwa-install-close" type="button" aria-label="Dismiss install prompt">×</button><strong>Install ToolVerse</strong><p>Open ToolVerse faster from your home screen.</p><div class="tv-pwa-install-actions"><button class="tv-pwa-install-action" type="button">Install</button><button class="tv-pwa-install-dismiss" type="button">Not now</button></div>';
    const footer = document.querySelector('.tv-footer');
    if (footer) footer.before(promptCard); else document.body.appendChild(promptCard);
    promptCard.querySelector('.tv-pwa-install-close').addEventListener('click', () => { rememberDismissal(); removeCard(); });
    promptCard.querySelector('.tv-pwa-install-dismiss').addEventListener('click', () => { rememberDismissal(); removeCard(); });
    if (!ios) {
      promptCard.querySelector('.tv-pwa-install-action').addEventListener('click', async () => {
        if (!deferredPrompt) return;
        const prompt = deferredPrompt;
        deferredPrompt = null;
        removeCard();
        try { await prompt.prompt(); } catch (_) { /* browser controls prompt errors */ }
      });
    }
  };

  const registerServiceWorker = () => {
    if (!('serviceWorker' in navigator) || !window.isSecureContext) return;
    navigator.serviceWorker.register(swPath, { scope: basePath }).catch(() => {});
  };

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredPrompt = event;
    if (usefulResultSeen) showCard();
  });

  window.addEventListener('toolverse:useful-result', () => {
    usefulResultSeen = true;
    showCard({ ios: isIOS });
  }, { once: true });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    removeCard();
  });

  window.addEventListener('load', () => {
    registerServiceWorker();
    // Installation is offered only after a useful calculator result.
  }, { once: true });
})();
/* ToolVerse fintech centers: additive discovery links for the existing Tools menu. */
const runFintechCenterInjection = () => {
  const centers = [
    ['debt-consolidation-vs-settlement-calculator.html','Debt Center'],
    ['auto-loan-refinance-negative-equity-calculator.html','Auto Finance Center'],
    ['tax-withholding-refund-gap-calculator.html','Tax Center'],
    ['aca-net-premium-total-cost-calculator.html','Health Coverage Center'],
    ['credit-utilization-interest-simulator.html','Credit Center'],
    ['mortgage-refinance-break-even-calculator.html','Homeowner Center'],
    ['emergency-fund-income-shock-calculator.html','Emergency Fund']
  ];
  document.querySelectorAll('[data-tv-menu]').forEach(menu => {
    const summary = menu.querySelector('summary');
    const panel = menu.querySelector('.tv-menu-panel, .tv-mega');
    if (!summary || !panel || summary.textContent.trim() !== 'Tools' || panel.querySelector('[data-fintech-center]')) return;
    const mega = panel.classList.contains('tv-mega');
    const wrap = document.createElement(mega ? 'section' : 'div');
    wrap.dataset.fintechCenter = 'true';
    if (mega) wrap.className = 'tv-mega-group';
    wrap.innerHTML = mega
      ? '<span class="tv-mega-title">Financial Centers</span>' + centers.map(([href,label]) => `<a class="tv-mega-link" href="${href}">${label}<span>Compare the key trade-offs privately in your browser.</span></a>`).join('')
      : '<strong class="tv-menu-section-label">Financial Centers</strong>' + centers.map(([href,label]) => `<a href="${href}">${label}</a>`).join('');
    panel.appendChild(wrap);
  });
};
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', runFintechCenterInjection, { once: true });
else runFintechCenterInjection();
/* ToolVerse fintech footer discovery: additive links for existing page shells. */
const runFintechFooterInjection = () => {
  const centers = [
    ['debt-consolidation-vs-settlement-calculator.html','Debt Center'],
    ['auto-loan-refinance-negative-equity-calculator.html','Auto Finance Center'],
    ['tax-withholding-refund-gap-calculator.html','Tax Center'],
    ['aca-net-premium-total-cost-calculator.html','Health Coverage Center'],
    ['credit-utilization-interest-simulator.html','Credit Center'],
    ['mortgage-refinance-break-even-calculator.html','Homeowner Center'],
    ['emergency-fund-income-shock-calculator.html','Emergency Fund']
  ];
  document.querySelectorAll('.tv-footer-grid').forEach(grid => {
    if (grid.querySelector('[data-fintech-footer], a[href="debt-consolidation-vs-settlement-calculator.html"]')) return;
    const nav = document.createElement('nav');
    nav.className = 'tv-footer-column';
    nav.dataset.fintechFooter = 'true';
    nav.setAttribute('aria-label', 'Financial centers');
    nav.innerHTML = '<p class="tv-footer-heading" role="heading" aria-level="2">Financial Centers</p>' + centers.map(([href,label]) => `<a href="${href}">${label}</a>`).join('');
    grid.appendChild(nav);
  });
  window.tvEnhanceFinancialCenterFooters?.();
};
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', runFintechFooterInjection, { once: true });
else runFintechFooterInjection();
/* ToolVerse renting and moving discovery: additive links for the new financial-planning foundation. */
const runRentingMovingInjection = () => {
  const tools = [
    ['rent-affordability-calculator.html','Rent Affordability'],
    ['move-in-cost-calculator.html','Move-In Costs'],
    ['furnished-room-move-in-cost-calculator.html','Furnished Room Move-In Cost'],
    ['security-deposit-calculator.html','Security Deposit'],
    ['monthly-housing-budget-calculator.html','Monthly Housing Budget'],
    ['renting-and-moving-guide.html','Renting & Moving Guide']
  ];
  document.querySelectorAll('[data-tv-menu]').forEach(menu => {
    const summary = menu.querySelector('summary');
    const panel = menu.querySelector('.tv-menu-panel, .tv-mega');
    if (!summary || !panel || summary.textContent.trim() !== 'Tools' || panel.querySelector('[data-renting-moving]')) return;
    const mega = panel.classList.contains('tv-mega');
    const wrap = document.createElement(mega ? 'section' : 'div');
    wrap.dataset.rentingMoving = 'true';
    if (mega) wrap.className = 'tv-mega-group';
    wrap.innerHTML = mega
      ? '<span class="tv-mega-title">Renting &amp; Moving</span>' + tools.map(([href,label]) => `<a class="tv-mega-link" href="${href}">${label}<span>Plan the next housing decision privately in your browser.</span></a>`).join('')
      : '<strong class="tv-menu-section-label">Renting &amp; Moving</strong>' + tools.map(([href,label]) => `<a href="${href}">${label}</a>`).join('');
    panel.appendChild(wrap);
  });
  document.querySelectorAll('[data-mobile-accordion-group="tools"]').forEach(group => {
    if (group.querySelector('[data-renting-moving-mobile]')) return;
    const section = document.createElement('section');
    section.className = 'tv-mobile-category';
    section.dataset.rentingMovingMobile = 'true';
    section.innerHTML = '<button class="tv-mobile-category-toggle" type="button" data-mobile-accordion-toggle aria-expanded="false" aria-controls="tv-mobile-tools-renting-moving-panel"><span>Renting &amp; Moving</span><svg class="tv-mobile-category-chevron" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M7 6l6 4-6 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg></button><div class="tv-mobile-category-panel" id="tv-mobile-tools-renting-moving-panel" data-mobile-accordion-panel hidden>' + tools.map(([href,label]) => `<a href="${href}">${label}</a>`).join('') + '</div>';
    group.appendChild(section);
  });
  document.querySelectorAll('.tv-footer-grid').forEach(grid => {
    if (grid.querySelector('[data-renting-moving-footer]')) return;
    const nav = document.createElement('nav');
    nav.className = 'tv-footer-column tv-footer-accordion';
    nav.dataset.rentingMovingFooter = 'true';
    nav.setAttribute('aria-label', 'Renting and moving');
    const panelId = 'tv-footer-renting-moving-panel';
    nav.innerHTML = `<button type="button" class="tv-footer-accordion-toggle" data-footer-accordion-toggle aria-expanded="false" aria-controls="${panelId}"><span>Renting &amp; Moving</span><svg class="tv-footer-chevron" viewBox="0 0 20 20" aria-hidden="true"><path d="m5 7.5 5 5 5-5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"></path></svg></button><p class="tv-footer-heading" role="heading" aria-level="2">Renting &amp; Moving</p><div class="tv-footer-accordion-panel" id="${panelId}" data-footer-accordion-panel hidden>${tools.map(([href,label]) => `<a href="${href}">${label}</a>`).join('')}</div>`;
    grid.appendChild(nav);
  });
  window.tvEnhanceMobileAccordions?.();
  window.tvEnhanceFinancialCenterFooters?.();
};
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', runRentingMovingInjection, { once: true });
else runRentingMovingInjection();

/* ToolVerse ways to earn discovery: additive links for the new Earn section. */
const runWaysToEarnInjection = () => {
  const links = [
    ['/ToolVerse/earn/', 'Ways to Earn'],
    ['/ToolVerse/earn/guides/', 'Earning Guides'],
    ['/ToolVerse/earn/ideas/', 'Business Ideas'],
    ['/ToolVerse/earn/remote-jobs/', 'Remote Jobs'],
    ['/ToolVerse/earn/methodology.html', 'Methodology and Sources']
  ];
  document.querySelectorAll('[data-tv-menu]').forEach(menu => {
    const summary = menu.querySelector('summary');
    const panel = menu.querySelector('.tv-menu-panel, .tv-mega');
    if (!summary || !panel || summary.textContent.trim() !== 'Tools' || panel.querySelector('[data-ways-to-earn]')) return;
    const mega = panel.classList.contains('tv-mega');
    const wrap = document.createElement(mega ? 'section' : 'div');
    wrap.dataset.waysToEarn = 'true';
    if (mega) wrap.className = 'tv-mega-group';
    wrap.innerHTML = mega
      ? '<span class="tv-mega-title">Ways to Earn</span>' + links.map(([href,label]) => `<a class="tv-mega-link" href="${href}">${label}<span>Guides, ideas, remote jobs, and earning calculators.</span></a>`).join('')
      : '<strong class="tv-menu-section-label">Ways to Earn</strong>' + links.map(([href,label]) => `<a href="${href}">${label}</a>`).join('');
    panel.appendChild(wrap);
  });
  document.querySelectorAll('[data-mobile-accordion-group="tools"]').forEach(group => {
    if (group.querySelector('[data-ways-to-earn-mobile]')) return;
    const section = document.createElement('section');
    section.className = 'tv-mobile-category';
    section.dataset.waysToEarnMobile = 'true';
    section.innerHTML = '<button class="tv-mobile-category-toggle" type="button" data-mobile-accordion-toggle aria-expanded="false" aria-controls="tv-mobile-tools-ways-to-earn-panel"><span>Ways to Earn</span><svg class="tv-mobile-category-chevron" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M7 6l6 4-6 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg></button><div class="tv-mobile-category-panel" id="tv-mobile-tools-ways-to-earn-panel" data-mobile-accordion-panel hidden>' + links.map(([href,label]) => `<a href="${href}">${label}</a>`).join('') + '</div>';
    group.appendChild(section);
  });
  document.querySelectorAll('.tv-footer-grid').forEach(grid => {
    if (grid.querySelector('[data-ways-to-earn-footer]')) return;
    const nav = document.createElement('nav');
    nav.className = 'tv-footer-column tv-footer-accordion';
    nav.dataset.waysToEarnFooter = 'true';
    nav.setAttribute('aria-label', 'Ways to earn');
    const panelId = 'tv-footer-ways-to-earn-panel';
    nav.innerHTML = `<button type="button" class="tv-footer-accordion-toggle" data-footer-accordion-toggle aria-expanded="false" aria-controls="${panelId}"><span>Ways to Earn</span><svg class="tv-footer-chevron" viewBox="0 0 20 20" aria-hidden="true"><path d="m5 7.5 5 5 5-5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"></path></svg></button><p class="tv-footer-heading" role="heading" aria-level="2">Ways to Earn</p><div class="tv-footer-accordion-panel" id="${panelId}" data-footer-accordion-panel hidden>${links.map(([href,label]) => `<a href="${href}">${label}</a>`).join('')}</div>`;
    grid.appendChild(nav);
  });
  window.tvEnhanceMobileAccordions?.();
  window.tvEnhanceFinancialCenterFooters?.();
};
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', runWaysToEarnInjection, { once: true });
else runWaysToEarnInjection();

/* Optional one-shot Apify connectivity test; runs only when explicitly requested with ?apify-test=1. */
(() => {
  const params = new URLSearchParams(window.location.search);
  if (params.get('apify-test') !== '1') return;
  try {
    if (sessionStorage.getItem('tv-apify-test-ran') === '1') return;
    sessionStorage.setItem('tv-apify-test-ran', '1');
  } catch (_) { /* continue without the optional guard */ }
  const path = '/api/fetch-apify-data';
  const endpoint = window.location.hostname.endsWith('github.io') ? `https://toolverse-usa.vercel.app${path}` : path;
  fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}', credentials: 'omit' })
    .then((response) => response.json().then((body) => ({ ok: response.ok, body })))
    .then(({ ok, body }) => console.info('[ToolVerse] Apify connectivity test', { ok, ...body }))
    .catch(() => console.info('[ToolVerse] Apify connectivity test', { ok: false, code: 'request_failed' }));
})();

/* ToolVerse home-buying expansion: expose the three new calculators through the existing shell. */
(() => {
  const links = [
    ['home-buying-cash-to-close-calculator.html', 'Cash to Close'],
    ['debt-to-income-monthly-payment-capacity-calculator.html', 'Debt-to-Income & Payment Capacity'],
    ['paycheck-withholding-take-home-checkup.html', 'Paycheck Withholding Checkup']
  ];
  const addDesktopLinks = () => {
    document.querySelectorAll('.tv-mega-group').forEach(group => {
      const title = group.querySelector('.tv-mega-title');
      if (!title || title.textContent.trim() !== 'Home Buying') return;
      links.forEach(([href, label]) => {
        if (group.querySelector(`a[href="${href}"]`)) return;
        const a = document.createElement('a');
        a.className = 'tv-mega-link';
        a.href = href;
        a.innerHTML = `${label}<span>Plan this part of a U.S. money decision.</span>`;
        group.appendChild(a);
      });
    });
  };
  const addMobileLinks = () => {
    document.querySelectorAll('.tv-mobile-category').forEach(category => {
      const toggle = category.querySelector('.tv-mobile-category-toggle');
      const panel = category.querySelector('.tv-mobile-category-panel');
      if (!toggle || !panel || toggle.textContent.trim() !== 'Home Buying') return;
      links.forEach(([href, label]) => {
        if (panel.querySelector(`a[href="${href}"]`)) return;
        const a = document.createElement('a');
        a.href = href;
        a.textContent = label;
        panel.appendChild(a);
      });
    });
  };
  const run = () => { addDesktopLinks(); addMobileLinks(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true });
  else run();
  window.addEventListener('load', run, { once: true });
  window.setTimeout(run, 0);
  /* Homes for Sale listings page: expose it in the Home Buying menu group. */
  const homesForSaleHref = '/ToolVerse/homes-for-sale/';
  const addHomesForSaleDesktop = () => {
    document.querySelectorAll('.tv-mega-group').forEach(group => {
      const title = group.querySelector('.tv-mega-title');
      if (!title || title.textContent.trim() !== 'Home Buying') return;
      if (group.querySelector(`a[href="${homesForSaleHref}"]`)) return;
      const a = document.createElement('a');
      a.className = 'tv-mega-link';
      a.href = homesForSaleHref;
      a.innerHTML = `Homes for Sale<span>Browse Augusta area homes with a monthly payment estimate beside each one.</span>`;
      group.appendChild(a);
    });
  };
  const addHomesForSaleMobile = () => {
    document.querySelectorAll('.tv-mobile-category').forEach(category => {
      const toggle = category.querySelector('.tv-mobile-category-toggle');
      const panel = category.querySelector('.tv-mobile-category-panel');
      if (!toggle || !panel || toggle.textContent.trim() !== 'Home Buying') return;
      if (panel.querySelector(`a[href="${homesForSaleHref}"]`)) return;
      const a = document.createElement('a');
      a.href = homesForSaleHref;
      a.textContent = 'Homes for Sale';
      panel.appendChild(a);
    });
  };
  const runHomesForSale = () => { addHomesForSaleDesktop(); addHomesForSaleMobile(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', runHomesForSale, { once: true });
  else runHomesForSale();
  window.addEventListener('load', runHomesForSale, { once: true });
  window.setTimeout(runHomesForSale, 0);
  const insuranceServicesMarkup = `<section class="tv-mega-group" data-tv-insurance-services><span class="tv-mega-title">Insurance & Home Services</span><a class="tv-mega-link" href="car-insurance-cost-estimator.html">Car Insurance Planning<span>Estimate a broad range; compare real rates separately.</span></a><a class="tv-mega-link" href="renters-insurance-coverage-calculator.html">Renters Insurance Coverage<span>Organize belongings, liability, and deductible questions.</span></a><a class="tv-mega-link" href="home-insurance-estimate-calculator.html">Home Insurance Estimate<span>Build a broad homeowners planning range.</span></a><a class="tv-mega-link" href="electricity-cost-calculator.html">Electricity Cost<span>Estimate kWh and monthly electricity cost.</span></a><a class="tv-mega-link" href="internet-plan-cost-comparison-guide.html">Internet Plan Guide<span>Compare speed, fees, caps, and contract terms.</span></a></section>`;
  const injectInsuranceServices = () => {
    document.querySelectorAll('.tv-desktop-nav [data-tv-menu="tools"] .tv-mega-grid').forEach((grid) => {
      if (!grid.querySelector('[data-tv-insurance-services]')) {
        const category = grid.querySelector('.tv-mega-group:last-of-type');
        if (category) category.insertAdjacentHTML('afterend', insuranceServicesMarkup);
        else grid.insertAdjacentHTML('beforeend', insuranceServicesMarkup);
      }
    });
    const group = document.querySelector('.tv-mobile-panel .tv-mobile-section .tv-mobile-categories');
    if (group) {
      if (!group.querySelector('[data-tv-insurance-services]')) {
        group.insertAdjacentHTML('beforeend', `<section class="tv-mobile-category" data-tv-insurance-services><button class="tv-mobile-category-toggle" type="button" data-mobile-accordion-toggle aria-expanded="false" aria-controls="tv-mobile-insurance-services-panel"><span>Insurance &amp; Home Services</span><svg class="tv-mobile-category-chevron" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M7 6l6 4-6 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg></button><div class="tv-mobile-category-panel" id="tv-mobile-insurance-services-panel" data-mobile-accordion-panel hidden><a href="car-insurance-cost-estimator.html">Car Insurance Planning</a><a href="renters-insurance-coverage-calculator.html">Renters Insurance Coverage</a><a href="home-insurance-estimate-calculator.html">Home Insurance Estimate</a><a href="electricity-cost-calculator.html">Electricity Cost</a><a href="internet-plan-cost-comparison-guide.html">Internet Plan Guide</a></div></section>`);
      }
    }
    document.querySelectorAll('.tv-footer-grid').forEach((grid) => {
      if (!grid.querySelector('[data-tv-insurance-footer]')) {
        const panelId = 'tv-footer-insurance-services-panel';
        grid.insertAdjacentHTML('beforeend', `<nav class="tv-footer-column tv-footer-accordion" data-tv-insurance-footer aria-label="Insurance and home services"><button type="button" class="tv-footer-accordion-toggle" data-footer-accordion-toggle aria-expanded="false" aria-controls="${panelId}"><span>Insurance &amp; Home Services</span><svg class="tv-footer-chevron" viewBox="0 0 20 20" aria-hidden="true"><path d="m5 7.5 5 5 5-5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"></path></svg></button><p class="tv-footer-heading" role="heading" aria-level="2">Insurance &amp; Home Services</p><div class="tv-footer-accordion-panel" id="${panelId}" data-footer-accordion-panel hidden><a href="car-insurance-cost-estimator.html">Car Insurance Planning</a><a href="renters-insurance-coverage-calculator.html">Renters Insurance Coverage</a><a href="home-insurance-estimate-calculator.html">Home Insurance Estimate</a><a href="electricity-cost-calculator.html">Electricity Cost</a><a href="internet-plan-cost-comparison-guide.html">Internet Plan Guide</a></div></nav>`);
      }
    });
  };
  injectInsuranceServices();
  window.tvEnhanceMobileAccordions?.();
  window.tvEnhanceFinancialCenterFooters?.();

})();
