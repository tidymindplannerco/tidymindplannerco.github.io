/* TidyMind app helper: offline support, install prompt, persistent storage.
   Shared by every app in this site. Each app folder has its own sw.js + manifest. */
(function(){
  if(location.hash.startsWith('#demo'))return;
  var standalone=window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  var ua=navigator.userAgent;
  var isIOS=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  var isAndroid=/Android/.test(ua);

  // 1. Offline cache
  if('serviceWorker' in navigator&&location.protocol==='https:'){
    navigator.serviceWorker.register('sw.js').catch(function(){});
  }
  // 2. Ask the browser not to clear this app's data
  try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();}catch(e){}

  // 3. Install hint (phones/tablets only, until dismissed or installed)
  var KEY='tidymind_install_hint_'+location.pathname;
  try{if(standalone||localStorage.getItem(KEY))return;}catch(e){return;}
  if(!isIOS&&!isAndroid)return;

  var deferred=null;
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e;var b=document.getElementById('tmInstallBtn');if(b)b.style.display='inline-block';});

  function show(){
    var host=document.querySelector('main')||document.querySelector('.app')||document.body;
    var before=host.querySelector(':scope > section')||host.firstChild;
    var d=document.createElement('div');
    d.className='card noprint';
    d.style.cssText='margin:0 0 12px;border:1.5px solid var(--brand,#2f6f62);background:var(--brand2,#eef5f3);font-size:14px;line-height:1.45';
    var steps=isIOS
      ?'<b>Install the app (30 seconds):</b><br>1. Tap the <b>Share</b> button <span style="font-size:16px">⎋</span> in Safari<br>2. Choose <b>Add to Home Screen</b><br>3. Open it from the new icon and log from there.<br><span style="color:var(--muted,#667)">On iPhone/iPad the home-screen app keeps its own data, so start logging from the icon.</span>'
      :'<b>Install the app:</b> tap <b>Install</b> below, or open the browser menu <b>⋮</b> → <b>Add to Home screen</b>. Then open it from the new icon.';
    d.innerHTML=steps+'<div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap">'
      +'<button class="btn sm" id="tmInstallBtn" style="display:none">Install</button>'
      +'<button class="btn ghost sm" id="tmHintClose">Got it</button></div>';
    host.insertBefore(d,before);
    document.getElementById('tmHintClose').onclick=function(){try{localStorage.setItem(KEY,'1')}catch(e){}d.remove();};
    var ib=document.getElementById('tmInstallBtn');
    if(deferred)ib.style.display='inline-block';
    ib.onclick=function(){if(!deferred)return;deferred.prompt();deferred.userChoice.then(function(){d.remove();});};
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',show);else show();
})();
