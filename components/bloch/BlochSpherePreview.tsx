"use client";

import dynamic from "next/dynamic";

const BlochSphere = dynamic(() => import("@/components/bloch/BlochSphere"), {
  ssr: false,
  loading: () => <p className="bloch-sphere__loading">Loading 3D preview…</p>,
});

export default function BlochSpherePreview() {
  return <BlochSphere />;
}
