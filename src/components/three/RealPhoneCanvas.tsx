"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { cn } from "@/lib/format";

/**
 * Vrai iPhone 17 Pro (modèle 3D officiel Apple, optimisé en GLB 1,1 Mo).
 * Interactions : rotation au glisser avec inertie, retournement au clic, inclinaison
 * vers le curseur, lumière qui suit la souris, réaction au défilement.
 */
const MODEL = "/models/iphone-17-pro.glb";

const damp = (a: number, b: number, k: number, dt: number) => a + (b - a) * (1 - Math.exp(-k * dt));

export default function RealPhoneCanvas({ className, onReady }: { className?: string; onReady?: () => void }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [grabbing, setGrabbing] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return; // WebGL indisponible : l'image fixe reste affichée
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block;touch-action:pan-y";
    renderer.domElement.setAttribute("aria-hidden", "true");
    wrap.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;

    const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 100);
    camera.position.set(0, 0, 12);

    const key = new THREE.DirectionalLight("#fff4ea", 1.6);
    key.position.set(3, 5, 6);
    const rim = new THREE.DirectionalLight("#ffd9c4", 1.4);
    rim.position.set(-5, 2, -4);
    // lumière qui suit le curseur
    const cursorLight = new THREE.PointLight("#ff8a52", 0, 14, 1.6);
    cursorLight.position.set(0, 0, 4);
    scene.add(key, rim, cursorLight, new THREE.AmbientLight("#ffffff", 0.25));

    // ombre de contact
    const shadowCanvas = document.createElement("canvas");
    shadowCanvas.width = shadowCanvas.height = 256;
    const sctx = shadowCanvas.getContext("2d")!;
    const g = sctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, "rgba(0,0,0,0.38)");
    g.addColorStop(0.55, "rgba(0,0,0,0.1)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    sctx.fillStyle = g;
    sctx.fillRect(0, 0, 256, 256);
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0 });
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.2), shadowMat);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -2.4;
    scene.add(shadow);

    const pivot = new THREE.Group(); // rotations interactives
    const holder = new THREE.Group(); // flottement
    holder.add(pivot);
    scene.add(holder);

    let shown = false;
    let disposed = false;
    const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    loader.load(MODEL, async (gltf) => {
      if (disposed) return;
      const model = gltf.scene;
      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      model.position.sub(center);
      const s = 3.85 / size.y;
      const scaler = new THREE.Group();
      scaler.scale.setScalar(s);
      scaler.add(model);
      model.traverse((o) => {
        const m = (o as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined;
        if (m && "envMapIntensity" in m) m.envMapIntensity = 1.15;
      });
      // Shaders compilés en arrière-plan pour ne pas figer la page au premier rendu.
      await renderer.compileAsync(scaler, camera, scene).catch(() => undefined);
      if (disposed) return;
      pivot.add(scaler);
      shown = true;
      onReady?.();
    }, undefined, (e) => console.warn("[3D] modèle indisponible, image fixe conservée", e));

    // ——— Taille ———
    const resize = () => {
      const { width, height } = wrap.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      const fit = 4.9;
      camera.position.z = fit / 2 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) / Math.min(1, camera.aspect * 1.2);
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    // ——— Interactions ———
    const state = {
      px: 0, py: 0, // pointeur normalisé (fenêtre)
      lx: 0, ly: 0, // pointeur lissé
      over: 0, // survol du canvas (0..1)
      spin: -0.5, // rotation Y accumulée
      vel: 0.35, // vitesse auto (rad/s)
      dragging: false,
      lastX: 0,
      flip: 0, // retournement cible (multiples de PI)
      flipCur: 0,
      intro: 0,
      scroll: 0,
    };
    const onWinMove = (e: PointerEvent) => {
      state.px = (e.clientX / window.innerWidth) * 2 - 1;
      state.py = (e.clientY / window.innerHeight) * 2 - 1;
    };
    let downX = 0;
    let downT = 0;
    const onDown = (e: PointerEvent) => {
      state.dragging = true;
      state.lastX = downX = e.clientX;
      downT = performance.now();
      setGrabbing(true);
      renderer.domElement.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!state.dragging) return;
      const dx = e.clientX - state.lastX;
      state.lastX = e.clientX;
      state.spin += dx * 0.012;
      state.vel = dx * 0.6; // élan
    };
    const onUp = (e: PointerEvent) => {
      if (!state.dragging) return;
      state.dragging = false;
      setGrabbing(false);
      // simple clic / tap : on retourne le téléphone
      if (Math.abs(e.clientX - downX) < 6 && performance.now() - downT < 300) state.flip += Math.PI;
    };
    const onEnter = () => (state.over = 1);
    const onLeave = () => (state.over = 0);
    const onScroll = () => {
      const r = wrap.getBoundingClientRect();
      state.scroll = Math.min(1, Math.max(0, -r.top / (r.height || 1)));
    };
    window.addEventListener("pointermove", onWinMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    const el = renderer.domElement;
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);

    // ——— Boucle (en pause hors écran) ———
    let visible = true;
    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting), { rootMargin: "120px" });
    io.observe(wrap);

    let raf = 0;
    let last = performance.now();
    let t = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const now = performance.now();
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!shown || !visible || document.hidden) return;
      t += dt;

      state.lx = damp(state.lx, state.px, 4, dt);
      state.ly = damp(state.ly, state.py, 4, dt);

      state.intro = Math.min(1, state.intro + dt * 0.55);
      const k = 1 - Math.pow(1 - state.intro, 3);

      if (!state.dragging) {
        const base = reduce ? 0 : 0.32;
        state.vel = damp(state.vel, base, 1.6, dt); // l'élan retombe vers la rotation douce
        state.spin += state.vel * dt;
      }
      state.flipCur = damp(state.flipCur, state.flip, 5, dt);

      pivot.rotation.y = state.spin + state.flipCur + state.lx * 0.45 + (1 - k) * 2.6;
      pivot.rotation.x = state.ly * 0.22 - 0.05 + state.scroll * 0.5;
      pivot.rotation.z = -state.lx * 0.06 + Math.sin(t * 0.7) * 0.02;
      const float = reduce ? 0 : Math.sin(t * 1.2) * 0.08;
      holder.position.y = float + (1 - k) * -1.4 + state.scroll * 0.9;
      holder.scale.setScalar(0.8 + k * 0.2 - state.scroll * 0.12);

      // lumière curseur : plus forte au survol
      cursorLight.intensity = damp(cursorLight.intensity, 6 + state.over * 22, 3, dt);
      cursorLight.position.set(state.lx * 3.2, -state.ly * 3.2, 3.2);

      shadowMat.opacity = k * (0.9 - float * 2) * (1 - state.scroll);
      shadow.scale.setScalar(1 - float * 0.8);
      renderer.render(scene, camera);
    };
    loop();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onWinMove);
      window.removeEventListener("scroll", onScroll);
      ro.disconnect();
      io.disconnect();
      scene.traverse((o) => {
        const mesh = o as THREE.Mesh;
        mesh.geometry?.dispose?.();
        const mats = ([] as THREE.Material[]).concat(mesh.material ?? []);
        mats.forEach((m) => {
          Object.values(m).forEach((v) => (v as THREE.Texture)?.isTexture && (v as THREE.Texture).dispose());
          m.dispose();
        });
      });
      shadowTex.dispose();
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
      el.remove();
    };
  }, [onReady]);

  return <div ref={wrapRef} className={cn("relative h-full w-full", grabbing ? "cursor-grabbing" : "cursor-grab", className)} />;
}
