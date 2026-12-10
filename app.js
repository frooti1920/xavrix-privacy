(function(){
  const STORE_KEY = 'xavrix_docs_lang';
  const langBtns = document.querySelectorAll('.lang-btn');
  const saved = (() => { try { return localStorage.getItem(STORE_KEY); } catch(e){ return null; } })();

  function applyLang(l){
    document.documentElement.lang = l;
    langBtns.forEach(b => b.classList.toggle('active', b.dataset.lang === l));
    document.querySelectorAll('[data-en]').forEach(el => {
      const v = l === 'tr' ? el.dataset.tr : el.dataset.en;
      if (v !== undefined) el.textContent = v;
    });
    document.querySelectorAll('.lang-en').forEach(el => el.hidden = (l === 'tr'));
    document.querySelectorAll('.lang-tr').forEach(el => el.hidden = (l === 'en'));
    try { localStorage.setItem(STORE_KEY, l); } catch(e){}
  }

  langBtns.forEach(b => b.addEventListener('click', () => applyLang(b.dataset.lang)));
  applyLang(saved === 'tr' ? 'tr' : 'en');

  // TOC scroll-spy
  const navItems = [...document.querySelectorAll('.nav-item')];
  const sections = [...document.querySelectorAll('.policy-section')];
  if (sections.length && 'IntersectionObserver' in window){
    const byId = new Map(navItems.map(a => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const link = byId.get(entry.target.id);
        if (!link) return;
        if (entry.isIntersecting) {
          navItems.forEach(a => a.classList.remove('active'));
          link.classList.add('active');
        }
      });
    }, { rootMargin: '-20% 0px -70% 0px', threshold: 0 });
    sections.forEach(s => io.observe(s));
  }

  navItems.forEach(a => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', '#' + id);
    }
  }));
})();
