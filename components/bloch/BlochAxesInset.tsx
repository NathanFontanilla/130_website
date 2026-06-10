"use client";

import { GizmoHelper } from "@react-three/drei";
import BlochAxesGizmo from "@/components/bloch/BlochAxesGizmo";

export default function BlochAxesInset() {
  return (
    <GizmoHelper alignment="bottom-right" margin={[52, 52]}>
      <BlochAxesGizmo />
    </GizmoHelper>
  );
}
