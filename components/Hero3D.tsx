"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

/** Lightweight interactive 3D hero: wireframe torus-knot core, orbiting
 *  icosahedron shards and a particle field, mouse-parallax + drag to spin.
 *  Pauses off-screen, respects prefers-reduced-motion, caps pixel ratio. */
export default function Hero3D() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = ref.current; if (!host) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 8.1;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    host.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab";

    const core = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1.55, 0.48, 180, 28),
      new THREE.MeshStandardMaterial({ color: 0xff5a1f, roughness: 0.3, metalness: 0.7, wireframe: true, transparent: true, opacity: 0.88 })
    );
    const inner = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.05, 1),
      new THREE.MeshStandardMaterial({ color: 0xf2ede6, roughness: 0.35, metalness: 0.75, flatShading: true, transparent: true, opacity: 0.85 })
    );
    scene.add(core, inner);

    const shards: THREE.Mesh[] = [];
    const shardGeo = new THREE.OctahedronGeometry(0.22, 0);
    const cols = [0xff4d00, 0xf2ede6, 0xff8a50, 0xc2410c, 0x8a7f70];
    for (let i = 0; i < 14; i++) {
      const m = new THREE.Mesh(shardGeo, new THREE.MeshStandardMaterial({ color: cols[i % cols.length], roughness: 0.3, metalness: 0.6, flatShading: true }));
      const a = (i / 14) * Math.PI * 2;
      m.userData = { a, r: 2.9 + (i % 3) * 0.45, s: 0.25 + (i % 4) * 0.09, y: Math.sin(a * 2) * 0.9 };
      shards.push(m); scene.add(m);
    }
    const pGeo = new THREE.BufferGeometry();
    const N = 550, pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) { pos[i * 3] = (Math.random() - 0.5) * 16; pos[i * 3 + 1] = (Math.random() - 0.5) * 10; pos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 2; }
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0xf2ede6, size: 0.035, transparent: true, opacity: 0.7 }));
    scene.add(particles);

    scene.add(new THREE.AmbientLight(0xfff1dd, 0.5));
    const key = new THREE.PointLight(0xff4d00, 80); key.position.set(5, 4, 6); scene.add(key);
    const rim = new THREE.PointLight(0xffb59d, 36); rim.position.set(-6, -3, 4); scene.add(rim);

    let mx = 0, my = 0, dragX = 0, dragY = 0, dragging = false, lx = 0, ly = 0, vel = 0;
    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      my = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (dragging) { vel = (e.clientX - lx) * 0.005; dragY += vel; dragX += (e.clientY - ly) * 0.005; lx = e.clientX; ly = e.clientY; }
    };
    const down = (e: PointerEvent) => { dragging = true; lx = e.clientX; ly = e.clientY; renderer.domElement.style.cursor = "grabbing"; };
    const up = () => { dragging = false; renderer.domElement.style.cursor = "grab"; };
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerdown", down);
    addEventListener("pointerup", up);

    const resize = () => {
      const w = host.clientWidth, h = host.clientHeight;
      renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix();
    };
    resize(); addEventListener("resize", resize);

    let raf = 0, visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.02 });
    io.observe(host);
    const clock = new THREE.Clock();
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const t = clock.getElapsedTime();
      const spin = reduced ? 0 : t * 0.22;
      if (!dragging) { dragY += vel; vel *= 0.95; }
      core.rotation.set(0.5 + dragX + my * 0.25, spin + dragY + mx * 0.35, 0.15);
      inner.rotation.set(-spin * 1.4, spin * 1.1 + dragY, 0);
      const s = 1 + Math.sin(t * 1.6) * 0.045; inner.scale.setScalar(reduced ? 1 : s);
      shards.forEach(m => {
        const u = m.userData, a = u.a + (reduced ? 0 : t * u.s) + dragY * 0.4;
        m.position.set(Math.cos(a) * u.r, u.y + Math.sin(t * 1.3 + u.a * 3) * 0.18, Math.sin(a) * u.r * 0.55);
        m.rotation.x = t * u.s * 2; m.rotation.y = t * u.s * 3;
      });
      particles.rotation.y = reduced ? 0 : t * 0.02 + mx * 0.05;
      camera.position.x += (mx * 0.7 - camera.position.x) * 0.05;
      camera.position.y += (-my * 0.5 - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };
    loop();
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      host.removeEventListener("pointermove", onMove); host.removeEventListener("pointerdown", down);
      removeEventListener("pointerup", up); removeEventListener("resize", resize);
      renderer.dispose(); host.removeChild(renderer.domElement);
      scene.traverse(o => { if (o instanceof THREE.Mesh || o instanceof THREE.Points) { o.geometry.dispose(); (o.material as THREE.Material).dispose(); } });
    };
  }, []);
  return (
    <div className="relative"><div className="hero-glow" aria-hidden />
      <div ref={ref} className="relative h-[300px] sm:h-[470px] w-full" role="img"
        aria-label="Interactive 3D wireframe sculpture — drag to spin it" />
      <p className="text-center font-mono text-xs text-stone-400 -mt-1">drag to spin · move to parallax</p>
    </div>
  );
}
