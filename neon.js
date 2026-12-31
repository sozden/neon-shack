// Sahne motoru: zemin fotoğrafına neon yazıyı, duvara vuran ışığını ve telsizdeki çağrı işaretini ekler.
// Bütün hesap doğrusal ışıkta yapılır. Koordinatlar 1584x672'lik tasarım pikselidir; S iç çözünürlük çarpanıdır.
const TW=1584,TH=672;
const LIN=new Float32Array(256);for(let i=0;i<256;i++){const a=i/255;LIN[i]=a<.04045?a/12.92:Math.pow((a+.055)/1.055,2.4)}
const SRG=new Uint8ClampedArray(8193);for(let i=0;i<=8192;i++){const a=i/8192;SRG[i]=Math.round(255*(a<.0031308?a*12.92:1.055*Math.pow(a,1/2.4)-.055))}
const sat=(x,a=0,b=1)=>x<a?a:x>b?b:x;

/* ---- çizgi yazı tipi: her harf, tüpün orta çizgisi ---- */
const arc=(cx,cy,rx,ry,a0,a1)=>{const n=Math.max(2,Math.ceil(Math.abs(a1-a0)/9)),o=[];for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*Math.PI/180;o.push([cx+rx*Math.cos(a),cy+ry*Math.sin(a)])}return o};
const G={
A:[.68,[[0,0],[.34,1],[.68,0]],[[.115,.33],[.565,.33]]],
B:[.6,[[0,0],[0,1],[.3,1],...arc(.3,.76,.25,.24,85,-90),[0,.52]],[[.3,.52],...arc(.32,.26,.28,.26,85,-90),[0,0]]],
C:[.64,arc(.36,.5,.36,.5,48,312)],D:[.66,[[0,0],[0,1],[.26,1],...arc(.26,.5,.4,.5,88,-90),[0,0]]],
E:[.54,[[.54,1],[0,1],[0,0],[.54,0]],[[0,.52],[.46,.52]]],F:[.52,[[.52,1],[0,1],[0,0]],[[0,.5],[.44,.5]]],
G:[.7,[...arc(.36,.5,.36,.5,48,340),[.7,.46],[.42,.46]]],H:[.62,[[0,0],[0,1]],[[.62,0],[.62,1]],[[0,.52],[.62,.52]]],
I:[.08,[[.04,0],[.04,1]]],J:[.46,[[.46,1],...arc(.23,.24,.23,.24,0,-170)]],K:[.6,[[0,0],[0,1]],[[.56,1],[0,.4]],[[.2,.6],[.6,0]]],
L:[.5,[[0,1],[0,0],[.5,0]]],M:[.78,[[0,0],[0,1],[.39,.3],[.78,1],[.78,0]]],N:[.64,[[0,0],[0,1],[.64,0],[.64,1]]],
O:[.76,arc(.38,.5,.38,.5,90,450)],P:[.56,[[0,0],[0,1],[.28,1],...arc(.28,.73,.28,.27,85,-90),[0,.46]]],
Q:[.76,arc(.38,.5,.38,.5,90,450),[[.46,.26],[.76,-.04]]],R:[.6,[[0,0],[0,1],[.28,1],...arc(.28,.74,.28,.26,85,-90),[0,.48]],[[.28,.48],[.6,0]]],
S:[.58,[...arc(.29,.745,.265,.255,38,255),...arc(.28,.255,.3,.255,78,-145)]],T:[.64,[[0,1],[.64,1]],[[.32,1],[.32,0]]],
U:[.62,[[0,1],...arc(.31,.31,.31,.31,180,360),[.62,1]]],V:[.66,[[0,1],[.33,0],[.66,1]]],W:[.96,[[0,1],[.24,0],[.48,.85],[.72,0],[.96,1]]],
X:[.62,[[0,0],[.62,1]],[[0,1],[.62,0]]],Y:[.64,[[0,1],[.32,.46],[.64,1]],[[.32,.46],[.32,0]]],Z:[.58,[[0,1],[.58,1],[0,0],[.58,0]]],
0:[.6,arc(.3,.5,.3,.5,90,450)],1:[.3,[[0,.78],[.25,1],[.25,0]]],2:[.56,[...arc(.28,.71,.27,.29,165,-35),[0,0],[.56,0]]],
3:[.56,arc(.27,.76,.25,.24,145,-90),arc(.27,.265,.29,.265,90,-145)],4:[.62,[[.46,0],[.46,1],[0,.3],[.62,.3]]],
5:[.56,[[.5,1],[.09,1],[.04,.52],...arc(.27,.33,.29,.33,128,-145)]],6:[.58,arc(.29,.31,.29,.31,0,360),[[.42,1],[.045,.47]]],
7:[.54,[[0,1],[.54,1],[.16,0]]],8:[.56,arc(.28,.76,.235,.24,-90,270),arc(.28,.26,.28,.26,90,450)],9:[.58,arc(.29,.69,.29,.31,0,360),[[.535,.53],[.16,0]]],
'/':[.44,[[0,-.05],[.44,1.05]]],'-':[.34,[[0,.5],[.34,.5]]]};
function yaziYolu(t,ara=.26){let x=0;const o=[];for(const c of t){const g=G[c];if(!g)continue;for(const s of g.slice(1))o.push(s.map(p=>[p[0]+x,p[1]]));x+=g[0]+ara}return{w:Math.max(x-ara,.05),o}}
// Köşeleri cam tüp gibi yuvarlar
function yumusat(p){const kap=Math.hypot(p[0][0]-p.at(-1)[0],p[0][1]-p.at(-1)[1])<1e-3,L=[0];for(let i=1;i<p.length;i++)L.push(L[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));
 const n=Math.max(2,Math.floor(L.at(-1)/.01)),q=[];let j=0;for(let i=0;i<n;i++){const s=L.at(-1)*i/(n-1);while(j<p.length-2&&L[j+1]<s)j++;const t=(s-L[j])/Math.max(L[j+1]-L[j],1e-9);q.push([p[j][0]+(p[j+1][0]-p[j][0])*t,p[j][1]+(p[j+1][1]-p[j][1])*t])}
 const o=[];for(let i=0;i<n;i+=2){let x=0,y=0,w=0;for(let k=-10;k<=10;k++){let a=i+k;a=kap?(a+n)%n:sat(a,0,n-1);const g=Math.exp(-k*k/20.5);x+=q[a][0]*g;y+=q[a][1]*g;w+=g}o.push([x/w,y/w])}
 if(kap)o.push(o[0]);else{o[0]=p[0];o.push(p.at(-1))}return o}

