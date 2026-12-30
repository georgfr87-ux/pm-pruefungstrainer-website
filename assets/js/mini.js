(() => {
  if(location.pathname==='/index.html' && location.hostname==='pm-pruefungstrainer.de'){
    history.replaceState(history.state,'','/'+location.search+location.hash);
  }
  const form=document.querySelector('#mini-test');
  const cards=[...form.querySelectorAll('fieldset')];
  const meter=form.querySelector('.pm-meter'), result=form.querySelector('[data-result]');
  const back=form.querySelector('[data-prev]'), next=form.querySelector('[type=submit]');
  let i=0;
  function show(focus=true){
    form.hidden=false;
    result.hidden=true;
    meter.hidden=next.parentElement.hidden=false;
    cards.forEach((card,j)=>{
      card.hidden=card.disabled=i!==j;
      card.querySelector('p').hidden=true;
    });
    back.disabled=i===0;
    next.textContent=i===cards.length-1?'Prüfung abgeben':'Weiter';
    meter.firstElementChild.textContent='Frage '+(i+1)+' von '+cards.length;
    meter.lastElementChild.value=i+1;
    const legend=cards[i].querySelector('legend');
    legend.tabIndex=-1;
    if(focus) legend.focus();
  }
  back.onclick=()=>{if(i>0){i--;show()}};
  form.onreset=()=>{i=0;show()};
  form.onsubmit=event=>{
    event.preventDefault();
    if(i<cards.length-1){i++;show();return}
    let score=0;
    cards.forEach(card=>{
      const correct=card.querySelector('input:checked').value===card.dataset.key;
      if(correct) score++;
      card.hidden=false;
      card.disabled=true;
      const note=card.querySelector('p');
      note.hidden=false;
      note.firstElementChild.textContent=correct?'Richtig.':'Richtig wäre: '+card.querySelectorAll('span')[Number(card.dataset.key)].textContent+'.';
    });
    meter.hidden=next.parentElement.hidden=true;
    result.hidden=false;
    result.firstElementChild.textContent=score+' von '+cards.length+' richtig';
    result.firstElementChild.focus();
  };
  form.prepend(result);
  show(false);
})();
