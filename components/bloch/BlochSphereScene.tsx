"use client";

import { Html, Line, OrbitControls } from "@react-three/drei";
import { useMemo, type RefObject } from "react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import BlochAxesInset from "@/components/bloch/BlochAxesInset";
import BlochCameraSetup, { type CameraAngles } from "@/components/bloch/BlochCameraSetup";
import KetLabelHtml from "@/components/bloch/KetLabelHtml";
import { BLOCH_ACCENT, blochVector, type BlochPoint } from "@/lib/bloch";

type BlochSphereSceneProps = {
  theta: number;
  phi: number;
  trail: BlochPoint[];
  controlsRef: RefObject<OrbitControlsImpl | null>;
  onInitialAngles: (angles: CameraAngles) => void;
};

const KET_LABEL_RADIUS = 1.15;

const KET_LABELS: { direction: BlochPoint; ket: string }[] = [
  { direction: [0, 0, 1], ket: "0" },
  { direction: [0, 0, -1], ket: "1" },
  { direction: [1, 0, 0], ket: "+" },
  { direction: [-1, 0, 0], ket: "-" },
  { direction: [0, 1, 0], ket: "+i" },
  { direction: [0, -1, 0], ket: "i" },
];

function circlePoints(
  getPoint: (t: number) => BlochPoint,
  segments = 128,
): BlochPoint[] {
  return Array.from({ length: segments + 1 }, (_, i) =>
    getPoint((i / segments) * Math.PI * 2),
  );
}

function KetLabel({ direction, ket }: { direction: BlochPoint; ket: string }) {
  const position = useMemo(
    () => direction.map((value) => value * KET_LABEL_RADIUS) as BlochPoint,
    [direction],
  );

  const extend = direction.some((value) => value < 0)
    ? "outward-negative"
    : "outward-positive";

  return <KetLabelHtml position={position} ket={ket} extend={extend} />;
}

function AxisLine({ axis, color }: { axis: "x" | "y" | "z"; color: string }) {
  const points: [BlochPoint, BlochPoint] =
    axis === "x"
      ? [
          [-1.15, 0, 0],
          [1.15, 0, 0],
        ]
      : axis === "y"
        ? [
            [0, -1.15, 0],
            [0, 1.15, 0],
          ]
        : [
            [0, 0, -1.15],
            [0, 0, 1.15],
          ];

  return <Line points={points} color={color} lineWidth={1} />;
}

function GreatCircle({
  plane,
  color,
}: {
  plane: "xy" | "xz" | "yz";
  color: string;
}) {
  const points =
    plane === "xy"
      ? circlePoints((t) => [Math.cos(t), Math.sin(t), 0])
      : plane === "xz"
        ? circlePoints((t) => [Math.cos(t), 0, Math.sin(t)])
        : circlePoints((t) => [0, Math.cos(t), Math.sin(t)]);

  return (
    <Line points={points} color={color} lineWidth={1} transparent opacity={0.45} />
  );
}

export default function BlochSphereScene({
  theta,
  phi,
  trail,
  controlsRef,
  onInitialAngles,
}: BlochSphereSceneProps) {
  const stateTip = blochVector(theta, phi);

  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight position={[3, 4, 2]} intensity={0.55} />

      <mesh>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial color="#000000" wireframe transparent opacity={0.18} />
      </mesh>

      <GreatCircle plane="xy" color="#000000" />
      <GreatCircle plane="xz" color="#000000" />
      <GreatCircle plane="yz" color="#000000" />

      <AxisLine axis="x" color="#666666" />
      <AxisLine axis="y" color="#666666" />
      <AxisLine axis="z" color="#666666" />

      {KET_LABELS.map(({ direction, ket }) => (
        <KetLabel key={direction.join(",")} direction={direction} ket={ket} />
      ))}

      {trail.length > 1 && (
        <Line points={trail} color={BLOCH_ACCENT} lineWidth={2.5} />
      )}

      <Line
        points={[
          [0, 0, 0],
          stateTip,
        ]}
        color="#000000"
        lineWidth={2}
      />

      <mesh position={stateTip}>
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshStandardMaterial color="#000000" />
      </mesh>

      <OrbitControls
        ref={controlsRef}
        makeDefault
        enablePan={false}
        minDistance={1.6}
        maxDistance={4.5}
      />

      <BlochCameraSetup controlsRef={controlsRef} onInitialAngles={onInitialAngles} />

      <BlochAxesInset />
    </>
  );
}