/* ---- homografi: birim kare -> dörtgen (sol üst, sağ üst, sağ alt, sol alt) ---- */
function homografi(Q){const S=[[0,1],[1,1],[1,0],[0,0]],M=[];for(let i=0;i<4;i++){const[u,v]=S[i],[x,y]=Q[i];M.push([u,v,1,0,0,0,-u*x,-v*x,x],[0,0,0,u,v,1,-u*y,-v*y,y])}
 for(let c=0;c<8;c++){let p=c;for(let r=c;r<8;r++)if(Math.abs(M[r][c])>Math.abs(M[p][c]))p=r;[M[c],M[p]]=[M[p],M[c]];for(let r=0;r<8;r++)if(r!==c){const f=M[r][c]/M[c][c];for(let k=c;k<9;k++)M[r][k]-=f*M[c][k]}}
 return[...M.map((r,i)=>r[8]/r[i]),1]}
const uyg=(h,u,v)=>{const w=h[6]*u+h[7]*v+h[8];return[(h[0]*u+h[1]*v+h[2])/w,(h[3]*u+h[4]*v+h[5])/w]};
const ters=h=>{const[a,b,c,d,e,f,g,i,j]=h;return[e*j-f*i,c*i-b*j,b*f-c*e,f*g-d*j,a*j-c*g,c*d-a*f,d*i-e*g,b*g-a*i,a*e-b*d]};

/* ---- fotoğraftan hesaplanan kamera (foto/poz.py) ---- */
const KAM={e:[40.445,.685,81.201],r:[.85382,.06754,-.51617],u:[-.03999,.99713,.06431],b:[.51903,-.03426,.85407],f:1599.38};
const izdusum=(x,y,z)=>{const d=[x-KAM.e[0],y-KAM.e[1],z-KAM.e[2]],n=k=>k[0]*d[0]+k[1]*d[1]+k[2]*d[2],w=-n(KAM.b);return[792+KAM.f*n(KAM.r)/w,336-KAM.f*n(KAM.u)/w]};

