/* "Type your code" boxes under quiz questions. Runs real Python in the browser (Pyodide) and checks
   1) the format, 2) that it runs, 3) the answer. The checks themselves are in files/practice/quizcheck.py.
   To add another quiz: add its questions to Q below and a grader for each in quizcheck.py. */
(function(){
'use strict';
const PYODIDE='https://cdn.jsdelivr.net/pyodide/v0.27.7/full/';
// given = symbols from the question that already exist, so you don't have to retype them.
// answer = "what does it print?" questions: no code to write, just type the result.
const Q={
  'quiz-20-q01':{}, 'quiz-20-q02':{}, 'quiz-20-q03':{given:'tips'},
  'quiz-20-q04':{given:'lineup'}, 'quiz-20-q05':{given:'era'}, 'quiz-20-q06':{given:'names, hits'},
  'quiz-20-q07':{given:'scores'},
  'quiz-20-q08':{answer:['c'],label:'What grade does it give?',ok:'It gives C. Now say why in one sentence, then compare with Show answer.',
    wrong:{a:'That\u2019s the grade it should give. Follow the code from the top: which condition is true first?'},no:'Start at the first condition. Is 95 >= 70?'},
  'quiz-20-q09':{given:'n'}, 'quiz-20-q10':{given:'games'}, 'quiz-20-q11':{given:'tips'}, 'quiz-20-q12':{given:'bills'},
  'quiz-20-q13':{}, 'quiz-20-q14':{given:'np'},
  'quiz-20-q15':{answer:['4'],label:'What does it print?',ok:'Only 4 prints.',
    wrong:{'42':'7 stops the whole loop, so the 2 is never reached.','472':'Check what happens at 7: break comes before print.','47':'At 7, break runs before print does.','4702':'continue skips the 0s, and break stops at 7.'},
    no:'Go through the list one number at a time. What do continue and break each do?'},
  'quiz-20-q16':{given:'raw'}, 'quiz-20-q17':{}, 'quiz-20-q18':{given:'pd, np'}, 'quiz-20-q19':{},
  'quiz-20-q20':{answer:['10','x10','xis10','itis10','still10'],label:'What is x?',ok:'x is still 10.',wrong:{'99':'99 is the x inside the function. That one disappears when f() ends.'},no:'There are two different x\u2019s here. Which one are you asked about?'}
};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=s=>esc(s).replace(/`([^`]+)`/g,'<code>$1</code>');
const get=k=>{try{return localStorage.getItem('s2102.qz.'+k)||''}catch(e){return ''}};
const put=(k,v)=>{try{v?localStorage.setItem('s2102.qz.'+k,v):localStorage.removeItem('s2102.qz.'+k)}catch(e){}};

window.quizLiveHTML=function(c){
  const q=Q[c.id]; if(!q) return '';
  const id=esc(c.id), done=get('ok.'+c.id), draft=esc(get('d.'+c.id));
  const sum=`<summary>${q.answer?'Type your answer':'Type your code'}<span class="try-done"${done?'':' hidden'}>✓ Correct</span></summary>`;
  if(q.answer) return `<details class="try" data-q="${id}">${sum}<div class="try-body">
    <label class="try-l" for="try-${id}">${esc(q.label)}</label>
    <div class="try-row"><input id="try-${id}" class="try-in" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" value="${draft}"><button class="btn sm primary" type="button" data-try="check">Check</button></div>
    <div class="try-res" aria-live="polite"></div></div></details>`;
  return `<details class="try" data-q="${id}">${sum}<div class="try-body">
    <label class="try-l" for="try-${id}">${q.given?`Already loaded: <code>${esc(q.given)}</code>`:'Your Python code'}</label>
    <textarea id="try-${id}" class="try-code" rows="7" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off">${draft}</textarea>
    <div class="try-row"><button class="btn sm primary" type="button" data-try="check">Check</button><button class="btn sm" type="button" data-try="run">Run only</button><button class="btn sm ghost" type="button" data-try="clear">Clear</button><span class="try-keys">⌘/Ctrl + Enter checks</span></div>
    <div class="try-res" aria-live="polite"></div></div></details>`;
};
window.quizLiveTools=function(chunks){
  const ids=chunks.map(c=>c.id).filter(i=>Q[i]); if(!ids.length) return '';
  return `<span class="try-count" data-ids="${esc(ids.join(' '))}">${ids.filter(i=>get('ok.'+i)).length} of ${ids.length} correct</span>`;
};
function recount(){ document.querySelectorAll('.try-count').forEach(el=>{ const ids=el.dataset.ids.split(' '); el.textContent=`${ids.filter(i=>get('ok.'+i)).length} of ${ids.length} correct`; }); }

let ready=null;
function loadPython(){
  if(ready) return ready;
  ready=(async()=>{
    if(location.protocol==='file:') throw new Error('Checking code only works on the website, not in the offline copy.');
    if(!window.loadPyodide) await new Promise((ok,no)=>{ const s=document.createElement('script'); s.src=PYODIDE+'pyodide.js'; s.onload=ok; s.onerror=()=>no(new Error('Python could not download. Check your internet and press Check again.')); document.head.appendChild(s); });
    const py=await window.loadPyodide({indexURL:PYODIDE});
    await py.loadPackage(['numpy','pandas']);
    for(const f of ['tips.csv','quizcheck.py']){
      const r=await fetch('files/practice/'+f,{cache:'no-cache'}); if(!r.ok) throw new Error('Could not load '+f+'. Press Check again.');
      py.FS.writeFile(f,new Uint8Array(await r.arrayBuffer()));
    }
    await py.runPythonAsync('import warnings\nwarnings.filterwarnings("ignore")\nimport quizcheck');
    return py;
  })();
  ready.catch(()=>{ready=null});
  return ready;
}

const item=i=>`<li class="${i[0]===true?'ok':i[0]===false?'bad':'tip'}"><span class="m" aria-hidden="true">${i[0]===true?'✓':i[0]===false?'✗':'i'}</span><span><span class="sr">${i[0]===true?'Right: ':i[0]===false?'Fix: ':'Tip: '}</span>${fmt(i[1])}${i[2]?`<code class="ln">${esc(i[2])}</code>`:''}</span></li>`;
const sec=(t,items)=>items.length?`<div class="try-sec"><div class="try-t">${t}</div><ul>${items.map(item).join('')}</ul></div>`:'';
function resultHTML(r,graded){
  const run=r.error?[[false,(r.line?`Line ${r.line}: `:'')+(r.hint||'Python stopped here.'),r.text]]:(r.format.every(i=>i[0]!==false)?[[true,'It runs without an error.']]:[]);
  let h='';
  if(graded&&r.ok) h+='<div class="try-big ok">Correct</div>';
  else if(graded) h+=`<div class="try-big bad">${r.format.some(i=>i[0]===false)?'Fix the format first':r.error?'The format is fine, but it stops with an error':'It runs, but it doesn\u2019t fully answer the question yet'}</div>`;
  h+=sec('Format',r.format)+sec('Running it',run)+(graded?sec('Answer',r.answer):'');
  const out=(r.output||'').replace(/\s+$/,'');
  if(out||r.error) h+=`<div class="try-t">Output</div><pre class="try-out">${esc(out)}${r.error?`${out?'\n':''}<span class="e">${esc(r.error)}</span>`:''}</pre>`;
  return h;
}
let busy=false;
async function go(box,graded){
  const id=box.dataset.q, q=Q[id], res=box.querySelector('.try-res');
  if(q.answer){
    const raw=box.querySelector('.try-in').value, v=raw.toLowerCase().replace(/[^a-z0-9.]/g,'');
    if(!v){ res.innerHTML=sec('Answer',[[false,'Type your answer first.']]); return; }
    const ok=q.answer.includes(v); if(ok) solved(box,id);
    res.innerHTML=(ok?'<div class="try-big ok">Correct</div>':'<div class="try-big bad">Not yet</div>')+sec('Answer',[[ok,ok?q.ok:(q.wrong[v]||q.no)]]);
    return;
  }
  if(busy) return; busy=true;
  const btns=[...box.querySelectorAll('[data-try="check"],[data-try="run"]')]; btns.forEach(b=>b.disabled=true);
  const code=box.querySelector('.try-code').value;
  res.innerHTML=`<p class="try-wait">${window.quizcheckReady?'Checking…':'Starting Python. The first time takes about 15 seconds…'}</p>`;
  try{
    const py=await loadPython(); window.quizcheckReady=true;
    await new Promise(r=>setTimeout(r,20));
    py.globals.set('QZ_ID',id); py.globals.set('QZ_CODE',code);
    const r=JSON.parse(py.runPython(`quizcheck.check_json(QZ_ID, QZ_CODE, ${graded?'True':'False'})`));
    if(graded&&r.ok) solved(box,id);
    res.innerHTML=resultHTML(r,graded);
  }catch(e){ res.innerHTML=`<div class="try-big bad">Couldn’t check it</div><p>${esc(String(e.message||e).slice(-300))}</p>`; }
  finally{ busy=false; btns.forEach(b=>b.disabled=false); }
}
function solved(box,id){ put('ok.'+id,'1'); const d=box.querySelector('.try-done'); if(d) d.hidden=false; recount(); }

document.addEventListener('click',e=>{
  const b=e.target.closest('[data-try]'); if(!b) return;
  const box=b.closest('details.try');
  if(b.dataset.try==='clear'){ const t=box.querySelector('.try-code'); t.value=''; put('d.'+box.dataset.q,''); box.querySelector('.try-res').innerHTML=''; t.focus(); return; }
  go(box,b.dataset.try==='check');
});
// Start loading Python as soon as a code box is opened, so Check is quick.
document.addEventListener('toggle',e=>{ const d=e.target; if(d.matches&&d.matches('details.try')&&d.open&&d.querySelector('.try-code')) loadPython().then(()=>{window.quizcheckReady=true},()=>{}); },true);
document.addEventListener('input',e=>{ if(e.target.matches('.try-code,.try-in')) put('d.'+e.target.closest('details.try').dataset.q,e.target.value); });
function type(t,s){ if(!document.execCommand('insertText',false,s)){ t.setRangeText(s,t.selectionStart,t.selectionEnd,'end'); t.dispatchEvent(new Event('input',{bubbles:true})); } }
let esced=false;
document.addEventListener('keydown',e=>{
  const t=e.target; if(!t.matches||!t.matches('.try-code,.try-in')) return;
  if(e.key==='Enter'&&(e.metaKey||e.ctrlKey||t.matches('.try-in'))){ e.preventDefault(); go(t.closest('details.try'),true); return; }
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
