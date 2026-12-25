/* Pictures that follow the scroll. The page keeps its normal scrolling; the drawings glide towards the
   place that matches it, so a jumpy mouse wheel still looks smooth. No libraries, so the page stays small. */
(()=>{
const root=document.documentElement,$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
/* dress Dip */
const wear=$('#wear'),last=$('.last');
$$('.dress button').forEach(b=>b.onclick=()=>{const on=b.getAttribute('aria-pressed')=='true';$$('.dress button').forEach(x=>x.setAttribute('aria-pressed',x==b&&!on));wear.hidden=on;if(!on)wear.src=`img/${b.dataset.wear}.svg`;last.classList.add('glad');clearTimeout(last.t);last.t=setTimeout(()=>last.classList.remove('glad'),1500)});
/* How to use the app: draw an arrow from every note to its place on the picture. On a phone the picture is cut into parts */
{const maps=$$('.map'),W0=640,H0=1385;
 const draw=()=>maps.forEach(m=>{const svg=$('.arrows',m),o=m.getBoundingClientRect(),phone=$('.phone img',m),crops=$$('.crop',m),cut=getComputedStyle(crops[0]).display!='none';let out='';
  $$('.notes li',m).forEach((li,i)=>{const[x,y]=(cut&&li.dataset.cut||li.dataset.at).split(',').map(Number),part=cut?crops[li.dataset.crop]:phone,b=part.getBoundingClientRect(),pad=cut?6:0,w=b.width-pad*2,k=w/W0,from=cut?+part.dataset.from:0,tx=b.left-o.left+pad+x*k,ty=b.top-o.top+pad+(y-from)*k;
   const h=$('h4',li).getBoundingClientRect(),r=li.getBoundingClientRect(),q=$('p',li).getBoundingClientRect(),left=r.right<=b.left+4,right=r.left>=b.right-4,over='over'in li.dataset&&!cut;let d,a;
   if(left||right){const s=left?1:-1,sx=(left?r.right+10:r.left-10)-o.left,sy=h.top-o.top+h.height/2;if(over){const top=ty-14;d=`M${sx} ${sy}Q${tx} ${Math.min(sy,top-46)} ${tx} ${top}`;a=90}else{const ex=tx-s*8,mid=(sx+ex)/2;d=`M${sx} ${sy}C${mid} ${sy} ${mid} ${ty} ${ex} ${ty}`;a=left?0:180}}
   else{const up=r.top<b.top,sx=Math.min(Math.max((r.left+r.right)/2-o.left,14),o.width-14),sy=up?q.bottom-o.top+6:h.top-o.top-6,s=up?1:-1,far=up?Math.max(ty-20*k,b.top-o.top+16):Math.min(ty+26*k,b.bottom-o.top-16),mid=(sy+far)/2;d=`M${sx} ${sy}C${sx} ${mid} ${tx} ${mid} ${tx} ${far}`;a=up?90:-90;var ey=far}
   const ex=left||right?(over?tx:tx-(left?8:-8)):tx,yy=left||right?(over?ty-14:ty):ey,tip=`<path class="@" transform="translate(${ex} ${yy}) rotate(${a})" d="M-11 -8L0 0L-11 8"/>`,run=`<path class="@" pathLength="1" d="${d}"/>`;
   out+=`<g style="--wait:${i*.09}s">${run.replace('@','run edge')}${tip.replace('@','tip edge')}${run.replace('@','run')}${tip.replace('@','tip')}</g>`});
  svg.innerHTML=out});
 if(maps.length){draw();addEventListener('resize',draw);addEventListener('load',draw);document.fonts?.ready.then(draw);const see=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');see.unobserve(e.target)}}),{threshold:.15});maps.forEach(m=>{see.observe(m);new ResizeObserver(draw).observe(m)})}}
const calm=matchMedia('(prefers-reduced-motion: reduce)');calm.addEventListener('change',()=>location.reload());
if(calm.matches||!$('[data-scene]'))return;
root.classList.add('move');

const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),part=(p,a,b)=>clamp((p-a)/(b-a)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t),put=(e,x,y,r=0,s=1)=>e.style.transform=`translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) rotate(${r.toFixed(2)}deg) scale(${s.toFixed(4)})`;
/* a smooth line through points [time, value, value...] */
const line=pts=>t=>{const n=pts.length;if(t<=pts[0][0])return pts[0].slice(1);if(t>=pts[n-1][0])return pts[n-1].slice(1);let i=0;while(t>pts[i+1][0])i++;const a=pts[i],b=pts[i+1],h=b[0]-a[0],u=(t-a[0])/h,slope=(j,k)=>{if(j==0||j==n-1)return 0;const l=pts[j-1],r=pts[j+1];return(r[k]-l[k])/(r[0]-l[0])};
 return a.slice(1).map((v,q)=>{const k=q+1,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*v+(u3-2*u2+u)*h*slope(i,k)+(-2*u3+3*u2)*b[k]+(u3-u2)*h*slope(i+1,k)})};

let W,H,small;
/* One Dip for the whole trip. He and the waves in front of him sit above every scene, so no join can cut him in two. */
const front=document.createElement('div');front.className='front';const dip=$('.hero'),drops=$$('.drops i'),sea=$('.surf.sea'),stream=$('.surf.stream');front.append(dip,$('.drops'),sea,stream);$('main').append(front);
const place=(x,y,r=0,s=1)=>put(dip,x*W-dip.w/2,y*H-dip.h/2,r,s);
const splash=(t,x,y,size)=>drops.forEach((d,i)=>{const a=(i-3)/3;put(d,x+a*size*(.25+.55*t),y-Math.sin(Math.PI*t)*H*(.2-.045*Math.abs(i-3)),a*40,.6+.7*(1-Math.abs(a)));d.style.opacity=t>0&&t<1?Math.sin(Math.PI*t):0});
/* The sea, the seabed and the way back up are one drawing that three scenes share */
const sea1=(()=>{const st=$('.dive .stage'),river=$('.journey .stage'),world=$('.world'),bed=$('.bed'),intro=$('.intro'),belief=$('.belief'),shoal=$('.shoal'),sun=$('.sun',st),clouds=$$('.cloud',st),sky=$('.sky',st),tm=$('.tint.m'),tb=$('.tint.b');
 const o={down:0,along:0,rise:0};o.trip=p=>ease(part(p,.01,.14))+ease(part(p,.27,.41))+ease(part(p,.54,.68));
 o.show=()=>{const cam=ease(part(o.down,.16,.86))*H*1.24-o.rise*H*1.4,u=o.trip(o.along),pan=u*.9+o.along*.45,q=o.down;
  put(world,0,-cam);put(bed,-pan*W,0);put(sea,0,-cam);put(sky,0,-cam);put(intro,0,-cam*1.08);put(belief,-u*W*1.05,-cam);belief.style.opacity=1-(small?part(u,.02,.2):part(u,.08,.4));put(sun,0,-cam*.45);clouds.forEach((c,i)=>put(c,q*W*(.05+i*.03),-cam*(.5+i*.08)));put(shoal,(mix(-.25,small?.5:.34,q)-pan*1.15)*W,-cam);
  tm.style.opacity=part(u,1,2);tb.style.opacity=part(u,2,3);
  river.classList.toggle('off',o.rise<=0);st.classList.toggle('off',o.rise>=1);const lift=-(1-o.rise)*H*1.4;put(river,0,lift);put(stream,0,lift);if(o.rise<=0)stream.style.opacity=0;sea.style.visibility=o.along>0?'hidden':'';st.classList.toggle('deep',o.along>0)};return o})();

const make={
 dive(){let way;return{size(){dip.w=dip.offsetWidth;dip.h=dip.offsetHeight;
   /* where Dip is on the screen: x and y of the middle, and the tilt */
   way=line(small?[[0,.56,.765,-3],[.13,.55,.6,-26],[.25,.6,.5,4],[.37,.62,.66,44],[.56,.44,.42,22],[.78,.56,.235,-8],[1,.6,.255,-3]]:[[0,.755,.66,-3],[.13,.74,.45,-26],[.25,.75,.36,4],[.37,.765,.6,46],[.56,.8,.5,26],[.78,.775,.62,-10],[1,.77,.64,-3]])},
  draw(p,on){sea1.down=p;sea1.show();if(!on)return;const[x,y,r]=way(p),cam=ease(part(p,.16,.86))*H*1.24;place(x,y,r);dip.classList.toggle('glad',p>.07&&p<.35);splash(part(p,.3,.46),x*W,H*(small?.79:.68)-cam,dip.w)}}},
 /* along the seabed: each subject swims in from the right while the water changes colour, then Dip swims up into the river */
 subjects(sec){const st=$('.stage',sec),panels=$$('.panel',sec),phone=$('.phone',sec),shots=$$('.shot',phone);let ph,way,k;
  const edge=(e,crest,y,rise)=>{e.style.clipPath=y<=-rise?'none':`inset(${Math.max(0,y)}px 0 0)`;crest.style.transform=`translate3d(${(y*.35).toFixed(1)}px,${(y-rise+1).toFixed(1)}px,0)`};
  return{size(){ph=phone.offsetHeight-18;k=$.swim/dip.w;const s=small?.5:W<=1000?.36:.5,x=small?.17:W<=1000?.55:.565,y=small?.74:W<=1000?.8:.76;
    way=line([[0,small?.6:.77,small?.255:.64,-3,1],[.08,x+.05,y-.16,14,s*1.25],[.15,x,y,4,s],[.27,x,y-.02,-4,s],[.34,x+.03,y-.12,-16,s],[.41,x,y,8,s],[.54,x,y-.02,-4,s],[.61,x+.03,y-.12,-16,s],[.68,x,y,8,s],[.8,x,y-.03,-8,s],[.88,.46,.6,-38,mix(s,k,.4)],[.925,.48,.51,-30,k],[.96,.5,.455,0,k],[1,.5,small?.845:.86,10,k]])},
   draw(p,on){const rise=ease(part(p,.8,1)),u=sea1.trip(p);sea1.along=p;sea1.rise=rise;sea1.show();st.classList.toggle('off',p<=0||rise>=1);const y=rise*H*1.4;
    panels.forEach((q,i)=>{const d=i+1-u,a=clamp(1.3-Math.abs(d)*4.6)*(small?1-part(rise,.02,.16):1);put(q,d*W*.8,y);q.style.opacity=a;q.style.visibility=a?'':'hidden';$('.big',q).style.transform=`translate3d(${(d*W*.35-p*W*.06).toFixed(1)}px,-50%,0)`});
    const came=1-ease(part(u,.35,1));put(phone,came*W*(small?1:.6),y,came*10);
    shots.forEach((q,i)=>{const w=i?mix(ph+40,-30,ease(part(u,i,i+1))):-30;q.style.visibility=w>ph+20?'hidden':'';edge(q.lastElementChild,q.firstElementChild,w,15)});
    if(!on)return;stream.style.opacity=part(p,.965,1);const[a,b,r,s]=way(p);place(a,b,r,s);dip.classList.toggle('glad',p>.93);splash(part(p,.935,.985),a*W,H*(small?.66:.7)-(1-rise)*H*1.4,dip.w*k*1.5)}}},
 river(sec){const track=$('.track',sec),night=$('.night',sec),land=$('.land',night),dark=$('.dark',night),stars=$('.stars',night),moon=$('.moon',night),ring=$('.ring',sec),gate=$('.gate',sec),say=$('.say',gate),dusk=$('.dusk',sec),lilac=$('.lilac',sec),sun=$('.sun',sec),clouds=$$('.stage>.cloud',sec),trees=$('.stage>.trees',sec),bank=$('.stage>.bank',sec),wet=$('.stage>.water .crest',sec);let gap,rw,rh,gx,gy,full,wl,sx,k;
  return{size(){k=$.swim/dip.w;gap=parseFloat(getComputedStyle(gate).left)/5.5;sx=Math.min(W*.92,W/2+gap/2)-sun.offsetLeft-sun.offsetWidth/2;rw=ring.offsetWidth;rh=ring.offsetHeight;wl=H*(small?.66:.7);const g=$('img',gate),hs=g.offsetHeight/1.15;gy=wl+hs*.17-rh*.83+rh*.434;gx=gap*5.5;full=Math.hypot(W/2,Math.max(gy,H-gy))/(rh*.294)+.3},
   draw(all,on,far){
    /* 6.3 screens of river, then Dip's night, then a look up at the stars while the next words arrive */
    const p=clamp(far/6.3),up=ease(part(far,6.4,7.35));
    /* wait a little at every house */
    const go=part(p,.03,.8)*5,step=Math.min(4.9999,go),n=Math.floor(step),f=step-n,at=go>=5?5:n+ease(part(f,.24,.94)),left=W/2-gap*(at+.5);
    put(track,left,0);trees.style.backgroundPositionX=-at*gap*.32+'px';bank.style.backgroundPositionX=-at*gap+'px';wet.style.webkitMaskPositionX=wet.style.maskPositionX=-at*gap+'px';clouds.forEach((c,i)=>put(c,-at*gap*(.07+i*.03)+i*W*.05,0));
    const d=ease(part(at,1.6,4.6));lilac.style.opacity=ease(part(at,1.2,2.6));dusk.style.opacity=ease(part(at,2.7,4.4));/* the sun sinks a little and fades into the evening before it could pass behind the words */put(sun,sx,d*H*.1);sun.style.opacity=1-ease(part(at,1.7,2.7));
    /* the gate opens onto the night */
    const open=part(p,.84,.985),s=mix(1,full,open*open*(1.6-.6*open)),cx=left+gx,r=rh*.294*s;ring.style.visibility=cx<W+rw&&open<1?'':'hidden';put(ring,cx-rw/2,gy-rh*.434,0,s);night.style.clipPath=open>=1?'none':`circle(${r.toFixed(1)}px at ${cx.toFixed(1)}px ${gy.toFixed(1)}px)`;night.style.visibility=cx<W+rw?'':'hidden';say.style.opacity=1-part(open,0,.22);
    put(land,0,up*H*.66);dark.style.opacity=up;stars.style.opacity=1-up*.55;put(moon,0,up*H*.05-Math.max(0,far-7)*H);
    if(!on)return;stream.style.opacity=1-part(open,.35,.7);drops.forEach(q=>q.style.opacity=0);
    /* Dip hops between houses and jumps through at the end */
    const hop=at<5?Math.sin(Math.PI*part(f,.3,.9)):0,vel=at<5?Math.cos(Math.PI*part(f,.3,.9))*(f>.3&&f<.9?1:0):0,base=H*(small?.845:.86),jump=ease(part(p,.8,.9)),down=ease(part(p,.9,1));
    const y=mix(mix(base-hop*H*.075,gy,jump),H*.8,down)+up*H*.66;place(mix(.5,small?.5:.52,jump),y/H,mix(10,0,part(p,0,.03))-vel*15-Math.sin(Math.PI*jump)*24+Math.sin(Math.PI*down)*18,k*mix(1,mix(.72,1.25,down),jump));dip.classList.toggle('glad',p<.02||p>.8&&p<.95)}}},
 dawn(sec){const sun=$('.sun',sec),clouds=$$('.cloud',sec);return{size(){},draw(p){put(sun,0,mix(H*.24,-H*.03,p));clouds.forEach((c,i)=>put(c,mix(-1,1,p)*W*(.05+i*.04),0))}}}
};
const all=$$('[data-scene]').map(sec=>({sec,...make[sec.dataset.scene](sec)}));
function size(){W=root.clientWidth;H=$('.stage').offsetHeight;small=innerWidth<=760;$.swim=Math.min(W*.4,innerHeight*.3);all.forEach(a=>{const r=a.sec.getBoundingClientRect();a.top=r.top+scrollY;a.high=r.height;a.pin=!!$('.stage',a.sec);a.size();a.was=null})}
let now=scrollY,before=0,busy=0;
function frame(t){const dt=Math.min(50,t-before||16);before=t;const to=scrollY;now+=(to-now)*(1-Math.exp(-dt/85));if(Math.abs(to-now)<.3||Math.abs(to-now)>H*3)now=to;
 const pins=all.filter(a=>a.pin),here=pins.findLast(a=>now>=a.top)||pins[0];
 for(const a of all){/* a scene that is not pinned runs from entering the screen to its own end */const far=(now-a.top)/H,p=a.pin?clamp(far*H/a.high):clamp((far+1)*H/a.high),key=p+(a==here)*9;if(key!==a.was){a.was=key;a.draw(p,a==here,Math.max(0,far))}}
 if(now!==to)requestAnimationFrame(frame);else busy=0}
const wake=()=>{if(!busy){busy=1;before=performance.now();requestAnimationFrame(frame)}};
let wide=0,tall=0;const again=()=>{/* a phone's address bar changes only the height a little: that needs no new layout */if(innerWidth==wide&&Math.abs(innerHeight-tall)<140&&'ontouchstart'in window)return;wide=innerWidth;tall=innerHeight;size();wake()};
/* the layers do not scroll, so the keyboard brings its own scene into view */
$('.dive').addEventListener('focusin',e=>{const to=e.target.closest('.belief')?H*2:0;if(Math.abs(scrollY-to)>H*.3)scrollTo(0,to)});
again();addEventListener('scroll',wake,{passive:true});addEventListener('resize',again);addEventListener('load',()=>{size();wake()});document.fonts?.ready.then(()=>{size();wake()});
})();
