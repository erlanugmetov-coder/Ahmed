// shared helpers for render(t) pages
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const ease=x=>{x=clamp(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const pop=x=>{x=clamp(x);const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
const prog=(t,a,d)=>clamp((t-a)/d);
const ROBOT=`<svg viewBox="0 0 120 150" xmlns="http://www.w3.org/2000/svg">
<line x1="60" y1="30" x2="60" y2="12" stroke="#ddd" stroke-width="4"/><circle cx="60" cy="10" r="7" fill="#C8FF2E"/>
<rect x="34" y="22" width="52" height="8" rx="3" fill="#1a1d24"/><rect x="42" y="8" width="36" height="18" rx="5" fill="#1a1d24"/>
<rect x="20" y="30" width="80" height="62" rx="18" fill="#f2f2f2"/>
<rect x="30" y="40" width="60" height="42" rx="12" fill="#0F1115"/>
<rect class="eyeL" x="42" y="52" width="12" height="14" rx="5" fill="#C8FF2E"/><rect class="eyeR" x="66" y="52" width="12" height="14" rx="5" fill="#C8FF2E"/>
<rect x="32" y="96" width="56" height="44" rx="14" fill="#f2f2f2"/><rect x="50" y="108" width="20" height="8" rx="4" fill="#C8FF2E"/>
</svg>`;
