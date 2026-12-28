// 用矢量线条绘制黄道符号，避免系统把星座替换为彩色表情。
const ZODIAC_PATHS = [
  'M0 12V2C0-15-15-16-11-4Q-10-2-9-2M0 2C0-15 15-16 11-4Q10-2 9-2',
  'M-12-11C-8-11-8-3 0-3S8-11 12-11M0-3a7.5 7.5 0 1 0 .01 0',
  'M-10-11Q0-7 10-11M-10 11Q0 7 10 11M-6-10V10M6-10V10',
  'M11-6Q0-14-9-6a4 4 0 1 0 6 5a4 4 0 0 0-6-5M-11 6Q0 14 9 6a4 4 0 1 0-6-5a4 4 0 0 0 6 5',
  'M-6 1a4.7 4.7 0 1 0 .01 0M-4 1C-14-13 6-16 7-7C8-1 1 5 4 10Q7 14 11 8',
  'M-13-9Q-10-9-10-5V8M-10-5C-9-12-4-12-4-5V8M-4-5C-3-12 2-12 2-5V4Q2 10 11 12M2 0C7-12 13-4 8 4Q6 9-1 12',
  'M-12 9H12M-12 4H-4C-13-3-6-10 0-10S13-3 4 4H12',
  'M-13-9Q-10-9-10-5V8M-10-5C-9-12-4-12-4-5V8M-4-5C-3-12 2-12 2-5V3C2 9 7 10 12 7M11 3L12 7 9 11',
  'M-10 10L10-10M-1-10H10V1M-9-3L3 9',
  'M-13-8Q-10-11-8-7L-4 7C-2-5 1-14 3-10C5-7-1 8 6 9C13 10 14-2 7-1C1 0 1 10-5 12',
  'M-12 0L-6-5-3 0 3-5 6 0 12-5M-12 7L-6 2-3 7 3 2 6 7 12 2',
  'M-9-11Q0 0-9 11M9-11Q0 0 9 11M-11 0H11'
];
function zodiacPath(i,x,y,scale=1,color='currentColor') {
  return `<path transform="translate(${x} ${y}) scale(${scale})" d="${ZODIAC_PATHS[i]}" fill="none" stroke="${color}" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function zodiacIcon(i) {
  return `<svg class="zodiac" viewBox="-15 -15 30 30" aria-hidden="true">${zodiacPath(i,0,0)}</svg>`;
}

function drawOrrery() {
  const point = (a,r) => [Math.sin(a*DEG)*r, -Math.cos(a*DEG)*r].map(n=>n.toFixed(2));
  const arr = (n,draw) => Array.from({length:n},(_,i)=>draw(i)).join('');
  const star = (x,y,s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#ffe0aa">
    <circle r="22" fill="url(#flare)"/>
    <path d="M0-18Q1-1 10 0Q1 1 0 18Q-1 1-10 0Q-1-1 0-18Z"/>
    <path d="M-6-6 6 6M-6 6 6-6" stroke="#ffe4ac" stroke-width=".8"/><circle r="1.9" fill="white"/></g>`;
  const dot = (a,r,size) => {
    const [x,y] = point(a,r);
    return `<circle cx="${x}" cy="${y}" r="${size}" fill="url(#pearl)" stroke="#ffdfa6" stroke-width=".7"/>`;
  };
  const rings = [[238,.4],[218,.86],[214,.48],[198,.72],[153,.9],[149,.5],[136,.45],[91,.38]];
  document.getElementById('zodiac-ring').innerHTML = `<svg viewBox="-267 -267 534 534" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="flare"><stop stop-color="#ffe2a1" stop-opacity=".83"/><stop offset=".33" stop-color="#f9b45c" stop-opacity=".26"/><stop offset="1" stop-color="#eda14b" stop-opacity="0"/></radialGradient>
      <radialGradient id="pearl" cx=".25" cy=".2" r=".82"><stop stop-color="#fff9e6"/><stop offset=".42" stop-color="#f7cb87"/><stop offset="1" stop-color="#7e542a"/></radialGradient>
      <radialGradient id="skyglow"><stop stop-color="#ffc170" stop-opacity=".18"/><stop offset=".55" stop-color="#183458" stop-opacity=".17"/><stop offset="1" stop-color="#0b1024" stop-opacity=".35"/></radialGradient>
    </defs>
    <circle r="218" fill="url(#skyglow)"/>
    <g stroke="currentColor" fill="none" stroke-width="1">
      ${rings.map(([r,o])=>`<circle r="${r}" opacity="${o}"/>`).join('')}
      <circle r="232" stroke-width="1.6" stroke-dasharray="1 7" opacity=".58"/>
      <circle r="113" stroke-dasharray="2 6" opacity=".5"/>
      ${arr(240,i=>`<path transform="rotate(${i*1.5})" d="M0-214v${i%10===0?16:i%5===0?11:5}" opacity="${i%5===0?1:.62}"/>`)}
      ${arr(12,i=>`<g transform="rotate(${30*i})"><path d="M0-198v45M0-148v12" opacity=".76"/><path d="M0-228l3 5-3 5-3-5Z" fill="currentColor" stroke="none"/><circle cy="-136" r="2" fill="currentColor"/></g>`)}
      <g stroke-width=".85" opacity=".55">
        <ellipse rx="168" ry="74" transform="rotate(-32)"/><ellipse rx="168" ry="74" transform="rotate(32)"/>
        <path d="M0-136V136M-136 0H136" stroke-dasharray="2 5"/>
        ${arr(4,i=>`<path transform="rotate(${90*i})" d="M-13-235 0-255 13-235 0-217Z M0-265v57"/>`)}
      </g>
    </g>
    ${arr(12,i=>zodiacPath(i,...point(15+30*i,175),1.06))}
    ${arr(4,i=>star(...point(90*i,238),1.6))}
    ${arr(4,i=>star(...point(45+90*i,218),.72))}
    ${[[25,113,5], [123,136,6.5],[211,113,4.8],[306,136,7],[150,238,3],[292,238,3],[62,238,3],[204,238,3]].map(d=>dot(...d)).join('')}
    ${star(43,-34,1.65)}${star(63,-9,.55)}${star(4,-57,.54)}${star(-108,38,.98)}${star(88,71,.69)}
  </svg>`;
}
drawOrrery();
