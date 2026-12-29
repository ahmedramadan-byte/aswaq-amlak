{
/* Aswaq War Room · Khaldiya-style rotating screens: project, souqs & delay, quality & registers, and one sub-project screen per souq */
const W={"start":"2026-12-13","tfc":"2027-12-12","curve":[["2026-12-13",0.05],["2026-12-20",0.65],["2026-12-27",1.14],["2027-01-03",1.88],["2027-01-10",2.56],["2027-01-17",2.87],["2027-01-24",3.4],["2027-01-31",4.13],["2027-02-07",5.08],["2027-02-14",5.73],["2027-02-21",6.84],["2027-02-28",8.19],["2027-03-07",9.36],["2027-03-14",10.28],["2027-03-21",12.17],["2027-03-28",14.06],["2027-04-04",15.94],["2027-04-11",18.0],["2027-04-18",19.57],["2027-04-25",20.72],["2027-05-02",21.97],["2027-05-09",24.47],["2027-05-16",25.63],["2027-05-23",27.33],["2027-05-30",30.77],["2027-06-06",35.14],["2027-06-13",41.05],["2027-06-20",44.77],["2027-06-27",50.22],["2027-07-04",56.71],["2027-07-11",59.7],["2027-07-18",64.03],["2027-07-25",67.13],["2027-08-01",71.53],["2027-08-08",78.49],["2027-08-15",80.98],["2027-08-22",81.44],["2027-08-29",84.18],["2027-09-05",87.12],["2027-09-12",91.42],["2027-09-19",98.16],["2027-09-26",98.62],["2027-10-03",98.76],["2027-10-10",98.9],["2027-10-17",99.04],["2027-10-24",99.17],["2027-10-31",99.3],["2027-11-07",99.42],["2027-11-14",99.54],["2027-11-21",99.67],["2027-11-28",99.78],["2027-12-05",99.89],["2027-12-12",100]],"sc":{"SAE":{"value":0.354,"curve":[["2026-12-13",0.03],["2026-12-20",0.33],["2026-12-27",0.41],["2027-01-03",0.59],["2027-01-10",0.74],["2027-01-17",0.9],["2027-01-24",1.58],["2027-01-31",2.79],["2027-02-07",5.16],["2027-02-14",6.24],["2027-02-21",8.37],["2027-02-28",10.64],["2027-03-07",11.94],["2027-03-14",13.14],["2027-03-21",13.72],["2027-03-28",15.79],["2027-04-04",18.38],["2027-04-11",21.24],["2027-04-18",22.47],["2027-04-25",23.06],["2027-05-02",23.54],["2027-05-09",24.59],["2027-05-16",25.67],["2027-05-23",26.42],["2027-05-30",27.86],["2027-06-06",32.52],["2027-06-13",34.21],["2027-06-20",34.56],["2027-06-27",36.31],["2027-07-04",41.33],["2027-07-11",43.88],["2027-07-18",45.06],["2027-07-25",47.92],["2027-08-01",53.53],["2027-08-08",63.25],["2027-08-15",66.89],["2027-08-22",67.69],["2027-08-29",75.53],["2027-09-05",82.35],["2027-09-12",91.53],["2027-09-19",98.48],["2027-09-26",99.54],["2027-10-03",99.63],["2027-10-10",99.71],["2027-10-17",99.79],["2027-10-24",99.87],["2027-10-31",99.9],["2027-11-07",99.93],["2027-11-14",99.96],["2027-11-21",99.99],["2027-11-28",100],["2027-12-05",100],["2027-12-12",100]]},"SJR":{"value":0.3667,"curve":[["2026-12-13",0.0],["2026-12-20",0.0],["2026-12-27",0.02],["2027-01-03",0.12],["2027-01-10",0.23],["2027-01-17",0.34],["2027-01-24",0.8],["2027-01-31",0.99],["2027-02-07",1.05],["2027-02-14",1.29],["2027-02-21",1.86],["2027-02-28",2.43],["2027-03-07",3.9],["2027-03-14",4.36],["2027-03-21",6.88],["2027-03-28",8.53],["2027-04-04",10.15],["2027-04-11",11.64],["2027-04-18",13.83],["2027-04-25",14.59],["2027-05-02",15.56],["2027-05-09",17.43],["2027-05-16",18.35],["2027-05-23",19.13],["2027-05-30",24.16],["2027-06-06",26.75],["2027-06-13",31.45],["2027-06-20",34.86],["2027-06-27",37.0],["2027-07-04",39.37],["2027-07-11",44.26],["2027-07-18",55.48],["2027-07-25",61.46],["2027-08-01",68.67],["2027-08-08",79.56],["2027-08-15",83.1],["2027-08-22",83.38],["2027-08-29",83.49],["2027-09-05",83.6],["2027-09-12",87.11],["2027-09-19",100],["2027-09-26",100],["2027-10-03",100],["2027-10-10",100],["2027-10-17",100],["2027-10-24",100],["2027-10-31",100],["2027-11-07",100],["2027-11-14",100],["2027-11-21",100],["2027-11-28",100],["2027-12-05",100],["2027-12-12",100]]},"UBK":{"value":0.2793,"curve":[["2026-12-13",0.0],["2026-12-20",0.0],["2026-12-27",0.02],["2027-01-03",0.16],["2027-01-10",0.3],["2027-01-17",0.44],["2027-01-24",0.58],["2027-01-31",1.2],["2027-02-07",1.4],["2027-02-14",2.0],["2027-02-21",2.59],["2027-02-28",3.97],["2027-03-07",4.7],["2027-03-14",5.92],["2027-03-21",8.78],["2027-03-28",10.9],["2027-04-04",12.38],["2027-04-11",14.32],["2027-04-18",15.53],["2027-04-25",17.87],["2027-05-02",20.44],["2027-05-09",25.94],["2027-05-16",27.57],["2027-05-23",31.89],["2027-05-30",36.4],["2027-06-06",43.72],["2027-06-13",57.89],["2027-06-20",67.14],["2027-06-27",82.86],["2027-07-04",98.14],["2027-07-11",99.66],["2027-07-18",99.8],["2027-07-25",99.95],["2027-08-01",100],["2027-08-08",100],["2027-08-15",100],["2027-08-22",100],["2027-08-29",100],["2027-09-05",100],["2027-09-12",100],["2027-09-19",100],["2027-09-26",100],["2027-10-03",100],["2027-10-10",100],["2027-10-17",100],["2027-10-24",100],["2027-10-31",100],["2027-11-07",100],["2027-11-14",100],["2027-11-21",100],["2027-11-28",100],["2027-12-05",100],["2027-12-12",100]]}},"sf":{"SAE":{"start":"2026-12-13","finish":"2027-12-05","n":96,"crit":50},"SJR":{"start":"2026-12-13","finish":"2027-09-30","n":97,"crit":0},"UBK":{"start":"2026-12-27","finish":"2027-09-06","n":97,"crit":0}},"souqs":[{"code":"SAE","name":"Souq Al Estiqlal","addr":"Bldg 509 · Rd 1534 · Isa Town","c":"#5b9bf0"},{"code":"SJR","name":"Souq Al Jerdab","addr":"Bldg 895 · Rd 1614 · Isa Town","c":"#b18cf0"},{"code":"UBK","name":"Souq Ubai Bin Ka'ab","addr":"Bldg 40 · Rd 1304 · Isa Town","c":"#2ee6a6"}],"crit":55,"n":348,"ms":8,"pkgOrder":["Demolition works","Sub-Structure works","Super-structure works","Roof waterproofing works","MEP Works","Finishing works","External Works"],"news":["Commencement Date 13-Dec-2026, confirmed by Amlak letter PD/LET/202611/005.","Possession of all three souqs (SAE, SJR, UBK) granted from 1-Dec-2026.","Amlak: no permanent works until the Contract is executed and insurances and bonds are approved.","Wayleaves: SAE CPO/23/2026 cleared 21-Apr-2026, CPO extending validity to end-Dec-2026, issue awaited on contractor details; SJR CPO/90/2026 pending WDD (MEB reminder to CPO 26-Nov-2026); UBK CPO/91/2026 cleared 1-Nov-2026, Municipality and GDT clearances by the contractor.","EWA meter removal: UBK S20261101334 water and electricity meters removed; SAE S20261101333 water and electricity meters removed, existing service pipes inside the plot remain; SJR S20261101195 water meter removed, electricity removal still in process with EWA.","Building permits cleared post-issuance audit: SJR NC/533/2026 and UBK NC/1220/2026 on 16-Sep-2026, SAE NC/1244/2026 on 4-Oct-2026.","Building permits expire Aug-2027, before completion; renewal to be lodged by 31-May-2027.","IFC drawings issued 06-Dec-2026 under MEB/Post/SKYLINE/26-002, transmittal TR-003, 251 sheets; MEB e-stamped set issued 22-Dec-2026.","Baseline programme Rev-02 issued to the Contractor on 27-Dec-2026, finishing on the Time for Completion, 12-Dec-2027. Formal consent follows the Employer's written approval.","Rev-02 planned readiness for Taking-Over: UBK 06-Sep-2027, SJR 30-Sep-2027, SAE 05-Dec-2027.","Rev-02 planned progress at 27-Dec-2026: 1.1% overall. Actual progress will be shown once the first progress update is reported."],"ifc":{"cols":["General","SAE","SJR","UBK"],"rows":[["Architectural",0,39,41,37],["Structural",10,9,8,4],["Electrical / ELV",0,16,17,14],["Mechanical / Plumbing / FF / LPG",0,19,19,15],["Survey (for information)",0,1,1,1]]},"ifcSrc":"IFC issue, project e-mails to 28-Dec-2026 · TR-003, 251 sheets","video":{"file":"vid/site.mp4","caption":"Pre-construction condition · SAE · SJR · UBK","date":"2026-12-08"},"source":"Sources: baseline programme Rev-02 issued 27-Dec-2026 (348 activities and milestones; formal consent follows the Employer's approval); planned curves weighted from Rev-02; actual progress shown only once reported; registers and site diaries as entered on this portal."};
const P=window.__portal;
const RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,PI=Math.PI,NS='http://www.w3.org/2000/svg';
const $=i=>document.getElementById(i);
const pd=s=>new Date(String(s).slice(0,10)+'T00:00:00');
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>iso(new Date());
const addD=(s,n)=>iso(new Date(pd(s).getTime()+n*864e5));
const days=(a,b)=>Math.round((pd(b)-pd(a))/864e5);
const fd=s=>{const d=pd(s);return isNaN(d)?String(s||''):d.toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'2-digit'})};
const fl=s=>{const d=pd(s);return isNaN(d)?String(s||''):d.toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'})};
function el(t,a,p){const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e;}
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=v=>v==null||v===''||!isFinite(+v)?null:+v;
const dash=x=>x==null?'—':String(x);
const f1=v=>v==null?'—':(+v).toFixed(1);
const sgn=n=>n==null?'—':(n>0?'+':n<0?'−':'±')+Math.abs(n);
const KEYS=['SAE','SJR','UBK'];
const SQ={};W.souqs.forEach(s=>SQ[s.code]=s);
const CUR={ALL:{value:0,curve:W.curve}};KEYS.forEach(k=>CUR[k]=W.sc[k]);
const TOTV=KEYS.reduce((a,k)=>a+CUR[k].value,0);
const pvAt=(C,d)=>{if(d<=C[0][0])return C[0][1];for(let i=1;i<C.length;i++)if(d<=C[i][0]){const a=+pd(C[i-1][0]),b=+pd(C[i][0]),t=+pd(d);return C[i-1][1]+(C[i][1]-C[i-1][1])*(t-a)/(b-a)}return 100};
const esAt=(C,v)=>{if(v<=C[0][1])return C[0][0];for(let i=1;i<C.length;i++)if(v<=C[i][1]){const a=+pd(C[i-1][0]),b=+pd(C[i][0]),dv=C[i][1]-C[i-1][1];return iso(new Date(a+(dv?(v-C[i-1][1])/dv:0)*(b-a)))}return C[C.length-1][0]};
const ACTS=(P&&P.ACTS)||[];

/* ---------- state ---------- */
let PROG=null,KPI=null,SAMPLE=false,PHOTOS=[],VIDEO=null,CANEDIT=false,sample=null;
function sampleHist(){const F={SAE:[1.02,0.97,0.94,0.95,0.93,0.96],SJR:[1,1,0.9,0.86,0.88,0.91],UBK:[1,1,0.98,0.95,0.97,1.01]},ds=['2027-01-31','2027-02-28','2027-03-31','2027-04-30','2027-05-31','2027-06-30'];
 return ds.map((d,i)=>{const o={d};let t=0;for(const k of KEYS){o[k]=+(pvAt(CUR[k].curve,d)*F[k][i]).toFixed(2);t+=o[k]*CUR[k].value}o.v=+(t/TOTV).toFixed(2);return o})}
function sampleK(){return {asOf:'2027-06-30',wir:{total:142,approved:104,comments:21,rejected:9,pending:8},sub:{total:96,A:41,B:28,C:11,UR:12,overdue:4,avgReview:6.2},rfi:{total:38,closed:31,open:7,overdue:2,avgResponse:4.5},ncr:{total:9,closed:6,open:3},hse:{manhours:186400,lti:0,incidents:2,nearMiss:11,safe:186400}}}
function sampleDiary(){const o=[];for(let i=13;i>=0;i--){const d=addD('2027-06-30',-i),w=pd(d).getDay();o.push(w==5?{date:d,manpower:null,off:1}:{date:d,manpower:60+Math.round(25*Math.sin(i/2)+i%3*4),manpowerPlan:85,inspections:6+i%4,inspApproved:4+i%3,inspPending:2,subA:41,subB:28,subC:11,subReview:12,subOverdue:4})}return o}
const hist=()=>(SAMPLE?sampleHist():(PROG&&Array.isArray(PROG.history)?PROG.history:[])).filter(h=>h&&typeof h.d=='string').slice().sort((a,b)=>a.d<b.d?-1:1);
const K_=()=>SAMPLE?sampleK():(KPI||{});
const diary=()=>(SAMPLE?sampleDiary():((P&&P.DIARY&&P.DIARY())||[])).filter(d=>d&&d.date).slice().sort((a,b)=>a.date<b.date?-1:1);
function series(k){return hist().map(h=>({d:h.d,a:num(k=='ALL'?h.v:h[k])})).filter(h=>h.a!=null).map(h=>{const p=planAt(k,h.d);return {d:h.d,a:h.a,p,v:h.a-p,slip:HOLD()?null:days(h.d,esAt(CUR[k].curve,h.a))}})}
/* data date: latest progress update, else today */
function DD(){if(SAMPLE)return '2027-06-30';const p=PROG||{};if(typeof p.dataDate=='string'&&/^\d{4}-\d{2}-\d{2}$/.test(p.dataDate))return p.dataDate;const h=hist();return h.length?h[h.length-1].d:today()}
const HOLD=()=>!SAMPLE&&!!(PROG&&PROG.holdFc);
function planAt(k,d){const o=!SAMPLE&&PROG&&PROG.plan&&PROG.dataDate===d?num(PROG.plan[k]):null;return o!=null?o:pvAt(CUR[k].curve,d)}
function stat(k){const dd=DD(),C=CUR[k].curve,S=series(k),last=S[S.length-1];
 let a=null;if(!SAMPLE&&PROG){const x=num(k=='ALL'?PROG.actual:PROG[k]);if(x!=null)a=x}
 if(a==null&&last&&last.d===dd)a=last.a;if(a==null&&last)a=last.a;
 const p=planAt(k,dd),spi=k=='ALL'&&!SAMPLE&&PROG&&num(PROG.spi)!=null?+PROG.spi:(a!=null&&p>=0.5?a/p:null);
 const slip=!HOLD()&&a!=null&&p>=0.5?days(dd,esAt(C,a)):null;
 const b0=k=='ALL'?W.tfc:W.sf[k].finish;let fc=b0;
 if(!SAMPLE&&PROG){if(k=='ALL'&&typeof PROG.forecast=='string'&&/^\d{4}-\d{2}-\d{2}$/.test(PROG.forecast))fc=PROG.forecast;else if(PROG.fc&&typeof PROG.fc[k]=='string'&&/^\d{4}-\d{2}-\d{2}$/.test(PROG.fc[k]))fc=PROG.fc[k];else if(slip!=null&&slip<0)fc=addD(b0,-slip)}
 else if(slip!=null&&slip<0)fc=addD(b0,-slip);
 return {k,dd,p,a,spi,slip,b0,fc,delay:days(W.tfc,fc),mv:days(b0,fc),S}}
const hasA=s=>s.a!=null;
const cls=s=>s.spi==null?'am':s.spi>=0.95?'up':s.spi>=0.85?'am':'dn';

/* package planned % (duration weighted, linear within each activity) */
function pkgs(k,d){const A=ACTS.filter(a=>a[2]==k),G={};A.forEach(a=>{(G[a[3]]=G[a[3]]||[]).push(a)});
 return W.pkgOrder.filter(n=>G[n]).map(n=>{const L=G[n];let w=0,e=0;L.forEach(a=>{const du=Math.max(1,days(a[5],a[6]));w+=du;e+=du*Math.max(0,Math.min(1,days(a[5],d)/du))});
  const act=!SAMPLE&&PROG&&PROG.pk&&PROG.pk[k]?num(PROG.pk[k][n]):null;
  return {name:n,planned:w?e/w*100:0,actual:SAMPLE?Math.max(0,Math.min(100,e/w*100*.93)):act,start:L.reduce((m,a)=>a[5]<m?a[5]:m,'9'),finish:L.reduce((m,a)=>a[6]>m?a[6]:m,''),n:L.length,crit:L.filter(a=>a[7]).length}})}

/* ---------- shared drawing ---------- */
const tapeH=a=>{const h=a.map(r=>`<span class="it"><span class="sy">${esc(r[0])}</span> <b>${esc(r[1])}</b> <span class="${r[3]||''}">${esc(r[2])}</span></span>`).join('');return h+h;};
function gauge(svg,o){svg.innerHTML='';const cx=130,cy=112,r=94,a0=-210,a1=30;const ang=v=>a0+(Math.max(o.min,Math.min(o.max,v))-o.min)/(o.max-o.min)*(a1-a0);
 const pt=(a,rr)=>[cx+rr*Math.cos(a*PI/180),cy+rr*Math.sin(a*PI/180)];
 const arc=(v0,v1,rr)=>{const[x0,y0]=pt(ang(v0),rr),[x1,y1]=pt(ang(v1),rr);return `M${x0},${y0} A${rr},${rr} 0 ${(ang(v1)-ang(v0))>180?1:0} 1 ${x1},${y1}`;};
 o.zones.forEach(z=>el('path',{d:arc(z[0],z[1],r),stroke:z[2],'stroke-width':14,fill:'none'},svg));
 for(let i=0;i<=o.ticks*2;i++){const v=o.min+(o.max-o.min)*i/(o.ticks*2),a=ang(v),maj=i%2===0,[x0,y0]=pt(a,r-11),[x1,y1]=pt(a,r-(maj?22:17));el('line',{x1:x0,y1:y0,x2:x1,y2:y1,stroke:'#a9b8cc','stroke-width':maj?2:1},svg);
  if(maj){const[tx,ty]=pt(a,r-34);const t=el('text',{x:tx,y:ty+4,'text-anchor':'middle',class:'ax'},svg);t.textContent=o.fmt(v);}}
 if(o.mark!=null){const[mx,my]=pt(ang(o.mark),r+12);const g=el('g',{transform:`translate(${mx},${my}) rotate(${ang(o.mark)+90})`},svg);el('path',{d:'M-6,-7 L6,-7 L0,4 Z',fill:'#5b9bf0'},g);}
 const nd=el('g',{},svg);el('path',{d:`M${cx},${cy-4} L${cx+r-20},${cy} L${cx},${cy+4} Z`,fill:'#ff5c5c'},nd);
 el('circle',{cx,cy,r:9,fill:'#f4f7fb'},svg);el('circle',{cx,cy,r:4,fill:'#050b14'},svg);
 const set=v=>nd.setAttribute('transform',`rotate(${ang(v)} ${cx} ${cy})`);set(o.min);return set;}
function sweep(set,min,max,target){if(RM){set(target);return;}let t0=null;const dur=2800;
 (function f(ts){if(!t0)t0=ts;const k=Math.min(1,(ts-t0)/dur);set(k<.45?min+(max-min)*Math.sin(k/.45*PI/2):max+(target-max)*(1-Math.pow(1-(k-.45)/.55,3)));if(k<1)requestAnimationFrame(f);})(performance.now());}
function gaugePair(ids,s){
 const sS=gauge($(ids[0]),{min:0,max:100,ticks:5,fmt:v=>Math.round(v),zones:[[0,100,'#163452']],mark:s.p});
 $(ids[0]+'v').textContent=hasA(s)?s.a.toFixed(2)+'%':'—';$(ids[0]+'c').textContent='Plan '+s.p.toFixed(2)+'% (blue mark)'+(hasA(s)?'':' · actual awaited');
 const sP=gauge($(ids[1]),{min:.5,max:1.5,ticks:4,fmt:v=>v.toFixed(2),zones:[[.5,.85,'#7a2a2a'],[.85,.95,'#7a5a1d'],[.95,1.5,'#1d5a3d']]});
 $(ids[1]+'v').textContent=s.spi==null?'n/a':s.spi.toFixed(2);$(ids[1]+'c').textContent=s.spi==null?(hasA(s)?'Planned value still below 0.5%':'Starts with the first progress update'):'Target 0.95 or above';
 return ()=>{sweep(sS,0,100,hasA(s)?s.a:0);sweep(sP,.5,1.5,s.spi==null?.5:s.spi);};}
/* S-curve: planned (blue), actual (green), completion line, pulsing TODAY */
function curve(g,C,S,s,label){g.innerHTML='';const W_=760,H=330,L=48,R=14,T=14,B=30;
 const t0=+pd(C[0][0]),t1=Math.max(+pd(C[C.length-1][0]),+pd(W.tfc)+7*864e5);const X=t=>L+(t-t0)/(t1-t0)*(W_-L-R),Y=v=>T+(1-v/100)*(H-T-B);
 [0,50,100].forEach(v=>{el('line',{x1:L,x2:W_-R,y1:Y(v),y2:Y(v),stroke:'#1d3552'},g);const t=el('text',{x:L-6,y:Y(v)+4,'text-anchor':'end',class:'ax'},g);t.textContent=v+'%';});
 let mo=new Date(pd(C[0][0]).getFullYear(),pd(C[0][0]).getMonth()+1,1),i=0;while(mo.getTime()<t1){if(i%2===0){const t=el('text',{x:X(mo.getTime()),y:H-8,'text-anchor':'middle',class:'ax'},g);t.textContent=mo.toLocaleDateString('en-GB',{month:'short',year:'2-digit'});}mo=new Date(mo.getFullYear(),mo.getMonth()+1,1);i++;}
 const xc=X(+pd(W.tfc));el('line',{x1:xc,x2:xc,y1:T,y2:H-B,stroke:'#ff5c5c','stroke-dasharray':'5 4'},g);const tc=el('text',{x:xc-6,y:H-B-8,'text-anchor':'end',class:'ax',fill:'#ff5c5c'},g);tc.textContent='Completion '+fd(W.tfc);
 if(s.k!='ALL'){const xb=X(+pd(s.b0));el('line',{x1:xb,x2:xb,y1:T+40,y2:H-B,stroke:'#a9b8cc','stroke-dasharray':'2 4'},g);const tb=el('text',{x:xb-6,y:T+52,'text-anchor':'end',class:'ax'},g);tb.textContent='Rev-02 finish '+fd(s.b0);}
 const path=(pts,st)=>el('path',Object.assign({d:pts.map((p,j)=>(j?'L':'M')+X(+pd(p[0])).toFixed(1)+','+Y(p[1]).toFixed(1)).join(' '),fill:'none','stroke-linejoin':'round'},st),g);
 el('path',{d:'M'+X(+pd(C[0][0]))+','+Y(0)+' '+C.map(p=>'L'+X(+pd(p[0])).toFixed(1)+','+Y(p[1]).toFixed(1)).join(' ')+' L'+X(+pd(C[C.length-1][0]))+','+Y(0)+'Z',fill:'#5b9bf014'},g);
 const pp=path(C,{stroke:'#5b9bf0','stroke-width':4});
 if(S.length)path([[S[0].d<C[0][0]?S[0].d:C[0][0],0]].concat(S.map(x=>[x.d,x.a])),{stroke:'#2ee6a6','stroke-width':4});
 [['#5b9bf0',label],['#2ee6a6','Actual (progress updates)']].forEach((l,j)=>{const y=T+12+j*18;el('line',{x1:L+12,x2:L+40,y1:y,y2:y,stroke:l[0],'stroke-width':3},g);const t=el('text',{x:L+48,y:y+4,class:'ax'},g);t.textContent=l[1];});
 const v=hasA(s)?s.a:s.p,xd=X(+pd(s.dd));el('line',{x1:xd,x2:xd,y1:T,y2:H-B,stroke:'#ffa500','stroke-opacity':.5},g);el('circle',{cx:xd,cy:Y(v),r:7,fill:'#ffa500'},g);const ring=el('circle',{cx:xd,cy:Y(v),r:7,fill:'none',stroke:'#ffa500','stroke-width':3,class:'ring'},g);
 const ta=el('text',{x:xd+14,y:Y(v)-10,class:'ax',fill:'#ffa500'},g);ta.textContent=(s.dd==today()?'TODAY':'DATA DATE')+' · plan '+s.p.toFixed(2)+'%'+(hasA(s)?' · actual '+s.a.toFixed(2)+'%':'');
 return ()=>{if(RM)return;const L0=pp.getTotalLength();pp.style.transition='none';pp.style.strokeDasharray=L0;pp.style.strokeDashoffset=L0;pp.getBoundingClientRect();pp.style.transition='stroke-dashoffset 2.6s ease-out';requestAnimationFrame(()=>pp.style.strokeDashoffset=0);};}
function countdown(ids,target){const ms=pd(target)-new Date()+864e5-1;if(ms>0){$(ids[0]).textContent=Math.floor(ms/864e5);$(ids[1]).textContent=String(Math.floor(ms%864e5/36e5)).padStart(2,'0');$(ids[2]).textContent=String(Math.floor(ms%36e5/6e4)).padStart(2,'0');$(ids[3]).textContent=String(Math.floor(ms%6e4/1e3)).padStart(2,'0');}}
function compBox(pre,s,vsLabel){const late=s.delay,sq=s.k!='ALL'&&!s.S.length;$(pre+'fcd').textContent=fl(s.fc);const b=$(pre+'fcb');
 b.textContent=late>0?late+' DAYS LATE':late<0?(-late)+(sq?' DAYS BEFORE COMPLETION':' DAYS AHEAD'):'ON TIME FOR COMPLETION';b.style.color=b.style.borderColor=late>0?'var(--red)':late<0?'var(--green)':'var(--amber)';
 $(pre+'fcv').textContent=vsLabel;}

/* ---------- site view: Ken Burns photo slideshow (Khaldiya style), video, or placeholder ---------- */
const CAMS={};
function photoSrc(p){if(p.file&&/^photos\/[\w.-]+$/.test(p.file))return p.file;if(/^\/_blob\//.test(p.url||''))return p.url;if(p.id)return '/_blob/'+encodeURIComponent(p.id);return null}
function camFill(pre,souq){const box=$(pre+'ph');if(!box)return;
 let L=PHOTOS.filter(p=>photoSrc(p)&&(!souq||p.souq==souq));if(souq&&!L.length)L=[];
 L=L.slice().sort((a,b)=>(a.date||'')<(b.date||'')?1:-1).slice(0,12);
 if(!souq&&!SAMPLE&&VIDEO&&(VIDEO.file||VIDEO.id))L=[];
 const key=souq+'|'+L.map(p=>photoSrc(p)).join(',')+'|'+(VIDEO&&(VIDEO.file||VIDEO.id)||'');if(CAMS[pre]&&CAMS[pre].key===key)return;
 const st=CAMS[pre]={key,n:0,caps:[],kind:'none'};
 const title=$(pre+'camt');
 if(L.length){st.kind='photos';st.n=L.length;st.caps=L.map(p=>[p.date?fd(p.date):'',p.souq||'',p.caption||'Site progress'].filter(Boolean).join(' · '));
  box.innerHTML=L.map((p,i)=>`<img alt="${esc(p.caption||'Site photo')}" src="${esc(photoSrc(p))}" data-i="${i}">`).join('');
  title.textContent=(souq?souq+' SITE':'SITE')+' · '+(L[0].date?fd(L[0].date).toUpperCase():'PHOTOS');return}
 const v=VIDEO&&!souq?VIDEO:(!souq?{file:W.video.file,caption:W.video.caption,date:W.video.date}:null);
 const vs=v?(v.file&&/^vid\/[\w.-]+$/.test(v.file)?v.file:(v.id?'/_blob/'+encodeURIComponent(v.id):null)):null;
 if(vs&&!/^image\//.test(v.type||'')){st.kind='video';title.textContent='SITE · VIDEO';$(pre+'cap').textContent=(v.caption||'Site')+(v.date?' · '+fd(v.date):'');
  box.innerHTML=`<video src="${esc(vs)}" autoplay muted loop playsinline style="object-fit:contain;background:#000"></video>`;const vv=box.querySelector('video');vv.muted=true;const pp=vv.play();if(pp&&pp.catch)pp.catch(()=>{});vvClick(vv);$(pre+'cap').textContent+=' · click the video for sound and full screen';
  vv.addEventListener('error',()=>{if(!vv.isConnected)return;CAMS[pre]=null;VIDEO=null;W.video.file='';camFill(pre,souq)});return}
 camHolder(pre,souq);}
const FS=()=>document.fullscreenElement||document.webkitFullscreenElement||null;
function vvClick(vv){vv.style.cursor='pointer';vv.title='Click for sound and full screen';
 vv.addEventListener('click',e=>{if(FS()===vv)return;e.preventDefault();vv.currentTime=0;vv.muted=false;vv.volume=1;vv.controls=true;
  const r=vv.requestFullscreen||vv.webkitRequestFullscreen;let q=null;try{q=r?r.call(vv):(vv.webkitEnterFullscreen?vv.webkitEnterFullscreen():null)}catch(x){}
  if(q&&q.catch)q.catch(()=>{});const pp=vv.play();if(pp&&pp.catch)pp.catch(()=>{});});
 vv.addEventListener('webkitendfullscreen',()=>{vv.muted=true;vv.controls=false;});}
['fullscreenchange','webkitfullscreenchange'].forEach(ev=>document.addEventListener(ev,()=>{if(!FS()){document.querySelectorAll('#app .cam video').forEach(v=>{v.muted=true;v.controls=false;const p=v.play();if(p&&p.catch)p.catch(()=>{})});t0=performance.now();}}));
function camHolder(pre,souq){const box=$(pre+'ph'),st=CAMS[pre]||(CAMS[pre]={});st.kind='none';$(pre+'camt').textContent=(souq?souq+' ':'')+'SITE · AWAITING PHOTOS';
 const Q=souq?[SQ[souq]]:W.souqs;
 box.innerHTML=`<svg viewBox="0 0 320 220" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><defs><pattern id="gd${pre}" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0H0V16" fill="none" stroke="#12203a"/></pattern></defs><rect width="320" height="220" fill="url(#gd${pre})"/>
 ${Q.map((q,i)=>{const n=Q.length,X=n==1?127:[40,130,220][i];return `<g><rect x="${X}" y="${70+i*6}" width="66" height="${70-i*6}" fill="#0f1c30" stroke="${q.c}" stroke-width="1.5" rx="3"/><rect x="${X+8}" y="${88+i*6}" width="14" height="14" fill="${q.c}33"/><rect x="${X+28}" y="${88+i*6}" width="14" height="14" fill="${q.c}33"/><rect x="${X+48}" y="${88+i*6}" width="10" height="14" fill="${q.c}33"/><rect x="${X+22}" y="118" width="22" height="22" fill="${q.c}55"/><text x="${X+33}" y="${60+i*6}" fill="${q.c}" font-size="14" font-weight="700" text-anchor="middle">${q.code}</text><text x="${X+33}" y="158" fill="#f4f7fb" font-size="9" text-anchor="middle">${esc(q.name)}</text>${n==1?`<text x="${X+33}" y="170" fill="#6f8299" font-size="8" text-anchor="middle">${esc(q.addr)}</text>`:''}</g>`}).join('')}
 <line x1="20" y1="140" x2="300" y2="140" stroke="#1d3552"/><text x="160" y="200" fill="#6f8299" font-size="9" text-anchor="middle">Site photos will play here as a slow-zoom video once uploaded</text></svg>`;
 $(pre+'cap').textContent=souq?SQ[souq].name+' · '+SQ[souq].addr:'SAE · SJR · UBK · Isa Town';$(pre+'pc').textContent='';$(pre+'pb').style.width='0';}
const PER=4.3,XF=.9;
function camFrame(pre,ts){const st=CAMS[pre];if(!st||st.kind!='photos'||!st.n)return;const N=st.n,t=(ts/1000)%(N*PER),box=$(pre+'ph');const ims=box.children;
 for(let i=0;i<N;i++){const e=ims[i];if(!e)continue;const lt=((t-i*PER)%(N*PER)+N*PER)%(N*PER);let o=0;if(lt<PER)o=1;else if(lt<PER+XF)o=1-(lt-PER)/XF;if(N==1)o=1;const k=Math.min(lt,PER+XF)/(PER+XF);e.style.opacity=o;e.style.zIndex=lt<PER+XF?(lt<PER?1:2):0;e.style.transform=`scale(${1+.04*k}) translate(${(i%2?-1:1)*(k-.5)*1}%,0)`;}
 const c=Math.floor(t/PER)%N;$(pre+'pc').textContent='VIEW '+(c+1)+'/'+N;$(pre+'cap').textContent=st.caps[c];$(pre+'pb').style.width=((t%PER)/PER*100)+'%';}

/* ---------- SCREEN 1 · PROJECT ---------- */
let run0=null;
function r0(){const s=stat('ALL'),SS=KEYS.map(stat);
 const K=[['Physical progress',hasA(s)?s.a.toFixed(2)+'%':'—','Plan '+s.p.toFixed(2)+'%'+(hasA(s)?' · '+((s.a-s.p)>=0?'+':'')+(s.a-s.p).toFixed(2)+' pts':' · actual awaited'),hasA(s)?(s.a+0.05>=s.p?'up':'dn'):'am',true],
  ['Schedule index · SPI',s.spi==null?'n/a':s.spi.toFixed(2),s.spi==null?'Starts with the first progress update':'Target 0.95 or above',cls(s)],
  ['Finish variance',sgn(s.delay)+' d','vs Time for Completion '+fd(W.tfc),s.delay>0?'dn':'up'],
  ['Critical activities',W.crit+' / '+W.n,Math.round(W.crit/W.n*100)+'% on the critical path (zero float) in Rev-02','dn'],
  ['Activities started',(SAMPLE?'—':dash(PROG&&num(PROG.startedA)))+' / '+ACTS.filter(a=>a[5]<=s.dd).length,'actual / planned by '+fd(s.dd)+' · '+ACTS.filter(a=>a[5]>s.dd&&a[5]<=addD(s.dd,14)).length+' due in next 14 days','am']];
 $('kp').innerHTML=K.map(k=>`<div class="t"><div class="l">${k[0]}</div><div class="v m">${esc(k[1])}</div><div class="s ${k[3]}">${esc(k[2])}</div>${k[4]?'<svg viewBox="0 0 110 46" preserveAspectRatio="none" aria-hidden="true"><polyline id="mini" fill="none" stroke="#5b9bf0" stroke-width="2"/></svg>':''}</div>`).join('');
 const C=W.curve;$('mini').setAttribute('points',C.map((p,i)=>(i/(C.length-1)*110).toFixed(1)+','+(44-p[1]*.42).toFixed(1)).join(' '));
 const g=gaugePair(['spd','spi'],s);const dc=curve($('g'),C,s.S,s,'Baseline Rev-02 · weighted planned');run0=()=>{g();dc()};
 compBox('',s,'vs Time for Completion '+fl(W.tfc)+' · '+(PROG&&PROG.forecast&&!SAMPLE?'forecast from the progress update':'Rev-02 issued 27-Dec-26, consent follows Employer approval')+' · countdown:');
 $('wf').innerHTML=SS.map(q=>`<div class="wf"><span class="n"><span class="dot" style="background:${SQ[q.k].c}"></span>${q.k} · ${esc(SQ[q.k].name.replace('Souq ',''))}</span><div class="bar"><i style="width:${hasA(q)?q.a:0}%"></i><u style="left:calc(${q.p}% - 1px)"></u></div><span class="pc m${hasA(q)?'':' na'}">${hasA(q)?q.a.toFixed(2):'—'}</span></div><div class="wfs">plan ${q.p.toFixed(2)}% · Rev-02 finish ${fd(q.b0)} · ${W.sf[q.k].crit}/${W.sf[q.k].n} critical</div>`).join('');
 /* site today */
 const D=diary(),last=D.filter(x=>num(x.manpower)!=null||num(x.inspections)!=null).pop(),mxs=D.slice(-14),mx=Math.max(1,...mxs.map(x=>num(x.manpower)||0));
 $('sasof').textContent=last?'· diary '+fd(last.date):'· awaiting daily report';
 const L=last||{};
 $('site').innerHTML=`<div class="sr"><span class="sl">Manpower on site</span><span class="sv m">${dash(num(L.manpower))}</span><span class="ss">Planned ${dash(num(L.manpowerPlan))}${mxs.length?' · last '+mxs.length+' diary days':''}</span>${mxs.length?`<div class="spark">${mxs.map((x,i)=>`<i class="${num(x.manpower)==null?'x':i===mxs.length-1?'tt':''}" style="height:${num(x.manpower)==null?8:Math.max(8,x.manpower/mx*100)}%" title="${fd(x.date)}: ${dash(num(x.manpower))}"></i>`).join('')}</div>`:''}</div>
 <div class="sr"><span class="sl">Inspections today</span><span class="sv m">${dash(num(L.inspections))}</span><span class="ss">Approved ${dash(num(L.inspApproved))} · pending ${dash(num(L.inspPending))}</span></div>
 <div class="sr"><span class="sl">Submittals status</span><span></span><div class="chips">${[['A','Approved',L.subA,'up'],['B','As noted',L.subB,'up'],['C','Revise',L.subC,'am'],['UR','Under review',L.subReview,''],['OD','Overdue',L.subOverdue,'dn']].map(c=>`<div title="${c[1]}"><b class="m${num(c[2])?' '+c[3]:''}">${dash(num(c[2]))}</b><span>${c[0]} · ${c[1]}</span></div>`).join('')}</div><span class="ss">${last?'From the site diary of '+fd(last.date):'Figures show here once the daily site report is entered. Nothing is estimated.'}</span></div>`;
 camFill('',null);}

/* ---------- SCREEN 2 · SOUQS & DELAY ---------- */
let run1=null;
function r1(){const s=stat('ALL'),SS=KEYS.map(stat);
 $('kpf').innerHTML=[s].concat(SS).map(q=>{const c=q.k=='ALL'?'#f4f7fb':SQ[q.k].c,nm=q.k=='ALL'?'Whole project':q.k+' · '+SQ[q.k].name.replace('Souq ','');
  return `<div class="t${q.k=='ALL'?'':' cl'}"${q.k=='ALL'?'':` data-go="${3+KEYS.indexOf(q.k)}"`}><div class="l"><span class="dot" style="background:${c}"></span>${esc(nm)}</div><div class="v m">${hasA(q)?q.a.toFixed(2)+'%':'—'}<span style="font-size:.5em;color:var(--ink2)"> / plan ${q.p.toFixed(2)}%</span></div><div class="s ${q.slip==null?'am':q.slip<0?'dn':'up'}">SPI ${q.spi==null?'n/a':q.spi.toFixed(2)} · ${q.slip==null?'slip —':'slip '+sgn(q.slip)+' d'} · finish ${fd(q.fc)}</div></div>`}).join('')+
  `<div class="t"><div class="l">Programme status</div><div class="v m">Rev-02</div><div class="s am">Baseline issued 27-Dec-26 · consent follows Employer approval</div></div>`;
 $('fr').innerHTML=SS.map((f,i)=>`<div class="fr" data-go="${3+i}" title="Open the ${f.k} sub-project screen"><div class="nm"><b><i style="background:${SQ[f.k].c}"></i>${f.k} · ${esc(SQ[f.k].name.replace('Souq ',''))}</b><span>Rev-02 ${fd(W.sf[f.k].start)} → ${fd(W.sf[f.k].finish)} · ${W.sf[f.k].crit}/${W.sf[f.k].n} critical</span></div><svg id="fc${i}" viewBox="0 0 300 70" preserveAspectRatio="none" aria-label="${f.k} S-curve"></svg>
  <div class="pa"><div><em>P</em><div class="bar"><i data-w="${f.p}" style="background:var(--blue)"></i></div><b class="m">${f.p.toFixed(2)}%</b></div><div><em>A</em><div class="bar"><i data-w="${hasA(f)?f.a:0}" style="background:var(--green)"></i></div><b class="m">${hasA(f)?f.a.toFixed(2)+'%':'—'}</b></div></div>
  <div class="fn"><b class="m">${fd(f.fc)}</b><span class="${f.delay>0?'dn':'up'}">${sgn(f.delay)} d vs ${fd(W.tfc)}</span><br><span style="color:var(--ink3)">${f.slip==null?'slip —':'slip '+sgn(f.slip)+' d'}</span></div></div>`).join('');
 const t0p=+pd(W.start),t1p=+pd(W.tfc)+10*864e5;
 SS.forEach((f,i)=>{const g=$('fc'+i),X=t=>4+(t-t0p)/(t1p-t0p)*292,Y=v=>66-v*.62;
  el('rect',{x:X(+pd(W.sf[f.k].start)),y:2,width:Math.max(1,X(+pd(f.fc))-X(+pd(W.sf[f.k].start))),height:66,fill:'#0f2340'},g);
  el('line',{x1:4,x2:296,y1:66,y2:66,stroke:'#1d3552'},g);
  const xc=X(+pd(W.tfc));el('line',{x1:xc,x2:xc,y1:2,y2:68,stroke:'#ff5c5c','stroke-dasharray':'3 3'},g);
  el('path',{d:CUR[f.k].curve.map((p,j)=>(j?'L':'M')+X(+pd(p[0])).toFixed(1)+','+Y(p[1]).toFixed(1)).join(' '),fill:'none',stroke:'#5b9bf0','stroke-width':2.2,'vector-effect':'non-scaling-stroke'},g);
  if(f.S.length)el('path',{d:f.S.map((p,j)=>(j?'L':'M')+X(+pd(p.d)).toFixed(1)+','+Y(p.a).toFixed(1)).join(' '),fill:'none',stroke:'#2ee6a6','stroke-width':2.4,'vector-effect':'non-scaling-stroke'},g);
  const xd=X(+pd(f.dd));el('line',{x1:xd,x2:xd,y1:2,y2:68,stroke:'#ffa500','stroke-width':1.5,'vector-effect':'non-scaling-stroke'},g);});
 $('frsrc').textContent='Shaded band = souq start → forecast finish · orange line = data date '+fd(s.dd)+' · red dashed = Time for Completion '+fd(W.tfc)+' · planned curves weighted from baseline Rev-02';
 /* trend: Rev-02 then each progress update */
 const TR=[{label:'Baseline Rev-02',dd:'2026-12-27',delay:0,spi:null,fr:Object.fromEntries(KEYS.map(k=>[k,{delay:days(W.tfc,W.sf[k].finish)}]))}].concat(hist().map(h=>{const r={label:'Update',dd:h.d,fr:{}};
  const a=num(h.v),C=W.curve,p=planAt('ALL',h.d);const sl=!HOLD()&&a!=null&&p>=.5?days(h.d,esAt(C,a)):0;r.delay=sl<0?-sl:0;r.spi=a!=null&&p>=.5?a/p:null;
  KEYS.forEach(k=>{const ak=num(h[k]),pk=pvAt(CUR[k].curve,h.d),sk=!HOLD()&&ak!=null&&pk>=.5?days(h.d,esAt(CUR[k].curve,ak)):0;r.fr[k]={delay:days(W.tfc,addD(W.sf[k].finish,sk<0?-sk:0))}});return r})).slice(-8);
 TR.forEach((t,i)=>{t.label=i?(TR.length>4?'U'+i:'Update '+i):(TR.length>4?'R02':'Baseline Rev-02')});
 const g=$('tr');g.innerHTML='';const Wt=620,H=300,L=46,R=50,T=44,B=40,n=TR.length;const cw=(Wt-L-R)/n,X=i=>L+cw*(i+.5);
 const dv=TR.flatMap(t=>[t.delay].concat(Object.values(t.fr).map(f=>f.delay)));const top=Math.max(10,Math.ceil(Math.max(...dv)/10)*10),bot=Math.min(-10,Math.floor(Math.min(...dv)/10)*10);
 const step=Math.max(10,Math.ceil((top-bot)/60)*10);
 const Y=v=>T+(top-v)/(top-bot)*(H-T-B),YS=x=>T+(1.5-x)/(1.0)*(H-T-B);
 for(let v=Math.ceil(bot/step)*step;v<=top;v+=step){el('line',{x1:L,x2:Wt-R,y1:Y(v),y2:Y(v),stroke:v===0?'#3a5778':'#152a44'},g);const t=el('text',{x:L-6,y:Y(v)+4,'text-anchor':'end',class:'ax'},g);t.textContent=(v>0?'+':'')+v;}
 [.5,.95,1.5].forEach(x=>{const t=el('text',{x:Wt-R+6,y:YS(x)+4,class:'ax',fill:x===.95?'#f4f7fb':'#a9b8cc'},g);t.textContent=x.toFixed(2);});
 el('line',{x1:L,x2:Wt-R,y1:YS(.95),y2:YS(.95),stroke:'#f4f7fb','stroke-dasharray':'2 5','stroke-opacity':.6},g);
 const a1=el('text',{x:L-6,y:T-12,'text-anchor':'end',class:'ax'},g);a1.textContent='days late';const a2=el('text',{x:Wt-R+6,y:T-12,class:'ax'},g);a2.textContent='SPI';
 const bw=Math.min(54,cw*.42);
 TR.forEach((t,i)=>{const y0=Y(0),y1=Y(t.delay);el('rect',{x:X(i)-bw/2,y:Math.min(y0,y1),width:bw,height:Math.max(2,Math.abs(y1-y0)),fill:t.delay>0?'#7a2a2a':'#1d5a3d',stroke:t.delay>0?'#ff5c5c':'#2ee6a6','stroke-width':1.5,rx:3},g);
  const lb=el('text',{x:X(i),y:Math.min(y0,y1)-6,'text-anchor':'middle',class:'ax',fill:t.delay>0?'#ff5c5c':'#2ee6a6','font-weight':700},g);lb.textContent=sgn(t.delay)+' d';
  const x1=el('text',{x:X(i),y:H-B+16,'text-anchor':'middle',class:'ax',fill:'#f4f7fb'},g);x1.textContent=t.label;const x2=el('text',{x:X(i),y:H-B+31,'text-anchor':'middle',class:'ax'},g);x2.textContent=(n>4?'':'DD ')+fd(t.dd).slice(0,n>4?6:9);});
 KEYS.forEach((k,j)=>{const pts=TR.map((t,i)=>[X(i)+bw/2+8+j*6,Y(t.fr[k].delay)]);
  if(pts.length>1)el('path',{d:pts.map((p,q)=>(q?'L':'M')+p[0]+','+p[1]).join(' '),fill:'none',stroke:SQ[k].c,'stroke-width':1.8,'stroke-opacity':.85},g);
  pts.forEach(p=>el('circle',{cx:p[0],cy:p[1],r:4,fill:SQ[k].c},g));});
 const sp=TR.map((t,i)=>t.spi==null?null:[X(i),YS(Math.max(.5,Math.min(1.5,t.spi)))]).filter(Boolean);
 if(sp.length>1)el('path',{d:sp.map((p,j)=>(j?'L':'M')+p[0]+','+p[1]).join(' '),fill:'none',stroke:'#f4f7fb','stroke-width':2.5},g);
 sp.forEach(p=>el('circle',{cx:p[0],cy:p[1],r:5,fill:'#f4f7fb'},g));
 if(!sp.length){const t=el('text',{x:(L+Wt-R)/2,y:YS(.95)-8,'text-anchor':'middle',class:'ax',fill:'#f4f7fb'},g);t.textContent='SPI line starts when an update records progress';t.setAttribute('y',YS(.95)+18);}
 [['#ff5c5c','Project finish variance (bar)'],['#f4f7fb','SPI (line, right axis)']].forEach((l,j)=>{const x=L+8+j*250;el('rect',{x,y:4,width:12,height:8,fill:l[0]},g);const t=el('text',{x:x+17,y:12,class:'ax'},g);t.textContent=l[1];});
 const last=TR[n-1],prev=TR[n-2];
 $('trn').innerHTML=(prev?`Since ${esc(prev.label)}: project finish ${sgn(last.delay-prev.delay)} d (now ${sgn(last.delay)} d). `:'Baseline Rev-02 only so far: the trend builds as each progress update is entered. ')+'Dots beside each bar = souq finish vs Time for Completion: '+KEYS.map(k=>`<b style="color:${SQ[k].c}">${k}</b> ${sgn(last.fr[k].delay)} d`).join(' · ')+'. SPI target 0.95 (dotted).';
 $('mv').innerHTML=`<tr><th>Souq</th><th>Rev-02 finish</th><th>Current forecast</th><th>Movement</th><th>vs completion</th><th>Critical</th></tr>`+SS.map(f=>`<tr><td><span class="dot" style="background:${SQ[f.k].c}"></span>${f.k} · ${esc(SQ[f.k].name.replace('Souq ',''))}</td><td class="m">${fd(f.b0)}</td><td class="m">${fd(f.fc)}</td><td class="m ${f.mv>0?'dn':'up'}">${sgn(f.mv)} d</td><td class="m ${f.delay>0?'dn':'up'}">${sgn(f.delay)} d</td><td class="m">${W.sf[f.k].crit}/${W.sf[f.k].n}</td></tr>`).join('')+`<tr><td>Project</td><td class="m">${fd(W.tfc)}</td><td class="m">${fd(s.fc)}</td><td class="m ${s.mv>0?'dn':'up'}">${sgn(s.mv)} d</td><td class="m ${s.delay>0?'dn':'up'}">${sgn(s.delay)} d</td><td class="m">${W.crit}/${W.n}</td></tr>`;
 run1=()=>{document.querySelectorAll('#app .pa .bar i').forEach(i=>{i.style.transition='none';i.style.width=0;i.getBoundingClientRect();i.style.transition='';requestAnimationFrame(()=>i.style.width=Math.max(+i.dataset.w,0.6)+'%');});};}

/* ---------- SCREEN 3 · QUALITY & REGISTERS ---------- */
let run2=null;
const stk=(id,seg,tot)=>{$(id).innerHTML=seg.map(s=>`<i data-w="${tot?num(s[1])/tot*100:0}" style="background:${s[2]}" title="${esc(s[0])}: ${dash(num(s[1]))}"></i>`).join('')};
const lg=(id,seg)=>{$(id).innerHTML=seg.map(s=>`<span>${s[2]?`<span class="dot" style="background:${s[2]}"></span>`:''}<b class="m">${dash(num(s[1]))}</b>${esc(s[0])}</span>`).join('')};
const pct=(a,b)=>a!=null&&b?Math.round(a/b*100)+'%':'—';
function r2(){const K=K_(),w=K.wir||{},su=K.sub||{},rf=K.rfi||{},nc=K.ncr||{},h=K.hse||{},R=(P&&P.R())||{};const asOf=K.asOf?fd(K.asOf):null;
 $('kp2').innerHTML=[['Inspections approved',num(w.total)==null?'—':(num(w.approved)||0)+' / '+w.total,'First-time pass '+pct(num(w.approved),num(w.total)-(num(w.pending)||0)),'up'],
  ['Submittals approved (A+B)',num(su.total)==null?'—':((num(su.A)||0)+(num(su.B)||0))+' / '+su.total,(num(su.UR)==null?'—':su.UR)+' under review · '+(num(su.overdue)==null?'—':su.overdue)+' overdue',num(su.overdue)?'dn':'am'],
  ['RFIs open',dash(num(rf.open)),'of '+dash(num(rf.total))+' · '+dash(num(rf.overdue))+' overdue',num(rf.overdue)?'dn':'am'],
  ['NCRs open',dash(num(nc.open)),'of '+dash(num(nc.total))+' raised · close-out '+pct(num(nc.closed),num(nc.total)),num(nc.open)?'dn':'up'],
  ['Lost-time injuries',dash(num(h.lti)),'Safe man-hours '+(num(h.safe)==null?'—':(+h.safe).toLocaleString()),num(h.lti)?'dn':'up']].map(k=>`<div class="t"><div class="l">${k[0]}</div><div class="v m">${esc(k[1])}</div><div class="s ${k[3]}">${esc(k[2])}</div></div>`).join('');
 const ws=[['Approved',w.approved,'var(--green)'],['With comments',w.comments,'var(--amber)'],['Rejected',w.rejected,'var(--red)'],['Pending',w.pending,'var(--blue)']];stk('wbar',ws,num(w.total));lg('wlg',ws);
 $('iq4').innerHTML=[['WIR / MIR raised',num(w.total)],['First-time pass',pct(num(w.approved),num(w.total)-(num(w.pending)||0))],['NCRs open',num(nc.open)],['NCRs closed',num(nc.closed)]].map(x=>`<div><b class="m${x[0]=='NCRs open'&&x[1]?' dn':''}">${dash(x[1])}</b><span>${x[0]}</span></div>`).join('');
 $('iqsrc').textContent=asOf?'As reported by the Engineer\'s team on '+asOf:'Awaiting the first register figures (Update page › Register KPIs)';
 const ss=[['A · Approved',su.A,'var(--green)'],['B · As noted',su.B,'#3fd0e0'],['C · Revise',su.C,'var(--amber)'],['Under review',su.UR,'var(--blue)'],['Overdue',su.overdue,'var(--red)']];stk('sbar',ss.slice(0,4),num(su.total));lg('slg',ss);
 $('avr').textContent=num(su.avgReview)==null?'—':su.avgReview+' d';$('avrt').textContent='average Engineer review time · approval rate '+pct((num(su.A)||0)+(num(su.B)||0),num(su.total)-(num(su.UR)||0));
 $('rf4').innerHTML=[['RFIs raised',num(rf.total)],['Open',num(rf.open)],['Overdue',num(rf.overdue)],['Avg response days',num(rf.avgResponse)]].map(x=>`<div><b class="m${x[0]=='Overdue'&&x[1]?' dn':''}">${dash(x[1])}</b><span>${x[0]}</span></div>`).join('');
 const lets=(R.letters&&R.letters.rows)||[],acts=(R.actions&&R.actions.rows)||[],openA=acts.filter(x=>!/clos|done/i.test(x[5]||'')),aw=lets.filter(x=>/open|review|await|pending/i.test(x[9]||''));
 const od=openA.filter(x=>/\d{2}-\w{3}-\d{4}/.test(x[4]||'')&&new Date(x[4])<new Date());
 $('clg').innerHTML=[['letters logged',lets.length],['awaiting reply',aw.length],['open actions',openA.length],['overdue',od.length]].map((x,i)=>`<span><b class="m${i==3&&x[1]?' dn':i==1&&x[1]?' am':''}">${x[1]}</b>${x[0]}</span>`).join('');
 $('oa').innerHTML=openA.slice(0,7).map(a=>`<div><span class="c m">${esc(a[0])}</span><span class="d">${esc(a[2])}</span><span class="pill ${od.includes(a)?'D':'N'}">${esc(a[3])}${a[4]?' · '+esc(String(a[4]).slice(0,6)):''}</span></div>`).join('')||'<div><span class="d">No open actions</span></div>';
 $('casrc').textContent='Source: '+((R.actions&&R.actions.asOf)||'action tracker')+' · '+((R.letters&&R.letters.asOf)||'correspondence register');
 const pm=(R.permits&&R.permits.rows)||[],exp=pm.filter(x=>x[5]&&days(today(),x[5])<180),okN=pm.filter(x=>x[6]=='ok').length;
 $('aulg').innerHTML=[['tracked',pm.length,''],['in order',okN,'up'],['pending',pm.length-okN,'am'],['expire < 6 months',exp.length,exp.length?'dn':'up']].map(x=>`<span><b class="m ${x[2]}">${x[1]}</b>${x[0]}</span>`).join('');
 const pc=k=>k=='ok'?'B':k=='rd'?'D':k=='pd'?'C':'N';
 $('au').innerHTML=pm.filter(x=>x[6]!='ok'||(x[5]&&days(today(),x[5])<240)).concat(pm.filter(x=>x[6]=='ok'&&!(x[5]&&days(today(),x[5])<240))).slice(0,9).map(x=>`<div><span class="c m" style="color:${SQ[x[0]]?SQ[x[0]].c:'var(--ink2)'}">${esc(x[0])}</span><span class="d">${esc(x[1])}${x[3]?' · '+esc(x[3]):''}</span><span class="pill ${pc(x[6])}">${esc(String(x[7]||'').split(/[;,]/)[0].slice(0,22))}${x[5]&&days(today(),x[5])<240?' · exp '+fd(x[5]):''}</span></div>`).join('');
 $('ausrc').textContent='Source: '+((R.permits&&R.permits.asOf)||'authority tracker');
 lg('hlg',[['LTI',h.lti,''],['Incidents',h.incidents,''],['Near misses',h.nearMiss,''],['Man-hours',num(h.manhours)==null?null:h.manhours,'']]);
 const D=diary().slice(-14),mx=Math.max(1,...D.map(x=>num(x.manpower)||0));
 $('mpt').textContent=D.length?'Manpower reported · '+fd(D[0].date)+' – '+fd(D[D.length-1].date):'Manpower reported · awaiting daily reports';
 $('mp').innerHTML=D.map((x,i)=>{const m=num(x.manpower);return `<div class="${m==null?'x':i===D.length-1?'tt':''}" title="${fd(x.date)}"><em>${m==null?'n/r':m}</em><i data-h="${m==null?12:m/mx*100}"></i><span>${pd(x.date).getDate()}</span></div>`}).join('')||'<div class="x"><em>—</em><i data-h="12"></i><span></span></div>';
 $('hsrc').textContent=(asOf?'HSE figures as at '+asOf+' · ':'')+(D.length?D.length+' diary days shown':'Daily site diaries feed this chart');
 const ifc=W.ifc,tot=ifc.rows.reduce((a,r)=>a+r.slice(1).reduce((x,y)=>x+y,0),0),bySq=KEYS.map((k,j)=>[k,ifc.rows.reduce((a,r)=>a+r[j+2],0)]),gen=ifc.rows.reduce((a,r)=>a+r[1],0),mxI=Math.max(...ifc.rows.map(r=>r.slice(1).reduce((x,y)=>x+y,0)));
 $('iflg').innerHTML=`<span><b class="m">${tot}</b>sheets</span>`+bySq.map(x=>`<span><span class="dot" style="background:${SQ[x[0]].c}"></span><b class="m">${x[1]}</b>${x[0]}</span>`).join('')+`<span><b class="m">${gen}</b>general</span>`;
 $('ifb').innerHTML=ifc.rows.map(r=>{const t=r.slice(1).reduce((x,y)=>x+y,0);return `<div class="wf"><span class="n">${esc(r[0])}</span><div class="bar" style="display:flex">${KEYS.map((k,j)=>`<i style="position:static;display:block;width:${r[j+2]/mxI*100}%;background:${SQ[k].c};border-radius:0" title="${k}: ${r[j+2]}"></i>`).join('')}${r[1]?`<i style="position:static;display:block;width:${r[1]/mxI*100}%;background:var(--ink3);border-radius:0" title="General: ${r[1]}"></i>`:''}</div><span class="pc m">${t}</span></div>`}).join('');
 $('ifsrc').textContent='Source: '+W.ifcSrc;
 run2=()=>{document.querySelectorAll('#wbar i,#sbar i').forEach(i=>{i.style.transition='none';i.style.width=0;i.getBoundingClientRect();i.style.transition='';requestAnimationFrame(()=>i.style.width=i.dataset.w+'%');});
  document.querySelectorAll('#mp i').forEach(i=>{i.style.transition='none';i.style.height=0;i.getBoundingClientRect();i.style.transition='';requestAnimationFrame(()=>i.style.height=i.dataset.h+'%');});};}

/* ---------- SCREENS 4-6 · SOUQ SUB-PROJECT ---------- */
let run3=null,curQ='SAE';
function r3(k){curQ=k;const s=stat(k),q=SQ[k],sf=W.sf[k],dd=s.dd,A=ACTS.filter(a=>a[2]==k);
 $('qdot').style.background=q.c;$('qgt').textContent=k+' · '+q.name;$('qsch').textContent=k+' S-curve · baseline Rev-02 vs actual';$('qch').textContent=k+' · '+q.name.replace('Souq ','')+' · forecast finish';
 const stA=!SAMPLE&&PROG&&PROG.startedQ?num(PROG.startedQ[k]):null;
 $('qk').innerHTML=[[`<span class="dot" style="background:${q.c}"></span>${esc(k)} progress`,hasA(s)?s.a.toFixed(2)+'%':'—','Plan '+s.p.toFixed(2)+'%'+(hasA(s)?' · '+((s.a-s.p)>=0?'+':'')+(s.a-s.p).toFixed(2)+' pts':' · actual awaited'),hasA(s)?(s.a+0.05>=s.p?'up':'dn'):'am'],
  ['SPI · slip',s.spi==null?'n/a':s.spi.toFixed(2),s.slip==null?'Slip shows with the first update':'Earned-schedule slip '+sgn(s.slip)+' d',cls(s)],
  ['Forecast finish',fd(s.fc),'Rev-02 '+fd(s.b0)+' · '+sgn(s.delay)+' d vs completion',s.delay>0?'dn':'up'],
  ['Critical activities',sf.crit+' / '+sf.n,Math.round(sf.crit/sf.n*100)+'% of '+k+' activities flagged critical',sf.crit/sf.n>.3?'dn':'am'],
  ['Activities started',dash(stA)+' / '+A.filter(a=>a[5]<=dd).length,'actual / planned by '+fd(dd)+' · '+A.filter(a=>a[5]>dd&&a[5]<=addD(dd,14)).length+' due in 14 days','am']]
  .map(x=>`<div class="t"><div class="l">${x[0]}</div><div class="v m">${esc(x[1])}</div><div class="s ${x[3]}">${esc(x[2])}</div></div>`).join('');
 const g=gaugePair(['qspd','qspi'],s);const dc=curve($('qg'),CUR[k].curve,s.S,s,k+' baseline Rev-02 · weighted planned');
 compBox('q',s,'vs Time for Completion '+fl(W.tfc)+' · Rev-02 souq finish '+fl(s.b0)+' · countdown:');
 /* look-ahead + permits */
 const la=A.filter(a=>a[6]>=dd&&a[5]<=addD(dd,14)).sort((a,b)=>a[5]<b[5]?-1:1).slice(0,6);
 $('qla').innerHTML=la.map(a=>`<div><span class="c m">${fd(a[5]).slice(0,6)}</span><span class="d">${esc(a[1])}</span><span class="pill ${a[7]?'D':a[5]<=dd?'B':'N'}">${a[7]?'critical':a[5]<=dd?'under way':esc(a[3].replace(' works','').replace('Works',''))}</span></div>`).join('')||`<div><span class="d">No ${k} activity in the next 14 days. ${k} starts ${fd(sf.start)} per Rev-02.</span></div>`;
 const pm=((P&&P.R().permits&&P.R().permits.rows)||[]).filter(x=>x[0]==k),pc=x=>x=='ok'?'B':x=='rd'?'D':x=='pd'?'C':'N';
 $('qpm').innerHTML=pm.slice(0,6).map(x=>`<div><span class="d">${esc(x[1])}</span><span class="pill ${pc(x[6])}">${esc(String(x[7]||'').split(/[;,]/)[0].slice(0,24))}</span></div>`).join('');
 /* variance pulse (stock-style): actual − planned at each update */
 const tk=$('qtk');tk.innerHTML='';const S=s.S,Wv=560,Hv=130;
 if(S.length){const vs=S.map(x=>x.v),m=Math.max(1,...vs.map(Math.abs));const X=i=>S.length==1?Wv/2:10+i*(Wv-60)/(S.length-1),Y=v=>Hv/2-v/m*(Hv/2-14);
  el('line',{x1:0,x2:Wv,y1:Hv/2,y2:Hv/2,stroke:'#3a5778','stroke-dasharray':'3 4'},tk);
  const d=S.map((x,i)=>(i?'L':'M')+X(i).toFixed(1)+','+Y(x.v).toFixed(1)).join(' ');const up=S[S.length-1].v>=-0.05,col=up?'#2ee6a6':'#ff5c5c';
  el('path',{d:d+` L${X(S.length-1)},${Hv/2} L${X(0)},${Hv/2} Z`,fill:col+'22'},tk);el('path',{d,fill:'none',stroke:col,'stroke-width':3,'stroke-linejoin':'round'},tk);
  S.forEach((x,i)=>el('circle',{cx:X(i),cy:Y(x.v),r:3,fill:col},tk));const lx=X(S.length-1),ly=Y(S[S.length-1].v);el('circle',{cx:lx,cy:ly,r:6,fill:col},tk);el('circle',{cx:lx,cy:ly,r:6,fill:'none',stroke:col,'stroke-width':2,class:'ring'},tk);
  const t=el('text',{x:Math.min(lx+10,Wv-150),y:Math.max(14,ly-10),class:'ax',fill:col,'font-weight':700},tk);t.textContent=(up?'▲ ':'▼ ')+(S[S.length-1].v>=0?'+':'')+S[S.length-1].v.toFixed(2)+' pts vs plan';}
 else{el('line',{x1:0,x2:Wv,y1:Hv/2,y2:Hv/2,stroke:'#3a5778','stroke-dasharray':'3 4'},tk);const t=el('text',{x:Wv/2,y:Hv/2-10,'text-anchor':'middle',class:'ax'},tk);t.textContent='Variance trend (actual − planned) starts with the first progress update';}
 const PK=pkgs(k,dd);
 $('qwf').innerHTML=PK.map(x=>`<div class="wf" title="${esc(x.name)}: plan ${x.planned.toFixed(2)}% at ${fd(dd)} · ${fd(x.start)} to ${fd(x.finish)} · ${x.crit}/${x.n} critical"><span class="n">${esc(x.name.replace(' works','').replace(' Works',''))}<small>${fd(x.start).slice(0,6)} → ${fd(x.finish).slice(0,6)}</small></span><div class="bar"><i style="width:${x.actual!=null?x.actual:0}%"></i><u style="left:calc(${x.planned}% - 1px)"></u></div><span class="pc m${x.actual==null?' na':''}">${x.actual!=null?x.actual.toFixed(0)+'%':'—'}</span></div>`).join('')+`<div class="wfs">Blue mark = planned % at ${fd(dd)} (Rev-02, duration-weighted) · green = actual when reported</div>`;
 CAMS.q=null;camFill('q',k);
 run3=()=>{g();dc()};}


/* ---------- SCREEN 0 · TERMINAL (trading-terminal style) ---------- */
const MON=s=>pd(s).toLocaleDateString('en-GB',{month:'short'}).toUpperCase();
function rT(){const s=stat('ALL'),SS=KEYS.map(stat),dd=s.dd,R=(P&&P.R())||{};
 /* project status (wallet-style) */
 const st=ACTS.filter(a=>a[5]<=dd).length,nx=ACTS.filter(a=>a[5]>dd&&a[5]<=addD(dd,14)).length;
 $('tqs').innerHTML=`<div class="tsub">ALL-SOUQ PHYSICAL PROGRESS · ${fd(dd).toUpperCase()}</div><div class="big m${hasA(s)?'':' na'}">${hasA(s)?s.a.toFixed(2)+'%':'—.——%'}</div>
 <div class="tsub">PLAN ${s.p.toFixed(2)}% · ${hasA(s)?'VAR '+((s.a-s.p)>=0?'+':'')+(s.a-s.p).toFixed(2)+' PTS':'AWAITING FIRST UPDATE'}</div>
 <div class="kv m"><div><span>SPI</span><b class="${cls(s)}">${s.spi==null?'n/a':s.spi.toFixed(2)}</b></div><div><span>Slip</span><b>${s.slip==null?'—':sgn(s.slip)+'d'}</b></div><div><span>Finish</span><b>${fd(s.fc)}</b></div><div><span>vs TfC</span><b class="${s.delay>0?'dn':'up'}">${sgn(s.delay)}d</b></div>
 <div><span>Crit</span><b class="dn">${W.crit}/${W.n}</b></div><div><span>Started</span><b>${SAMPLE?'—':dash(PROG&&num(PROG.startedA))}/${st}</b></div><div><span>Next 14d</span><b>${nx}</b></div><div><span>Day</span><b>${Math.max(0,days(W.start,today())+1)}/365</b></div></div>`;
 /* oscillator: planned weekly increment per souq (stacked bars) + actual variance lines */
 const g=$('osc');g.innerHTML='';const Wd=900,H=260,L=36,Rr=8,T=10,B=22;const C0=CUR.SAE.curve,wk=C0.map(c=>c[0]);
 const inc=k=>CUR[k].curve.map((c,i)=>i?Math.max(0,c[1]-CUR[k].curve[i-1][1])*CUR[k].value:0);const I={};KEYS.forEach(k=>I[k]=inc(k));
 const tot=wk.map((_,i)=>KEYS.reduce((a,k)=>a+I[k][i],0)),mx=Math.max(...tot)||1;const n=wk.length,bw=(Wd-L-Rr)/n,X=i=>L+i*bw,Y0=H/2+30,Yb=v=>Y0-v/mx*(Y0-T-6);
 el('rect',{x:L,y:T,width:Wd-L-Rr,height:H-T-B,fill:'none',stroke:'#17304d'},g);
 [0,.5,1].forEach(f=>{el('line',{x1:L,x2:Wd-Rr,y1:Yb(mx*f),y2:Yb(mx*f),stroke:'#0e2036'},g);const t=el('text',{x:L-4,y:Yb(mx*f)+3,'text-anchor':'end',class:'ox'},g);t.textContent=(mx*f).toFixed(2)+'%';});
 const di=wk.findIndex(d=>d>=dd);
 wk.forEach((d,i)=>{let y=Y0;KEYS.forEach(k=>{const h=Y0-Yb(I[k][i]);if(h>0.2){el('rect',{x:X(i)+1,y:y-h,width:Math.max(1,bw-2),height:h,fill:SQ[k].c,'fill-opacity':i<=di?.95:.45},g);y-=h;}});
  if(i%4==0){const t=el('text',{x:X(i),y:H-6,class:'ox'},g);t.textContent=MON(d);}});
 /* variance below the zero line */
 el('line',{x1:L,x2:Wd-Rr,y1:Y0,y2:Y0,stroke:'#3a5778'},g);
 const vmax=Math.max(1,...SS.flatMap(q=>q.S.map(x=>Math.abs(x.v)))),Yv=v=>Y0+(-v)/vmax*(H-B-Y0-4)*.9-(v>0?0:0);
 const tX=t=>L+(pd(t)-pd(wk[0]))/(pd(wk[n-1])-pd(wk[0]))*(Wd-L-Rr);
 SS.forEach(q=>{if(!q.S.length)return;const pts=q.S.map(x=>[tX(x.d),Y0+Math.min(1,Math.abs(x.v)/vmax)*(H-B-Y0-4)*(x.v<0?1:-1)]);
  el('path',{d:pts.map((p,j)=>(j?'L':'M')+p[0].toFixed(1)+','+p[1].toFixed(1)).join(' '),fill:'none',stroke:SQ[q.k].c,'stroke-width':2.2},g);pts.forEach(p=>el('circle',{cx:p[0],cy:p[1],r:2.6,fill:SQ[q.k].c},g));});
 if(di>=0){const x=X(di);el('line',{x1:x,x2:x,y1:T,y2:H-B,stroke:'#ffd23f','stroke-dasharray':'3 3'},g);const t=el('text',{x:x+4,y:T+12,class:'ox',fill:'#ffd23f'},g);t.textContent='NOW';}
 const anyS=SS.some(q=>q.S.length);
 $('osl').textContent=anyS?'VAR LINES BELOW 0 = BEHIND':'VARIANCE STARTS WITH 1ST UPDATE';
 $('osk').innerHTML=KEYS.map(k=>`<span><i style="background:${SQ[k].c}"></i>${k} plan this wk ${I[k][Math.max(0,di)].toFixed(2)}%</span>`).join('')+`<span>bars = planned % of project per week (Rev-02) · lines = actual − planned per update</span>`;
 /* decision trace */
 const E=[];const pdD=x=>{const d=new Date(x);return isNaN(d)?null:iso(d)};
 ((R.letters&&R.letters.rows)||[]).forEach(r=>{const d=pdD(r[3]);if(d)E.push([d,'LETTER','k-let',`${r[1]=='In'?'←':'→'} ${r[2]} · ${r[6]} · ${r[9]||''}`])});
 ((R.actions&&R.actions.rows)||[]).forEach(r=>{const d=pdD(r[4]);if(d&&!/clos|done/i.test(r[5]||''))E.push([d,'ACTION','k-act'+(d<today()?' od':''),`${r[0]} ${r[2]} · ${r[3]} · ${r[5]}`])});
 ((R.meetings&&R.meetings.rows)||[]).forEach(r=>{const d=pdD(r[2]);if(d)E.push([d,'MEETING','k-mtg',`${r[0]} ${r[1]} · ${r[4]}`])});
 ((R.permits&&R.permits.rows)||[]).forEach(r=>{if(r[5])E.push([r[5],'EXPIRY','k-prm',`${r[0]} ${r[1]} ${r[3]} expires`])});
 ((P&&P.NEWS&&P.NEWS())||[]).forEach(nw=>{if(nw.date)E.push([String(nw.date).slice(0,10),'NEWS','k-new',nw.text])});
 diary().slice(-5).forEach(d=>E.push([d.date,'DIARY','k-new',`manpower ${dash(num(d.manpower))} · insp ${dash(num(d.inspections))}${d.notes?' · '+d.notes:''}`]));
 hist().slice(-4).forEach(h=>E.push([h.d,'UPDATE','k-prg',`actual ${f1(num(h.v))}% · SAE ${f1(num(h.SAE))} SJR ${f1(num(h.SJR))} UBK ${f1(num(h.UBK))}`]));
 E.push(['2026-12-27','PROG','k-prg','Baseline Rev-02 issued · '+W.n+' acts · '+W.ms+' milestones · '+W.crit+' critical']);E.push([W.start,'MILESTONE','k-new','Commencement Date · 3 souqs possessed from 01-Dec']);
 ACTS.filter(a=>a[5]>dd&&a[5]<=addD(dd,10)).slice(0,6).forEach(a=>E.push([a[5],'START','k-prg',`${a[0]} ${a[2]} ${a[1]}${a[7]?' · CRIT':''}`]));
 E.sort((a,b)=>a[0]<b[0]?1:-1);
 $('dlog').innerHTML=E.slice(0,40).map(e=>`<div><span>${fd(e[0]).slice(0,6)}</span><span class="${e[2]}">${e[1]}</span><span title="${esc(e[3])}">${esc(e[3])}</span></div>`).join('');
 /* heat-map: souq × package rows, months columns, intensity = active activities */
 const months=[];{let m=new Date(2026,11,1);while(m<=pd(W.tfc)){months.push(iso(m));m=new Date(m.getFullYear(),m.getMonth()+1,1)}}
 const rows=[];KEYS.forEach(k=>W.pkgOrder.forEach(pk=>{const A=ACTS.filter(a=>a[2]==k&&a[3]==pk);if(A.length)rows.push([k,pk,A])}));
 const nowM=dd.slice(0,7);let hmx=1;const cells=rows.map(r=>months.map(m=>{const me=iso(new Date(pd(m).getFullYear(),pd(m).getMonth()+1,0));const act=r[2].filter(a=>a[5]<=me&&a[6]>=m);const c=act.filter(a=>a[7]).length;hmx=Math.max(hmx,act.length);return [act.length,c]}));
 const hm=$('hm');hm.style.gridTemplateColumns=`minmax(0,92px) repeat(${months.length},minmax(0,1fr))`;hm.style.gridTemplateRows=`repeat(${rows.length+1},minmax(0,1fr))`;
 hm.innerHTML=rows.map((r,i)=>`<span style="color:${SQ[r[0]].c}">${r[0]} ${esc(r[1].replace(/ works| Works/,'').replace('Roof waterproofing','Roof WP').replace('Super-structure','Super-str').replace('Sub-Structure','Sub-str'))}</span>`+cells[i].map((c,j)=>{const v=c[0]/hmx;const col=c[0]?(c[1]?`rgba(255,${Math.round(180-120*v)},40,${.25+.75*v})`:`rgba(${Math.round(46+40*v)},${Math.round(150+80*v)},${Math.round(200-40*v)},${.18+.8*v})`):'#0a1626';return `<i class="${months[j].slice(0,7)==nowM?'now':''}" style="background:${col}" title="${r[0]} ${esc(r[1])} · ${MON(months[j])}: ${c[0]} active, ${c[1]} critical"></i>`}).join('')).join('')+'<span></span>'+months.map(m=>`<span style="text-align:center">${MON(m).slice(0,1)}</span>`).join('');
 $('hml').textContent='AMBER = CRITICAL';
 /* activity book */
 const L30=ACTS.filter(a=>a[6]>=dd&&a[5]<=addD(dd,30)).sort((a,b)=>a[5]<b[5]?-1:1);$('obl').textContent=L30.length+' ACTS';
 $('ob').innerHTML=L30.slice(0,14).map(a=>{const run=a[5]<=dd;return `<div style="--c:${SQ[a[2]]?SQ[a[2]].c:'#8fb3d9'}"><b class="${a[7]?'cr':run?'ru':''}">${a[7]?'CRIT':run?'RUN':'START'}</b><span class="m">${esc(a[0])}</span><span>${esc(a[2]=='PROJECT-WIDE'?'ALL':a[2])}</span><span title="${esc(a[1])}">${esc(a[1])}</span><em>${fd(a[5]).slice(0,6)}</em></div>`}).join('')||'<div><span>No activity in the next 30 days</span></div>';
 /* souq metrics */
 $('sqm').innerHTML=SS.map(q=>`<div class="sm m"><b style="color:${SQ[q.k].c}">${q.k}</b><div class="bb"><i style="width:${q.p}%;background:${SQ[q.k].c}55"></i><i style="width:${hasA(q)?q.a:0}%;background:${SQ[q.k].c}"></i><u style="left:${q.p}%"></u></div><em>${q.p.toFixed(2)} / ${hasA(q)?q.a.toFixed(2):'—'}</em></div><div class="tsub" style="margin:-2px 0 2px 48px">CRIT ${W.sf[q.k].crit}/${W.sf[q.k].n} · Rev-02 ${fd(W.sf[q.k].start)} → ${fd(q.b0)} · SPI ${q.spi==null?'n/a':q.spi.toFixed(2)}</div>`).join('');
 /* small S-curve */
 const h=$('tsc');h.innerHTML='';const C=W.curve,t0=+pd(C[0][0]),t1=+pd(C[C.length-1][0]),Xs=t=>6+(t-t0)/(t1-t0)*408,Ys=v=>192-v*1.82;
 [25,50,75].forEach(v=>el('line',{x1:6,x2:414,y1:Ys(v),y2:Ys(v),stroke:'#0e2036'},h));
 el('path',{d:'M'+Xs(t0)+','+Ys(0)+C.map(c=>'L'+Xs(+pd(c[0])).toFixed(1)+','+Ys(c[1]).toFixed(1)).join('')+'L'+Xs(t1)+','+Ys(0)+'Z',fill:'#5b9bf022'},h);
 el('path',{d:C.map((c,i)=>(i?'L':'M')+Xs(+pd(c[0])).toFixed(1)+','+Ys(c[1]).toFixed(1)).join(''),fill:'none',stroke:'#5b9bf0','stroke-width':2},h);
 if(s.S.length)el('path',{d:'M'+Xs(t0)+','+Ys(0)+s.S.map(x=>'L'+Xs(+pd(x.d)).toFixed(1)+','+Ys(x.a).toFixed(1)).join(''),fill:'none',stroke:'#2ee6a6','stroke-width':2.4},h);
 const xd=Xs(+pd(dd));el('line',{x1:xd,x2:xd,y1:4,y2:196,stroke:'#ffd23f','stroke-dasharray':'2 3'},h);el('circle',{cx:xd,cy:Ys(hasA(s)?s.a:s.p),r:4,fill:'#ffd23f'},h);
 $('scl').textContent='PLAN '+s.p.toFixed(2)+'% · ACT '+(hasA(s)?s.a.toFixed(2)+'%':'—');}

/* network torus centrepiece (canvas) */
const NET={nodes:null};
function netInit(){const N=[],byKey={};ACTS.forEach((a,i)=>{const sq=a[2];const ring=sq=='SAE'?0:sq=='SJR'?1:sq=='UBK'?2:3;N.push({a,ring,crit:!!a[7],i})});
 const R0=1,r0=.42;const per={};N.forEach(n=>{(per[n.ring]=per[n.ring]||[]).push(n)});
 Object.values(per).forEach(L=>L.forEach((n,j)=>{const u=(n.ring*2*PI/3.2)+j/L.length*2*PI/3.2+(n.ring==3?PI*.6:0),v=(j*2.399)%(2*PI);
  n.p=[(R0+r0*Math.cos(v))*Math.cos(u),(R0+r0*Math.cos(v))*Math.sin(u),r0*Math.sin(v)];}));
 const E=[];Object.values(per).forEach(L=>{for(let j=1;j<L.length;j++)E.push([L[j-1],L[j]]);for(let j=0;j<L.length;j+=3){const k=(j*7+11)%L.length;E.push([L[j],L[k]])}});
 for(let j=0;j<40;j++){const a=N[(j*37)%N.length],b=N[(j*53+19)%N.length];if(a.ring!=b.ring)E.push([a,b])}
 NET.nodes=N;NET.edges=E;}
function netDraw(ts){const cv=$('net');if(!cv||!cv.offsetParent)return;const dpr=Math.min(2,window.devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
 if(cv.width!=Math.round(w*dpr)||cv.height!=Math.round(h*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr)}
 if(!NET.nodes)netInit();const c=cv.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h);
 const t=RM?0:ts/1000,ay=t*.12,ax=.95+Math.sin(t*.07)*.15,sc=Math.min(w,h)*.36,cx=w/2,cy=h/2;
 const cyA=Math.cos(ay),syA=Math.sin(ay),cxA=Math.cos(ax),sxA=Math.sin(ax);const dd=stat('ALL').dd;
 const col=n=>n.ring==3?'#c9d6e6':SQ[KEYS[n.ring]].c;
 NET.nodes.forEach(n=>{let[x,y,z]=n.p;let x1=x*cyA+z*syA,z1=-x*syA+z*cyA;let y1=y*cxA-z1*sxA,z2=y*sxA+z1*cxA;const f=2.6/(2.6+z2);n.s=[cx+x1*sc*f,cy+y1*sc*f,z2,f]});
 c.globalCompositeOperation='lighter';c.lineWidth=.6;
 NET.edges.forEach(([a,b])=>{const al=.08+.22*(1-(a.s[2]+b.s[2]+1.4)/2.8);c.strokeStyle=(a.crit&&b.crit?'rgba(255,120,60,':'rgba(120,190,255,')+Math.max(.04,al).toFixed(3)+')';c.beginPath();c.moveTo(a.s[0],a.s[1]);
  const mx=(a.s[0]+b.s[0])/2+(cy-(a.s[1]+b.s[1])/2)*.08,my=(a.s[1]+b.s[1])/2+((a.s[0]+b.s[0])/2-cx)*.08;c.quadraticCurveTo(mx,my,b.s[0],b.s[1]);c.stroke();});
 /* pulse travelling along the current activities */
 NET.nodes.forEach(n=>{const live=n.a[5]<=dd&&n.a[6]>=dd,r=(n.crit?2.2:1.5)*n.s[3]+(live?1.2+.8*Math.sin(t*4+n.i):0);c.fillStyle=live?'#ffd23f':n.crit?'#ff6b4a':col(n);c.globalAlpha=Math.max(.25,Math.min(1,.65-n.s[2]*.5));c.beginPath();c.arc(n.s[0],n.s[1],r,0,2*PI);c.fill();
  if(live){c.globalAlpha=.18;c.beginPath();c.arc(n.s[0],n.s[1],r*1.9,0,2*PI);c.fill();}});
 c.globalAlpha=1;c.globalCompositeOperation='source-over';
 c.strokeStyle='rgba(255,210,63,.35)';c.setLineDash([3,4]);c.strokeRect(10,8,Math.min(250,w-20),18);c.setLineDash([]);c.fillStyle='#ffd23f';c.font='11px '+getComputedStyle(cv).fontFamily;
 c.fillText('NODES '+ACTS.length+' · CRIT '+W.crit+' · LIVE '+ACTS.filter(a=>a[5]<=dd&&a[6]>=dd).length,16,21);}
function netLegend(){const dd=stat('ALL').dd;$('nnl').textContent='ROT · '+fd(dd).toUpperCase();
 $('nlg').innerHTML=KEYS.map(k=>`<span style="color:${SQ[k].c}">● ${k} ${W.sf[k].n}</span>`).join(' &nbsp;')+' &nbsp;<span style="color:#c9d6e6">● ALL 12</span><br><span style="color:#ff6b4a">● critical</span> &nbsp;<span style="color:#ffd23f">● in progress now</span> &nbsp;<span style="color:#8fb3d9">— sequence links</span>';}

/* ---------- tapes, note ---------- */
function tapes(){const s=stat('ALL'),dn=days(W.start,today())+1;$('day').textContent=dn<1?'STARTS '+fd(W.start).toUpperCase():'DAY '+Math.min(dn,365)+' / 365';
 $('upd').textContent=(SAMPLE?'SAMPLE':(PROG&&PROG.ref?String(PROG.ref).slice(0,40):'BASELINE REV-02'))+(PROG||SAMPLE?' · DATA DATE ':' · NO PROGRESS UPDATE YET · ')+fd(s.dd).toUpperCase();
 const items=[['ASW-PROG',hasA(s)?s.a.toFixed(2)+'%':'—','plan '+s.p.toFixed(2)+'%',hasA(s)?(s.a+0.05>=s.p?'up':'dn'):'am'],['ASW-SPI',s.spi==null?'n/a':s.spi.toFixed(2),s.spi==null?'no progress update yet':'target 0.95',cls(s)],['ASW-FINISH',fd(s.fc),s.delay>0?'▲ '+s.delay+' d late':'on Time for Completion',s.delay>0?'dn':'up']]
  .concat(KEYS.map(k=>{const q=stat(k);return [k+' plan/actual',q.p.toFixed(2)+'% / '+(hasA(q)?q.a.toFixed(2)+'%':'—'),q.slip==null?'Rev-02 finish '+fd(q.b0):'slip '+sgn(q.slip)+' d',q.slip==null?'am':q.slip<0?'dn':'up']}))
  .concat([['ASW-CRIT',W.crit+' / '+W.n,'critical in Rev-02','dn'],['TIME FOR COMPLETION','12 months','to 12-Dec-2027','up'],['POSSESSION','3 souqs','from 01-Dec-2026','up'],['IFC','251 sheets','TR-003 · 06-Dec-2026','up']]);
 $('t1').innerHTML=tapeH(items);
 const N=((P&&P.NEWS&&P.NEWS())||[]).map(n=>n.text).filter(Boolean).slice(0,6);
 $('t2').innerHTML=tapeH(N.map(t=>['SITE NEWS','',t,'']).concat(W.news.map(t=>['NEWS','',t,''])).concat(KEYS.map(k=>[k+' · '+SQ[k].name,fd(W.sf[k].finish),'Rev-02 works complete · '+W.sf[k].crit+'/'+W.sf[k].n+' critical','am'])));
 $('note').textContent=(SAMPLE?'SAMPLE FIGURES, NOT PROJECT DATA · ':'')+W.source+' For information only; not a notice, instruction, approval or determination under the Contract.';}

/* ---------- render all, rotation ---------- */
function renderAll(){tapes();rT();netLegend();r0();r1();r2();r3(curQ);$('smpb').hidden=!SAMPLE;}
renderAll();
const XS={"css": "#xs .wrap{max-width:1500px;margin:0 auto;padding:18px}\n#xs h1{font:700 26px/1.2 'Barlow Condensed',Arial Narrow,Arial;letter-spacing:.06em;margin:0}\n#xs h2{font:700 20px 'Barlow Condensed',Arial Narrow,Arial;letter-spacing:.08em;margin:28px 0 10px;color:#fff;border-left:4px solid #2ad0ff;padding-left:10px}\n#xs h3{font:600 12px ui-monospace,Consolas,monospace;letter-spacing:.12em;color:#9fb3c8;margin:0 0 8px;text-transform:uppercase}\n#xs .bar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;background:#0b1626;border:1px solid #1d3552;border-radius:8px;padding:10px 14px}\n#xs .tag{font:700 11px ui-monospace,monospace;padding:3px 8px;border-radius:4px;letter-spacing:.08em}\n#xs .t-am{background:#3a2a05;color:#ffb020;border:1px solid #ffb020}\n#xs .t-bl{background:#062a3a;color:#2ad0ff;border:1px solid #2ad0ff}\n#xs .t-rd{background:#3a0b0b;color:#ff5a5a;border:1px solid #ff5a5a}\n#xs .t-gr{background:#06301c;color:#2fe08a;border:1px solid #2fe08a}\n#xs .t-gy{background:#141f2e;color:#9fb3c8;border:1px solid #3a5778}\n#xs .g{display:grid;gap:10px}\n#xs .k5{grid-template-columns:repeat(5,1fr)}\n#xs .k6{grid-template-columns:repeat(6,1fr)}\n#xs .c2{grid-template-columns:1fr 1fr}\n#xs .c3{grid-template-columns:1.2fr 1fr 1fr}\n#xs .c21{grid-template-columns:2fr 1fr}\n#xs .p{background:#0b1626;border:1px solid #1d3552;border-radius:8px;padding:12px 14px;min-width:0}\n#xs .k .v{font:700 28px ui-monospace,Consolas,monospace;color:#fff}\n#xs .k .s{font-size:12px;color:#9fb3c8}\n#xs .up{color:#2fe08a}\n#xs .dn{color:#ff5a5a}\n#xs .am{color:#ffb020}\n#xs .bl{color:#2ad0ff}\n#xs .mu{color:#6f8299}\n#xs table{width:100%;border-collapse:collapse;font-size:12.5px}\n#xs th{text-align:left;font:600 11px ui-monospace,monospace;color:#9fb3c8;letter-spacing:.06em;border-bottom:1px solid #1d3552;padding:6px 6px}\n#xs td{border-bottom:1px solid #12233a;padding:6px;vertical-align:top}\n#xs .note{font-size:12px;color:#9fb3c8;margin-top:6px}\n#xs .src{font-size:11px;color:#6f8299;margin-top:8px}\n#xs svg text{font-family:ui-monospace,Consolas,monospace}\n#xs .pill{display:inline-block;font:700 10.5px ui-monospace,monospace;padding:2px 7px;border-radius:10px;border:1px solid}\n#xs .hm td{text-align:center;font:700 13px ui-monospace,monospace;width:54px;height:40px;border:2px solid #050b14}\n#xs .flag{background:#2a0d0d;border:1px solid #ff5a5a;border-radius:8px;padding:10px 14px;margin-top:10px}#xs .k{display:block!important;padding:12px 14px}#xs .k>*{display:block!important;width:auto!important;max-width:none!important;position:static!important}#xs .k h3{margin:0 0 6px}#xs svg{height:auto!important;max-height:none!important;width:100%!important;display:block}", "9": "\u003cdiv class='g k5'>\u003cdiv class='p k'>\u003ch3>Next milestone\u003c/h3>\u003cdiv class='v am' style='font-size:18px'>SAE / SJR mobilisation complete\u003c/div>\u003cdiv class='s'>12 Jan 27\u003c/div>\u003c/div>\u003cdiv class='p k'>\u003ch3>Days to it\u003c/h3>\u003cdiv class='v am' style='font-size:26px'>\u003cspan class='dn2' data-to='2027-01-12'>\u003c/span>\u003c/div>\u003cdiv class='s'>UBK: 23 Jan 27, \u003cspan class='dn2' data-to='2027-01-23'>\u003c/span> days\u003c/div>\u003c/div>\u003cdiv class='p k'>\u003ch3>Days to Time for Completion\u003c/h3>\u003cdiv class='v bl' style='font-size:26px'>\u003cspan class='dn2' data-to='2027-12-12'>\u003c/span>\u003c/div>\u003cdiv class='s'>12 Dec 27\u003c/div>\u003c/div>\u003cdiv class='p k'>\u003ch3>Time elapsed\u003c/h3>\u003cdiv class='v bl' style='font-size:26px'>\u003cspan class='el'>\u003c/span> / 364 d\u003c/div>\u003cdiv class='s'>\u003cspan class='elp'>\u003c/span>% of contract time\u003c/div>\u003c/div>\u003cdiv class='p k'>\u003ch3>Milestone schedule\u003c/h3>\u003cdiv class='v am' style='font-size:26px'>Rev00\u003c/div>\u003cdiv class='s'>issued 29-Dec for Skyline signature (Schedule 8)\u003c/div>\u003c/div>\u003c/div>\u003cdiv class='p' style='margin-top:10px'>\u003ch3>Milestones and time bars as issued to Skyline (Contract Milestone Schedule Rev00) with the Rev-02 construction window per souq\u003c/h3>\u003csvg viewBox='0 0 1440 600' width='100%'>\u003cline x1='359.2' x2='359.2' y1='20' y2='600' stroke='#1d3552'/>\u003ctext x='363.2' y='16' fill='#9fb3c8' font-size='11'>2027\u003c/text>\u003cline x1='703.1' x2='703.1' y1='20' y2='600' stroke='#1d3552'/>\u003ctext x='707.1' y='16' fill='#9fb3c8' font-size='11'>2028\u003c/text>\u003cline x1='1047.9' x2='1047.9' y1='20' y2='600' stroke='#1d3552'/>\u003ctext x='1051.9' y='16' fill='#9fb3c8' font-size='11'>2029\u003c/text>\u003cline x1='1391.7' x2='1391.7' y1='20' y2='600' stroke='#1d3552'/>\u003ctext x='1395.7' y='16' fill='#9fb3c8' font-size='11'>2030\u003c/text>\u003crect x='0' y='22' width='1440' height='22' fill='#0e1d31'/>\u003ctext x='8' y='37' fill='#fff' font-size='12' font-weight='700'>Project\u003c/text>\u003ctext x='22' y='59' fill='#cfdbe8' font-size='11'>Commencement Date (possession)\u003c/text>\u003cpath d='M341.3 48 l6 7 l-6 7 l-6 -7z' fill='#2ad0ff'/>\u003ctext x='350.3' y='59' fill='#9fb3c8' font-size='10'>13 Dec 26\u003c/text>\u003ctext x='22' y='81' fill='#cfdbe8' font-size='11'>Time for Completion (12 months)\u003c/text>\u003crect x='341.3' y='71' width='342.9' height='12' rx='2' fill='#2ad0ff' opacity='.85'/>\u003ctext x='689.2' y='81' fill='#9fb3c8' font-size='10'>13 Dec 26 \u2192 12 Dec 27\u003c/text>\u003ctext x='22' y='103' fill='#cfdbe8' font-size='11'>Taking-Over Certificate\u003c/text>\u003cpath d='M684.2 92 l6 7 l-6 7 l-6 -7z' fill='#2ad0ff'/>\u003ctext x='693.2' y='103' fill='#9fb3c8' font-size='10'>12 Dec 27\u003c/text>\u003crect x='0' y='110' width='1440' height='22' fill='#0e1d31'/>\u003ctext x='8' y='125' fill='#fff' font-size='12' font-weight='700'>SAE \u00b7 Souq Al Estiqlal\u003c/text>\u003ctext x='22' y='147' fill='#cfdbe8' font-size='11'>Mobilisation\u003c/text>\u003crect x='341.3' y='137' width='28.3' height='12' rx='2' fill='#5b9bf0' opacity='.85'/>\u003ctext x='374.6' y='147' fill='#9fb3c8' font-size='10'>13 Dec 26 \u2192 12 Jan 27\u003c/text>\u003ctext x='22' y='169' fill='#cfdbe8' font-size='11'>Construction window (Rev-02)\u003c/text>\u003crect x='341.3' y='159' width='336.3' height='12' rx='2' fill='#5b9bf0' opacity='.85'/>\u003ctext x='682.6' y='169' fill='#9fb3c8' font-size='10'>13 Dec 26 \u2192 05 Dec 27\u003c/text>\u003ctext x='22' y='191' fill='#cfdbe8' font-size='11'>Handing over to Municipality (CD, Muni, EWA)\u003c/text>\u003crect x='656.9' y='181' width='27.3' height='12' rx='2' fill='#ffb020' opacity='.85'/>\u003ctext x='689.2' y='191' fill='#9fb3c8' font-size='10'>13 Nov 27 \u2192 12 Dec 27\u003c/text>\u003ctext x='22' y='213' fill='#cfdbe8' font-size='11'>Energisation / Taking-Over\u003c/text>\u003cpath d='M684.2 202 l6 7 l-6 7 l-6 -7z' fill='#5b9bf0'/>\u003ctext x='693.2' y='213' fill='#9fb3c8' font-size='10'>12 Dec 27\u003c/text>\u003ctext x='22' y='235' fill='#cfdbe8' font-size='11'>Defects Liability \u00b7 civil (12 m)\u003c/text>\u003crect x='684.2' y='225' width='344.8' height='12' rx='2' fill='#6f8299' opacity='.85'/>\u003ctext x='1034.0' y='235' fill='#9fb3c8' font-size='10'>12 Dec 27 \u2192 12 Dec 28\u003c/text>\u003ctext x='22' y='257' fill='#cfdbe8' font-size='11'>Defects Liability \u00b7 MEP (24 m)\u003c/text>\u003crect x='684.2' y='247' width='688.7' height='12' rx='2' fill='#3a5778' opacity='.85'/>\u003ctext x='1377.9' y='257' fill='#9fb3c8' font-size='10'>12 Dec 27 \u2192 12 Dec 29\u003c/text>\u003crect x='0' y='264' width='1440' height='22' fill='#0e1d31'/>\u003ctext x='8' y='279' fill='#fff' font-size='12' font-weight='700'>SJR \u00b7 Souq Al Jerdab\u003c/text>\u003ctext x='22' y='301' fill='#cfdbe8' font-size='11'>Mobilisation\u003c/text>\u003crect x='341.3' y='291' width='28.3' height='12' rx='2' fill='#b48cff' opacity='.85'/>\u003ctext x='374.6' y='301' fill='#9fb3c8' font-size='10'>13 Dec 26 \u2192 12 Jan 27\u003c/text>\u003ctext x='22' y='323' fill='#cfdbe8' font-size='11'>Construction window (Rev-02)\u003c/text>\u003crect x='341.3' y='313' width='274.1' height='12' rx='2' fill='#b48cff' opacity='.85'/>\u003ctext x='620.5' y='323' fill='#9fb3c8' font-size='10'>13 Dec 26 \u2192 30 Sep 27\u003c/text>\u003ctext x='22' y='345' fill='#cfdbe8' font-size='11'>Handing over to Municipality (CD, Muni, EWA)\u003c/text>\u003crect x='656.9' y='335' width='27.3' height='12' rx='2' fill='#ffb020' opacity='.85'/>\u003ctext x='689.2' y='345' fill='#9fb3c8' font-size='10'>13 Nov 27 \u2192 12 Dec 27\u003c/text>\u003ctext x='22' y='367' fill='#cfdbe8' font-size='11'>Energisation / Taking-Over\u003c/text>\u003cpath d='M684.2 356 l6 7 l-6 7 l-6 -7z' fill='#b48cff'/>\u003ctext x='693.2' y='367' fill='#9fb3c8' font-size='10'>12 Dec 27\u003c/text>\u003ctext x='22' y='389' fill='#cfdbe8' font-size='11'>Defects Liability \u00b7 civil (12 m)\u003c/text>\u003crect x='684.2' y='379' width='344.8' height='12' rx='2' fill='#6f8299' opacity='.85'/>\u003ctext x='1034.0' y='389' fill='#9fb3c8' font-size='10'>12 Dec 27 \u2192 12 Dec 28\u003c/text>\u003ctext x='22' y='411' fill='#cfdbe8' font-size='11'>Defects Liability \u00b7 MEP (24 m)\u003c/text>\u003crect x='684.2' y='401' width='688.7' height='12' rx='2' fill='#3a5778' opacity='.85'/>\u003ctext x='1377.9' y='411' fill='#9fb3c8' font-size='10'>12 Dec 27 \u2192 12 Dec 29\u003c/text>\u003crect x='0' y='418' width='1440' height='22' fill='#0e1d31'/>\u003ctext x='8' y='433' fill='#fff' font-size='12' font-weight='700'>UBK \u00b7 Souq Ubai Bin Ka&#x27;ab\u003c/text>\u003ctext x='22' y='455' fill='#cfdbe8' font-size='11'>Mobilisation\u003c/text>\u003crect x='341.3' y='445' width='38.6' height='12' rx='2' fill='#2fe08a' opacity='.85'/>\u003ctext x='384.9' y='455' fill='#9fb3c8' font-size='10'>13 Dec 26 \u2192 23 Jan 27\u003c/text>\u003ctext x='22' y='477' fill='#cfdbe8' font-size='11'>Construction window (Rev-02)\u003c/text>\u003crect x='354.5' y='467' width='238.3' height='12' rx='2' fill='#2fe08a' opacity='.85'/>\u003ctext x='597.8' y='477' fill='#9fb3c8' font-size='10'>27 Dec 26 \u2192 06 Sep 27\u003c/text>\u003ctext x='22' y='499' fill='#cfdbe8' font-size='11'>Handing over to Municipality (CD, Muni, EWA)\u003c/text>\u003crect x='656.9' y='489' width='27.3' height='12' rx='2' fill='#ffb020' opacity='.85'/>\u003ctext x='689.2' y='499' fill='#9fb3c8' font-size='10'>13 Nov 27 \u2192 12 Dec 27\u003c/text>\u003ctext x='22' y='521' fill='#cfdbe8' font-size='11'>Energisation / Taking-Over\u003c/text>\u003cpath d='M684.2 510 l6 7 l-6 7 l-6 -7z' fill='#2fe08a'/>\u003ctext x='693.2' y='521' fill='#9fb3c8' font-size='10'>12 Dec 27\u003c/text>\u003ctext x='22' y='543' fill='#cfdbe8' font-size='11'>Defects Liability \u00b7 civil (12 m)\u003c/text>\u003crect x='684.2' y='533' width='344.8' height='12' rx='2' fill='#6f8299' opacity='.85'/>\u003ctext x='1034.0' y='543' fill='#9fb3c8' font-size='10'>12 Dec 27 \u2192 12 Dec 28\u003c/text>\u003ctext x='22' y='565' fill='#cfdbe8' font-size='11'>Defects Liability \u00b7 MEP (24 m)\u003c/text>\u003crect x='684.2' y='555' width='688.7' height='12' rx='2' fill='#3a5778' opacity='.85'/>\u003ctext x='1377.9' y='565' fill='#9fb3c8' font-size='10'>12 Dec 27 \u2192 12 Dec 29\u003c/text>\u003cg class='tl' data-x0='330' data-w='1090' data-st='2026-12-01' data-span='1157'>\u003cline x1='0' x2='0' y1='20' y2='600' stroke='#ffa500' stroke-width='1.5' stroke-dasharray='4 3'/>\u003ctext x='4' y='30' fill='#ffa500' font-size='10'>TODAY\u003c/text>\u003c/g>\u003c/svg>\u003cdiv class='src'>Sources: Contract Milestone Schedule Rev00 (MEB email of 29-Dec-2026); baseline Rev-02 souq dates. Construction windows are from Rev-02 and are not contract milestones.\u003c/div>\u003c/div>\u003cdiv class='p' style='margin-top:10px'>\u003ch3>Contractual time limits tracker\u003c/h3>\u003ctable>\u003ctr>\u003cth>Item\u003c/th>\u003cth>Date / period\u003c/th>\u003cth>Basis\u003c/th>\u003cth>Days left\u003c/th>\u003c/tr>\u003ctr>\u003ctd>Programme concerns from Skyline\u003c/td>\u003ctd>31 Dec 26\u003c/td>\u003ctd class='mu'>MEB email 27-Dec with Rev-02\u003c/td>\u003ctd>\u003cb class='dd' data-due='2026-12-31'>\u003c/b>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Skyline signs milestone schedule Rev00\u003c/td>\u003ctd>\u2014\u003c/td>\u003ctd class='mu'>Sent 29-Dec, no reply yet\u003c/td>\u003ctd>\u003cb class='dd' data-due=''>\u003c/b>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Engineer review of submittals\u003c/td>\u003ctd>7 days\u003c/td>\u003ctd class='mu'>Appendix to Tender, per submittal\u003c/td>\u003ctd>\u003cb class='dd' data-due=''>\u003c/b>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Employer review\u003c/td>\u003ctd>21 days\u003c/td>\u003ctd class='mu'>Appendix to Tender\u003c/td>\u003ctd>\u003cb class='dd' data-due=''>\u003c/b>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>SAE &amp; SJR mobilisation complete\u003c/td>\u003ctd>12 Jan 27\u003c/td>\u003ctd class='mu'>Milestone Rev00\u003c/td>\u003ctd>\u003cb class='dd' data-due='2027-01-12'>\u003c/b>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>UBK mobilisation complete\u003c/td>\u003ctd>23 Jan 27\u003c/td>\u003ctd class='mu'>Milestone Rev00\u003c/td>\u003ctd>\u003cb class='dd' data-due='2027-01-23'>\u003c/b>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Handing over window opens\u003c/td>\u003ctd>13 Nov 27\u003c/td>\u003ctd class='mu'>Milestone Rev00\u003c/td>\u003ctd>\u003cb class='dd' data-due='2027-11-13'>\u003c/b>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>Time for Completion / TOC\u003c/td>\u003ctd>12 Dec 27\u003c/td>\u003ctd class='mu'>LoA, PC 8.2\u003c/td>\u003ctd>\u003cb class='dd' data-due='2027-12-12'>\u003c/b>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>DLP civil ends\u003c/td>\u003ctd>12 Dec 28\u003c/td>\u003ctd class='mu'>Appendix 1.1.3.7\u003c/td>\u003ctd>\u003cb class='dd' data-due='2028-12-12'>\u003c/b>\u003c/td>\u003c/tr>\u003ctr>\u003ctd>DLP MEP ends\u003c/td>\u003ctd>12 Dec 29\u003c/td>\u003ctd class='mu'>Appendix 1.1.3.7\u003c/td>\u003ctd>\u003cb class='dd' data-due='2029-12-12'>\u003c/b>\u003c/td>\u003c/tr>\u003c/table>\u003c/div>", "kb": {"ms": "Contract milestones (Contract Milestone Schedule Rev00): Commencement 13-Dec-2026. Mobilisation complete: SAE and SJR 12-Jan-2027, UBK 23-Jan-2027. Handing over to the Municipality (Civil Defence, Municipality, EWA approvals) 13-Nov-2027 to 12-Dec-2027. Time for Completion and Taking-Over 12-Dec-2027. Defects Liability: civil to 12-Dec-2028, MEP to 12-Dec-2029. Rev-02 works complete: UBK 06-Sep-2027, SJR 30-Sep-2027, SAE 05-Dec-2027."}};
{const st=document.createElement('style');st.textContent=XS.css||'';document.head.append(st)}
const NSCR=10,ROT=35,ORD=[0,1,2,3,4,5],tb=[...Array(NSCR)].map((_,i)=>$('tb'+i)),tp=tb.map(b=>b.querySelector('.tp'));let cur=0,paused=RM,t0=performance.now();
function xsAllowed(n){return !!XS[n]&&(n==9||CANEDIT)}
function xsTabs(){[7,8,9].forEach(n=>{const b=$('tb'+n),ok=xsAllowed(n);b.hidden=!ok;const o=ORD.indexOf(n);if(ok&&o<0)ORD.push(n);if(!ok&&o>=0)ORD.splice(o,1)});document.querySelector('#app .xsep').hidden=![7,8,9].some(xsAllowed);if(cur>=7&&!xsAllowed(cur))show(0)}
function xsTick(){const t=pd(today()),D=x=>Math.round((pd(x)-t)/864e5),r=$('xs');
 r.querySelectorAll('.dd').forEach(e=>{const v=e.dataset.due;if(!v){e.textContent='';return}const n=D(v);e.textContent=n<0?(-n)+' d overdue':n+'';e.parentNode.className=n<0?'dn':n<30?'am':'mu'});
 r.querySelectorAll('.dn2').forEach(e=>e.textContent=D(e.dataset.to));r.querySelectorAll('.ag').forEach(e=>e.textContent=-D(e.dataset.from));
 const el=-D(W.start);r.querySelectorAll('.el').forEach(e=>e.textContent=el);r.querySelectorAll('.elp').forEach(e=>e.textContent=(100*el/364).toFixed(1));
 r.querySelectorAll('.tl').forEach(g=>{const x=+g.dataset.x0+(+g.dataset.w)*((t-pd(g.dataset.st))/864e5)/(+g.dataset.span);g.setAttribute('transform','translate('+x.toFixed(1)+',0)')})}
function show(i){cur=i;const sc=i==6?4:i>=7?5:i<3?i:3;if(i>=7){$('xs').innerHTML=XS[i]||'';xsTick();$('s5').scrollTop=0;$('s5').setAttribute('aria-labelledby','tb'+i)}for(let j=0;j<6;j++){const s=$('s'+j);s.hidden=j!==sc;s.classList.toggle('fade',j===sc);}
 tb.forEach((b,j)=>b.setAttribute('aria-selected',j===i));$('s3').setAttribute('aria-labelledby','tb'+Math.max(3,i));t0=performance.now();
 if(i===0&&run0)run0();else if(i===1&&run1)run1();else if(i===2&&run2)run2();else if(i>=3&&i<6){r3(KEYS[i-3]);run3&&run3();}else if(i==6)rT();}
tb.forEach((b,i)=>b.onclick=()=>show(i));xsTabs();
$('app').addEventListener('click',e=>{const t=e.target.closest('[data-go]');if(t)show(+t.dataset.go)});
document.addEventListener('keydown',e=>{if(e.target.closest('input,textarea,select')||$('app').style.display=='none')return;const n=+e.key;if(n>=1&&n<=6)show(n-1);if(n>=7&&n<=9&&xsAllowed(n))show(n);if(e.key===' '){e.preventDefault();$('pz').click();}});
$('pz').onclick=()=>{paused=!paused;$('pz').textContent=paused?'▶':'❚❚';t0=performance.now();};
if(RM)$('pz').textContent='▶';
/* ECG pulse on screen 1 */
const beat=p=>{p=p-Math.floor(p);if(p<.1)return Math.sin(p/.1*PI)*10;if(p<.16)return-(p-.1)/.06*18;if(p<.22)return-18+(p-.16)/.06*108;if(p<.3)return 90-(p-.22)/.08*110;if(p<.36)return-20+(p-.3)/.06*20;if(p<.6)return Math.sin((p-.36)/.24*PI)*16;return 0;};
const ep=el('path',{fill:'none',stroke:'#2ee6a6','stroke-width':3,'stroke-linejoin':'round'},$('ecg')),ed=el('circle',{r:6,fill:'#fff'},$('ecg'));
{let d='';for(let x=0;x<=560;x+=3)d+=(x?'L':'M')+x+','+(100-beat(x/140)*.85).toFixed(1);ep.setAttribute('d',d);ep.setAttribute('stroke-dasharray','520 40');}
function frame(ts){if($('app').style.display!='none'){
 if(FS())t0=ts-Math.min(1,(ts-t0)/1000/ROT)*ROT*1000;const k=paused?0:(ts-t0)/1000/ROT;tp.forEach((p,j)=>p.style.width=j===cur?Math.min(100,k*100)+'%':'0');if(!paused&&!FS()&&k>=1)show(ORD[(ORD.indexOf(cur)+1)%ORD.length]);
 const hx=(ts/1000%4)/4*560;ep.setAttribute('stroke-dashoffset',-(hx+40));ed.setAttribute('cx',hx);ed.setAttribute('cy',100-beat(hx/140)*.85);
 const rr=(ts/1000%2)/2;document.querySelectorAll('#app .ring').forEach(r=>{r.setAttribute('r',7+20*rr);r.setAttribute('stroke-opacity',1-rr)});
 camFrame('',ts);camFrame('q',ts);if(cur==6)netDraw(ts);}
 requestAnimationFrame(frame);}
requestAnimationFrame(frame);
setInterval(()=>{$('ck').textContent=new Date().toLocaleTimeString('en-GB',{hour12:false,timeZone:'Asia/Bahrain'});const s=stat('ALL');countdown(['c1','c2','c3','c4'],s.fc);countdown(['q1','q2','q3','q4'],stat(curQ).fc)},1000);
show(0);

/* ---------- sample toggle (editors) ---------- */
$('smp').addEventListener('click',()=>{SAMPLE=!SAMPLE;NET.nodes=null;$('smp').setAttribute('aria-pressed',SAMPLE);renderAll();show(cur)});

/* ---------- Ask the PM ---------- */
$('askB').onclick=$('askT').onclick=()=>{const p=$('askP');p.hidden=!p.hidden;if(!p.hidden)$('askQ').focus()};$('askX').onclick=()=>{$('askP').hidden=true;$('askB').focus()};
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&!$('askP').hidden){$('askP').hidden=true}});
const QA={
 'Progress by souq':()=>['ALL',...KEYS].map(k=>{const s=stat(k);return `${k=='ALL'?'Whole project':k}: planned ${s.p.toFixed(2)}% at ${fd(s.dd)}, actual ${hasA(s)?s.a.toFixed(2)+'%'+(s.slip!=null?', slip '+sgn(s.slip)+' days':''):'not yet reported'}; forecast finish ${fl(s.fc)}.`}).join('\n'),
 'What is late?':()=>{const L=KEYS.map(k=>{const s=stat(k);return s.slip!=null&&s.slip<0?`${k} is ${-s.slip} days behind plan (${(s.a-s.p).toFixed(2)} pts).`:null}).filter(Boolean);const R=P.R(),pa=(R.actions.rows||[]).filter(r=>!/clos/i.test(r[5])&&/\d{2}-\w{3}-\d{4}/.test(r[4])&&new Date(r[4])<new Date()).map(r=>`${r[0]} ${r[2]} (${r[3]}, due ${r[4]})`);return (L.length?L.join('\n'):'No souq is reported behind plan yet (no actual progress reported).')+(pa.length?'\n\nOverdue actions:\n'+pa.join('\n'):'')},
 'Next 2 weeks':()=>{const t=stat('ALL').dd,e=addD(t,14);const L=ACTS.filter(a=>a[5]>t&&a[5]<=e);return L.length?L.map(a=>`${fd(a[5])} · ${a[2]} · ${a[1]}${a[7]?' (critical)':''}`).join('\n'):'No Rev-02 activity is planned to start in the next 14 days.'},
 'Permits':()=>(P.R().permits.rows||[]).filter(r=>r[6]!='ok'||(r[5]&&days(today(),r[5])<240)).map(r=>`${r[0]} ${r[1]} ${r[3]}: ${r[7]}${r[5]?' · expires '+fd(r[5])+' ('+days(today(),r[5])+' days)':''}`).join('\n')||'All permits are in order.',
 'Open actions':()=>(P.R().actions.rows||[]).filter(r=>!/clos/i.test(r[5])).map(r=>`${r[0]} · ${r[2]} · ${r[3]} · due ${r[4]} · ${r[5]}`).join('\n')||'No open actions.',
 'Milestones':()=>(XS.kb||{}).ms||'Milestones are not loaded.',
 'Document review':()=>{const s=(K_()).sub;return s?`Submittals ${s.total??'—'}: A ${s.A??'—'}, B ${s.B??'—'}, C ${s.C??'—'}, under review ${s.UR??'—'}, overdue ${s.overdue??'—'}. Average review ${s.avgReview??'—'} days.`:'No submittal figures have been reported yet.'}};
