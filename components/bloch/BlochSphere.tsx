"use client";

import { Canvas } from "@react-three/fiber";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import {
  BLOCH_RESET_CAMERA_POSITION,
  BLOCH_CAMERA_UP,
  type CameraAngles,
} from "@/components/bloch/BlochCameraSetup";
import BlochSphereScene from "@/components/bloch/BlochSphereScene";
import BlochStateFormula from "@/components/bloch/BlochStateFormula";
import {
  blochVector,
  formatPiMultiple,
  formatRadians,
  updateTrailPoint,
  type BlochPoint,
} from "@/lib/bloch";

const RESET_THETA = 0;
const RESET_PHI = 0;

export default function BlochSphere() {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const resetAnglesRef = useRef<CameraAngles | null>(null);
  const [theta, setTheta] = useState(Math.PI / 4);
  const [phi, setPhi] = useState(Math.PI / 3);
  const [trail, setTrail] = useState<BlochPoint[]>(() => [
    blochVector(Math.PI / 4, Math.PI / 3),
  ]);

  const [x, y, z] = useMemo(() => blochVector(theta, phi), [theta, phi]);

  useEffect(() => {
    const point = blochVector(theta, phi);
    setTrail((current) => updateTrailPoint(current, point));
  }, [theta, phi]);

  const handleInitialAngles = useCallback((angles: CameraAngles) => {
    resetAnglesRef.current = angles;
  }, []);

  const handleResetView = () => {
    const controls = controlsRef.current;
    const resetAngles = resetAnglesRef.current;

    if (controls && resetAngles) {
      controls.setAzimuthalAngle(resetAngles.azimuth);
      controls.setPolarAngle(resetAngles.polar);
      controls.update();
    }

    setTheta(RESET_THETA);
    setPhi(RESET_PHI);
    setTrail([]);
  };

  return (
    <div className="bloch-sphere">
      <div className="bloch-sphere__canvas-wrap">
        <Canvas
          camera={{
            position: BLOCH_RESET_CAMERA_POSITION,
            fov: 42,
            up: BLOCH_CAMERA_UP,
          }}
        >
          <color attach="background" args={["#f5f4ef"]} />
          <BlochSphereScene
            theta={theta}
            phi={phi}
            trail={trail}
            controlsRef={controlsRef}
            onInitialAngles={handleInitialAngles}
          />
        </Canvas>
      </div>

      <div className="bloch-sphere__controls">
        <label className="bloch-sphere__control">
          <span>θ (polar)</span>
          <input
            type="range"
            min={0}
            max={Math.PI}
            step={0.01}
            value={theta}
            onChange={(event) => setTheta(Number(event.target.value))}
          />
          <span>{formatPiMultiple(theta)}</span>
        </label>

        <label className="bloch-sphere__control">
          <span>φ (azimuth)</span>
          <input
            type="range"
            min={0}
            max={Math.PI * 2}
            step={0.01}
            value={phi}
            onChange={(event) => setPhi(Number(event.target.value))}
          />
          <span>{formatPiMultiple(phi)}</span>
        </label>

        <button type="button" className="bloch-sphere__reset" onClick={handleResetView}>
          Reset view
        </button>
      </div>

      <dl className="bloch-sphere__readout">
        <div>
          <dt>Bloch vector</dt>
          <dd>
            ({formatRadians(x)}, {formatRadians(y)}, {formatRadians(z)})
          </dd>
        </div>
        <div className="bloch-sphere__readout-state">
          <dt>State</dt>
          <dd>
            <BlochStateFormula />
          </dd>
        </div>
        <div>
          <dt>Labels</dt>
          <dd>|0⟩, |1⟩ on z · |+⟩, |-⟩ on x · |+i⟩, |i⟩ on y</dd>
        </div>
        <div>
          <dt>Drag</dt>
          <dd>Rotate with the mouse. Reset puts |0⟩ at the top, points the vector to |0⟩, and clears the trail — zoom stays as-is.</dd>
        </div>
      </dl>
    </div>
  );
}
