import Link from "next/link";
import BlochSpherePreview from "@/components/bloch/BlochSpherePreview";

export const metadata = {
  title: "Bloch sphere — Physics 130 Notes",
  description: "Interactive 3D Bloch sphere for exploring qubit states.",
};

export default function BlochSpherePage() {
  return (
    <>
      <p className="mb-6 max-w-[640px]">
        Drag to rotate the sphere. Use the θ and φ sliders to move the state
        vector. The orange path traces your adjustments; reset restores |0⟩ at
        the top.
      </p>

      <BlochSpherePreview />

      <p className="mt-8">
        <Link href="/extra" className="underline">
          Back to Extra
        </Link>
      </p>
    </>
  );
}
