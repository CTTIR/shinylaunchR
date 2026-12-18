/*
 * Copyright 2026 Raban Heller
 * SPDX-License-Identifier: Apache-2.0
 *
 */
(() => {
  function prepare() {
    if (document.querySelector('.cttir-mode-button')) return;
    const quarto = document.querySelector('.quarto-color-scheme-toggle');
    const original = quarto || document.querySelector('#mode-switch,#dark-mode-toggle,#lightswitch');
    if (!original) return;
    const os = window.matchMedia('(prefers-color-scheme: dark)');
    const label = {light:'Light', dark:'Dark', auto:'Auto'};
    const glyphs = {
      light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
      dark:'<path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z"/>',
      auto:'<circle cx="12" cy="12" r="9"/><path fill="currentColor" d="M12 3a9 9 0 0 0 0 18Z"/>'
    };
    const icon = key => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+glyphs[key]+'</svg>';
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'cttir-mode-button';
    toggle.id = 'dropdown-lightswitch';
    toggle.setAttribute('aria-expanded','false');
    toggle.setAttribute('aria-controls','cttir-mode-panel');
    const panel = document.createElement('div');
    panel.className = panel.id = 'cttir-mode-panel';
    panel.hidden = true;
    panel.setAttribute('role','group');
    panel.setAttribute('aria-label','Colour mode');
    const fixed = !original.closest('.navbar') && original.id !== 'lightswitch';
    if (fixed) {
      toggle.classList.add('cttir-mode-float');
      document.body.append(toggle);
    } else original.before(toggle);
    original.hidden = true;
    document.body.append(panel);
    document.documentElement.classList.add('cttir-mode-ready');
    let mode = 'auto';
    try {
      const value = localStorage.getItem('theme');
      if (Object.hasOwn(label,value)) mode = value;
    } catch (_) {}
    function apply() {
      const scheme = mode === 'auto' ? (os.matches ? 'dark' : 'light') : mode;
      if (quarto) {
        const dark = document.body.classList.contains('quarto-dark');
        if ((scheme === 'dark') !== dark && window.quartoToggleColorScheme) {
          try { window.quartoToggleColorScheme(); } catch (_) {}
        }
      } else if (original.id === 'dark-mode-toggle') {
        document.body.classList.remove('colorscheme-auto','colorscheme-dark','colorscheme-light');
        document.body.classList.add('colorscheme-'+scheme);
      } else document.documentElement.dataset.theme = scheme;
      toggle.title = 'Colour mode, '+label[mode];
      toggle.setAttribute('aria-label',toggle.title);
      toggle.innerHTML = icon(mode);
      panel.dataset.scheme = toggle.dataset.scheme = scheme;
      for (const option of panel.children) {
        const on = option.dataset.bsThemeValue === mode;
        option.setAttribute('aria-pressed',String(on));
        option.classList.toggle('active',on);
      }
    }
    function close(focus) {
      panel.hidden = true;
      toggle.setAttribute('aria-expanded','false');
      if (focus) toggle.focus({preventScroll:true});
    }
    for (const key of Object.keys(label)) {
      const item = document.createElement('button');
      item.type = 'button';
      item.dataset.bsThemeValue = key;
      item.innerHTML = icon(key)+label[key];
      item.onclick = () => {
        mode = key;
        try { localStorage.setItem('theme',key); } catch (_) {}
        close(true);
        apply();
      };
      panel.append(item);
    }
    function place() {
      if (panel.hidden) return;
      const r = toggle.getBoundingClientRect();
      panel.style.left = Math.max(6,Math.min(innerWidth-panel.offsetWidth-6,r.right-panel.offsetWidth))+'px';
      panel.style.top = Math.max(6,r.bottom+panel.offsetHeight+12 > innerHeight ?
        r.top-panel.offsetHeight-4 : r.bottom+4)+'px';
    }
    toggle.onclick = e => {
      e.stopPropagation();
      if (!panel.hidden) return close(true);
      panel.hidden = false;
      toggle.setAttribute('aria-expanded','true');
      place();
      panel.querySelector('.active').focus({preventScroll:true});
    };
    panel.onkeydown = e => {
      if (e.key === 'Escape') { e.preventDefault(); close(true); }
      if (e.key === 'Tab') close(true);
      if (['ArrowDown','ArrowUp'].includes(e.key)) {
        e.preventDefault();
        const i = Array.from(panel.children).indexOf(document.activeElement);
        panel.children[(i+(e.key==='ArrowDown'?1:2))%3].focus();
      }
    };
    document.addEventListener('pointerdown', e => {
      if (!panel.hidden && !panel.contains(e.target) && !toggle.contains(e.target)) close(false);
    });
    window.addEventListener('resize',place);
    document.addEventListener('scroll',place,true);
    os.addEventListener('change',()=> { if(mode==='auto') apply(); });
    apply();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',prepare);
  else prepare();
})();
