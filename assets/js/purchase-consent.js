window.requestWebPurchaseConsent=function(){return new Promise(resolve=>{
 const dialog=document.createElement('dialog');dialog.className='purchase-dialog pm-order';dialog.setAttribute('aria-labelledby','order-title');
 dialog.innerHTML=`<form method="dialog"><h2 id="order-title">Web-App + Lern-PDF · 19,99 €</h2><p>Einmalig inkl. MwSt. (DE) · Kein Abo<br>Anmeldelink und PDF-Download erhältst du per E-Mail.</p><label class="purchase-check"><input type="checkbox" name="web" required><span>Ich möchte sofortigen Zugang zur Web-App und zum PDF und bestätige, dass mein Widerrufsrecht für das PDF mit Beginn der Bereitstellung erlischt.</span></label><p class="fine">Dein Widerrufsrecht für die Web-App erlischt dadurch nicht automatisch. Mängelrechte bleiben bestehen.<br> <a href="/rueckerstattung.html" target="_blank" rel="noopener">Rückerstattung und Widerruf</a> · <a href="/agb.html" target="_blank" rel="noopener">AGB</a> · <a href="/datenschutz.html" target="_blank" rel="noopener">Datenschutz</a></p><p>Erst bei Paddle schließt du den Kauf ab.</p><div class="actions"><button class="button secondary" type="button" data-cancel>Zurück</button><button class="button primary" type="submit">Weiter zu Paddle</button></div></form>`;
 document.body.append(dialog);let finished=false;
 const finish=value=>{if(finished)return;finished=true;window.pmDialogCount?.(value?'continue_web':'cancel_web');dialog.close();dialog.remove();resolve(value);};
 dialog.querySelector('[data-cancel]').addEventListener('click',()=>finish(null));
 dialog.addEventListener('cancel',event=>{event.preventDefault();finish(null);});
 dialog.querySelector('form').addEventListener('submit',event=>{event.preventDefault();if(!event.target.reportValidity())return;finish({pm_consent_version:'2026-12-30',pm_web_early_request:true,pm_pdf_early_consent:true,pm_pdf_withdrawal_ack:true});});
 dialog.showModal();window.pmDialogCount?.('dialog_web');
});};
