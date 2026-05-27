"use client";

import { Bounds, Center, Grid, Html, OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { Canvas, useLoader, useThree } from "@react-three/fiber";
import { RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { Suspense, useEffect, useRef, useState } from "react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { STLLoader } from "three/examples/jsm/loaders/STLLoader.js";

function Model({ url, rotating }: { url: string; rotating: boolean }) {
  const geometry = useLoader(STLLoader, url);

  return (
    <Center>
      <mesh geometry={geometry} rotation={[-Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#ff7a66" roughness={0.55} metalness={0.08} />
      </mesh>
      {rotating ? (
        <mesh rotation={[-Math.PI / 2, 0, 0]} visible={false}>
          <boxGeometry />
        </mesh>
      ) : null}
    </Center>
  );
}

function CameraActions({
  controls,
  zoomSignal
}: {
  controls: React.RefObject<OrbitControlsImpl | null>;
  zoomSignal: number;
}) {
  const { camera } = useThree();
  const lastSignal = useRef(0);

  useEffect(() => {
    if (lastSignal.current !== zoomSignal) {
      const direction = zoomSignal > lastSignal.current ? 0.86 : 1.16;
      camera.position.multiplyScalar(direction);
      camera.updateProjectionMatrix();
      controls.current?.update();
      lastSignal.current = zoomSignal;
    }
  }, [camera, controls, zoomSignal]);

  return null;
}

export function STLViewer({ stlUrl }: { stlUrl: string }) {
  const controls = useRef<OrbitControlsImpl | null>(null);
  const [rotating, setRotating] = useState(true);
  const [zoomSignal, setZoomSignal] = useState(0);

  return (
    <div className="relative min-h-[420px] overflow-hidden rounded-3xl border border-white/70 bg-slate-950 shadow-soft dark:border-white/10">
      <Canvas>
        <PerspectiveCamera makeDefault position={[130, 120, 130]} fov={42} />
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 8, 6]} intensity={1.4} />
        <Suspense
          fallback={
            <Html center>
              <div className="rounded-full bg-white px-4 py-2 text-sm font-bold text-ink shadow-soft">Loading model...</div>
            </Html>
          }
        >
          <Bounds fit clip observe margin={1.25}>
            <Model url={stlUrl} rotating={rotating} />
          </Bounds>
        </Suspense>
        <Grid
          position={[0, -0.02, 0]}
          args={[220, 220]}
          cellSize={10}
          cellThickness={0.6}
          cellColor="#5e7180"
          sectionColor="#40c9a2"
          fadeDistance={280}
        />
        <OrbitControls ref={controls} autoRotate={rotating} autoRotateSpeed={1.2} enableDamping makeDefault />
        <CameraActions controls={controls} zoomSignal={zoomSignal} />
      </Canvas>
      <div className="absolute left-4 top-4 flex gap-2">
        <button
          type="button"
          onClick={() => setRotating((value) => !value)}
          className="rounded-full bg-white/90 px-4 py-2 text-sm font-black text-ink shadow-md"
        >
          Rotate
        </button>
        <button
          type="button"
          aria-label="Zoom in"
          title="Zoom in"
          onClick={() => setZoomSignal((value) => value + 1)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-ink shadow-md"
        >
          <ZoomIn className="h-4 w-4" />
        </button>
        <button
          type="button"
          aria-label="Zoom out"
          title="Zoom out"
          onClick={() => setZoomSignal((value) => value - 1)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-ink shadow-md"
        >
          <ZoomOut className="h-4 w-4" />
        </button>
        <button
          type="button"
          aria-label="Reset view"
          title="Reset view"
          onClick={() => controls.current?.reset()}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-ink shadow-md"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
