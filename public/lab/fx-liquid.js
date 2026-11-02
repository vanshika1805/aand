/* Hero lab · option 37: a flowing liquid colour field (WebGL), bent by the pointer.
   Self-starting and dependency-free (also inlined into the exported HTML). Renders at half
   resolution, pauses off screen, draws one still frame under reduced motion. Delete with the lab. */
(function () {
  if (window.__fxLiquid) return;
  window.__fxLiquid = true;

  var VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var FRAG = [
    'precision mediump float;',
    'uniform vec2 r;uniform float t;uniform vec2 m;',
    'vec2 h2(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return -1.+2.*fract(sin(p)*43758.5453);}',
    'float n2(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);',
    ' return mix(mix(dot(h2(i),f),dot(h2(i+vec2(1.,0.)),f-vec2(1.,0.)),u.x),mix(dot(h2(i+vec2(0.,1.)),f-vec2(0.,1.)),dot(h2(i+vec2(1.,1.)),f-vec2(1.,1.)),u.x),u.y);}',
    'float fbm(vec2 p){float s=0.,a=.5;mat2 R=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<5;i++){s+=a*n2(p);p=R*p;a*=.5;}return s;}',
    'void main(){',
    ' vec2 uv=(gl_FragCoord.xy-.5*r)/r.y;',
    ' vec2 dm=uv-(m-.5*r)/r.y;float dl=length(dm);',
    ' uv+=dm*.45*exp(-dl*3.2);',
    ' float tt=t*.11;',
    ' vec2 q=vec2(fbm(uv*1.3+vec2(0.,tt)),fbm(uv*1.3+vec2(5.2,1.3)-tt));',
    ' vec2 s=vec2(fbm(uv*1.5+3.6*q+vec2(1.7,9.2)+tt*1.3),fbm(uv*1.5+3.6*q+vec2(8.3,2.8)-tt*1.1));',
    ' float f=fbm(uv*1.1+3.2*s);',
    ' vec3 col=vec3(.02,.025,.09);',
    ' col=mix(col,vec3(0.,.62,.98),smoothstep(-.25,.35,f));',
    ' col=mix(col,vec3(.5,.3,1.),smoothstep(.05,.55,length(q))*.9);',
    ' col=mix(col,vec3(1.,.25,.62),smoothstep(-.05,.45,s.x)*.9);',
    ' col=mix(col,vec3(1.,.8,.28),smoothstep(.3,.75,f+length(s)*.45)*.8);',
    ' col+=.07*sin(vec3(0.,2.1,4.2)+f*11.+t*.7);',
    ' col*=.7+.55*smoothstep(-.45,.6,f);',
    ' vec2 vg=gl_FragCoord.xy/r-.5;col*=1.-.55*dot(vg,vg);',
    ' gl_FragColor=vec4(col,1.);',
    '}',
  ].join('\n');

  function start(el) {
    if (el.__fx) return;
    var canvas = el.querySelector('canvas');
    var gl = canvas && canvas.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: false });
    if (!gl) return;
    el.__fx = true;

    function shader(type, src) {
      var s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    }
    var prog = gl.createProgram();
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var uR = gl.getUniformLocation(prog, 'r');
    var uT = gl.getUniformLocation(prog, 't');
    var uM = gl.getUniformLocation(prog, 'm');

    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var scale = 0.5, w = 1, h = 1, raf = 0, onScreen = true, t0 = performance.now();
    var mx = 0, my = 0, tx = 0, ty = 0;
    var host = el.closest('section') || el;

    function size() {
      w = Math.max(1, Math.round(el.clientWidth * scale));
      h = Math.max(1, Math.round(el.clientHeight * scale));
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      if (!mx && !my) {
        mx = tx = w * 0.7;
        my = ty = h * 0.55;
      }
      if (reduce) frame(14000);
    }
    function frame(ms) {
      mx += (tx - mx) * 0.06;
      my += (ty - my) * 0.06;
      gl.uniform2f(uR, w, h);
      gl.uniform1f(uT, ms / 1000);
      gl.uniform2f(uM, mx, my);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function tick(now) {
      raf = requestAnimationFrame(tick);
      frame(now - t0);
    }
    function play() {
      if (reduce || raf || !onScreen || document.hidden) return;
      raf = requestAnimationFrame(tick);
    }
    function pause() {
      cancelAnimationFrame(raf);
      raf = 0;
    }

    host.addEventListener('pointermove', function (e) {
      var rect = el.getBoundingClientRect();
      tx = (e.clientX - rect.left) * scale;
      ty = (rect.bottom - e.clientY) * scale;
    });
    new ResizeObserver(size).observe(el);
    new IntersectionObserver(function (entries) {
      onScreen = entries[0].isIntersecting;
      if (onScreen) play();
      else pause();
    }).observe(el);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) pause();
      else play();
    });
    size();
    frame(reduce ? 14000 : 0);
    el.setAttribute('data-fx-on', '');
    play();
  }

  function scan() {
    document.querySelectorAll('[data-fx="liquid"]').forEach(start);
  }
  scan();
  var queued = 0;
  new MutationObserver(function () {
    if (!queued)
      queued = requestAnimationFrame(function () {
        queued = 0;
        scan();
      });
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