function bulanik(a,w,h,s){// üç geçişli kutu bulanıklığı ~ gauss
 let r=Math.max(0,Math.round((Math.sqrt(4*s*s+1)-1)/2)),b=new Float32Array(a.length);if(!r)return a.slice();a=a.slice();
 for(let g=0;g<3;g++){const k=1/(2*r+1);
  for(let y=0;y<h;y++){let o=y*w,t=a[o]*(r+1);for(let i=0;i<r;i++)t+=a[o+Math.min(i,w-1)];for(let x=0;x<w;x++){t+=a[o+Math.min(x+r,w-1)];b[o+x]=t*k;t-=a[o+Math.max(x-r,0)]}}
  const t=new Float32Array(w);for(let x=0;x<w;x++){t[x]=b[x]*(r+1);for(let i=0;i<r;i++)t[x]+=b[Math.min(i,h-1)*w+x]}
  for(let y=0;y<h;y++){const p=Math.min(y+r,h-1)*w,m=Math.max(y-r,0)*w,o=y*w;for(let x=0;x<w;x++){t[x]+=b[p+x];a[o+x]=t[x]*k;t[x]-=b[m+x]}}}
 return a}
function edt(m,w,h){// maske içindeki her noktanın dışarıya uzaklığı
 const N=Math.max(w,h),f=new Float64Array(N),d=new Float64Array(N),v=new Int32Array(N),z=new Float64Array(N+1),o=new Float32Array(w*h);for(let i=0;i<o.length;i++)o[i]=m[i]?1e9:0;
 const bir=(n,o0,st)=>{for(let i=0;i<n;i++)f[i]=o[o0+i*st];let k=0;v[0]=0;z[0]=-1e20;z[1]=1e20;for(let q=1;q<n;q++){let s;for(;;){s=((f[q]+q*q)-(f[v[k]]+v[k]*v[k]))/(2*q-2*v[k]);if(s<=z[k])k--;else break}k++;v[k]=q;z[k]=s;z[k+1]=1e20}k=0;for(let q=0;q<n;q++){while(z[k+1]<q)k++;d[q]=(q-v[k])**2+f[v[k]]}for(let i=0;i<n;i++)o[o0+i*st]=d[i]};
 for(let x=0;x<w;x++)bir(h,x,w);for(let y=0;y<h;y++)bir(w,y*w,1);for(let i=0;i<o.length;i++)o[i]=Math.sqrt(o[i]);return o}

const MOD={m:[8.36,2.96,.482],b:4.4,y:.82,k:.155,ek:1},TEL={modern:MOD,qo100:MOD,retro:{m:[-8.92,3.4,.302],b:3.7,y:.60,k:.165,ek:0}};

