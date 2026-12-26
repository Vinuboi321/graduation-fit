const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const paths = {
 home:'M3 10L12 3L21 10V21H15V14H9V21H3Z',
 jobs:'M3 21V7L14 3V21ZM14 10H21V21H14M7 10H10M7 14H10M7 18H10',
 star:'M12 2Q12 12 22 12Q12 12 12 22Q12 12 2 12Q12 12 12 2Z',
 mail:'M3 8L12 3L21 8V20H3ZM3 9L12 15L21 9',
 event:'M3 5H21V21H3ZM7 3V7M17 3V7M3 10H21',
 people:'M2 21Q2 14 9 14T16 21M9 4A4 4 0 1 0 9.01 4M15 5Q22 8 15 12M17 15Q22 16 22 21',
 feed:'M3 3H21M4 7H20V17H4ZM3 21H21',
 search:'M10 3A7 7 0 1 0 10.01 3M15 15L21 21',
 cap:'M1 9L12 4L23 9L12 14ZM5 11V17Q12 22 19 17V11M22 10V17',
 save:'M6 3H18V21L12 17L6 21Z',yes:'M3 12L9 18L21 5',no:'M6 6L18 18M18 6L6 18',
 maybe:'M8 8C8 2 17 2 16 8C16 11 12 11 12 14M12 18V19',
 money:'M2 6H22V18H2ZM12 9A3 3 0 1 0 12.01 9',
 pin:'M12 22Q4 13 4 9A8 8 0 1 1 20 9Q20 13 12 22ZM12 6A3 3 0 1 0 12.01 6',
};
const icon = k => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"><path d="${paths[k]}"/></svg>`;
all('[data-icon]').forEach(el => el.innerHTML=icon(el.dataset.icon));
$('nav').innerHTML=['Home','Jobs','Jobs toolkit','','Inbox','Events','People','Employers','Feed','','AI Skills Studio','Showcase'].map((name,i)=>name?`<div class="${i===1?'on':''}">${icon(['home','jobs','star','','mail','event','people','jobs','feed','','cap','star'][i])}${name}</div>`:'<hr>').join('');

