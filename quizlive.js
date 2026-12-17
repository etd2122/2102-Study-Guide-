/* "Type your code" boxes under quiz questions. Runs real Python in the browser (Pyodide) and checks
   1) the format, 2) that it runs, 3) the answer. The checks themselves are in files/practice/quizcheck.py.
   Quizzes 21 to 24 are in quizcheck_more.py.
   To add another quiz: add its questions to Q below and a grader for each in quizcheck_more.py. */
(function(){
'use strict';
// Newest first; pandas 3 and scipy.stats.Normal need the 314 line. The last one is a fallback.
const VERSIONS=['v314.0.8','v314.0.3','v0.27.7'].map(v=>'https://cdn.jsdelivr.net/pyodide/'+v+'/full/');
const ML='https://raw.githubusercontent.com/wesm/pydata-book/3rd-edition/datasets/movielens/';

// given  = symbols from the question that already exist, so you don't have to retype them.
// data   = 'movies' (small), 'ml' (all three MovieLens tables, 24 MB once), 'json' or 'penguins'
// pk     = extra packages: 'stats' (SciPy), 'models' (SciPy + statsmodels) or 'plot'
// fields = questions with no code to write: type or pick the answer
const A=(label,answer,ok,wrong,no)=>({label,answer:[].concat(answer),ok,wrong:wrong||{},no});
const Q={
  'quiz-20-q01':{}, 'quiz-20-q02':{}, 'quiz-20-q03':{given:'tips'},
  'quiz-20-q04':{given:'lineup'}, 'quiz-20-q05':{given:'era'}, 'quiz-20-q06':{given:'names, hits'},
  'quiz-20-q07':{given:'scores'},
  'quiz-20-q08':{fields:[A('What grade does it give?','c','It gives C. Now say why in one sentence, then compare with Show answer.',
    {a:'That’s the grade it should give. Follow the code from the top: which condition is true first?'},'Start at the first condition. Is 95 >= 70?')]},
  'quiz-20-q09':{given:'n'}, 'quiz-20-q10':{given:'games'}, 'quiz-20-q11':{given:'tips'}, 'quiz-20-q12':{given:'bills'},
  'quiz-20-q13':{}, 'quiz-20-q14':{given:'np'},
  'quiz-20-q15':{fields:[A('What does it print?','4','Only 4 prints.',
    {'42':'7 stops the whole loop, so the 2 is never reached.','472':'Check what happens at 7: break comes before print.','47':'At 7, break runs before print does.','4702':'continue skips the 0s, and break stops at 7.'},
    'Go through the list one number at a time. What do continue and break each do?')]},
  'quiz-20-q16':{given:'raw'}, 'quiz-20-q17':{}, 'quiz-20-q18':{given:'pd, np'}, 'quiz-20-q19':{},
  'quiz-20-q20':{fields:[A('What is x?',['10','x10','xis10','itis10','still10'],'x is still 10.',{'99':'99 is the x inside the function. That one disappears when f() ends.'},'There are two different x’s here. Which one are you asked about?')]},

  'quiz-21-q01':{fields:[
    A('Long or wide?',['long','itslong','itislong'],'Long: one temperature per row.',{wide:'In a wide table each city would have its own column. Here the cities repeat down one column.'},'Type long or wide.'),
    A('How many rows after making it wide?',['3','3rows','three'],'3, one per day.',{'6':'6 is how many it has now. Once each city has its own column, what’s left to label the rows?','2':'2 is the number of cities, and those become columns. Count the days.'},'One row is left for each different day. How many are there?')]},
  'quiz-21-q02':{given:'wx'}, 'quiz-21-q03':{given:'wide'}, 'quiz-21-q04':{given:'wx'}, 'quiz-21-q05':{given:'tips'}, 'quiz-21-q06':{given:'tips'},
  'quiz-21-q07':{given:'tips',fields:[
    {...A('Which one gives a number for every column?','count','count() goes through each column separately.',{},'Run both. One gives a table, the other a single list of numbers.'),pick:['count','size']},
    {...A('A group has 10 rows and 2 of the tips are missing. What does count give for tip?',['8'],'8: count() skips missing values.',{'10':'10 is what size() gives. It counts rows, missing or not.','2':'2 is how many are missing. count() counts the ones that aren’t.'},'count() only counts values that aren’t missing.')},
    {...A('And what does size give?',['10'],'10: size() counts every row.',{'8':'8 is what count() gives. size() doesn’t look at the values at all.'},'size() counts rows.')}]},
  'quiz-21-q08':{given:'tips'}, 'quiz-21-q09':{given:'tips'}, 'quiz-21-q10':{given:'tips'}, 'quiz-21-q11':{given:'tips'},
  'quiz-21-q12':{given:'users, ratings, movies',data:'ml'}, 'quiz-21-q13':{given:'users, ratings, movies',data:'ml'}, 'quiz-21-q14':{given:'users, ratings, movies',data:'ml'},
  'quiz-21-q15':{given:'data',data:'ml'}, 'quiz-21-q16':{given:'data',data:'ml'}, 'quiz-21-q17':{given:'data, active',data:'ml'},
  'quiz-21-q18':{given:'data, active, mean_by_gender',data:'ml'}, 'quiz-21-q19':{given:'data',data:'ml'}, 'quiz-21-q20':{given:'data, movies',data:'ml'},

  'quiz-22-q01':{fields:[
    {...A('t[-6:]','(1995)','The last 6 characters, both parentheses included.',{'1995':'That’s 4 characters. The last 6 include both parentheses.','1995)':'That’s 5 characters. Count 6 from the end.'},'Take the last 6 characters.'),exact:true},
    {...A('t[-5:-1]','1995','It starts 5 from the end and stops before the last character.',{'1995)':'The stop position is left out, so the last character isn’t included.','(1995)':'-5 starts after the opening parenthesis, and -1 is left out.'},'Start 5 from the end and stop before the last one.'),exact:true},
    {...A('t[:-7]','toy story','Everything except the last 7 characters (the space and the year).',{'toy story (':'Count 7 from the end: the year, both parentheses and the space.'},'Drop the last 7 characters.'),exact:true},
    {...A('t[0]','t','Python counts from 0.',{o:'That’s t[1]. Python counts from 0.'},'The first character. Python counts from 0.'),exact:true}]},
  'quiz-22-q02':{given:'movies',data:'movies'}, 'quiz-22-q03':{given:'movies (with year)',data:'movies'}, 'quiz-22-q04':{given:'movies (with year)',data:'movies'},
  'quiz-22-q05':{given:'ratings, movies (with year)',data:'ml'}, 'quiz-22-q06':{given:'data (ratings + movies)',data:'ml'}, 'quiz-22-q07':{given:'by_year, data',data:'ml',pk:'plot'},
  'quiz-22-q08':{fields:[
    {...A('Does the plot show that movies are getting worse?','no','Right. The averages do fall, but that isn’t the same thing.',{yes:'The averages fall, but ask which old movies people still bother to rate.'},'Pick one.'),pick:['yes','no']},
    {...A('What’s the best reason?','the old movies people still watch are mostly the good ones','Selection bias: the bad old movies were forgotten, so they get few or no ratings.',{'there are too few ratings overall':'There are a million ratings. The problem is which movies get rated, not how many ratings there are.','ratings only go up to 5':'That’s true for every year, so it can’t explain a difference between years.'},'Pick one.'),pick:['There are too few ratings overall','Ratings only go up to 5','The old movies people still watch are mostly the good ones']}]},
  'quiz-22-q09':{given:'meta',data:'json'}, 'quiz-22-q10':{given:'meta',data:'json'}, 'quiz-22-q11':{given:'meta',data:'json'}, 'quiz-22-q12':{given:'meta',data:'json'}, 'quiz-22-q13':{given:'meta',data:'json'},
  'quiz-22-q14':{fields:[
    A('How many rows does step_two(meta[1]) still give?',['3','3rows','three'],'Still 3 rows.',{'1':'The loop still appends once per author. What’s different is what it appends.'},'The loop still runs once per author.'),
    A('What first name is in the first row?','wei','Every row says Wei, because all three are the same dict, changed each time.',{mary:'Mary was there, but the next two turns of the loop overwrote the same dict.',ana:'Ana was there, but the last turn of the loop overwrote her too.'},'There’s only one dict, and every turn of the loop changes it. The authors are Mary, Ana and Wei, in that order.')]},
  'quiz-22-q15':{given:'meta, step_two',data:'json'}, 'quiz-22-q16':{given:'authors, meta',data:'json'}, 'quiz-22-q17':{given:'authors',data:'json'}, 'quiz-22-q18':{given:'meta',data:'json'},
  'quiz-22-q19':{given:'food, StringIO'}, 'quiz-22-q20':{given:'food (the original)'}
};
for(const [k,g] of Object.entries({'01':'scipy','02':'scipy','03':'scipy','04':'scipy, H (the Poisson)','05':'scipy','06':'scipy','07':'scipy, X (the Normal from 5)','08':'scipy, x (the 50 speeds)','09':'scipy, tips','10':'scipy, lunch, dinner','11':'scipy, tips','12':'scipy','13':'scipy'})) Q['quiz-23-q'+k]={given:g,pk:'stats'};
for(const [k,g] of Object.entries({'14':'sm, AutoReg','15':'y, res (the AR(1) fit)','16':'y, sm, smf','17':'tips, smf','18':'m (the model from 17)','19':'mtcars, sm, smf','20':'fit (the mtcars model)'})) Q['quiz-23-q'+k]={given:g,pk:'models'};
Object.assign(Q,{
  'quiz-24-q01':{given:'runs'},
  'quiz-24-q02':{fields:[
    A('len(fall)',['3'],'3: spring is the same list, so appending to spring changed fall.',{'2':'spring = fall doesn’t copy anything. Both names point to one list.','4':'plan is a copy, so adding to plan doesn’t touch fall.'},'How many different lists are there, and which names point to each one?'),
    A('len(plan)',['4'],'4: the three courses that were in fall, plus one.',{'3':'plan starts as a copy of fall after STAT2103 was added. Then one more is appended.'},'What was in fall when it was copied?'),
    A('result',['none'],'None: append changes the list and gives nothing back.',{'4':'append doesn’t return the length.'},'What does .append() give back?')]},
  'quiz-24-q03':{given:'np'}, 'quiz-24-q04':{given:'m'},
  'quiz-24-q11':{given:'games'}, 'quiz-24-q12':{given:'lines'}, 'quiz-24-q13':{given:'lines, roster'},
  'quiz-24-q19':{fields:[
    {...A('t for x0',['-0.075','−0.075','-.075','-0.0748'],'−0.0791 / 1.057 = −0.075.',{'0.075':'Check the sign. The coefficient is negative.','.075':'Check the sign. The coefficient is negative.','-13.36':'It’s upside down: coefficient divided by standard error.'},'t = coef / std err. Use three decimals.'),exact:true},
    A('Residual degrees of freedom',['2','2.0'],'2 = 5 observations − 3 coefficients.',{'3':'The intercept is a coefficient too: 5 − 3.','4':'Subtract all three coefficients, not only 1.'},'Observations minus coefficients.'),
    A('How many are significant at 5%?',['0','none','zero'],'None: every p-value is above 0.05 and every interval contains 0.',{},'Compare each p-value with 0.05.')]}
});
for(const n of ['05','06','07','08','09','10']) Q['quiz-24-q'+n]={given:n==='05'?'penguins':'complete (333 penguins)',data:'penguins'};
Q['quiz-24-q10'].pk='plot';
for(const [k,g] of Object.entries({'14':'scipy, complete','15':'scipy, a (the Adelie body masses)'})) Q['quiz-24-q'+k]={given:g,pk:'stats',data:'penguins'};
for(const [k,g] of Object.entries({'16':'patsy, complete, penguins','17':'sm, y, X','18':'smf, complete','20':'smf, complete, fit (the model from 18)'})) Q['quiz-24-q'+k]={given:g,pk:'models',data:'penguins'};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=s=>esc(s).replace(/`([^`]+)`/g,'<code>$1</code>');
const get=k=>{try{return localStorage.getItem('s2102.qz.'+k)||''}catch(e){return ''}};
const put=(k,v)=>{try{v?localStorage.setItem('s2102.qz.'+k,v):localStorage.removeItem('s2102.qz.'+k)}catch(e){}};

const nums=(n,bad)=>{ let h=''; for(let i=1;i<=n;i++) h+=i===bad?`<b>${i}</b>\n`:i+'\n'; return h; };
function gutter(t,bad){ const g=t.parentNode.querySelector('.try-nums>div'); g.innerHTML=nums(t.value.split('\n').length,bad); g.style.transform=`translateY(${-t.scrollTop}px)`; }

window.quizLiveHTML=function(c){
  const q=Q[c.id]; if(!q) return '';
  const id=esc(c.id), done=get('ok.'+c.id), draft=esc(get('d.'+c.id));
  const sum=`<summary>${q.fields?'Type your answer':'Type your code'}<span class="try-done"${done?'':' hidden'}>✓ Correct</span></summary>`;
  if(q.fields){
    let d=[]; try{ d=JSON.parse(get('d.'+c.id)||'[]'); }catch(e){ d=[get('d.'+c.id)]; } if(!Array.isArray(d)) d=[String(d)];
    return `<details class="try" data-q="${id}">${sum}<div class="try-body">${q.fields.map((f,i)=>`<div class="try-f"><label class="try-l" for="try-${id}-${i}">${f.exact?`<code>${esc(f.label)}</code>`:esc(f.label)}</label>${
      f.pick?`<select id="try-${id}-${i}" class="try-in"><option value="">Choose…</option>${f.pick.map(o=>`<option${d[i]===o?' selected':''}>${esc(o)}</option>`).join('')}</select>`
      :`<input id="try-${id}-${i}" class="try-in" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(d[i]||'')}">`}</div>`).join('')}
    <div class="try-row"><button class="btn sm primary" type="button" data-try="check">Check</button></div>
    <div class="try-res" aria-live="polite"></div></div></details>`;
  }
  const n=Math.max(1,get('d.'+c.id).split('\n').length);
  return `<details class="try" data-q="${id}">${sum}<div class="try-body">
    <label class="try-l" for="try-${id}">${q.given?`Already loaded: <code>${esc(q.given)}</code>`:'Your Python code'}</label>
    <div class="try-ed"><div class="try-nums" aria-hidden="true"><div>${nums(n)}</div></div><textarea id="try-${id}" class="try-code" rows="7" wrap="off" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off">${draft}</textarea></div>
    <div class="try-row"><button class="btn sm primary" type="button" data-try="check">Check</button><button class="btn sm" type="button" data-try="run">Run only</button><button class="btn sm ghost" type="button" data-try="clear">Clear</button><span class="try-keys">⌘/Ctrl + Enter checks</span></div>
    <div class="try-res" aria-live="polite"></div></div></details>`;
};
window.quizLiveTools=function(chunks){
  const ids=chunks.map(c=>c.id).filter(i=>Q[i]); if(!ids.length) return '';
  return `<span class="try-count" data-ids="${esc(ids.join(' '))}">${ids.filter(i=>get('ok.'+i)).length} of ${ids.length} correct</span>`;
};
function recount(){ document.querySelectorAll('.try-count').forEach(el=>{ const ids=el.dataset.ids.split(' '); el.textContent=`${ids.filter(i=>get('ok.'+i)).length} of ${ids.length} correct`; }); }

let ready=null, say=()=>{};
const loaded={};
function loadPython(){
  if(ready) return ready;
  ready=(async()=>{
    if(location.protocol==='file:') throw new Error('Checking code only works on the website, not in the offline copy.');
    say('Starting Python. The first time takes about 15 seconds…');
    let py=null;
    for(const url of VERSIONS){
      try{ const m=await import(url+'pyodide.mjs'); py=await m.loadPyodide({indexURL:url}); await py.loadPackage(['numpy','pandas']); break; }
      catch(e){ console.warn('Pyodide',url,e); py=null; }
    }
    if(!py) throw new Error('Python could not download. Check your internet and press Check again.');
    for(const f of ['practice/tips.csv','practice/mtcars.csv','practice/quizcheck.py','practice/quizcheck_more.py']) await local(py,f);
    await py.runPythonAsync('import warnings\nwarnings.filterwarnings("ignore")\nimport quizcheck');
    return py;
  })();
  ready.catch(()=>{ready=null});
  return ready;
}
async function local(py,f){
  const r=await fetch('files/'+f,{cache:'no-cache'}); if(!r.ok) throw new Error('Could not load '+f+'. Press Check again.');
  py.FS.writeFile(f.split('/').pop(),new Uint8Array(await r.arrayBuffer()));
}
// MovieLens comes from the public copy that goes with the pandas textbook, and stays in this browser's cache.
async function movielens(py,name,mb){
  const url=ML+name+'.dat'; let cache=null, r=null;
  try{ cache=await caches.open('s2102-movielens'); r=await cache.match(url); }catch(e){}
  if(!r){
    try{ r=await fetch(url); }catch(e){ r=null; }
    if(!r||!r.ok) throw new Error('The MovieLens data could not download. Check your internet and press Check again.');
    if(cache) try{ await cache.put(url,r.clone()); }catch(e){}
  }
  const parts=[]; let n=0; const rd=r.body.getReader();
  for(;;){ const {done,value}=await rd.read(); if(done) break; parts.push(value); n+=value.length; if(mb) say(`Loading the MovieLens data: ${Math.round(n/1e6)} of ${mb} MB (the first time is the slowest)…`); }
  const all=new Uint8Array(n); let k=0; for(const p of parts){ all.set(p,k); k+=p.length; }
  py.FS.writeFile(name+'.dat',all);
}
const step=(k,f)=>loaded[k]||(loaded[k]=f().catch(e=>{ delete loaded[k]; throw e; }));
// Everything one question needs: Python, then its packages and data.
async function prepare(id){
  const q=Q[id], py=await loadPython();
  if(q.pk==='stats'||q.pk==='models') await step('scipy',()=>{ say('Loading SciPy (once)…'); return py.loadPackage('scipy'); });
  if(q.pk==='models') await step('sm',()=>{ say('Loading statsmodels (once)…'); return py.loadPackage('statsmodels'); });
  if(q.pk==='plot') await step('plot',()=>{ say('Loading the plotting library (once)…'); return py.loadPackage('matplotlib'); });
  if(q.data==='json') await step('json',()=>local(py,'nytimes_metadata_example.json'));
  if(q.data==='penguins') await step('penguins',()=>local(py,'practice/penguins.csv'));
  if(q.data==='movies'||q.data==='ml') await step('movies',()=>{ say('Loading the movies table…'); return movielens(py,'movies'); });
  if(q.data==='ml'){ await step('users',()=>movielens(py,'users')); await step('ratings',()=>movielens(py,'ratings',25)); }
  return py;
}

const item=i=>`<li class="${i[0]===true?'ok':i[0]===false?'bad':'tip'}"><span class="m" aria-hidden="true">${i[0]===true?'✓':i[0]===false?'✗':'i'}</span><span><span class="sr">${i[0]===true?'Right: ':i[0]===false?'Fix: ':'Tip: '}</span>${fmt(i[1])}${i[2]?`<code class="ln">${esc(i[2])}</code>`:''}</span></li>`;
const sec=(t,items)=>items.length?`<div class="try-sec"><div class="try-t">${t}</div><ul>${items.map(item).join('')}</ul></div>`:'';
function resultHTML(r,graded){
  const run=r.error?[[false,(r.line?`Line ${r.line}: `:'')+(r.hint||'Python stopped here.'),r.text]]:(r.format.every(i=>i[0]!==false)?[[true,'It runs without an error.']]:[]);
  let h='';
  if(graded&&r.ok) h+='<div class="try-big ok">Correct</div>';
  else if(graded) h+=`<div class="try-big bad">${r.format.some(i=>i[0]===false)?'Fix the format first':r.error?'The format is fine, but it stops with an error':'It runs, but it doesn\u2019t fully answer the question yet'}</div>`;
  if(r.image) h+=`<div class="try-t">Your plot</div><img class="try-img" alt="Your plot" src="data:image/png;base64,${r.image}">`;
  h+=sec('Format',r.format)+sec('Running it',run)+(graded?sec('Answer',r.answer):'');
  const out=(r.output||'').replace(/\s+$/,'');
  if(out||r.error) h+=`<div class="try-t">Output</div><pre class="try-out">${esc(out)}${r.error?`${out?'\n':''}<span class="e">${esc(r.error)}</span>`:''}</pre>`;
  return h;
}
let busy=false;
async function go(box,graded){
  const id=box.dataset.q, q=Q[id], res=box.querySelector('.try-res');
  if(q.fields){
    const items=[...box.querySelectorAll('.try-in')].map((el,i)=>{
      const f=q.fields[i], low=el.value.trim().toLowerCase().replace(/[’‘]/g,"'");
      const v=f.pick?low:f.exact?low.replace(/^['"“”]|['"“”]$/g,'').trim():low.replace(/[^a-z0-9.]/g,'').replace(/\.$/,'');
      const name=q.fields.length>1?`${f.exact?'`'+f.label+'`':f.label} `:'';
      if(!v) return [false,name+(f.pick?'Pick an answer.':'Type an answer first.')];
      const ok=f.answer.includes(v); return [ok,name+(ok?f.ok:(f.wrong[v]||f.no))];
    });
    const ok=items.every(i=>i[0]); if(ok) solved(box,id);
    res.innerHTML=(ok?'<div class="try-big ok">Correct</div>':'<div class="try-big bad">Not yet</div>')+sec('Answer',items);
    return;
  }
  if(busy) return; busy=true;
  const btns=[...box.querySelectorAll('[data-try="check"],[data-try="run"]')]; btns.forEach(b=>b.disabled=true);
  const code=box.querySelector('.try-code').value;
  const t=box.querySelector('.try-code'); gutter(t);
  res.innerHTML='<p class="try-wait">Getting ready…</p>';
  const wait=res.firstChild; say=m=>{ wait.textContent=m; };
  try{
    if(!loaded.py&&ready) say('Starting Python. The first time takes about 15 seconds…');
    const py=await prepare(id); loaded.py=true;
    say('Checking…'); await new Promise(r=>setTimeout(r,30));
    py.globals.set('QZ_ID',id); py.globals.set('QZ_CODE',code);
    const r=JSON.parse(py.runPython(`quizcheck.check_json(QZ_ID, QZ_CODE, ${graded?'True':'False'})`));
    if(graded&&r.ok) solved(box,id);
    res.innerHTML=resultHTML(r,graded);
    const f=r.format.find(i=>i[0]===false), l=r.line||(f&&+(/^Line (\d+)/.exec(f[1])||[])[1]); if(l&&t.value===code){ const h=parseFloat(getComputedStyle(t).lineHeight), y=(l-1)*h; if(y<t.scrollTop||y+2*h>t.scrollTop+t.clientHeight) t.scrollTop=Math.max(0,y-h); gutter(t,l); }
  }catch(e){ res.innerHTML=`<div class="try-big bad">Couldn’t check it</div><p>${esc(String(e.message||e).slice(-300))}</p>`; }
  finally{ busy=false; btns.forEach(b=>b.disabled=false); }
}
function solved(box,id){ put('ok.'+id,'1'); const d=box.querySelector('.try-done'); if(d) d.hidden=false; recount(); }

document.addEventListener('click',e=>{
  const b=e.target.closest('[data-try]'); if(!b) return;
  const box=b.closest('details.try');
  if(b.dataset.try==='clear'){ const t=box.querySelector('.try-code'); t.value=''; put('d.'+box.dataset.q,''); box.querySelector('.try-res').innerHTML=''; gutter(t); t.focus(); return; }
  go(box,b.dataset.try==='check');
});
// Start loading Python as soon as a code box is opened, so Check is quick.
document.addEventListener('toggle',e=>{ const d=e.target; if(d.matches&&d.matches('details.try')&&d.open&&d.querySelector('.try-code')) prepare(d.dataset.q).then(()=>{loaded.py=true},()=>{}); },true);
document.addEventListener('scroll',e=>{ const t=e.target; if(t.matches&&t.matches('.try-code')) t.parentNode.querySelector('.try-nums>div').style.transform=`translateY(${-t.scrollTop}px)`; },true);
document.addEventListener('input',e=>{
  const t=e.target; if(!t.matches('.try-code,.try-in')) return;
  const box=t.closest('details.try'), code=t.matches('.try-code');
  put('d.'+box.dataset.q,code?t.value:JSON.stringify([...box.querySelectorAll('.try-in')].map(x=>x.value)));
  if(code) gutter(t);
});
function type(t,s){ if(!document.execCommand('insertText',false,s)){ t.setRangeText(s,t.selectionStart,t.selectionEnd,'end'); t.dispatchEvent(new Event('input',{bubbles:true})); } }
let esced=false;
document.addEventListener('keydown',e=>{
  const t=e.target; if(!t.matches||!t.matches('.try-code,.try-in')) return;
  if(e.key==='Enter'&&(e.metaKey||e.ctrlKey||t.matches('input.try-in'))){ e.preventDefault(); go(t.closest('details.try'),true); return; }
  if(!t.matches('.try-code')) return;
  if(e.key==='Escape'){ esced=true; return; }              // Esc, then Tab, leaves the box (keyboard users)
  if(e.key==='Tab'&&!e.shiftKey&&!esced){ e.preventDefault(); type(t,'    '); }
  else if(e.key==='Enter'&&!e.isComposing){                // keep the indentation; one level more after a colon
    const line=t.value.slice(0,t.selectionStart).split('\n').pop(), ind=line.match(/^ */)[0];
    e.preventDefault(); type(t,'\n'+ind+(/:\s*(#.*)?$/.test(line)?'    ':''));
  }
  esced=false;
});
})();
