// Art is authored on a 48-unit grid. The odd supersampling ratio puts
// each pixel centre on a fully covered sample, even along thin curves.
(() => {
  const source = document.createElement('canvas');
  const ctx = source.getContext('2d');
  const path = new Map();
  function shape(d) {
    if (typeof d !== 'string') return d;
    if (!path.has(d)) path.set(d, new Path2D(d));
    return path.get(d);
  }
  function line(color, d, width = 1) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke(shape(d));
  }
  function fill(color, d, edge, width = 2) {
    if (edge) line(edge, d, width);
    ctx.fillStyle = color;
    ctx.fill(shape(d));
  }
  function oval(color, x, y, rx, ry = rx, edge, width) {
    const p = new Path2D();
    p.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    fill(color, p, edge, width);
  }
  function dots(color, coords, size = 1) {
    ctx.fillStyle = color;
    for (let i = 0; i < coords.length; i += 2)
      ctx.fillRect(coords[i], coords[i+1], size, size);
  }
  function star(color, x, y, r) {
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(r/4,r/4);
    fill(color,'M0 -4 Q.7 -.7 3.5 0 Q.7 .7 0 4 Q-.7 .7 -3.5 0 Q-.7 -.7 0 -4Z');
    ctx.restore();
  }
  function group(x,y,fn,angle=0) {
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(angle);
    fn();
    ctx.restore();
  }
  const tools = {fill, line, oval, dots, star, group};
  function render(canvas, id, {pixel=true, silhouette=false, time=0}={}) {
    const item = window.elements.find(e => e.id === id);
    if (!item) throw new Error('Unknown element ' + id);
    const dim = pixel ? 48 : 384;
    const scale = pixel ? 5 : 8;
    if (source.width !== 48 * scale) source.width = source.height = 48 * scale;
    ctx.setTransform(scale,0,0,scale,0,0);
    ctx.clearRect(0,0,48,48);
    ctx.lineJoin = ctx.lineCap = 'round';
    item.draw(tools, time);
    if (silhouette) {
      ctx.globalCompositeOperation = 'source-in';
      ctx.fillStyle = '#9daac8';
      ctx.fillRect(0,0,48,48);
      ctx.globalCompositeOperation = 'source-over';
    }
    if (canvas.width !== dim || canvas.height !== dim) canvas.width = canvas.height = dim;
    const out = canvas.getContext('2d');
    out.clearRect(0,0,dim,dim);
    out.imageSmoothingEnabled = false;
    out.drawImage(source,0,0,dim,dim);
    canvas.style.imageRendering = pixel ? 'pixelated' : 'auto';
    return canvas;
  }
  window.drawElement = render;
})();
