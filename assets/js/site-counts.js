(() => {
  const page = document.querySelector('script[data-pm-page]')?.dataset.pmPage;
  if (!page || location.origin !== 'https://pm-pruefungstrainer.de' ||
      navigator.doNotTrack === '1' || navigator.globalPrivacyControl || navigator.webdriver) return;
  let source = 'direct';
  try {
    const host = document.referrer && new URL(document.referrer).hostname;
    if (new URLSearchParams(location.search).get('utm_source') === 'youtube' ||
        /(^|\.)(youtube\.com|youtu\.be)$/.test(host)) source = 'youtube';
    else if (/(^|\.)google\.(com|de|at|ch)$/.test(host)) source = 'google';
    else if (host === location.hostname) source = 'internal';
    else if (host) source = 'other';
  } catch {}
  function count(action) {
    try {
      fetch('https://pm001-webstatistik.georg-foerster1.workers.dev/v1/'+page+'/'+action+'/'+source,
        {method:'POST',credentials:'omit',referrerPolicy:'no-referrer',keepalive:true}).catch(()=>{});
    } catch {}
  }
  function visit(){
    if (document.visibilityState !== 'visible') return;
    document.removeEventListener('visibilitychange',visit);
    count('view');
  }
  document.addEventListener('visibilitychange',visit);
  visit();
  function link(e) {
    if (!e.isTrusted || (e.type==='auxclick' && e.button!==1)) return;
    const el=e.target.closest('a,button');
    if (!el || el.disabled) return;
    if (el.matches('[data-paddle-product="learning-summary"]')) count('buy_summary');
    else if (el.matches('#webapp-buy')) count('buy_web');
    else if (el.matches('[data-webapp-price][data-bundle="true"]')) count('buy_web_pdf');
    else if (el.matches('#bundle-start-button')) count('buy_android_pdf');
    else if (el.matches('#google-order-check-button')) count('android_check');
    else if (el.matches('.ki-video-start')) count('video');
    else if (el.hostname==='play.google.com') count('play');
    else if (el.hash==='#komplettpaket') count('packages');
    else if (el.pathname?.endsWith('/ipma-level-d-lernzusammenfassung-leseprobe.pdf')) count('sample');
    else if (el.pathname?.endsWith('/ipma-level-d-pruefungsfragen-kostenlos.pdf')) count('free');
  }
  document.addEventListener('click',link,true);
  document.addEventListener('auxclick',link,true);
  window.pmCheckoutCount = (name,price) => {
    if (!price || !['checkout.loaded','checkout.completed'].includes(name)) return;
    const ids=window.PRODUCT_PRICE_IDS || {};
    const product = price===ids['learning-summary'] ? 'summary' : price===ids.bundle ? 'android_pdf' :
      price===document.querySelector('#webapp-buy')?.dataset.priceId ? 'web' :
      price===document.querySelector('[data-webapp-price][data-bundle="true"]')?.dataset.priceId ? 'web_pdf' : null;
    if (product) count(name.split('.')[1]+'_'+product);
  };
})();
