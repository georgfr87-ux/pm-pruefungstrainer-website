(() => {
  const page = document.querySelector('script[data-pm-page]')?.dataset.pmPage;
  if (!page || location.origin !== 'https://pm-pruefungstrainer.de' ||
      navigator.doNotTrack === '1' || navigator.globalPrivacyControl || navigator.webdriver) return;
  let source = 'direct';
  try {
    const host = document.referrer && new URL(document.referrer).hostname;
    const params = new URLSearchParams(location.search);
    const medium = params.get('utm_medium');
    const video = params.get('utm_content');
    const youtube = params.get('utm_source') === 'youtube';
    const known = ['android','web','free','pdf','e01','e02','s01','s02','e03','s03a','s03b'].includes(video);
    if (youtube && known && medium === 'pinned_comment') {
      source = 'youtube_pin_' + video;
    } else if (youtube && known && medium === 'description') {
      source = 'youtube_desc_' + video;
    } else if (youtube && medium === 'video' && params.get('utm_campaign') === 'ipma_pdf' &&
               (video === 'android' || video === 'web')) {
      source = 'youtube_desc_' + video;
    } else if (youtube && medium === 'organic_video' && video === 'PP33g101NwM_description' &&
               params.get('utm_campaign') === 'ipma_level_d_lernzusammenfassung') {
      source = 'youtube_desc_pdf';
    } else if (youtube || /(^|\.)(youtube\.com|youtu\.be)$/.test(host)) source = 'youtube';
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
  if(page==='web') window.pmDialogCount=action=>{
    if(['dialog_web','cancel_web','continue_web'].includes(action)) count(action);
  };
  function visit(){
    if (document.visibilityState !== 'visible') return;
    document.removeEventListener('visibilitychange',visit);
    if (document.querySelector('script[data-pm-page]').dataset.pmPdfRedirect !== undefined) {
      if (source === 'youtube_desc_free') count('pdf_redirect');
    } else count('view');
  }
  document.addEventListener('visibilitychange',visit);
  visit();
  function link(e) {
    if (!e.isTrusted || (e.type==='auxclick' && e.button!==1)) return;
    const el=e.target.closest('a,button');
    if (!el || el.disabled) return;
    if (el.matches('[data-paddle-product="learning-summary"]')) count('buy_summary');
    else if (el.matches('#webapp-buy')) count('buy_web');
    else if (el.matches('.ki-video-start')) count('video');
    else if (el.hostname==='play.google.com') count('play');
    else if (el.pathname?.endsWith('/ipma-level-d-lernzusammenfassung-leseprobe.pdf')) count('sample');
    else if (el.pathname?.endsWith('/ipma-level-d-pruefungsfragen-kostenlos.pdf')) count('free');
  }
  document.addEventListener('click',link,true);
  document.addEventListener('auxclick',link,true);
  window.pmCheckoutCount = (name,price) => {
    if (!price || !['checkout.loaded','checkout.completed'].includes(name)) return;
    const ids=window.PRODUCT_PRICE_IDS || {};
    const product = price===ids['learning-summary'] ? 'summary' :
      price===document.querySelector('#webapp-buy')?.dataset.priceId ? 'web' : null;
    if (product) count(name.split('.')[1]+'_'+product);
  };
})();