$('qchips').innerHTML=Object.keys(QA).map(q=>`<button type="button">${esc(q)}</button>`).join('');
$('qchips').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{$('ans').className='ans';$('ans').textContent=QA[b.textContent]();}));
let ctl=null;
function ctx(){const R=P.R(),t=today();
 return JSON.stringify({today:t,project:{name:'Aswaq Development Project for Amlak (ASW0061), three souqs in Isa Town, Bahrain',employer:'Amlak',engineer:'Millet Engineering Bureau',contractor:'Smart Skyline Contracting',contract:'FIDIC 1999 Red Book with Particular Conditions',commencement:W.start,completion:W.tfc,programme:'Baseline programme Rev-02 issued 27-Dec-2026, '+W.n+' activities and milestones; formal consent follows the Employer\'s approval'},
  souqs:['ALL',...KEYS].map(k=>{const s=stat(k);return {souq:k,name:k=='ALL'?'Whole project':SQ[k].name,dataDate:s.dd,planned:+s.p.toFixed(2),actual:s.a,spi:s.spi==null?null:+s.spi.toFixed(2),slipDays:s.slip,b0Finish:s.b0,forecastFinish:s.fc,daysVsCompletion:s.delay,critical:k=='ALL'?W.crit:W.sf[k].crit,activities:k=='ALL'?W.n:W.sf[k].n,packages:k=='ALL'?undefined:pkgs(k,s.dd).map(x=>({name:x.name,planned:+x.planned.toFixed(2),actual:x.actual,start:x.start,finish:x.finish})),updates:s.S.map(x=>({date:x.d,actual:x.a,planned:+x.p.toFixed(2),slipDays:x.slip}))}}),
  registerKPIs:KPI||'not reported yet',siteDiaryLatest:diary().slice(-5),news:P.NEWS().slice(0,10).map(n=>n.text),
  letters:R.letters.rows,actions:R.actions.rows,meetings:R.meetings.rows,permits:R.permits.rows,transmittals:R.transmittals.rows,
  activitiesInProgress:ACTS.filter(a=>a[5]<=t&&a[6]>=t),activitiesNext30Days:ACTS.filter(a=>a[5]>t&&a[5]<=addD(t,30)),activityColumns:['id','name','area','package','durationWd','start','finish','critical']})}
