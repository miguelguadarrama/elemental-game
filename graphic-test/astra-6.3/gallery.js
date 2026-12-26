(() => {
  const grid = document.querySelector('#grid');
  const dialog = document.querySelector('dialog');
  const large = document.querySelector('#large');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const number = n => String(n).padStart(2,'0');
  const title = id => id[0].toUpperCase()+id.slice(1);
  const options = {
    pixel: {pixel:true},
    vector: {pixel:false},
    silhouette: {pixel:true, silhouette:true}
  };
  let tier = 'all', mode = 'pixel', active, frame;
  const filtered = () => elements.filter(item => tier==='all' || String(item.tier)===tier);
  const art = (id,style) => drawElement(document.createElement('canvas'),id,options[style]);
  function refresh() {
    grid.replaceChildren();
    for (const item of filtered()) {
      const tile = document.createElement('button');
      tile.className = 'tile';
      tile.style.setProperty('--glow', mode==='silhouette'?'#9daac8':item.glow);
      const index = document.createElement('small');
      index.textContent = number(elements.indexOf(item)+1);
      tile.append(index,art(item.id,mode),title(item.id));
      tile.addEventListener('click',()=>inspect(item));
      grid.append(tile);
    }
  }
  for(const group of document.querySelectorAll('.toolbar [role=group]')) {
    for(const button of group.children) {
      button.onclick=()=>{
        for(const b of group.children) b.setAttribute('aria-pressed',b===button);
        mode = button.dataset.mode ?? mode;
        tier = button.dataset.tier ?? tier;
        refresh();
      };
    }
  }
  function animate() {
    cancelAnimationFrame(frame);
    if(!dialog.open) return;
    const start=performance.now();
    let last=-100;
    const tick=now=>{
      const time = now-start;
      if(time-last>=65) {
        drawElement(large,active.id,{...options[mode], time:time/1000});
        last=time;
      }
      if(!reduced.matches && !document.hidden) frame=requestAnimationFrame(tick);
    };
    tick(start);
  }
  function inspect(item) {
    active=item;
    dialog.style.setProperty('--glow',item.glow);
    document.querySelector('#name').textContent=title(item.id);
    document.querySelector('#tier').textContent='Tier '+item.tier;
    const recipe=document.querySelector('#recipe');
    recipe.replaceChildren();
    if(!item.recipe.length) recipe.textContent='Starting element';
    item.recipe.forEach((id,i)=>{
      if(i) recipe.append(' + ');
      recipe.append(art(id,'pixel'),title(id));
    });
    const compare=document.querySelector('.compare');
    compare.replaceChildren();
    for(const style of Object.keys(options)) {
      const sample=document.createElement('div');
      sample.append(art(item.id,style),title(style));
      compare.append(sample);
    }
    const list=filtered();
    document.querySelector('#position').textContent=number(list.indexOf(item)+1)+' / '+number(list.length);
    if(!dialog.open) dialog.showModal();
    animate();
  }
  function move(delta) {
    const list=filtered();
    inspect(list[(list.indexOf(active)+list.length+delta)%list.length]);
  }
  document.querySelector('#previous').onclick=()=>move(-1);
  document.querySelector('#next').onclick=()=>move(1);
  document.querySelector('#close').onclick=()=>dialog.close();
  dialog.onkeydown=e=>{
    if(e.key==='ArrowLeft') move(-1);
    if(e.key==='ArrowRight') move(1);
  };
  dialog.onclick=e=>{ if(e.target===dialog) dialog.close() };
  dialog.onclose=()=>cancelAnimationFrame(frame);
  document.addEventListener('visibilitychange',animate);
  reduced.addEventListener('change',animate);
  refresh();
})();
