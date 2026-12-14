/* Inscription à la lettre hebdomadaire du Simulateur de dette publique (Brevo).
   À configurer : brevoFormUrl = l'adresse d'envoi du formulaire Brevo
   (Brevo > Contacts > Formulaires > votre formulaire > Partager > HTML : attribut action="https://….sibforms.com/serve/…"). */
(function(){
  const CONFIG={
    brevoFormUrl:"",                       // ex. "https://abcd1234.sibforms.com/serve/MUIFA…"
    privacyUrl:"confidentialite.html",     // page de confidentialité, à côté de index.html
    siteUrl:""                             // adresse du site public (sert au lien depuis la version claude.ai)
  };
  const inFrame=(()=>{try{return window.self!==window.top}catch(e){return true}})();
  const css=`
  .nl{background:var(--accent,#1f5fae);color:#fff;border-radius:12px;padding:16px 20px;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:18px 28px;align-items:center}
  @media(max-width:760px){.nl{grid-template-columns:1fr}}
  .nl h2{font-family:var(--f-display,Georgia,serif);font-size:clamp(19px,2.4vw,22px);line-height:1.2;margin:0 0 4px;color:#fff;text-transform:none;letter-spacing:0;font-weight:700}
  .nl p{margin:0;font-size:15px;line-height:1.5;color:rgba(255,255,255,.92)}
  .nl ul{margin:8px 0 0;padding-left:18px;font-size:14px;line-height:1.5;color:rgba(255,255,255,.92)}
  .nl form{display:flex;flex-direction:column;gap:10px}
  .nl .row{display:flex;gap:8px;flex-wrap:wrap}
  .nl input[type=email]{flex:1 1 220px;font:inherit;font-size:16px;padding:11px 12px;border-radius:8px;border:0;min-height:44px;color:#14213a;background:#fff}
  .nl button{font:inherit;font-size:15px;font-weight:600;padding:11px 18px;border-radius:8px;border:2px solid #fff;background:#14213a;color:#fff;cursor:pointer;min-height:44px}
  .nl button:hover{background:#0b1426}
  .nl button:disabled{opacity:.6;cursor:default}
  .nl label.ck{display:grid;grid-template-columns:22px minmax(0,1fr);gap:8px;font-size:13px;line-height:1.45;color:rgba(255,255,255,.92);align-items:start}
  .nl label.ck input{width:18px;height:18px;margin:1px 0 0}
  .nl a{color:#fff;text-decoration:underline}
  .nl .msg{font-size:14px;font-weight:600;min-height:1.2em}
  .nl .hp{position:absolute;left:-5000px;width:1px;height:1px;overflow:hidden}
  .nl input:focus-visible,.nl button:focus-visible{outline:3px solid #ffd166;outline-offset:2px}`;
  const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
  const sec=document.createElement("section");sec.className="nl";sec.id="newsletter";sec.setAttribute("aria-labelledby","nl-title");
  const intro=`<div><h2 id="nl-title">Recevoir la lettre hebdomadaire</h2>
    <p>Chaque vendredi, l'essentiel en cinq minutes : budgets et chiffres officiels, programmes 2027, nouveautés du simulateur. Gratuit, sans publicité, désinscription en un clic.</p></div>`;
  let side;
  if(inFrame){
    side=`<div><p>L'inscription se fait sur le site public du simulateur${CONFIG.siteUrl?` : <a href="${CONFIG.siteUrl}#newsletter" target="_blank" rel="noopener">s'inscrire sur le site</a>`:"."}</p></div>`;
  }else{
    side=`<form id="nl-form" method="POST" action="${CONFIG.brevoFormUrl||"#"}" target="nl-sink" novalidate>
      <div class="row"><label for="nl-email" style="position:absolute;left:-5000px">Adresse e-mail</label>
        <input type="email" id="nl-email" name="EMAIL" autocomplete="email" placeholder="votre adresse e-mail" required>
        <button type="submit" id="nl-btn">S'inscrire</button></div>
      <label class="ck"><input type="checkbox" id="nl-ok" name="OPT_IN" value="1" required><span>J'accepte de recevoir la lettre hebdomadaire du Simulateur de dette publique. J'ai lu la <a href="${CONFIG.privacyUrl}" target="_blank" rel="noopener">politique de confidentialité</a> : mon adresse sert uniquement à cet envoi, et je peux me désinscrire à tout moment.</span></label>
      <div class="hp" aria-hidden="true"><input type="text" name="email_address_check" value="" tabindex="-1" autocomplete="off"></div>
      <input type="hidden" name="locale" value="fr">
      <div class="msg" id="nl-msg" role="status" aria-live="polite"></div>
    </form><iframe name="nl-sink" title="Envoi du formulaire" style="display:none"></iframe>`;
  }
  sec.innerHTML=intro+side;
  const wrap=document.querySelector(".wrap");
  const hd=wrap&&wrap.querySelector(":scope > header");
  if(hd)hd.insertAdjacentElement("afterend",sec);else if(wrap)wrap.prepend(sec);else document.body.prepend(sec);
  if(inFrame)return;
  const f=document.getElementById("nl-form"),em=document.getElementById("nl-email"),ok=document.getElementById("nl-ok"),msg=document.getElementById("nl-msg"),btn=document.getElementById("nl-btn"),sink=document.querySelector('iframe[name="nl-sink"]');
  let sent=false;
  f.addEventListener("submit",e=>{
    const v=em.value.trim();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){e.preventDefault();msg.textContent="Indiquez une adresse e-mail valide.";em.focus();return}
    if(!ok.checked){e.preventDefault();msg.textContent="Cochez la case pour accepter de recevoir la lettre.";ok.focus();return}
    if(!CONFIG.brevoFormUrl){e.preventDefault();msg.textContent="Les inscriptions ouvrent très bientôt. Merci de votre intérêt !";return}
    sent=true;btn.disabled=true;msg.textContent="Envoi en cours…";
  });
  sink.addEventListener("load",()=>{if(!sent)return;sent=false;btn.disabled=false;f.reset();
    msg.textContent="Presque fini : ouvrez l'e-mail que vous venez de recevoir et cliquez sur le lien de confirmation. Pensez à regarder dans les indésirables."});
})();