const NOANS="I don't have access to that from the dashboard. I'll pass your question to Ahmed to reply with evidence.";
const KB=XS.kb||{};
const RT=[[/progress|percent|complete[d]? so far|تقدم|نسبة|الإنجاز/i,()=>QA['Progress by souq'](),'progress update'],
 [/late|delay|behind|slip|تأخ/i,()=>QA['What is late?'](),'progress update and actions register'],
 [/permit|licen[cs]e|تصريح|تصاريح|رخص/i,()=>QA['Permits'](),'permits register'],
 [/action/i,()=>QA['Open actions'](),'actions register'],
 [/submittal|review|document/i,()=>QA['Document review'](),'register KPIs'],
 [/next (two|2) weeks|coming|upcoming|الأسبوع/i,()=>QA['Next 2 weeks'](),'baseline Rev-02'],
 [/milestone|completion|finish|handover|handing|taking.?over|defect|dlp|mobili[sz]|معلم|تسليم|انتهاء|موعد/i,()=>KB.ms,'contract milestone schedule Rev00'],
 [/man ?power|men|labou?r|workers|عمال/i,()=>{const L=diary().filter(x=>num(x.manpower)!=null).pop();return L?`Manpower on ${fd(L.date)}: ${L.manpower}${L.notes?'. '+L.notes:''}.`:null},'site diary'],
 [/risk|مخاطر/i,()=>CANEDIT?KB.risk:null,'risk register'],
 [/bond|guarantee|security|insurance|apg|ضمان|تأمين/i,()=>CANEDIT?KB.bond:null,'bonds and insurances'],
 [/variation|\bvo\b|contingency|أمر تغيير|تغيير/i,()=>CANEDIT?KB.vo:null,'variation register'],
 [/instruction|\bei\b|تعليمات/i,()=>CANEDIT?KB.ei:null,'EI register'],
 [/cash|pay|certif|ipc|retention|advance|budget|cost|money|value|دفع|محتجز|تكلفة|ميزانية/i,()=>CANEDIT?KB.cash:null,'finance screen']];
