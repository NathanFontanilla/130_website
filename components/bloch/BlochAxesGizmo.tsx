"use client";

import KetLabelHtml from "@/components/bloch/KetLabelHtml";

type AxisRotation = [number, number, number];

const AXES: { rotation: AxisRotation; ket: string }[] = [
  { rotation: [0, 0, 0], ket: "+" },
  { rotation: [0, 0, Math.PI / 2], ket: "+i" },
  { rotation: [0, -Math.PI / 2, 0], ket: "0" },
];

function AxisArrow({ rotation, ket }: { rotation: AxisRotation; ket: string }) {
  const shaftLength = 0.76;
  const headLength = 0.2;
  const tip = shaftLength + headLength;

  return (
    <group rotation={rotation}>
      <mesh position={[shaftLength / 2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.028, 0.028, shaftLength, 8]} />
        <meshBasicMaterial color="#000000" toneMapped={false} />
      </mesh>

      <mesh position={[tip - headLength / 2, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.065, headLength, 10]} />
        <meshBasicMaterial color="#000000" toneMapped={false} />
      </mesh>

      <KetLabelHtml position={[tip, 0, 0]} ket={ket} />
    </group>
  );
}

export default function BlochAxesGizmo() {
  return (
    <group scale={44}>
      {AXES.map(({ rotation, ket }) => (
        <AxisArrow key={rotation.join(",")} rotation={rotation} ket={ket} />
      ))}
    </group>
  );
}
