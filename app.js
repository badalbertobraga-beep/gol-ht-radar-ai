const $=id=>document.getElementById(id);let matches=[];
function evaluate(m){
 // Score is a transparent heuristic, not a probability.
 let score=0;
 score+=Math.min(m.target/5,1)*30;
 score+=Math.min(m.corners/7,1)*20;
 score+=Math.min(m.danger/40,1)*20;
 score+=Math.min(m.shots/12,1)*15;
 score+=Math.min(m.pressure/100,1)*15;
 const checks=[m.target>=3,m.corners>=4,m.danger>=25,m.shots>=8,m.pressure>=70];
 const passed=checks.filter(Boolean).length;
 // Strong alert: high pressure + target shots, plus at least 3/5 criteria.
 const strong=m.minute>=0&&m.minute<=45&&m.target>=3&&m.pressure>=70&&passed>=3;
 return {score:Math.round(score),passed,strong};
}
function render(){
 $('gamesCount').textContent=matches.length;
 const alerts=matches.filter(x=>x.result.strong);
 $('alertsCount').textContent=alerts.length;
 $('topScore').textContent=matches.length?Math.max(...matches.map(x=>x.result.score)):'—';
 $('matches').innerHTML=matches.length?matches.map(x=>`<div class="match"><div class="match-top"><strong>${escapeHtml(x.name)}</strong><span class="score">${x.result.score}/100</span></div><div class="meta">${x.minute}' · Chutes ${x.shots} · No alvo ${x.target} · Escanteios ${x.corners} · Ataques perigosos ${x.danger} · Pressão ${x.pressure}/100<br>${x.result.passed}/5 critérios atingidos · ${x.result.strong?'SINAL FORTE':'Sem sinal forte'}</div></div>`).join(''):'Nenhuma partida adicionada.';
 $('alerts').innerHTML=alerts.length?alerts.map(x=>`<div class="alert-card"><div class="match-top"><b>⚡ POSSÍVEL GOL HT</b><span class="badge">SINAL FORTE</span></div><strong>${escapeHtml(x.name)}</strong><div class="meta">${x.minute}' · Índice ${x.result.score}/100 · ${x.result.passed}/5 critérios positivos. Pressão alta e mínimo de 3 chutes no alvo.</div></div>`).join(''):'Nenhum alerta forte. O radar só sinaliza quando os critérios mínimos são atingidos.';
}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
$('matchForm').addEventListener('submit',e=>{e.preventDefault();const m={name:$('matchName').value.trim(),minute:+$('minute').value,shots:+$('shots').value,target:+$('target').value,corners:+$('corners').value,danger:+$('danger').value,pressure:+$('pressure').value};if(m.target>m.shots){alert('Chutes no alvo não podem superar as finalizações totais.');return;}m.result=evaluate(m);matches.unshift(m);render();e.target.reset();$('minute').value=28;$('shots').value=10;$('target').value=4;$('corners').value=5;$('danger').value=30;$('pressure').value=75;});
$('clearBtn').addEventListener('click',()=>{matches=[];render();});
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