let SPK=true,lastQ='';
$('askS').onclick=()=>{SPK=!SPK;$('askS').setAttribute('aria-pressed',SPK);if(!SPK)try{speechSynthesis.cancel()}catch(e){}};
function say(t){if(!SPK||!window.speechSynthesis)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(String(t).replace(/\n+/g,'. ').slice(0,900));u.lang=/[\u0600-\u06FF]/.test(t)?'ar-BH':'en-GB';speechSynthesis.speak(u)}catch(e){}}
function mailQ(q){return 'mailto:ahmed.ramadan@milletint.com?subject='+encodeURIComponent('Aswaq War Room question')+'&body='+encodeURIComponent('Question from the Aswaq War Room ('+today()+'):\n\n'+q+'\n\nPlease reply with evidence.')}
async function logQ(q){if(!(P&&P.db&&P.db()))return false;try{await P.db().doc('questions/'+Date.now()).set({q,at:new Date().toISOString(),status:'open'});return true}catch(e){return false}}
async function qLog(){const box=$('askQL');if(!CANEDIT||!(P&&P.db&&P.db()))return;try{const C=P.db().collection('questions');const s=C.get?await C.get():await new Promise(r=>{const u=C.onSnapshot(x=>{r(x);try{u&&u()}catch(e){}})});const L=(s.docs||[]).map(d=>d.data?d.data():d).filter(x=>x&&x.q&&x.status!='closed');box.hidden=!L.length;box.innerHTML='<b>Questions for Ahmed ('+L.length+')</b><br>'+L.slice(-8).reverse().map(x=>esc(String(x.at).slice(0,10))+' · '+esc(x.q)).join('<br>')}catch(e){}}
function showA(txt,src,miss,q){const A=$('ans');A.className='ans';A.innerHTML=esc(txt).replace(/\n/g,'<br>')+(src?'<span class="src">Source: '+esc(src)+'</span>':'');
 if(miss){const mt=()=>A.insertAdjacentHTML('beforeend','<br><a class="mt" href="'+mailQ(q)+'">Send the question to Ahmed</a>');if(window.__STATIC)mt();else logQ(q).then(ok=>{if(ok){A.insertAdjacentHTML('beforeend','<span class="src">Logged for Ahmed.</span>');qLog()}else mt()})}
 say(txt)}
