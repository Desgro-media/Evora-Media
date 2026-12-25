"use client";
import { useEffect, useRef } from "react";
import {
  BoxGeometry, BufferGeometry, CylinderGeometry, EdgesGeometry, ExtrudeGeometry, Group, LineBasicMaterial, LineSegments,
  Mesh, MeshBasicMaterial, PerspectiveCamera, Scene, Shape, TorusGeometry, WebGLRenderer,
} from "three";

function roundedBox(w: number, h: number, d: number, r: number) {
  const s = new Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
  s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  return new ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 5 }).translate(0, 0, -d / 2);
}

/** White wireframe camera that turns slowly and leans toward the mouse. */
export default function MenuCamera({ active }: { active: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const run = useRef<(on: boolean) => void>(() => {});

  useEffect(() => {
    const el = host.current!;
    let renderer: WebGLRenderer;
    try { renderer = new WebGLRenderer({ antialias: true, alpha: true }); } catch { return; } // no WebGL: the menu still works
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    el.appendChild(renderer.domElement);
    const scene = new Scene(), cam = new PerspectiveCamera(32, 1, 0.1, 50), model = new Group();
    cam.position.z = 9.5;
    scene.add(model);
    const line = new LineBasicMaterial({ color: 0xffffff });
    const fine = new LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.4 });
    // Black fill hides the lines behind each part
    const fill = new MeshBasicMaterial({ color: 0x000000, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
    const trash: BufferGeometry[] = [];
    const part = (g: BufferGeometry, x: number, y: number, z: number, rx = 0, mat = line, angle = 14) => {
      const e = new EdgesGeometry(g, angle), o = new Group();
      o.add(new Mesh(g, fill), new LineSegments(e, mat));
      o.position.set(x, y, z); o.rotation.x = rx;
      model.add(o); trash.push(g, e);
    };
    const q = Math.PI / 2;
    part(roundedBox(3.6, 2.1, 0.9, 0.24), 0, 0, 0);
    part(roundedBox(0.72, 1.95, 0.4, 0.16), -1.42, -0.04, 0.6);
    part(new CylinderGeometry(0.48, 0.78, 0.55, 4, 1).rotateY(Math.PI / 4), 0.15, 1.3, 0);
    part(new BoxGeometry(0.5, 0.07, 0.4), 0.15, 1.6, 0);
    part(new CylinderGeometry(0.92, 0.92, 0.22, 40), 0.25, -0.08, 0.56, q, line, 30);
    part(new CylinderGeometry(0.8, 0.8, 0.5, 40), 0.25, -0.08, 0.9, q, line, 30);
    part(new CylinderGeometry(0.87, 0.87, 0.5, 40), 0.25, -0.08, 1.38, q, fine, 5);
    part(new CylinderGeometry(0.92, 0.8, 0.35, 40), 0.25, -0.08, 1.8, q, line, 30);
    for (const [r, z] of [[0.76, 1.99], [0.55, 1.985], [0.32, 1.98]]) part(new TorusGeometry(r, 0.012, 4, 48), 0.25, -0.08, z, 0, line, 30);
    part(new CylinderGeometry(0.17, 0.17, 0.16, 24), -1.42, 1.1, 0.42, 0, line, 30);
    part(new CylinderGeometry(0.3, 0.3, 0.26, 28), 1.3, 1.17, 0, 0, line, 5);
    part(new CylinderGeometry(0.2, 0.2, 0.14, 24), -0.82, 1.1, 0, 0, line, 30);
    part(roundedBox(1.9, 1.35, 0.06, 0.06), -0.35, -0.12, -0.48);
    part(new CylinderGeometry(0.3, 0.3, 0.06, 28), 1.15, -0.2, -0.48, q, line, 30);
    part(new BoxGeometry(0.7, 0.4, 0.3), 0.15, 1.3, -0.45);

    let mx = 0, my = 0, spin = -0.6, raf = 0, prev = 0;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const move = (e: PointerEvent) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; };
    const draw = (t: number) => {
      const dt = Math.min(0.05, (t - prev) / 1000);
      prev = t;
      if (!still) spin += dt * 0.35;
      const k = 1 - Math.exp(-dt * 5);
      model.rotation.y += (spin + mx * 1.3 - model.rotation.y) * k;
      model.rotation.x += (0.28 + my * 0.8 - model.rotation.x) * k;
      renderer.render(scene, cam);
      raf = requestAnimationFrame(draw);
    };
    model.rotation.set(0.28, spin, 0);
    const size = new ResizeObserver(() => {
      const { clientWidth: w, clientHeight: h } = el;
      if (!w || !h) return;
      renderer.setSize(w, h);
      cam.aspect = w / h;
      cam.position.z = 9.5 / Math.min(1, cam.aspect);
      cam.updateProjectionMatrix();
    });
    size.observe(el);
    window.addEventListener("pointermove", move, { passive: true });
    run.current = (on) => { cancelAnimationFrame(raf); if (on) { prev = performance.now(); raf = requestAnimationFrame(draw); } };
    run.current(true);
    return () => {
      cancelAnimationFrame(raf);
      size.disconnect();
      window.removeEventListener("pointermove", move);
      trash.forEach((g) => g.dispose());
      [line, fine, fill].forEach((m) => m.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  // Stop rendering shortly after the overlay has closed.
  useEffect(() => {
    if (active) { run.current(true); return; }
    const t = setTimeout(() => run.current(false), 900);
    return () => clearTimeout(t);
  }, [active]);

  return <div ref={host} aria-hidden className="absolute inset-0" />;
}
