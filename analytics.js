/* Optional Google Analytics for PixelForge's live headquarters only. */
(() => {
  'use strict';
  if(location.protocol!=='https:' || location.hostname!=='pixelforgestudio.space') return;
  const ID='G-DPWJJVHP1S', KEY='pixelforge-ga-consent-v1', DISABLE='ga-disable-'+ID;
  const paths = new Set(["/blog/fix-file-upload-errors","/blog/combine-pdfs-for-application","/","/blog/","/privacy/","/blog/compress-photo-for-online-application","/blog/pdf-compression-preserve-text","/blog/reduce-video-file-size-browser","/blog/airbnb-welcome-book-template","/blog/free-resume-builder-templates","/blog/sale-poster-maker-free"]);
  const url = location.origin + location.pathname.replace(/index\.html$/,'').replace(/\.html$/,'');
  if (!paths.has(new URL(url).pathname)) return;
  const read=()=>{try{return localStorage.getItem(KEY)}catch{return null}};
  let choice=read(), started=false;
  window[DISABLE]=choice!=='allow';
  const style=document.createElement('style');
  style.textContent='.pf-ga[hidden]{display:none!important}.pf-ga{box-sizing:border-box;border:1px solid #e6e3df;background:#fff;color:#191920;padding:14px 16px;line-height:1.5;font:inherit}.pf-ga-inner{max-width:1080px;margin:auto;display:flex;gap:16px;align-items:center;flex-wrap:wrap;justify-content:space-between}.pf-ga h2{font-size:1rem;margin:0 0 4px}.pf-ga p{font-size:.9rem;margin:0}.pf-ga a{color:#a5370c;text-decoration:underline}.pf-ga button,.pf-ga-settings{font:inherit;font-size:.9rem;font-weight:650;color:#191920;background:#fff;border:1px solid #bcb8b2;padding:9px 14px;min-height:44px;border-radius:9px;cursor:pointer}.pf-ga button:focus-visible,.pf-ga-settings:focus-visible{outline:3px solid #214bcc;outline-offset:2px}.pf-ga-actions{display:flex;gap:8px;flex-wrap:wrap}.pf-ga-settings{display:inline-block;margin:8px;color:#191920}';
  document.head.append(style);
  const panel=document.createElement('section');
  panel.className='pf-ga';panel.hidden=true;panel.setAttribute('aria-labelledby','pf-ga-title');
  panel.innerHTML='<div class="pf-ga-inner"><div><h2 id="pf-ga-title" tabindex="-1">Optional Google Analytics</h2><p>Allow visit and referral statistics? You can decline without affecting any content. <a href="/privacy/">Privacy details</a>.</p></div><div class="pf-ga-actions"><button type="button" data-choice="allow">Allow analytics</button><button type="button" data-choice="decline">Decline analytics</button></div></div>';
  const main=document.querySelector('main');if(main)main.before(panel);else document.body.prepend(panel);
  const settings=document.createElement('button');settings.type='button';settings.className='pf-ga-settings';settings.textContent='Analytics settings';
  (document.querySelector('footer')||document.body).append(settings);
  function ref(){try{const u=new URL(document.referrer);return /^https?:$/.test(u.protocol)?u.origin+'/':''}catch{return ''}}
  function start(){if(started||choice!=='allow'||navigator.onLine===false)return;started=true;window[DISABLE]=false;window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};const g=window.gtag;g('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});g('js',new Date());g('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false,send_page_view:false,page_location:url,page_referrer:ref(),page_title:document.title,cookie_prefix:'pixelforge',cookie_domain:location.hostname,cookie_path:'/'});g('event','page_view',{page_location:url,page_referrer:ref(),page_title:document.title});const s=document.createElement('script');s.async=true;s.referrerPolicy='no-referrer';s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.append(s);}
  function stop(){window[DISABLE]=true;if(started&&window.gtag)window.gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});for(const item of document.cookie.split(';')){const name=item.trim().split('=')[0];if(name.startsWith('pixelforge_')){document.cookie=name+'=; Max-Age=0; Path=/; Secure; SameSite=Lax';document.cookie=name+'=; Max-Age=0; Path=/; Domain='+location.hostname+'; Secure; SameSite=Lax'}}}
  function choose(v){choice=v;try{localStorage.setItem(KEY,v)}catch{}panel.hidden=true;if(v==='allow'){if(started)location.reload();else start()}else stop();}
  panel.querySelectorAll('button').forEach(b=>b.onclick=()=>choose(b.dataset.choice));
  settings.onclick=()=>{panel.hidden=false;panel.querySelector('h2').focus();panel.scrollIntoView({block:'start'})};
  window.addEventListener('online',start);window.addEventListener('storage',e=>{if(e.key!==KEY)return;choice=e.newValue;if(choice==='allow'){if(started)location.reload();else start()}else stop();panel.hidden=choice==='allow'||choice==='decline'});
  if(choice==='allow')start();else if(choice!=='decline')panel.hidden=false;
})();
