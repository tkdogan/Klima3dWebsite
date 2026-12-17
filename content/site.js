(() => {
  'use strict';
  const config = JSON.parse(document.querySelector('#site-config').textContent);
  const base = config.base;
  const $ = (s) => document.querySelector(s);
  const escape = (s) => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const get = async (path) => { const response = await fetch(base + path); if (!response.ok) throw new Error(`Unable to load ${path}`); return response.json(); };
  function theme() {
    const dark = document.documentElement.dataset.theme === 'dark';
    $('.theme-toggle').setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} mode`);
    $('.theme-toggle').title = `Switch to ${dark ? 'light' : 'dark'} mode`;
    $('.theme-toggle').textContent = dark ? '☼' : '◐';
    document.querySelectorAll('.app-screenshot').forEach(im => { im.src = dark ? im.dataset.dark : im.dataset.light; im.parentElement.href = im.src; });
    document.querySelectorAll('.theme-label').forEach(n => { n.textContent = dark ? 'DARK APPEARANCE' : 'LIGHT APPEARANCE'; });
  }
  $('.theme-toggle').addEventListener('click', () => { const value = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = value; try { localStorage.setItem('klima3d-theme',value); } catch {} theme(); });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => { let saved; try { saved = localStorage.getItem('klima3d-theme'); } catch {} if (!saved) { document.documentElement.dataset.theme=e.matches?'dark':'light';theme(); } });
  theme();
  const dialog = $('.search-dialog'), input = $('#doc-search'), results = $('.search-results'); let searchData;
  async function search() {
    results.textContent = 'Loading documentation…';
    try { searchData ||= await get('assets/search.json'); const q=input.value.trim().toLowerCase();
      const hits=q ? searchData.map(p => ({...p, score:(p.title.toLowerCase().includes(q)?20:0)+(p.text.toLowerCase().includes(q)?1:0)})).filter(p=>p.score).sort((a,b)=>b.score-a.score).slice(0,10) : searchData.slice(0,6);
      results.innerHTML = hits.length ? hits.map(p=>`<a href="${base}${p.url}">${escape(p.title)}<small>${escape(p.text.slice(Math.max(0,p.text.toLowerCase().indexOf(q)-45),Math.max(0,p.text.toLowerCase().indexOf(q)-45)+140))}…</small></a>`).join('') : '<p>No matching documentation. Try “weather”, “convection” or “wind”.</p>';
    } catch { results.textContent='Search is unavailable. Open Documentation to browse the guides.'; }
  }
  $('.search-open').addEventListener('click',()=>{dialog.showModal();input.focus();search();});
  input.addEventListener('input',search);
  document.addEventListener('keydown',e=>{if(e.key==='/'&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)&&!dialog.open){e.preventDefault();dialog.showModal();input.focus();search();}});
  dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
  async function energy() {
    if (!$('#energy-tier')) return;
    try { const data=await get('assets/energyplus.json');
      const render=()=>{const tier=$('#energy-tier').value, climate=$('#energy-climate').value, rows=data[tier];
        $('#energy-explanation').textContent=tier==='core'?'Matched conditions: EnergyPlus incident radiation and a fixed exterior film of 20 W/(m²·K) in both models. This isolates conduction and longwave treatment.':'Product defaults: each tool uses its own radiation and convection, with buoyancy enabled. Rain and snow flags are disabled in the reference.';
        $('#energy-chart').innerHTML=rows.map(r=>`<div class="bar-row"><span>${escape(r.surface)}</span><div class="bar-track"><div class="bar" style="width:${r[climate][1]/3*100}%"></div></div><b>${r[climate][1].toFixed(2)}</b></div>`).join('');
        $('#energy-chart').setAttribute('aria-label',`${climate==='la'?'Los Angeles':'Ithaca'} annual RMSE in kelvin; scale 0 to 3 K`);
        $('#energy-table').innerHTML=rows.map(r=>`<tr><td>${escape(r.surface)}</td>${r[climate].map((n,i)=>`<td>${n.toFixed(i<2?2:1)}</td>`).join('')}</tr>`).join('');
      }; $('#energy-tier').addEventListener('change',render);$('#energy-climate').addEventListener('change',render);render();
    } catch { $('#energy-chart').textContent='Unable to load chart data. Download the CSV to inspect the recorded results.'; }
  }
  async function wind() {
    if (!$('#wind-case')) return;
    try { const data=await get('assets/wind.json');
      const fmt=n=>Number.isFinite(n)?n.toFixed(2):'—';
      function klimaPlot() {
        const id=$('#wind-case').value, mode=$('#klima-comparison').value, own=data.cases[id]?.klima3d;
        if(!own?.length)return;
        const run=data.cases[id].cfd[Number($('#cfd-run').value)];
        const direct=mode==='cfd';
        const pairs=direct?run.klima3d_comparison:own.map(p=>[p.observed,mode==='profile'?p.profile:p.predicted,p.id]);
        const xLabel=direct?'Klima3D horizontal speed / Uref':'Experiment · published speed / Uref';
        const yLabel=direct?'CFD horizontal speed / Uref':mode==='profile'?'Undisturbed profile / Uref':'Klima3D speed / Uref';
        let min=Math.min(0,...pairs.flatMap(p=>p.slice(0,2))),max=Math.max(...pairs.flatMap(p=>p.slice(0,2)));const pad=(max-min||1)*.06;min-=pad;max+=pad;
        const X=v=>65+(v-min)/(max-min)*535,Y=v=>385-(v-min)/(max-min)*345;
        let svg='';for(let t=0;t<=5;t++){const v=min+(max-min)*t/5;svg+=`<line x1="${X(v)}" y1="40" x2="${X(v)}" y2="385"/><line x1="65" y1="${Y(v)}" x2="600" y2="${Y(v)}"/><text x="${X(v)}" y="406" text-anchor="middle">${v.toFixed(2)}</text><text x="55" y="${Y(v)+4}" text-anchor="end">${v.toFixed(2)}</text>`;}
        svg+=`<line class="identity" x1="${X(min)}" y1="${Y(min)}" x2="${X(max)}" y2="${Y(max)}"/><text x="330" y="438" text-anchor="middle">${xLabel}</text><text transform="translate(14 215) rotate(-90)" text-anchor="middle">${yLabel}</text>`;
        svg+=pairs.map(([x,y,id])=>`<circle cx="${X(x)}" cy="${Y(y)}" r="3" tabindex="0" aria-label="Point ${escape(id)}: ${x.toFixed(3)}, ${y.toFixed(3)}"><title>Point ${escape(id)} · x ${x.toFixed(3)} · y ${y.toFixed(3)}</title></circle>`).join('');$('#klima-scatter').innerHTML=svg;
        const n=pairs.length,mx=pairs.reduce((s,p)=>s+p[0],0)/n,my=pairs.reduce((s,p)=>s+p[1],0)/n;let mse=0,cov=0,vx=0,vy=0,fac=0,hit=0;
        pairs.forEach(([x,y])=>{mse+=(x-y)**2;cov+=(x-mx)*(y-my);vx+=(x-mx)**2;vy+=(y-my)**2;if(x!==0&&y/x>=.5&&y/x<=2)fac++;if(Math.abs(y-x)<=Math.max(.25*Math.abs(x),.05))hit++;});
        $('#klima-metrics').innerHTML=[['Pairs',n],['R',fmt(cov/Math.sqrt(vx*vy))],['FAC2',fmt(fac/n)],['Hit',fmt(hit/n)],['NMSE',fmt(mx>0&&my>0?mse/n/(mx*my):NaN)],['FB',fmt(mx>0&&my>0?2*(mx-my)/(mx+my):NaN)]].map(([label,value])=>`<span>${label}<strong>${value}</strong></span>`).join('');
        $('#klima-caption').textContent=`Case ${id} · ${direct?'Klima3D versus '+run.solver:mode==='profile'?'Undisturbed profile versus experiment':'Klima3D versus experiment'}`;
        const date=new Date(data.record.runs[1].finish).toLocaleDateString('en-GB',{year:'numeric',month:'short',day:'numeric'});
        $('#klima-description').textContent=`Calculated ${date}. ${direct?'CFD pairs are joined only at identical point IDs with matching observed horizontal speed. These metrics measure agreement between models, not experimental accuracy.':'All measured groups for this case are pooled in this plot; use the table above for instrument-specific group scores.'}`;
        $('#klima-download').href=`data/klima3d/${id}.csv`;
      }
      function klimaOptions(){
        const id=$('#wind-case').value,own=data.cases[id]?.klima3d;
        $('#klima-section').hidden=!own?.length;if(!own?.length)return;
        const run=data.cases[id].cfd[Number($('#cfd-run').value)],old=$('#klima-comparison').value;
        $('#klima-comparison').innerHTML='<option value="experiment">Experiment → Klima3D</option><option value="profile">Experiment → undisturbed profile</option>'+(run?.klima3d_comparison?.length>1?'<option value="cfd">Klima3D → CFD · matched horizontal speed</option>':'');
        if(old!=='cfd'||run?.klima3d_comparison?.length>1)$('#klima-comparison').value=old;
        klimaPlot();
      }
      function plot() {
        const id=$('#wind-case').value;if(id==='all')return;
        const run=data.cases[id].cfd[Number($('#cfd-run').value)];const q=run?.quantities[Number($('#cfd-quantity').value)];
        if(!q){$('#cfd-scatter').innerHTML='';$('#cfd-description').textContent='No comparable pairs in this reference run.';return;}
        const pairs=q.points, xs=pairs.map(p=>p[0]),ys=pairs.map(p=>p[1]),n=pairs.length;
        let min=Math.min(0,...xs,...ys),max=Math.max(...xs,...ys);const pad=(max-min||1)*.06;min-=pad;max+=pad;
        const X=v=>65+(v-min)/(max-min)*535,Y=v=>385-(v-min)/(max-min)*345;
        let svg='';for(let t=0;t<=5;t++){const v=min+(max-min)*t/5;svg+=`<line x1="${X(v)}" y1="40" x2="${X(v)}" y2="385"/><line x1="65" y1="${Y(v)}" x2="600" y2="${Y(v)}"/><text x="${X(v)}" y="406" text-anchor="middle">${v.toFixed(2)}</text><text x="55" y="${Y(v)+4}" text-anchor="end">${v.toFixed(2)}</text>`;}
        svg+=`<line class="identity" x1="${X(min)}" y1="${Y(min)}" x2="${X(max)}" y2="${Y(max)}"/><text x="330" y="438" text-anchor="middle">Measured · ${escape(q.label)}</text><text transform="translate(14 215) rotate(-90)" text-anchor="middle">CFD modelled · ${escape(q.label)}</text>`;
        svg+=pairs.map(([x,y,id])=>`<circle cx="${X(x)}" cy="${Y(y)}" r="3" tabindex="0" aria-label="Point ${escape(id)}: measured ${x.toFixed(3)}, CFD ${y.toFixed(3)}"><title>Point ${escape(id)} · measured ${x.toFixed(3)} · CFD ${y.toFixed(3)}</title></circle>`).join('');$('#cfd-scatter').innerHTML=svg;
        const mx=xs.reduce((a,b)=>a+b,0)/n,my=ys.reduce((a,b)=>a+b,0)/n;let mse=0,cov=0,vx=0,vy=0,fac=0,hit=0;
        pairs.forEach(([x,y])=>{mse+=(x-y)**2;cov+=(x-mx)*(y-my);vx+=(x-mx)**2;vy+=(y-my)**2;if(x!==0&&y/x>=.5&&y/x<=2)fac++;if(Math.abs(y-x)<=Math.max(.25*Math.abs(x),.05))hit++;});
        const values=[['Pairs',n],['R',fmt(cov/Math.sqrt(vx*vy))],['FAC2',fmt(fac/n)],['Hit',fmt(hit/n)],['NMSE',fmt(mx>0&&my>0?mse/n/(mx*my):NaN)],['FB',fmt(mx>0&&my>0?2*(mx-my)/(mx+my):NaN)]];
        $('#cfd-metrics').innerHTML=values.map(([label,val])=>`<span>${label}<strong>${val}</strong></span>`).join('');
        $('#scatter-caption').textContent=`Case ${id} · ${run.solver} · ${q.label}`;
        $('#cfd-description').textContent=`${n} pairs from the ${run.solver} reference. These points show CFD output against experiment; they are not Klima3D predictions.`;
        $('#cfd-download').href=run.download;
      }
      function quantities(){const id=$('#wind-case').value;if(id==='all')return;const run=data.cases[id].cfd[Number($('#cfd-run').value)];$('#cfd-quantity').innerHTML=(run?.quantities||[]).map((q,i)=>`<option value="${i}">${escape(q.label)}</option>`).join('');plot();klimaOptions();}
      function render(){const id=$('#wind-case').value,groups=data.groups.filter(g=>id==='all'||g.case===id);$('#wind-table').innerHTML=groups.map(g=>`<tr><td>${g.case} · ${escape(g.title)}<small>${escape(g.group)}</small></td><td>${g.n}</td><td>${fmt(g.fac2)}</td><td>${fmt(g.hit)}</td><td>${fmt(g.nmse)}</td><td>${fmt(g.r)}</td><td>${fmt(g.profile)}</td><td><span class="badge ${g.beats?'':'shortfall'}">${g.beats?'Yes':'No'}</span></td></tr>`).join('');
        $('#wind-summary').innerHTML=id==='all'?'<h3>AIJ benchmark: 13 cases, 15 measured groups</h3><p>Four groups have higher NMSE than the undisturbed-profile baseline. Select a case to inspect its experimental context and CFD pairs.</p>':`<h3>${escape(data.cases[id].title)}</h3><p>${escape(data.cases[id].summary)}</p>`;
        $('#cfd-section').hidden=id==='all';$('#klima-section').hidden=id==='all';if(id!=='all'){$('#cfd-run').innerHTML=data.cases[id].cfd.map((r,i)=>`<option value="${i}">${escape(r.solver)}</option>`).join('');quantities();}
      }
      $('#wind-case').addEventListener('change',render);$('#cfd-run').addEventListener('change',quantities);$('#cfd-quantity').addEventListener('change',plot);$('#klima-comparison').addEventListener('change',klimaPlot);render();
    } catch { $('#wind-summary').textContent='Unable to load the explorer. Download the metrics CSV or full source fixtures above.'; }
  }
  energy();wind();
})();
