// Script classic trong head: không phụ thuộc hydration hoặc cờ đã xem từ phiên cũ.
export const introScript = `(function(){
  var root=document.documentElement;
  if(root.dataset.studioIntroBooted) return;
  root.dataset.studioIntroBooted='true';
  try{
    var media=matchMedia('(prefers-reduced-motion: reduce)');
    var navigation=performance.getEntriesByType('navigation')[0];
    if(location.pathname!=='/' || media.matches || (navigation && navigation.type==='back_forward')) return;
    if((!navigation || navigation.type!=='reload') && document.referrer && new URL(document.referrer).origin===location.origin) return;
    var stopped=false;
    var frame=0;
    root.dataset.studioIntro='pending';
    function stop(notify){
      stopped=true;
      cancelAnimationFrame(frame);
      delete root.dataset.studioIntro;
      delete root.dataset.studioIntroStarted;
      document.removeEventListener('DOMContentLoaded',ready);
      document.removeEventListener('animationend',finished);
      media.removeEventListener('change',reduced);
      if(notify) document.dispatchEvent(new Event('studio:intro-ready'));
    }
    function finished(event){if(event.animationName==='studio-curtain-exit') stop(false)}
    function reduced(){if(media.matches) stop(true)}
    function ready(){
      if(stopped) return;
      frame=requestAnimationFrame(function(){
        frame=requestAnimationFrame(function(){
          if(stopped) return;
          root.dataset.studioIntroStarted=String(performance.now());
          root.dataset.studioIntro='playing';
          document.dispatchEvent(new Event('studio:intro-ready'));
        });
      });
    }
    document.addEventListener('animationend',finished);
    media.addEventListener('change',reduced);
    addEventListener('pagereveal',function(event){if(event.viewTransition) stop(true)},{once:true});
    addEventListener('pagehide',function(){stop(false)},{once:true});
    if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',ready,{once:true});
    else ready();
  }catch{delete root.dataset.studioIntro;delete root.dataset.studioIntroStarted}
})();`;