// Month keys sort chronologically, without timezone conversions.
const jobs = [
 ['Meridian Pay','M','122d30','c8f976','Software Engineer Intern',42,'Hybrid · Chicago, IL','2028-12','2029-06','Build a tool that helps merchants reconcile duplicate payments. Work with the payments team to design an API, test edge cases and ship a dashboard.',7],
 ['Orbit Foundry','◉','4933ad','eeeaff','Backend Engineering Intern',38,'Onsite · New York, NY','2027-12','2028-05','Design a queue for sensor events and test how it handles bursts of traffic.',16],
 ['Kiteframe','K','ffdf76','352316','Product Engineering Intern',32,'Remote','','','Work with designers to prototype and test a shared editing experience.',6],
 ['Tandem Labs','T','184883','ffffff','Data Engineering Intern',36,'Remote','2029-05','2030-05','Develop data quality checks for a new set of analytics reports.',24],
 ['Pinebridge Studio','P','d4f1dc','14512a','Frontend Engineering Intern',30,'Hybrid · Seattle, WA','2028-01','2029-04','Create accessible navigation for a media catalog and run usability tests.',8],
 ['Solway Systems','S','852e18','ffe3c8','Platform Engineering Intern',45,'Onsite · Austin, TX','2028-05','2029-12','Build performance dashboards and improve developer onboarding.',12]
].map(([name,mark,bg,fg,title,pay,location,start,end,description,applicants],id)=>({id,name,mark,bg,fg,title,pay,location,start,end,description,applicants,term:id===5?'Fall 2027':'Summer 2027'}));
const month = key => 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[Number(key.slice(5))-1]+' '+key.slice(0,4);
for(let i=0;i<60;i++){
 const key = (2027+Math.floor(i/12))+'-'+String(i%12+1).padStart(2,'0');
 $('#grad').add(new Option(month(key),key));
}
$('#grad').value='2029-05';
function fit(job,date=$('#grad').value){
 if(!job.start || !job.end) return 'maybe';
 return job.start<=date && date<=job.end?'yes':'no';
}
const range = j=>j.start?month(j.start)+' – '+month(j.end):'Date not listed';
const statusText={yes:'Matches',no:'Outside window',maybe:'Date not listed'};
function badge(j,short=false){
 const k=fit(j);
 return `<span class="badge ${k}">${icon(k)} ${statusText[k]}${short||k==='maybe'?'':' · '+range(j)}</span>`;
}
const logo=j=>`<span class="logo" style="--bg:#${j.bg};--fg:#${j.fg}">${j.mark}</span>`;
let selected=0, savedOnly=false;
const saved=new Set();
const checks=[j=>j.applicants<10,j=>j.term==='Summer 2027',j=>j.location==='Remote',j=>j.pay>=35];
function results(){
 const query=$('input').value.trim().toLowerCase();
 const f=$('#filter').value;
 const list=jobs.filter(j=>(!savedOnly||saved.has(j.id)) &&
  [j.name,j.title,j.location].join(' ').toLowerCase().includes(query) &&
  (f==='all'||fit(j)===f) &&
  all('.shortcuts button').every((b,i)=>!b.classList.contains('chosen')||checks[i](j)));
 const rank={yes:0,maybe:1,no:2};
 if($('#sort').selectedIndex===1)list.sort((a,b)=>rank[fit(a)]-rank[fit(b)]);
 if($('#sort').selectedIndex===2)list.sort((a,b)=>b.pay-a.pay);
 return list;
}
function render(){
 const list=results();
 if(!list.some(j=>j.id===selected))selected=list[0]?.id;
 $('#count').textContent=list.length+' job'+(list.length===1?'':'s')+' found';
 $('#cards').innerHTML=list.map(j=>`<div class="card ${selected===j.id?'selected':''}">
 <button class="open" data-id="${j.id}" aria-current="${selected===j.id}">${logo(j)}<span>${j.name}<strong>${j.title}</strong>$${j.pay}/hr · ${j.term}<em>${j.location}</em>${badge(j)}</span></button>
 <button class="pin ${saved.has(j.id)?'saved':''}" data-save="${j.id}" aria-pressed="${saved.has(j.id)}" aria-label="Save ${j.name}">${icon('save')}</button></div>`).join('')||
 `<div class="empty"><h2>${savedOnly&&!saved.size?'No saved jobs yet':'No matching jobs'}</h2><p>${savedOnly&&!saved.size?'Use the bookmark on a job to save it here.':'Try a different graduation fit or clear the filters.'}</p><button id="reset">Show all jobs</button></div>`;
 if(!list.length){$('#detail').innerHTML='';document.body.classList.remove('view');return}
 show(jobs[selected]);
}
function show(j){
 const date=month($('#grad').value);
 const explanation={
 yes:`Your ${date} graduation falls within the employer’s window. Both end months count.`,
 no:`Your ${date} graduation is ${$('#grad').value<j.start?'before '+month(j.start):'after '+month(j.end)}, outside the listed window.`,
 maybe:'This employer didn’t specify a graduation window. Check the description or ask the recruiter before ruling it out.'
 };
 $('#detail').innerHTML=`<div class="inner"><button id="back">← Results</button>
 <div class="company">${logo(j)}<div><b>${j.name}</b>${j.id===0?'Financial Services':'Internet & Software'}</div></div>
 <h1>${j.title}</h1>Posted ${j.id+2} days ago · Apply by January ${12+j.id}, 2027
 <div class="actions"><button data-save="${j.id}" class="${saved.has(j.id)?'saved':''}">${icon('save')}${saved.has(j.id)?'Saved':'Save'}</button>
 <button class="dark" id="preview">Preview application ↗</button></div>
 <p id="notice" hidden>Demo only. A real application would open on the employer’s site. No information was sent.</p>
 <details open><summary>${icon('cap')} Graduation fit ${badge(j,true)}</summary>
 <p>${explanation[fit(j)]}</p><p class="note">Employer’s graduation window · ${range(j)}</p></details>
 <h2>At a glance</h2>
 <div class="fact">${icon('money')}$${j.pay}/hr</div><div class="fact">${icon('pin')}${j.location}</div>
 <div class="fact">${icon('jobs')}Internship · ${j.term}</div>
 <hr><h2>Job description</h2><p>${j.description}</p><p>Applicants should be enrolled in a bachelor’s program and have experience programming in at least one language. Graduation fit checks dates only.</p></div>`;
}
function tab(savedTab){
 savedOnly=savedTab;
 all('.tab').forEach((b,i)=>b.classList.toggle('active',i===Number(savedTab)));
 document.body.classList.remove('view');render();
}
function reset(){
 $('input').value='';$('#filter').value='all';$('#sort').selectedIndex=0;
 all('.shortcuts button').forEach(b=>{b.classList.remove('chosen');b.setAttribute('aria-pressed','false')});
 render();
}
all('.tab').forEach((b,i)=>b.onclick=()=>tab(i===1));
all('.shortcuts button').forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',b.classList.toggle('chosen'));render()});
$('#clear').onclick=reset;
$('input').oninput=render;
all('select').forEach(s=>s.onchange=render);
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b)return;
 if(b.dataset.id){
  selected=Number(b.dataset.id);render();$('#detail').scrollTop=0;
  if(matchMedia('(max-width:800px)').matches){document.body.classList.add('view');$('#back').focus()}
  else $('.selected .open').focus({preventScroll:true});
 }
 if(b.dataset.save){
  const id=Number(b.dataset.save);
  saved.has(id)?saved.delete(id):saved.add(id);
  render();
 }
 if(b.id==='preview')$('#notice').hidden=!$('#notice').hidden;
 if(b.id==='reset'){reset();tab(false)}
 if(b.id==='back'){document.body.classList.remove('view');$('.selected .open').focus()}
});
render();
