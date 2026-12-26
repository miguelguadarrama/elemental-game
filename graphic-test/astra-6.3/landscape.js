// A still, seeded strip of the Primordial era, redrawn only on resize.
(() => {
  const canvas = document.querySelector('#landscape');
  const c = canvas.getContext('2d');
  function paint() {
    const H = canvas.height = 92;
    const W = canvas.width = Math.round(H * canvas.clientWidth / canvas.clientHeight);
    const moon = Math.round(W*(W < 400 ? .79 : .72));
    let seed = 130;
    function rand() {
      seed = seed * 16807 % 2147483647;
      return seed / 2147483647;
    }
    function rect(color,x,y,w=1,h=1) {
      c.fillStyle = color;
      c.fillRect(Math.floor(x), Math.floor(y), Math.ceil(w), Math.ceil(h));
    }
    function disc(color,x,y,r) {
      for(let i=-r;i<=r;i++) {
        const dx = Math.round(Math.sqrt(r*r-i*i));
        rect(color,x-dx,y+i,dx*2+1);
      }
    }
    const sky = c.createLinearGradient(0,0,0,78);
    ['#141633','#242458','#4e4183','#a96295','#feaa7a'].forEach((v,i)=>sky.addColorStop(i/4,v));
    rect(sky,0,0,W,H);
    const light = c.createRadialGradient(moon,37,6,moon,34,103);
    light.addColorStop(0,'#ffd49385');
    light.addColorStop(.36,'#ff998c40');
    light.addColorStop(1,'#fe78cd00');
    rect(light,0,0,W,H);
    for(let i=0;i<W*.33;i++) {
      const x = rand()*W, y = rand()*rand()*53;
      if(i%15===0) {
        rect('#ffe3af77',x-1,y,3);
        rect('#ffe3af77',x,y-2,1,5);
        rect('#fff5cc',x,y);
      } else rect(i%3?'#c5bcff85':'#ffebcd',x,y);
    }
    disc('#ffbb8c15',moon,32,19);
    disc('#ffda9b23',moon,32,15);
    disc('#ffce83',moon,32,12);
    disc('#fff3b9',moon,31,11);
    disc('#fffbd7',moon-2,29,9);
    for(const [x,y,r] of [[4,4,3],[6,-3,1],[-2,7,1],[-6,-5,2]])
      disc('#ffd7885e',moon+x,32+y,r);
    for(let i=0;i<W/24;i++) {
      const x = W*rand(), y=24+rand()*36;
      if(Math.abs(x-moon)<30 && y<44) continue;
      const w = 8+rand()*34;
      const color = y<40?'#835a945e':'#ff9d9355';
      for(let j=0;j<5;j++) rect(color,x+rand()*w*.6,y+rand()*3,w*(.25+rand()*.45));
      rect('#ffcaa759',x+4,y+4,w*.75);
    }
    // Successive mountain ranges open into the water under the moon.
    const ranges = [
      ['#695085', 64, 26, 53], ['#403667', 69, 24, 37], ['#252449', 75, 22, 29]
    ];
    ranges.forEach(([color,base,amp,period],i)=>{
      let noise=0;
      for(let x=0;x<W;x++) {
        const dx = x-moon;
        noise=noise*.83+rand()*2-1;
        const ridge = .53 + .3*Math.cos(x/period*3+i*3) + .17*Math.sin(x/period*6);
        const y = base+noise-amp*ridge*Math.min(1,Math.abs(dx)/98);
        rect(color,x,y,1,H-y);
        if(i===0 && y<52) rect('#f6a6ae55',x,y,1,rand()*3);
      }
    });
    rect('#595386',0,70,W,22);
    for(let i=0;i<W;i++) {
      const x=rand()*W, y=70+rand()*21;
      rect(i%2?'#24244d80':'#ba749360',x,y,rand()*16);
    }
    for(let i=0;i<66;i++) {
      const y=rand()*19;
      rect(i%3?'#ffa887aa':'#ffddab',moon+(rand()-.5)*(28+y*2)-5,70+y,1+rand()*10);
    }
    function pine(x,y,h,color) {
      rect(color,x,y-h,1,h);
      for(let k=2;k<h;k++) {
        const spread=Math.floor((.1+rand()*.18)*k);
        rect(color,x-spread,y-h+k,spread*2+1);
      }
    }
    for(let i=0;i<2;i++) {
      const color=i?'#0d101d':'#181834';
      for(let x=0;x<W;x++) {
        const bank=Math.min(1,Math.abs(x-moon)/(W*.26));
        const y=81+15*i-bank*(20+9*i)+Math.sin(x*.04)*3+rand()*2;
        rect(color,x,y,1,H-y);
        if(rand()<.18) pine(x,y,Math.floor((rand()*26+6)*bank),color);
      }
    }
    const shade=c.createLinearGradient(0,0,moon,0);
    shade.addColorStop(0,'#10132aed');
    shade.addColorStop(.46,'#12142db5');
    shade.addColorStop(1,'#10142900');
    rect(shade,0,0,W,H);
  }
  new ResizeObserver(paint).observe(canvas);
})();
