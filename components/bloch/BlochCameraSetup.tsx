"use client";

import { useThree } from "@react-three/fiber";
import { useLayoutEffect, type RefObject } from "react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { BlochPoint } from "@/lib/bloch";

export const BLOCH_CAMERA_UP: BlochPoint = [0, 0, 1];
export const BLOCH_RESET_CAMERA_POSITION: BlochPoint = [0, -2.5, 0];

export type CameraAngles = {
  azimuth: number;
  polar: number;
};

type BlochCameraSetupProps = {
  controlsRef: RefObject<OrbitControlsImpl | null>;
  onInitialAngles: (angles: CameraAngles) => void;
};

export default function BlochCameraSetup({
  controlsRef,
  onInitialAngles,
}: BlochCameraSetupProps) {
  const { camera } = useThree();

  useLayoutEffect(() => {
    camera.up.set(...BLOCH_CAMERA_UP);
    camera.position.set(...BLOCH_RESET_CAMERA_POSITION);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();

    const controls = controlsRef.current;
    if (!controls) {
      return;
    }

    controls.update();
    onInitialAngles({
      azimuth: controls.getAzimuthalAngle(),
      polar: controls.getPolarAngle(),
    });
  }, [camera, controlsRef, onInitialAngles]);

  return null;
}
