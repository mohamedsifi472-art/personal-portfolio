/* Live background: an eight-fold kaleidoscope of glowing contour lines,
   like zellige tilework drawn in light. One WebGL fragment shader, no library.
   window.BG.run(on) starts or pauses it; it follows the pointer and the scroll. */
window.BG = (() => {
  const canvas = document.getElementById("bg");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "high-performance" });
  if (!gl) { document.documentElement.classList.add("no-gl"); return { run() {}, scroll() {} }; }

  const vert = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;
  const frag = `
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform vec2 uMouse; uniform vec2 uCenter; uniform float uScroll;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = r * p * 2.02; a *= 0.5; }
  return v;
}
void main(){
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  vec2 m = (uMouse - 0.5) * vec2(uRes.x / uRes.y, 1.0);
  vec2 p = uv - uCenter;
  // the pattern leans a little toward the pointer
  p += (m - uCenter) * 0.06 * exp(-length(uv - m) * 1.5);
  float t = uTime * 0.06;
  float rad = length(p);
  float a = atan(p.y, p.x) + t * 0.5 + uScroll * 0.6;
  float seg = 6.2831853 / 8.0;
  a = mod(a, seg); a = abs(a - seg * 0.5);
  vec2 q = rad * vec2(cos(a), sin(a));
  vec2 w = vec2(fbm(q * 2.2 + t), fbm(q * 2.2 - t + 3.1));
  float f = fbm(q * 3.0 + w * 1.6 - vec2(t * 1.3, 0.0));
  // contour lines of the field, glowing
  float band = f * 9.0 - uTime * 0.12;
  float lines = 0.012 / max(abs(fract(band) - 0.5), 0.012);
  float fine = 0.006 / max(abs(fract(band * 2.0 + 0.25) - 0.5), 0.02);
  // star rings: an eight-point star outline that breathes
  float starR = 0.42 + 0.02 * sin(uTime * 0.7);
  float star = cos(floor(0.5 + a / seg) * seg - a) * rad;
  float ring = 0.004 / max(abs(rad * cos(a - seg * 0.5) * 1.08 - starR), 0.004);
  vec3 deep = vec3(0.006, 0.008, 0.022);
  vec3 cobalt = vec3(0.03, 0.08, 0.34);
  vec3 sky = vec3(0.22, 0.42, 1.0);
  vec3 ice = vec3(0.55, 0.72, 1.0);
  vec3 col = mix(deep, cobalt, smoothstep(0.2, 0.95, f) * 0.7);
  col += sky * lines * (0.3 + 0.7 * smoothstep(1.2, 0.0, rad)) * 0.32;
  col += vec3(0.45, 0.6, 1.0) * fine * 0.09;
  col += ice * ring * 0.3 * smoothstep(1.0, 0.2, rad);
  // sparse twinkling ice-blue sparks
  vec2 g = floor(uv * 34.0);
  float h = hash(g);
  float tw = smoothstep(0.985, 1.0, h) * (0.5 + 0.5 * sin(uTime * (1.0 + h * 3.0) + h * 40.0));
  float d = length(fract(uv * 34.0) - 0.5);
  col += ice * tw * smoothstep(0.18, 0.0, d) * 0.7;
  // soft glow at the centre, deep vignette at the edges
  col += vec3(0.06, 0.16, 0.7) * 0.3 * exp(-rad * 2.6);
  col *= 1.0 - 0.7 * smoothstep(0.45, 1.4, length(uv * vec2(0.75, 1.0)));
  gl_FragColor = vec4(col, 1.0);
}`;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  let prog;
  try {
    prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, vert));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, frag));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  } catch (e) {
    console.warn("Background shader off:", e.message);
    document.documentElement.classList.add("no-gl");
    return { run() {}, scroll() {} };
  }
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = (n) => gl.getUniformLocation(prog, n);
  const uRes = U("uRes"), uTime = U("uTime"), uMouse = U("uMouse"), uCenter = U("uCenter"), uScroll = U("uScroll");

  const mouse = { x: 0.7, y: 0.5, tx: 0.7, ty: 0.5 };
  let scrollV = 0, running = false, raf = 0, t0 = performance.now(), last = 0;
  const center = { x: 0, y: 0 };

  const resize = () => {
    const small = innerWidth < 760;
    const scale = Math.min(devicePixelRatio || 1, small ? 1.25 : 1.5) * (small ? 0.55 : 0.6);
    canvas.width = Math.round(innerWidth * scale);
    canvas.height = Math.round(innerHeight * scale);
    gl.viewport(0, 0, canvas.width, canvas.height);
    // the star sits behind the portrait: right on wide screens, top on phones
    const aspect = innerWidth / innerHeight;
    if (small) { center.x = 0; center.y = 0.22; } else { center.x = Math.min(0.42 * aspect, 0.62); center.y = -0.02; }
    if (!running) draw(last);
  };
  const draw = (time) => {
    mouse.x += (mouse.tx - mouse.x) * 0.06;
    mouse.y += (mouse.ty - mouse.y) * 0.06;
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, time);
    gl.uniform2f(uMouse, mouse.x, mouse.y);
    gl.uniform2f(uCenter, center.x, center.y);
    gl.uniform1f(uScroll, scrollV);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const loop = (now) => {
    last = (now - t0) / 1000;
    draw(last);
    raf = running ? requestAnimationFrame(loop) : 0;
  };
  addEventListener("resize", resize);
  addEventListener("pointermove", (e) => { mouse.tx = e.clientX / innerWidth; mouse.ty = 1 - e.clientY / innerHeight; }, { passive: true });
  resize();
  draw(8);

  return {
    run(on) {
      if (calm) { draw(8); return; }
      if (on && !running) { running = true; raf = requestAnimationFrame(loop); }
      if (!on) { running = false; cancelAnimationFrame(raf); raf = 0; }
    },
    scroll(v) { scrollV = v; if (!running) draw(last || 8); }
  };
})();
