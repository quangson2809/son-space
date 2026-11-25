import { motionSettings as motion } from '../../config/motion';
import { sitePresentation } from '../../config/site-presentation';
import './motion-chrome.css';

// Chạy trước phần nội dung; CSS tự kết thúc kể cả bundle client chưa sẵn sàng.
const introScript = `(function(){try{
  if(location.pathname.startsWith('/xem-truoc') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if(sessionStorage.getItem('studio-intro-seen')) return;
  sessionStorage.setItem('studio-intro-seen','1');
  document.documentElement.dataset.studioIntro='true';
  addEventListener('pagehide',function(){delete document.documentElement.dataset.studioIntro},{once:true});
}catch{}})();`;

export function MotionChrome() {
  return <>
    <style>{`:root{--intro-duration:${motion.intro.duration}ms;--route-duration:${motion.route.duration}ms;--decor-trace-duration:${motion.decor.traceDuration}ms;--motion-ease:${motion.ease};--motion-fast:${motion.feedback.fast}ms}`}</style>
    <script dangerouslySetInnerHTML={{ __html: introScript }} />
    <div className="studio-entry-curtain" aria-hidden="true">
      <div className="studio-entry-word"><span className="studio-entry-point" />{sitePresentation.motion.intro}</div>
      <span className="studio-entry-signature">{sitePresentation.identity.brand}</span>
    </div>
  </>;
}
