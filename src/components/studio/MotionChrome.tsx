import type { CSSProperties } from 'react';
import { motionSettings as motion, getIntroTimeline } from '../../config/motion';
import { sitePresentation } from '../../config/site-presentation';
import { introScript } from './intro-script';
import { spaceDefinitions, spacePath } from '../../config/spaces';
import './motion-chrome.css';

const routeLabels = JSON.stringify([
  { href: '/', label: sitePresentation.motion.home },
  ...sitePresentation.navigation,
  ...spaceDefinitions.map(space => ({ href: spacePath(space.slug), label: space.label })),
]).replace(/</g, '\\u003c');

const routeScript = `(function(){
  if(document.documentElement.dataset.studioNavigation) return;
  document.documentElement.dataset.studioNavigation='true';
  var labels=${routeLabels};
  addEventListener('pagereveal',function(event){
    var transition=event.viewTransition;
    if(!transition) return;
    var root=document.documentElement;
    var panel=document.querySelector('[data-studio-route-panel]');
    var label=document.querySelector('[data-studio-route-label]');
    if(!panel || !label || matchMedia('(prefers-reduced-motion: reduce)').matches || location.pathname.startsWith('/xem-truoc')){
      transition.skipTransition();return;
    }
    var path=location.pathname.replace(/\\/+$/,'') || '/';
    var item=labels.find(function(item){return item.href===path}) || labels.find(function(item){return item.href!=='/' && path.startsWith(item.href+'/')});
    label.textContent=item ? item.label : ${JSON.stringify(sitePresentation.identity.brand)};
    root.dataset.studioRoute='true';
    function cleanup(){delete root.dataset.studioRoute}
    // Snapshot trang mới còn sống: giữ nền/nhãn hiện tới hết animation.
    transition.finished.then(cleanup,cleanup);
  });
  addEventListener('pageswap',function(event){
    delete document.documentElement.dataset.studioIntro;
    if(event.viewTransition && event.activation){
      var next=new URL(event.activation.entry.url);
      if(next.pathname===location.pathname) event.viewTransition.skipTransition();
    }
  });
})();`;

export function MotionHead() {
  const intro = getIntroTimeline(sitePresentation.motion.introWords.length);
  return <>
    <style>{`:root{--intro-exit-delay:${intro.exitDelay}ms;--intro-exit-duration:${motion.intro.exitDuration}ms;--route-duration:${motion.route.duration}ms;--scene-ease:${motion.sceneEase};--decor-trace-duration:${motion.decor.traceDuration}ms;--motion-ease:${motion.ease};--motion-fast:${motion.feedback.fast}ms;--motion-slow:${motion.feedback.slow}ms;--motion-fill:${motion.pointer.fillDuration}ms}`}</style>
    <script dangerouslySetInnerHTML={{ __html: introScript + routeScript }} />
  </>;
}

export function MotionChrome() {
  const words = sitePresentation.motion.introWords;
  const intro = getIntroTimeline(words.length);
  return <>
    <div className="studio-entry-curtain" aria-hidden="true">
      <div className="studio-entry-word"><span className="studio-entry-point" /><span className="studio-entry-words">
        {words.map((word, index) => <span key={index} style={{ '--word-delay': intro.starts[index] + 'ms', '--word-hold': ((intro.starts[index + 1] ?? intro.duration) - intro.starts[index]) + 'ms' } as CSSProperties}>{word}</span>)}
      </span></div>
      <span className="studio-entry-signature">{sitePresentation.identity.brand}</span>
    </div>
    <div className="studio-route-curtain" data-studio-route-panel aria-hidden="true">
      <div className="studio-route-word"><span className="studio-entry-point" /><span data-studio-route-label suppressHydrationWarning>{sitePresentation.identity.brand}</span></div>
    </div>
  </>;
}
