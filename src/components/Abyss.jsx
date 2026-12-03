import { useEffect, useRef } from "react";
import * as THREE from "three";

// One fixed WebGL canvas behind the whole page.
//  - The gate: a vortex of particles the hero stands in front of. Scrolling the first
//    screen dives the camera through it.
//  - The abyss: slow motes that take on the colour of whichever floor you are on.

const gateVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPR;
  uniform float uOpen;
  uniform vec2 uMouse;
  attribute float aAngle;
  attribute float aRadius;
  attribute float aSeed;
  varying float vSeed;
  varying float vMix;
  varying float vAlpha;
  void main() {
    // Inner particles orbit faster, and drift slowly inward, so the ring reads as a whirlpool.
    float r = aRadius;
    float speed = 0.18 + (4.6 - r) * 0.22;
    float a = aAngle + uTime * speed * (0.6 + aSeed * 0.8);
    float inward = fract(aSeed * 7.0 + uTime * 0.025 * (1.0 + aSeed));
    float rr = mix(r, r * 0.55, smoothstep(0.7, 1.0, inward) * step(0.82, aSeed));
    vec3 p = vec3(cos(a) * rr, sin(a) * rr, 0.0);
    p.z = sin(a * 3.0 + uTime * 0.7 + aSeed * 9.0) * 0.18 + (aSeed - 0.5) * 0.5;
    // The mouse pulls the ring a little toward it.
    vec2 toM = uMouse * 3.5 - p.xy;
    p.xy += toM * 0.05 * exp(-dot(toM, toM) * 0.12);
    p *= uOpen;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (1.0 + aSeed * 2.4) * uPR * (36.0 / -mv.z);
    vSeed = aSeed;
    vMix = 0.5 + 0.5 * sin(a + uTime * 0.2);
    vAlpha = smoothstep(2.0, 3.2, r) * 0.65 + 0.35;
  }
`;

const gateFragment = /* glsl */ `
  uniform vec3 uA;
  uniform vec3 uB;
  uniform vec3 uC;
  uniform vec3 uD;
  uniform float uFade;
  varying float vSeed;
  varying float vMix;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float core = pow(smoothstep(0.5, 0.0, d), 1.7);
    // Mostly blue and violet, with rarer gold and ember sparks.
    vec3 col = mix(uA, uB, vMix);
    if (vSeed > 0.93) col = uC;
    else if (vSeed > 0.88) col = uD;
    gl_FragColor = vec4(col, core * vAlpha * uFade * 0.5);
  }
`;

const moteVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPR;
  uniform float uHeight;
  attribute float aSeed;
  attribute float aSize;
  varying float vSeed;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    // Motes rise, so the page feels like it is sinking.
    p.y = mod(p.y + uTime * (0.15 + aSeed * 0.35) + uHeight * 0.5, uHeight) - uHeight * 0.5;
    p.x += sin(uTime * 0.25 + aSeed * 6.28) * 0.4;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aSize * uPR * (40.0 / -mv.z);
    vSeed = aSeed;
    float edge = smoothstep(uHeight * 0.5, uHeight * 0.3, abs(p.y));
    vAlpha = edge * (0.5 + 0.5 * sin(uTime * 1.5 + aSeed * 40.0)) * smoothstep(40.0, 6.0, -mv.z);
  }
`;

const moteFragment = /* glsl */ `
  uniform vec3 uFloor;
  uniform vec3 uPale;
  varying float vSeed;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float core = pow(smoothstep(0.5, 0.0, d), 1.8);
    vec3 col = vSeed > 0.75 ? uPale : uFloor;
    gl_FragColor = vec4(col, core * vAlpha * 0.32);
  }
`;