// Tabelada çağrı işaretinin altına gelen küçük ikinci satır
const ALT={qo100:'QO-100'};
/** zemin, isik: {w,h,data}; tel: 'modern'|'retro'|'qo100'; renk: doğrusal [r,g,b]. S = zemin.w/1584. ImageData verisi döndürür. */
export function sahne(zemin,isik,tel,cagri,renk){
 const W=zemin.w,H=zemin.h,S=W/TW,src=zemin.data,out=new Uint8ClampedArray(src.length);
 const bx=700,by=30,bw=520,bh=312,rw=Math.round(bw*S),rh=Math.round(bh*S),rx=Math.round(bx*S),ry=Math.round(by*S),n=rw*rh;
 const D=new Float32Array(n).fill(99),dolgu=ALT[tel]?16:9;let olc=1,sag=0;
 if(cagri){const y=yaziYolu(cagri),oran=3.53;olc=Math.min(1,oran/y.w);const h=homografi([[806,119],[1122,101],[1122,190.5],[806,206.5]]);
  const R=36,yol=y.o.map(s=>[s,q=>[.5+(q[0]-y.w/2)*olc/oran,.5+(q[1]-.5)*olc],0]);
  if(ALT[tel]){const a=yaziYolu(ALT[tel],.36),k=.30,ust=.5-.5*olc-.36;for(const s of a.o)yol.push([s,q=>[.5+(q[0]-a.w/2)*k/oran,ust+(q[1]-1)*k],6.4*Math.max(olc,.72)-3.1])}
  for(const[s,yer,ince]of yol){const p=yumusat(s).map(q=>{const t=uyg(h,...yer(q));if(!ince)sag=Math.max(sag,t[0]);return[(t[0]-bx),(t[1]-by)]});
   for(let i=1;i<p.length;i++){const[ax,ay]=p[i-1],dx=p[i][0]-ax,dy=p[i][1]-ay,l2=dx*dx+dy*dy||1e-9;const x0=Math.max(0,Math.floor((Math.min(ax,p[i][0])-R)*S)),x1=Math.min(rw-1,Math.ceil((Math.max(ax,p[i][0])+R)*S)),y0=Math.max(0,Math.floor((Math.min(ay,p[i][1])-R)*S)),y1=Math.min(rh-1,Math.ceil((Math.max(ay,p[i][1])+R)*S));
    for(let yy=y0;yy<=y1;yy++){const py=(yy+.5)/S-ay;for(let xx=x0;xx<=x1;xx++){const px=(xx+.5)/S-ax,t=sat((px*dx+py*dy)/l2),ex=px-t*dx,ey=py-t*dy,q=Math.sqrt(ex*ex+ey*ey)+ince,k=yy*rw+xx;if(q<D[k])D[k]=q}}}}}
 const r=6.4*Math.max(olc,.72),R=r+10.5,tup=new Float32Array(n),sg=(a,s)=>1/(1+Math.exp(sat(a/s,-50,50)));for(let i=0;i<n;i++)tup[i]=sg(D[i]-r,.3);
 // pleksi levha: harflerin çevresini saran, boşlukları kapanmış şekil
 const A=new Uint8Array(n);for(let i=0;i<n;i++)A[i]=D[i]<R+dolgu?1:0;const E=edt(A,rw,rh),rim=new Float32Array(n),lev=new Float32Array(n);for(let i=0;i<n;i++){rim[i]=dolgu-E[i]/S;lev[i]=sg(rim[i],.45)}
 const kay=(a,dx,dy)=>{const o=new Float32Array(n);dx=Math.round(dx*S);dy=Math.round(dy*S);for(let y=dy;y<rh;y++)o.set(a.subarray((y-dy)*rw,(y-dy)*rw+rw-dx),y*rw+dx);return o};
 const gol=bulanik(kay(lev,3,6),rw,rh,5*S),iki=kay(bulanik(tup,rw,rh,3*S),7,4),hal=bulanik(tup,rw,rh,1.6*S);
 const rp=new Float32Array(n);for(let y=0;y<rh;y++)for(let x=0;x<rw;x++){const X=x/S+bx,Y=y/S+by,i=y*rw+x,yon=sat(.45+.55*((X-960)/200-(Y-150)/90),.12,1);rp[i]=Math.exp(-((rim[i]/1.1)**2))*yon*(.75+.5*Math.sin(X*.09+Y*.05)**2)}
 const rpb=bulanik(rp,rw,rh,.8*S);
 // geniş duvar ışıması: 4 tasarım pikseli = 1
 const q=4,gw=TW/q+1|0,gh=TH/q+1|0,k0=new Float32Array(gw*gh);{const a=1/(q*S*q*S);for(let y=0;y<rh;y++)for(let x=0;x<rw;x++)k0[((y/S+by)/q|0)*gw+((x/S+bx)/q|0)]+=tup[y*rw+x]*a}
 const g1=bulanik(k0,gw,gh,9/q),g2=bulanik(k0,gw,gh,26/q),g3=bulanik(k0,gw,gh,75/q),GI=new Float32Array(gw*gh);for(let y=0;y<gh;y++){const m=1-.75*sat((y*q-300)/45);for(let x=0;x<gw;x++){const i=y*gw+x;GI[i]=(g1[i]*.2+g2[i]*.2+g3[i]*.34)*m}}
 // kablo, levhanın alt kenarından telsizin arkasına iner
 let kx=Math.min(1098,sag-10),kb=204;const ks=321+(kx+13.6-750)*.0395-.5;if(cagri){const c=Math.round((kx-bx)*S);for(let y=rh-1;y>0;y--)if(lev[y*rw+c]>.5){kb=y/S+by-2;break}}
 const duv=[1,.86,.72],mx=Math.max(...renk),ak=renk.map(v=>v/mx),oz=(renk[2]<.6?[1,.955,.87]:[.96,1,1]).map((v,i)=>ak[i]*.1+.9*v),ken=ak.map(v=>v*.62+.14);
 const iw=isik.w,ih=isik.h,ix=Math.round(720*S),iy=Math.round(290*S),is=iw/(550*S),px=[0,0,0];
 for(let y=0;y<H;y++){const gy=Math.min((y+.5)/S/q-.5,gh-1.001),j=Math.max(0,gy|0),fy=sat(gy-j),Y=y/S;let cx=0,cv=0;if(cagri&&Y>kb&&Y<ks){const t=(Y-kb)/(ks-kb);cx=kx+16*Math.pow(t,1.5)+2.5*Math.sin(t*5);cv=Math.min(1,(Y-kb)/4)}
  for(let x=0;x<W;x++){const o=(y*W+x)*4,gx=Math.min((x+.5)/S/q-.5,gw-1.001),i=Math.max(0,gx|0),fx=sat(gx-i),a=j*gw+i,gi=(GI[a]*(1-fx)+GI[a+1]*fx)*(1-fy)+(GI[a+gw]*(1-fx)+GI[a+gw+1]*fx)*fy;
   const ux=x-rx,uy=y-ry,ic=ux>=0&&uy>=0&&ux<rw&&uy<rh,m=ic?uy*rw+ux:0;let il=0;const lx=((x-ix)*is)|0,ly=((y-iy)*is)|0,li=lx>=0&&ly>=0&&lx<iw&&ly<ih&&x>=ix&&y>=iy?(ly*iw+lx)*4:-1;
   let kab=1,kp=0;if(cv&&ic){const X=x/S-cx;if(X>-9&&X<14){kab=(1-.4*cv*Math.exp(-(((X-3.2)/2.6)**2)))*(1-.45*cv*Math.exp(-((X/1.25)**2)));kp=cv*Math.exp(-(((X+.6)/.55)**2))*.09}}
   for(let c=0;c<3;c++){let v=LIN[src[o+c]];
    if(ic)v*=1-.42*gol[m]*(1-lev[m]);
    v+=gi*renk[c]*duv[c];
    if(ic){const t=tup[m];v+=iki[m]*.13*renk[c]*duv[c]+lev[m]*(1-t)*renk[c]*.018+rpb[m]*renk[c]*.12;
     if(t>1e-4){const z=Math.pow(sat(D[m]/r),2.6);v=v*(1-t)+(oz[c]*(1-z)+ken[c]*z)*t}
     v+=hal[m]*renk[c]*.1*(1-t);v=v*kab+kp*renk[c]}
    if(li>=0){const e=isik.data[li+c]/255;v+=e*e*renk[c]}
    // 8 bit basamaklanmasını gizleyen çok hafif titreme
    out[o+c]=SRG[sat(v*8192+(Math.random()-.5)*(4+v*30),0,8192)|0]}
   out[o+3]=255}}
 if(cagri)telsizYazi(out,W,H,S,tel,cagri);
 return out}