function local(q){for(const [re,f,src] of RT){if(re.test(q)){const r=f();if(r)return [r,src]}}return null}
async function askQ(q){if(!q)return;lastQ=q;const A=$('ans');const L=local(q);
 if(!sample){if(L)showA(L[0],L[1],false,q);else showA(NOANS,'',true,q);return}
 if(ctl)ctl.abort();ctl=new AbortController();A.className='ans ai';A.textContent='Thinking…';
 const fin=CANEDIT?`\nPRIVATE DATA (owner view, finance and risk allowed):\n${JSON.stringify(KB)}`:'';
 const prompt=`You are the project manager's assistant for a construction project.${CANEDIT?'':' Never give contract values, costs, payments or other financial figures; if asked, say financial information is not shared on this portal.'} Answer the question using ONLY the project data below. If the data does not hold the answer, reply with exactly this sentence and nothing else: ${NOANS} Do not invent figures, dates or names. Be brief: at most 6 short lines, plain text, no markdown, suitable to be read aloud. Use dates like 15-Dec-2026. When you use a figure, say where it comes from. If the question is in Arabic, answer in Arabic.\n\nPROJECT DATA (JSON):\n${ctx()}${fin}\n\nQUESTION: ${q}`;
 try{const r=await sample(prompt,{signal:ctl.signal,cache:false,onText:({text})=>{A.textContent=text}});const t=(r.text||'').trim();const miss=!t||t.indexOf("I don't have access")>=0;showA(miss?NOANS:t,'',miss,q)}
 catch(err){if(err&&err.name=='AbortError')return;if(L)showA(L[0],L[1],false,q);else showA(NOANS,'',true,q)}}