export default function Abyss({ color = "#6aa8ff" }) {
  const host = useRef(null);
  const target = useRef(color);
  target.current = color;

  useEffect(() => {
    const el = host.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 760;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
    } catch {
      return; // no WebGL: the CSS backdrop still carries the look
    }
    const pr = Math.min(window.devicePixelRatio || 1, 1.6);
    renderer.setPixelRatio(pr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 12);

    // --- Gate vortex
    const gN = small ? 3800 : 8000;
    const gAngle = new Float32Array(gN);
    const gRadius = new Float32Array(gN);
    const gSeed = new Float32Array(gN);
    for (let i = 0; i < gN; i++) {
      gAngle[i] = Math.random() * Math.PI * 2;
      // Dense bright rim, thinner haze inside it.
      const rim = Math.random() < 0.72;
      gRadius[i] = rim ? 3.7 + (Math.random() - 0.5) * 0.55 * Math.random() * 2 : 1.2 + Math.random() * 2.6;
      gSeed[i] = Math.random();
    }
    const gGeo = new THREE.BufferGeometry();
    gGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(gN * 3), 3));
    gGeo.setAttribute("aAngle", new THREE.BufferAttribute(gAngle, 1));
    gGeo.setAttribute("aRadius", new THREE.BufferAttribute(gRadius, 1));
    gGeo.setAttribute("aSeed", new THREE.BufferAttribute(gSeed, 1));
    const gMat = new THREE.ShaderMaterial({
      vertexShader: gateVertex,
      fragmentShader: gateFragment,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPR: { value: pr },
        uOpen: { value: 0 },
        uFade: { value: 1 },
        uMouse: { value: new THREE.Vector2() },
        uA: { value: new THREE.Color("#4f9dff") },
        uB: { value: new THREE.Color("#9a72ff") },
        uC: { value: new THREE.Color("#f0c46a") },
        uD: { value: new THREE.Color("#ff5f3d") },
      },
    });
    gGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 6);
    const gate = new THREE.Points(gGeo, gMat);
    gate.frustumCulled = false;
    const gateGroup = new THREE.Group();
    gateGroup.add(gate);
    scene.add(gateGroup);

    // --- Ambient motes
    const mN = small ? 600 : 1400;
    const H = 26;
    const mPos = new Float32Array(mN * 3);
    const mSeed = new Float32Array(mN);
    const mSize = new Float32Array(mN);
    for (let i = 0; i < mN; i++) {
      mPos[i * 3] = (Math.random() - 0.5) * 36;
      mPos[i * 3 + 1] = (Math.random() - 0.5) * H;
      mPos[i * 3 + 2] = (Math.random() - 0.5) * 26 - 6;
      mSeed[i] = Math.random();
      mSize[i] = 0.6 + Math.pow(Math.random(), 3) * 3;
    }
    const mGeo = new THREE.BufferGeometry();
    mGeo.setAttribute("position", new THREE.BufferAttribute(mPos, 3));
    mGeo.setAttribute("aSeed", new THREE.BufferAttribute(mSeed, 1));
    mGeo.setAttribute("aSize", new THREE.BufferAttribute(mSize, 1));
    const floorCol = new THREE.Color(target.current);
    const mMat = new THREE.ShaderMaterial({
      vertexShader: moteVertex,
      fragmentShader: moteFragment,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPR: { value: pr },
        uHeight: { value: H },
        uFloor: { value: floorCol },
        uPale: { value: new THREE.Color("#e6ecff") },
      },
    });
    const motes = new THREE.Points(mGeo, mMat);
    scene.add(motes);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = e => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    const want = new THREE.Color();
    let open = 0;
    let dive = 0;
    let raf = 0;
    let running = true;

    const frame = () => {
      const t = clock.getElapsedTime();
      const time = reduce ? 0 : t;
      gMat.uniforms.uTime.value = time;
      mMat.uniforms.uTime.value = time;

      // The gate opens once on load, then the first screen of scroll dives through it.
      open += (1 - open) * (reduce ? 1 : 0.025);
      const heroP = Math.min(1, window.scrollY / (window.innerHeight * 1.1));
      dive += (heroP - dive) * (reduce ? 1 : 0.08);
      gMat.uniforms.uOpen.value = open;
      gMat.uniforms.uFade.value = Math.max(0, 1 - dive * 1.15);
      gateGroup.visible = dive < 0.98;
      gateGroup.position.z = dive * 11.5;
      // Sit the gate behind the portrait (right of centre on wide screens).
      const halfW = camera.position.z * Math.tan((camera.fov * Math.PI) / 360) * camera.aspect;
      const narrow = window.innerWidth < 760;
      gateGroup.position.x = narrow ? 0 : halfW * (window.innerWidth < 1100 ? 0.3 : 0.36);
      gateGroup.position.y = narrow ? 1.2 : 0.55;

      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      gMat.uniforms.uMouse.value.set(mouse.x, mouse.y);
      gateGroup.rotation.y = mouse.x * 0.28;
      gateGroup.rotation.x = -mouse.y * 0.22;

      // Motes drift toward the current floor's colour.
      want.set(target.current);
      floorCol.lerp(want, 0.03);
      motes.rotation.y = mouse.x * 0.08 + time * 0.01;
      camera.position.x = mouse.x * 0.5;
      camera.position.y = mouse.y * 0.35;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      if (running) raf = requestAnimationFrame(frame);
    };
    frame();

    const onVis = () => {
      running = !document.hidden;
      if (running) { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); }
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
      gGeo.dispose(); gMat.dispose(); mGeo.dispose(); mMat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={host} className="abyss" aria-hidden="true" />;
}
