"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type WallSceneProps = { stage: number };

export function WallScene({ stage }: WallSceneProps) {
  const host = useRef<HTMLDivElement>(null);
  const activeStage = useRef(stage);

  useEffect(() => {
    activeStage.current = stage;
  }, [stage]);

  useEffect(() => {
    const element = host.current;
    if (!element) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      element.dataset.webgl = "unavailable";
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 80);
    camera.position.set(6.2, 4.2, 8.8);
    camera.lookAt(0, 0.15, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
    renderer.setSize(element.clientWidth, element.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.setAttribute("aria-hidden", "true");
    element.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight("#fff9ec", "#53604c", 2.05));
    const key = new THREE.DirectionalLight("#fff1dc", 3.2);
    key.position.set(-4, 7, 8);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    scene.add(key);
    const rim = new THREE.DirectionalLight("#d9e8d5", 1.7);
    rim.position.set(4, 3, -5);
    scene.add(rim);

    const assembly = new THREE.Group();
    const turntable = new THREE.Group();
    scene.add(turntable);
    turntable.add(assembly);
    const brickMaterial = new THREE.MeshStandardMaterial({ color: "#a94934", roughness: 0.88 });
    const darkBoard = new THREE.Mesh(new THREE.BoxGeometry(3.94, 2.82, 0.24), new THREE.MeshStandardMaterial({ color: "#6b6257", roughness: 0.96 }));
    darkBoard.position.z = -0.82;
    darkBoard.castShadow = true;
    darkBoard.receiveShadow = true;
    assembly.add(darkBoard);

    const bricks = new THREE.Group();
    for (let row = 0; row < 6; row += 1) {
      for (let column = 0; column < 5; column += 1) {
        const brick = new THREE.Mesh(new THREE.BoxGeometry(0.735, 0.425, 0.26), brickMaterial);
        brick.position.set(-1.49 + column * 0.75 + (row % 2 ? 0.36 : 0), -1.16 + row * 0.46, -0.64);
        brick.castShadow = true;
        brick.receiveShadow = true;
        bricks.add(brick);
      }
    }
    assembly.add(bricks);

    const makeLayer = (color: string, z: number, roughness: number) => {
      const group = new THREE.Group();
      const slab = new THREE.Mesh(
        new THREE.BoxGeometry(3.72, 2.55, 0.12),
        new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.015 }),
      );
      slab.castShadow = true;
      slab.receiveShadow = true;
      group.add(slab);
      group.position.z = z;
      assembly.add(group);
      return group;
    };

    const adhesive = makeLayer("#d3c09f", -0.08, 0.82);
    for (let index = 0; index < 9; index += 1) {
      const ridge = new THREE.Mesh(new THREE.BoxGeometry(0.045, 2.34, 0.035), new THREE.MeshStandardMaterial({ color: "#b09873", roughness: 0.76 }));
      ridge.position.set(-1.55 + index * 0.385, 0, 0.078);
      adhesive.add(ridge);
    }
    const plaster = makeLayer("#dfdbcf", 0.5, 0.92);
    const paint = makeLayer("#f1eee6", 1.16, 0.57);
    const paintInset = new THREE.Mesh(new THREE.BoxGeometry(3.1, 1.98, 0.035), new THREE.MeshStandardMaterial({ color: "#e3e7dd", roughness: 0.48 }));
    paintInset.position.set(0.09, -0.02, 0.085);
    paint.add(paintInset);

    const plinth = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.11, 3.1), new THREE.MeshStandardMaterial({ color: "#e1ded4", roughness: 0.72 }));
    plinth.position.set(0, -1.55, -0.05);
    plinth.receiveShadow = true;
    assembly.add(plinth);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pointerDown = false;
    let lastX = 0;
    let lastY = 0;
    let rotateX = -0.04;
    let rotateY = -0.36;
    let targetX = rotateX;
    let targetY = rotateY;
    let frame = 0;
    const startDrag = (event: PointerEvent) => {
      pointerDown = true;
      lastX = event.clientX;
      lastY = event.clientY;
      renderer.domElement.setPointerCapture(event.pointerId);
      element.classList.add("is-dragging");
    };
    const drag = (event: PointerEvent) => {
      if (!pointerDown) return;
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      targetY += dx * 0.006;
      targetX = THREE.MathUtils.clamp(targetX + dy * 0.004, -0.24, 0.24);
      lastX = event.clientX;
      lastY = event.clientY;
    };
    const stopDrag = () => {
      pointerDown = false;
      element.classList.remove("is-dragging");
    };
    renderer.domElement.addEventListener("pointerdown", startDrag);
    renderer.domElement.addEventListener("pointermove", drag);
    renderer.domElement.addEventListener("pointerup", stopDrag);
    renderer.domElement.addEventListener("pointercancel", stopDrag);

    const resize = new ResizeObserver(() => {
      const width = element.clientWidth;
      const height = element.clientHeight;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.position.z = width < 540 ? 10.2 : 8.8;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });
    resize.observe(element);

    const clock = new THREE.Clock();
    let running = false;
    const animate = () => {
      if (!running) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const selected = activeStage.current;
      [adhesive, plaster, paint].forEach((layer, index) => {
        const selectedLayer = index === selected;
        const targetDepth = [0.03, 0.54, 1.05][index] + (selectedLayer ? 0.28 : 0);
        layer.position.z = THREE.MathUtils.damp(layer.position.z, targetDepth, 5.5, delta);
        const material = (layer.children[0] as THREE.Mesh).material as THREE.MeshStandardMaterial;
        material.emissive.set(selectedLayer ? (index === 0 ? "#c65a38" : index === 1 ? "#ae9f82" : "#819278") : "#000000");
        material.emissiveIntensity = THREE.MathUtils.damp(material.emissiveIntensity, selectedLayer ? 0.11 : 0.015, 4, delta);
      });
      rotateX += (targetX - rotateX) * 0.055;
      rotateY += (targetY - rotateY) * 0.055;
      turntable.rotation.x = rotateX + (reducedMotion || pointerDown ? 0 : Math.sin(elapsed * 0.42) * 0.018);
      turntable.rotation.y = rotateY + (reducedMotion || pointerDown ? 0 : Math.sin(elapsed * 0.3) * 0.035);
      turntable.position.y = reducedMotion ? 0 : Math.sin(elapsed * 0.7) * 0.035;
      renderer.render(scene, camera);
      frame = window.requestAnimationFrame(animate);
    };
    const visibility = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !running) {
        running = true;
        clock.start();
        animate();
      } else if (!entry.isIntersecting && running) {
        running = false;
        window.cancelAnimationFrame(frame);
      }
    });
    visibility.observe(element);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      renderer.domElement.removeEventListener("pointerdown", startDrag);
      renderer.domElement.removeEventListener("pointermove", drag);
      renderer.domElement.removeEventListener("pointerup", stopDrag);
      renderer.domElement.removeEventListener("pointercancel", stopDrag);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const material = object.material;
          if (Array.isArray(material)) material.forEach((item) => item.dispose());
          else material.dispose();
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={host} className="wall-scene" role="img" aria-label={`Modelo 3D interactivo de una pared en la etapa ${stage + 1} de 3. Arrastra la escena para girarla.`} />;
}
