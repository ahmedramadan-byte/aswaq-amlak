/* Site office: who covers what on the project, linked to the portal's own registers.
   Work log and design queries come from data/live.json -> siteOffice. */
(()=>{
const ROLES=[{"id": "project-manager", "t": "Project manager", "d": ["Leads the team, sets priorities and gives each task to the right role", "Follows the meeting actions and the monthly report", "Brings decisions that need the Employer or the Engineer to the right person"], "f": "Minutes, action tracker, team reports", "h": ["Design manager", "Contracts engineer", "Planning engineer"], "s": "PM", "hat": 1}, {"id": "document-controller", "t": "Document controller", "d": ["Registers every letter, drawing, submittal and transmittal", "Checks reference, revision and distribution", "Follows up overdue replies"], "f": "Incoming and outgoing documents", "h": ["Project manager", "Contracts engineer"], "s": "Doc control"}, {"id": "re-civil", "t": "Resident engineer, civil", "d": ["Follows civil and structural work against drawings and specification", "Prepares daily notes and inspection comments", "Raises site queries to the structural design team"], "f": "IFC drawings, daily reports, inspection requests", "h": ["QA/QC engineer", "Structural coordinator"], "s": "RE civil", "hat": 1}, {"id": "re-architectural", "t": "Resident engineer, architectural", "d": ["Follows finishes, blockwork, doors, windows and waterproofing", "Checks samples and mock-ups against the specification", "Raises queries to the architectural design team"], "f": "IFC drawings, finishes schedule, samples log", "h": ["QA/QC engineer", "Architectural coordinator"], "s": "RE arch", "hat": 1}, {"id": "re-mechanical", "t": "Resident engineer, mechanical", "d": ["Follows HVAC, plumbing and firefighting works", "Reviews pressure tests, flushing and commissioning records", "Raises queries to the mechanical design team"], "f": "MEP drawings, test reports", "h": ["QA/QC engineer", "Mechanical drafting and coordination"], "s": "RE mech", "hat": 1}, {"id": "re-electrical", "t": "Resident engineer, electrical", "d": ["Follows power, lighting, earthing and ELV works", "Reviews cable, earthing and functional tests", "Raises queries to the electrical design team"], "f": "Electrical drawings, test reports", "h": ["QA/QC engineer", "Electrical drafting and coordination"], "s": "RE elec", "hat": 1}, {"id": "permits-engineer", "t": "Permits engineer", "d": ["Tracks wayleaves, building and demolition permits and Civil Defence approvals", "Warns before any permit expires and lists what renewal needs", "Follows authority comments until cleared"], "f": "Permits, wayleaves, authority letters", "h": ["Project manager", "Document controller", "Planning engineer"], "s": "Permits"}, {"id": "planning-engineer", "t": "Planning engineer", "d": ["Reviews the contractor programme: logic, float, critical path and updates", "Compares planned and actual progress and prepares the look-ahead", "Records delay events as they happen"], "f": "Primavera XER, progress updates, daily reports", "h": ["Project manager", "Risk analyst", "Contracts engineer"], "s": "Planner"}, {"id": "risk-analyst", "t": "Risk analyst", "d": ["Keeps the risk register: cause, effect, owner and response", "Tests programme and cost for risk", "Raises early warnings with the project manager"], "f": "Programme, minutes, risk register", "h": ["Project manager", "Planning engineer"], "s": "Risk"}, {"id": "qa-qc-engineer", "t": "QA/QC engineer", "d": ["Reviews inspection and test plans and method statements", "Tracks inspection requests, test results and non-conformances", "Checks each inspection has its records"], "f": "ITPs, inspection requests, test reports", "h": ["Resident engineer, civil", "Resident engineer, architectural", "Resident engineer, mechanical", "Resident engineer, electrical", "Document controller"], "s": "QA/QC", "hat": 1}, {"id": "qs-engineer", "t": "QS engineer", "d": ["Checks payment applications, measured work and material on site", "Prepares invoices and payment certificates for approval", "Values variations using contract rates first"], "f": "BOQ, payment applications, variation records", "h": ["Contracts engineer", "Project manager"], "s": "QS"}, {"id": "contracts-engineer", "t": "Contracts engineer", "d": ["Checks notices, time limits and entitlement against the contract text, naming the clause", "Drafts contractual letters for approval", "Keeps the variation and claims records"], "f": "Contract, letters, notices", "h": ["Project manager", "QS engineer", "Planning engineer"], "s": "Contracts"}];
const GROUPS=[['Site supervision',['re-civil','re-architectural','re-mechanical','re-electrical','qa-qc-engineer']],['Controls and records',['planning-engineer','risk-analyst','permits-engineer','document-controller']],['Commercial and contract',['qs-engineer','contracts-engineer']]];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fD=s=>{const d=new Date(String(s).slice(0,10)+'T00:00:00');return isNaN(d)?String(s||''):d.toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'})};
const iso=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const isMech=a=>/hvac|a\/?c\b|duct|chill|ventil|plumb|drain|water|sanitary|fire ?fight|sprink|pump|mechanical/i.test(a[1]),isElec=a=>/electr|light|cable|power|db\b|elv|cctv|alarm|earthing|conduit|data/i.test(a[1]);
const CIVIL=['Demolition works','Sub-Structure works','Super-structure works','External Works'],ARCH=['Finishing works','Roof waterproofing works'];

/* What each role has in front of it today, read from the registers. Returns [[text,page],...] */
function now(id,P,L){
 const R=P.R(),t=iso(0),t21=iso(21),acts=P.ACTS||[];
 const works=f=>{const on=acts.filter(a=>f(a)&&a[5]<=t&&a[6]>=t),nx=acts.filter(a=>f(a)&&a[5]>t&&a[5]<=t21).sort((a,b)=>a[5]<b[5]?-1:1);
  if(!on.length&&!nx.length){const f1=acts.filter(a=>f(a)&&a[5]>t).sort((a,b)=>a[5]<b[5]?-1:1)[0];return [[f1?`First planned activity: ${f1[1]} (${f1[2]}), ${fD(f1[5])}`:'No planned activities left','programme']]}
  const o=[[`${on.length} planned activit${on.length==1?'y':'ies'} under way, ${nx.length} starting in the next 21 days`,'programme']];
  if(on[0])o.push([`Under way: ${on[0][1]} (${on[0][2]})`,'programme']);if(nx[0])o.push([`Next: ${nx[0][1]} (${nx[0][2]}), ${fD(nx[0][5])}`,'programme']);return o};
 const A=(R.actions&&R.actions.rows)||[],open=A.filter(r=>!/clos/i.test(r[5])),K=(L&&L.kpis)||{},n=v=>v==null?'not recorded':v;
 switch(id){
 case 'project-manager':{const mine=open.filter(r=>/MEB/.test(r[3])),d=mine.filter(r=>/^\d/.test(r[4])).map(r=>[+new Date(r[4].replace(/-/g,' ')),r]).filter(x=>x[0]>=+new Date(t+'T00:00:00')).sort((a,b)=>a[0]-b[0])[0];
  return [[`${open.length} meeting actions open, ${mine.length} with the Engineer`,'meetings'],...(d?[[`Next due ${d[1][4]}: ${d[1][2]}`,'meetings']]:[])]}
 case 'document-controller':{const r=(R.letters&&R.letters.rows)||[],T=(R.transmittals&&R.transmittals.rows)||[];return [[`${r.length} letters and e-mails registered`,'correspondence'],...(r[0]?[[`Latest: ${r[0][0]}, ${r[0][6]}`,'correspondence']]:[]),...(T.length?[[`Drawing transmittals: ${T.length}`,'drawings']]:[])]}
 case 're-civil':return works(a=>CIVIL.includes(a[3]));
 case 're-architectural':return works(a=>ARCH.includes(a[3]));
 case 're-mechanical':return works(a=>a[3]=='MEP Works'&&!isElec(a)||a[3]=='MEP Works'&&isMech(a));
 case 're-electrical':return works(a=>a[3]=='MEP Works'&&isElec(a)&&!isMech(a));
 case 'permits-engineer':{const r=(R.permits&&R.permits.rows)||[],p=r.filter(x=>x[6]!='ok'),e=r.filter(x=>x[5]).sort((a,b)=>a[5]<b[5]?-1:1)[0];
  return [[`${r.length-p.length} of ${r.length} permits and clearances in place, ${p.length} in process`,'permits'],...p.map(x=>[`${x[0]} ${x[1]}: ${x[7]}`,'permits']),...(e?[[`Earliest expiry on record: ${e[0]} ${e[1]}, ${fD(e[5])}`,'permits']]:[])]}
 case 'planning-engineer':{const on=acts.filter(a=>a[5]<=t&&a[6]>=t).length,nx=acts.filter(a=>a[5]>t&&a[5]<=t21).length,p=L&&L.progress;return [[`${on} activities planned under way, ${nx} starting in the next 21 days`,'programme'],...(p&&p.dataDate?[[`Progress data date ${fD(p.dataDate)}`,'dashboard']]:[])]}
 case 'qa-qc-engineer':{const w=K.wir||{},f=K.rfi||{};return [[`Inspection requests: ${n(w.total)}, approved ${n(w.approved)}, pending ${n(w.pending)}`,'dashboard'],[`Open RFIs: ${n(f.open)}`,'dashboard']]}
 case 'contracts-engineer':{const r=((R.letters&&R.letters.rows)||[]).filter(x=>/\d/.test(x[8]||''));return [[`${r.length} registered letters carry a contract clause reference`,'correspondence']]}
 case 'risk-analyst':return [['The risk register is kept off this portal','']];
 case 'qs-engineer':return [['Payment and variation data are kept off this portal','']];
 }return []}

/* Who has open items today: drives the 3D office. Counted from the same registers. */
function desk(id,P,L,k){
 if(k&&/need/i.test(k.status||''))return {status:'needs',note:'Needs decision'};
 if(k&&/progress/i.test(k.status||''))return {status:'working',note:'In progress'};
 const R=P.R(),t=iso(0),on=f=>(P.ACTS||[]).filter(a=>a[5]<=t&&a[6]>=t&&f(a)).length,rows=x=>(x&&x.rows)||[],w=(n,l)=>n>0?{status:'working',note:n+' '+l}:{status:'idle',note:''};
 switch(id){
 case 'project-manager':return w(rows(R.actions).filter(r=>!/clos/i.test(r[5])&&/MEB/.test(r[3])).length,'actions');
 case 'document-controller':return w(rows(R.letters).filter(r=>/^open|await|in preparation/i.test(r[9]||'')).length,'open');
 case 're-civil':return w(on(a=>CIVIL.includes(a[3])),'under way');
 case 're-architectural':return w(on(a=>ARCH.includes(a[3])),'under way');
 case 're-mechanical':return w(on(a=>a[3]=='MEP Works'&&(!isElec(a)||isMech(a))),'under way');
 case 're-electrical':return w(on(a=>a[3]=='MEP Works'&&isElec(a)&&!isMech(a)),'under way');
 case 'permits-engineer':return w(rows(R.permits).filter(x=>x[6]!='ok').length,'in process');
 case 'planning-engineer':return w(on(()=>true),'under way');
 case 'qa-qc-engineer':{const n=L&&L.kpis&&L.kpis.wir&&L.kpis.wir.pending;return w(+n||0,'pending')}
 }return {status:'idle',note:''}}

/* The 3D room is loaded the first time this page is opened, and kept when the page redraws. */
let room=null,loading=null;
const jump=id=>{const x=document.getElementById('so-'+id);if(!x)return;document.querySelectorAll('.so.hit').forEach(e=>e.classList.remove('hit'));x.classList.add('hit')};
const KEY='<p class="o3k"><span><i class="w"></i>At work: has open items in the registers, with the number shown</span><span><i class="n"></i>Waving: a decision is needed</span><span><i></i>At rest: nothing open today</span>';
const states=()=>{const P=window.__portal,L=window.__siteLive||null,W=log(L);return Object.fromEntries(ROLES.map(r=>[r.id,desk(r.id,P,L,newest(W,r.id))]))};
const newest=(W,id)=>W.log.filter(l=>l&&l.role==id).sort((a,b)=>String(a.date)<String(b.date)?1:-1)[0];
/* The whiteboard: what is open in the registers today, in marker pen. */
/* "Share the report; inspector to verify items": the part still to do comes last. */
const lastPart=s=>{const p=String(s).split(';').pop().trim();return p[0].toUpperCase()+p.slice(1)};
const openPart=s=>{const p=String(s).split(';').map(x=>x.trim());return p.find(x=>/pend|await|process/i.test(x))||p[0]};
function board(){
 const P=window.__portal,R=P.R(),L=window.__siteLive||null,W=log(L),t=iso(0),rows=x=>(x&&x.rows)||[];
 const day=s=>{const d=new Date(String(s).replace(/-/g,' '));return /^\d/.test(s)&&!isNaN(d)?+d:null},now0=+new Date(t+'T00:00:00');
 const acts=rows(R.actions).filter(r=>/^open$/i.test(r[5])&&/MEB/.test(r[3])).map(r=>{const d=day(r[4]);return {r,d,k:d!=null&&d>=now0?0:/week|month|ongoing/i.test(r[4])?1:d==null?2:3}}).sort((a,b)=>a.k-b.k||(a.d||0)-(b.d||0))
  .map(({r,k})=>lastPart(r[2])+(k==0?', due '+r[4].replace(/-20\d\d$/,'').replace('-',' '):k==1&&!/week|month/i.test(r[2])?', '+r[4].toLowerCase():''));
 const logd=W.log.filter(l=>/progress|need/i.test(l.status||'')).map(l=>l.task);
 return {date:fD(t),columns:[
  {title:'Engineer',items:[...logd,...acts]},
  {title:'Permits',items:rows(R.permits).filter(x=>x[6]!='ok').map(x=>`${x[0]} ${x[1]}: ${openPart(x[7])}`)},
  {title:'On site',items:(P.ACTS||[]).filter(a=>CIVIL.includes(a[3])&&a[5]<=t&&a[6]>=t).map(a=>`${a[2]}: ${a[1]}`)}]};
}
/* One room, shown on whichever of the two pages is open. */
function office(){
 const team=document.getElementById('pg-team'),site=document.getElementById('pg-site-office');
 if(team&&!team.querySelector('.o3s')){const d=document.createElement('div');d.className='o3team';
  d.innerHTML='<h3>Site office</h3><div class="o3s"><p>Opening the office…</p></div>'+KEY+'<span>These are work roles supported by digital assistants, not named staff. <a href="#site-office">See each role and its tasks</a></span></p><h3>Contract parties</h3>';
  const h=team.querySelector('.ph');if(h)h.after(d)}
 const page=[site,team].find(p=>p&&!p.hidden),slot=page&&page.querySelector('.o3s');if(!slot)return;
 if(room){if(room.el.parentNode!==slot)slot.replaceChildren(room.el);room.update(states());room.board(board());room.resize();return}
 if(loading)return;
 loading=import('./office3d/stage.js?v=4').then(m=>{room=m.mount(ROLES.map(r=>({id:r.id,short:r.s,helmet:!!r.hat})),jump);office()}).catch(()=>{document.querySelectorAll('.o3s').forEach(e=>{e.classList.add('off');e.textContent='The 3D office needs a browser with 3D graphics (WebGL). The roles are listed on the Site office page.'})});
}
window.addEventListener('hashchange',()=>setTimeout(office,0));

function log(L){const x=(L&&L.siteOffice)||{};return {log:Array.isArray(x.log)?x.log:[],q:Array.isArray(x.queries)?x.queries:[]}}
const title=id=>(ROLES.find(r=>r.id==id)||{t:id}).t;
const pill=s=>`<span class="pill ${/done|clos|answer/i.test(s)?'ok':/need|wait|hold/i.test(s)?'rd':'pd'}">${esc(s)}</span>`;

window.__siteOffice=()=>{
 const box=document.getElementById('pg-site-office'),P=window.__portal;if(!box||!P)return;
 const L=window.__siteLive||null,W=log(L);
 const line=x=>x[1]?`<li><a href="#${x[1]}">${esc(x[0])}</a></li>`:`<li class="mut">${esc(x[0])}</li>`;
 const latest=id=>W.log.filter(l=>l&&l.role==id).sort((a,b)=>String(a.date)<String(b.date)?1:-1)[0];
 const row=id=>{const r=ROLES.find(x=>x.id==id),k=latest(id);
  return `<article class="so" id="so-${id}"><header><h4>${esc(r.t)}</h4>${k?pill(k.status||'In progress'):''}</header>
   <div><b class="sl">Role</b><ul>${r.d.map(d=>`<li>${esc(d)}</li>`).join('')}</ul></div>
   <div><b class="sl">On the desk now</b><ul class="nw">${k?`<li><b>${esc(k.task)}</b> <small>${fD(k.date)}</small></li>`:''}${now(id,P,L).map(line).join('')}</ul></div>
   <div><b class="sl">Works with</b><p>${r.h.map(esc).join(', ')}</p></div></article>`};
 const node=id=>`<a class="nd" href="#site-office" data-go="so-${id}">${esc(title(id))}</a>`;
 box.innerHTML=`<header class="ph"><h2>Site office</h2><p>How the Engineer's work on the three souqs is divided, and what each role has in front of it. Figures come from this portal's own registers.</p></header>
 <p class="sonote"><b>These are work roles supported by digital assistants, not named staff.</b> The people responsible are on the <a href="#team">Team</a> page. Nothing here is a notice, instruction, approval or determination under the Contract.</p>
 <div class="o3s"><p>Opening the office…</p></div>
 ${KEY}<span>Drag to turn the room. Click a person, a render or the whiteboard to go closer.</span></p>
 <div class="soc"><div class="top">${node('project-manager')}</div><div class="bra">${GROUPS.map(g=>`<div class="bn"><h3>${esc(g[0])}</h3>${g[1].map(node).join('')}</div>`).join('')}</div></div>
 <h3>Lead</h3>${row('project-manager')}
 ${GROUPS.map(g=>`<h3>${esc(g[0])}</h3>${g[1].map(row).join('')}`).join('')}
 <h3>Link with the design team</h3>
 <ol class="flow"><li><b>Site</b>Resident engineer records the reservation with the drawing number</li><li><b>Coordinator</b>Discipline coordinator checks it against the other disciplines</li><li><b>Design manager</b>Design review agrees the answer</li><li><b>Site</b>Answer returns with the revised drawing, if one is needed</li></ol>
 ${W.q.length?`<div class="scroll"><table class="stack"><thead><tr>${['No.','Date','Raised by','Discipline','Drawing','Query','Status'].map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${W.q.map(q=>`<tr>${[q.no,fD(q.date),title(q.by),q.discipline,q.drawing,q.query].map((c,i)=>`<td data-l="${['No.','Date','Raised by','Discipline','Drawing','Query'][i]}">${esc(c)}</td>`).join('')}<td data-l="Status">${pill(q.status||'Open')}</td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">No design queries recorded yet.</div>'}
 <h3>Work log</h3>
 ${W.log.length?`<div class="scroll"><table class="stack"><thead><tr><th>Date</th><th>Role</th><th>Task</th><th>Status</th></tr></thead><tbody>${W.log.slice().sort((a,b)=>String(a.date)<String(b.date)?1:-1).slice(0,40).map(l=>`<tr><td data-l="Date">${fD(l.date)}</td><td data-l="Role">${esc(title(l.role))}</td><td data-l="Task">${esc(l.task)}</td><td data-l="Status">${pill(l.status||'In progress')}</td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">No entries yet. Each finished task will be listed here with its date and role.</div>'}`;
 office();
 box.querySelectorAll('[data-go]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const x=document.getElementById(a.dataset.go);x.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});x.classList.add('hit');setTimeout(()=>x.classList.remove('hit'),1600)}));
};
window.__siteOffice();
})();
