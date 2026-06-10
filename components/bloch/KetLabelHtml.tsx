"use client";

import { Html } from "@react-three/drei";
import type { BlochPoint } from "@/lib/bloch";

type KetLabelHtmlProps = {
  position: BlochPoint;
  ket: string;
  /** Which way the ket body extends from the anchored bar. */
  extend?: "outward-positive" | "outward-negative";
};

export default function KetLabelHtml({
  position,
  ket,
  extend = "outward-positive",
}: KetLabelHtmlProps) {
  return (
    <Html position={position} occlude={false} zIndexRange={[100, 0]}>
      <span
        className={`bloch-sphere__ket-label bloch-sphere__ket-label--${extend}`}
      >
        <span className="bloch-sphere__ket-bar">|</span>
        <span className="bloch-sphere__ket-symbol">{ket}</span>
        <span className="bloch-sphere__ket-bracket">⟩</span>
      </span>
    </Html>
  );
}