function telsizYazi(out,W,H,S,tel,cagri){const T=TEL[tel],y=yaziYolu(cagri,.24),b=Math.min(T.y,T.b/(y.w+T.k)),[mx,my,mz]=T.m,hw=y.w*b/2+.35,hh=b/2+.35;
 const Q=[[mx-hw,my+hh],[mx+hw,my+hh],[mx+hw,my-hh],[mx-hw,my-hh]].map(p=>izdusum(p[0],p[1],mz)),h=ters(homografi(Q)),xs=Q.map(p=>p[0]*S),ys=Q.map(p=>p[1]*S);
 const seg=[];for(const s of y.o)for(let i=1;i<s.length;i++)seg.push([(s[i-1][0]-y.w/2)*b,(s[i-1][1]-.5)*b,(s[i][0]-y.w/2)*b,(s[i][1]-.5)*b]);
 const r=b*T.k/2,pay=.62/(KAM.f/92*S),mur=[.03,.02,.008];
 for(let yy=Math.max(0,Math.floor(Math.min(...ys)));yy<=Math.min(H-1,Math.max(...ys));yy++)for(let xx=Math.max(0,Math.floor(Math.min(...xs)));xx<=Math.min(W-1,Math.max(...xs));xx++){const[u,v]=uyg(h,(xx+.5)/S,(yy+.5)/S);if(u<0||v<0||u>1||v>1)continue;const X=(u-.5)*2*hw,Y=(v-.5)*2*hh;let d=9;for(const[a,c,e,f]of seg){const dx=e-a,dy=f-c,t=sat(((X-a)*dx+(Y-c)*dy)/(dx*dx+dy*dy||1e-9));d=Math.min(d,Math.hypot(X-a-t*dx,Y-c-t*dy))}
  const k=sat(.5+(r-d)/(2*pay)),o=(yy*W+xx)*4;for(let c=0;c<3;c++){let l=LIN[out[o+c]];l=T.ek?l+k*[.56,.6,.6][c]+.035*Math.exp(-((Math.max(0,d-r)/.13)**1.2)):l*(1-k*.9)+mur[c]*k*.2;out[o+c]=SRG[sat(l*8192,0,8192)|0]}}}