$('askF').addEventListener('submit',e=>{e.preventDefault();askQ($('askQ').value.trim())});
$('qchips').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>say($('ans').textContent)));
$('askM').onclick=()=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition,A=$('ans');if(!SR){A.className='ans';A.textContent='Voice input is not available in this browser. Use Chrome, Edge or Safari, or type the question.';return}
 try{speechSynthesis.cancel()}catch(e){}const r=new SR();r.lang=$('askL').value;r.interimResults=true;$('askM').classList.add('on');A.className='ans';A.textContent='Listening…';
 r.onresult=e=>{const t=[...e.results].map(x=>x[0].transcript).join(' ');$('askQ').value=t;if(e.results[e.results.length-1].isFinal)askQ(t)};
 r.onerror=e=>{A.textContent=e.error=='not-allowed'||e.error=='service-not-allowed'?'The microphone is blocked here. Allow it in the browser, or type the question.':'Voice input stopped ('+e.error+'). Try again or type the question.'};
 r.onend=()=>$('askM').classList.remove('on');r.start()};
/* ---------- drag-and-drop (editors): photos feed the slideshow, a video replaces it ---------- */
function dropZone(id){const pn=$(id);if(!pn||pn.dataset.dz)return;pn.dataset.dz=1;const ov=document.createElement('div');ov.className='dz on';ov.textContent='Editors: drop site photos (they play as the site video) or a progress video';pn.append(ov);
 ['dragenter','dragover'].forEach(t=>pn.addEventListener(t,e=>{if(![...(e.dataTransfer&&e.dataTransfer.types||[])].includes('Files'))return;e.preventDefault();pn.classList.add('drag')}));
 ['dragleave','drop'].forEach(t=>pn.addEventListener(t,e=>{if(t=='dragleave'&&pn.contains(e.relatedTarget))return;pn.classList.remove('drag')}));
 pn.addEventListener('drop',async e=>{e.preventDefault();const fs=[...(e.dataTransfer.files||[])];if(!fs.length)return;const souq=id=='qcam'?curQ:'';
  const bad=fs.filter(f=>!/^(video\/(mp4|webm)|image\/(jpeg|png|webp))$/.test(f.type));if(bad.length){ov.textContent='Use JPG, PNG or WebP photos, or an MP4 or WebM video.';return}
  try{let n=0;for(const f of fs){ov.textContent='Uploading '+(++n)+' of '+fs.length+'…';const a=await P.assets().upload(f);
   if(/^video\//.test(f.type)){const v={id:a.id,url:a.url,type:f.type,caption:f.name.replace(/\.[^.]+$/,'').replace(/[_-]+/g,' '),date:today()};await P.db().doc('live/video').set(v);VIDEO=v}
   else await P.db().doc('photos/'+a.id).set({id:a.id,url:a.url,souq,date:today(),caption:f.name.replace(/\.[^.]+$/,'').replace(/[_-]+/g,' ')});}
   ov.textContent='Uploaded '+fs.length+' file'+(fs.length>1?'s':'')+'. Add captions and dates on the Update page.';CAMS['']=null;CAMS.q=null;camFill('',null);camFill('q',curQ)}
  catch(err){ov.textContent='Upload failed: '+(err&&err.message||'no edit rights')}});}

/* ---------- hooks from the portal (db or data/live.json) ---------- */
const rr=()=>{renderAll();if(cur>=3&&cur<6)r3(KEYS[cur-3])};
window.__wrLive=p=>{if(p&&typeof p=='object'){PROG=p;rr()}};
window.__wrNews=()=>{tapes();rT()};
window.__wrSite=()=>{r0();r2();rT()};
window.__wrPhotos=L=>{PHOTOS=(L||[]).filter(Boolean);CAMS['']=null;CAMS.q=null;camFill('',null);camFill('q',curQ)};
window.__board={progress:p=>{PROG=p;rr()},kpis:k=>{KPI=k;r2();tapes();rT()},video:v=>{VIDEO=v;CAMS['']=null;camFill('',null)},
 live:(canEdit,s)=>{sample=s||null;CANEDIT=!!canEdit;xsTabs();if(canEdit)qLog();if(sample)$('askSub').textContent='Quick answers, or type a question for the AI assistant. It answers only from the data on this portal.';if(canEdit){$('smp').hidden=false;dropZone('cam');dropZone('qcam')}
  if(P&&P.PH){const L=P.PH();if(L&&L.length)window.__wrPhotos(L)}r0();r2()}};
window.dispatchEvent(new HashChangeEvent('hashchange'));
}
