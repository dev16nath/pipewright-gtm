import { vars } from "@/lib/style";
import { LOGO_LETTERS, LOGO_MARK } from "@/components/ui/logoPaths";
import s from "./Intro.module.css";

/**
 * Welcome sequence, played once per page load (skipped for reduced motion
 * and deep links). The quarter-wheel sweeps round, the wordmark rises
 * letter by letter, then the logo flies into the nav while the backdrop
 * lifts. Pure CSS, so it stays smooth while the page boots.
 */
export function Intro() {
  return (
    <div className={s.intro} aria-hidden="true">
      <div className={s.backdrop} />
      <div className={s.logo} data-intro-logo>
        <svg className={s.mark} viewBox="0 0 21.6 21.6" fill="none">
          <path d={LOGO_MARK} fill="#4FF0B0" fillRule="evenodd" clipRule="evenodd" />
        </svg>
        <svg className={s.word} viewBox="0 0 134.681 24.0005" fill="#fff">
          {LOGO_LETTERS.map((d, i) => (
            <path key={i} d={d} className={s.letter} style={vars({ "--i": i })} />
          ))}
        </svg>
      </div>
    </div>
  );
}

/**
 * Runs during HTML parsing, right after the page markup: measures where the
 * nav logo sits so the intro logo lands exactly on it, and lets any input
 * skip the sequence.
 */
export const introController = `(function(){
var d=document.documentElement;if(!d.classList.contains('intro'))return;
var to=document.querySelector('[data-nav-logo]'),from=document.querySelector('[data-intro-logo]');
if(to&&from){var a=to.getBoundingClientRect(),b=from.getBoundingClientRect();
d.style.setProperty('--fly-x',(a.left-b.left)+'px');d.style.setProperty('--fly-y',(a.top-b.top)+'px');d.style.setProperty('--fly-s',String(a.width/b.width));}
var ev=['wheel','touchstart','keydown','pointerdown'];
function off(){ev.forEach(function(e){removeEventListener(e,skip)})}
function skip(){d.classList.add('intro-skip');off()}
ev.forEach(function(e){addEventListener(e,skip,{passive:true})});
setTimeout(off,1700);
})();`;
