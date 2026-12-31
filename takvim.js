// Yerleşim ve takvim: her ekran oranı için sahneyi kırpar, takvimi çıktı çözünürlüğünde çizer.
const F='Oswald,"Arial Narrow","Noto Sans CJK JP","Yu Gothic",sans-serif';
export function ayBilgisi(yil,ay,ilk){const g=new Date(Date.UTC(yil,ay,1)).getUTCDay();return{bos:(g-ilk+7)%7,gun:new Date(Date.UTC(yil,ay+1,0)).getUTCDate()}}
function takvim(c,x,y,w,h,sut,o,golge){const sat=12/sut,yil=o.yil,bas=h*(o.basBoy),lg=o.dil;
 const ay=new Intl.DateTimeFormat(lg,{month:'long',timeZone:'UTC'}),gn=new Intl.DateTimeFormat(lg,{weekday:'short',timeZone:'UTC'});
 c.textBaseline='alphabetic';c.fillStyle='#efece6';c.textAlign='center';c.font=`500 ${bas*.62}px ${F}`;c.letterSpacing=`${bas*.05}px`;c.fillText(yil,x+w/2+bas*.025,y+bas*.56);c.letterSpacing='0px';
 c.fillStyle='rgba(255,255,255,.24)';c.fillRect(x,Math.round(y+bas*.8),w,Math.max(1,h/900));
 const bosluk=w*(sut===2?.075:sut===3?.055:.045),kw=(w-bosluk*(sut-1))/sut,ty=y+bas,kh=(h-bas)/sat,sh=Math.min(kh/8.7,kw/7/1.18),f=sh*.80;
 for(let a=0;a<12;a++){const X=x+(a%sut)*(kw+bosluk),Y=ty+(a/sut|0)*kh,hw=kw/7,{bos,gun}=ayBilgisi(yil,a,o.ilk);
  c.textAlign='left';c.fillStyle=o.vurgu;c.font=`500 ${f*1.08}px ${F}`;c.letterSpacing=`${f*.09}px`;c.fillText(ay.format(Date.UTC(yil,a,1)).toLocaleUpperCase(lg),X+hw*.16,Y+sh*.95);c.letterSpacing='0px';c.textAlign='center';
  for(let i=0;i<7;i++){const d=(i+o.ilk)%7;let t=gn.format(Date.UTC(2023,0,1+d)).replace('.','').toLocaleUpperCase(lg);t=[...t].slice(0,lg==='tr'?3:2).join('');c.fillStyle=d?'#a7a29a':'#f0564f';c.font=`400 ${f*.68}px ${F}`;c.fillText(t,X+hw*(i+.5),Y+sh*1.95)}
  c.font=`400 ${f}px ${F}`;for(let g=1;g<=gun;g++){const k=bos+g-1;c.fillStyle=(k%7+o.ilk)%7?'#f1eee8':'#f0564f';c.fillText(g,X+hw*(k%7+.5),Y+sh*(3+(k/7|0)))}}}
/** Sahne tuvalini (1584x672 oranlı) W x H çıktıya yerleştirir. */
export function yerlestir(c,sahne,W,H,o){const S=sahne.width/1584,ar=W/H;c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.fillStyle='#020202';c.fillRect(0,0,W,H);
 const ciz=(sx,sy,sw,sh,x,y,w,h)=>c.drawImage(sahne,sx*S,sy*S,sw*S,sh*S,x,y,w,h);
 if(ar>=1.2){let s,sag=W;
  if(ar<2.6){s=Math.max(H/672,W/1584);const w=Math.min(1584,W/s),h=H/s;ciz(1584-w,(672-h)*.45,w,h,0,0,W,H)}
  else{s=H/672;const w=1584*s;ciz(0,0,1584,672,0,0,w,H);const g=c.createLinearGradient(w-120*s,0,w,0);g.addColorStop(0,'rgba(2,2,2,0)');g.addColorStop(1,'#020202');c.fillStyle=g;c.fillRect(w-120*s,0,121*s,H)}
  const gen=ar<2.6?.4626*H:Math.min(W-1262*s-.06*H,1.5*H),x=ar<2.6?sag-gen-.036*H:W-gen-.05*H;
  if(ar<2.6){const g=c.createLinearGradient(x-.22*H,0,W,0);g.addColorStop(0,'rgba(3,3,4,0)');g.addColorStop(.32,'rgba(3,3,4,.60)');g.addColorStop(1,'rgba(3,3,4,.85)');c.fillStyle=g;c.fillRect(x-.22*H,0,W,H)}
  takvim(c,x,H*.034,gen,H*.925,ar<2.6?2:4,{...o,basBoy:.085})}
 else{const k=Math.min(1,Math.max(0,(ar-.5)/.25)),cw=540+220*k,x0=738-193*k,s=W/cw,ust=Math.max(0,(H*.10)*(1-k)),sb=ust+672*s;
  // üstte duvarı yumuşakça devam ettir (telefonda saat buraya gelir)
  if(ust>1){// duvarın üst şeridini ayna gibi yukarı doğru yinele: kumlama ve ton kesintisiz sürer
   const b=46;for(let n=0,y=ust;y>0;n++,y-=b*s){c.save();c.translate(0,y+.6);if(n%2===0){c.scale(1,-1);ciz(x0,0,cw,b,0,-.6,W,b*s+1.2)}else ciz(x0,0,cw,b,0,-b*s-.6,W,b*s+1.2);c.restore()}
   const g=c.createLinearGradient(0,0,0,ust*1.25);g.addColorStop(0,'rgba(2,2,3,.6)');g.addColorStop(1,'rgba(2,2,3,0)');ciz(x0,0,cw,672,0,ust,W,672*s);c.fillStyle=g;c.fillRect(0,0,W,ust*1.25)}else ciz(x0,0,cw,672,0,0,W,672*s);
  const ty=ust+(k>.5?556:566)*s,g=c.createLinearGradient(0,ty-90*s,0,ty+36*s);g.addColorStop(0,'rgba(2,2,2,0)');g.addColorStop(.7,'rgba(2,2,2,.86)');g.addColorStop(1,'#020202');c.fillStyle=g;c.fillRect(0,ty-90*s,W,H);
  takvim(c,W*.06,ty,W*.88,H*.955-ty,3,{...o,basBoy:.12})}}
