import Link from "next/link";

export const metadata = {
  title: "Extra — Physics 130 Notes",
  description: "Interactive tools and extras for Physics 130.",
};

const extras = [
  {
    href: "/extra/bloch-sphere",
    title: "Bloch sphere",
    description:
      "Interactive 3D Bloch sphere. Adjust θ and φ to explore pure qubit states on the sphere.",
  },
];

export default function ExtraPage() {
  return (
    <>
      <h1 className="font-serif mb-8 text-[30px]">Extra</h1>
      <p className="mb-10 max-w-[600px]">
        Interactive tools and visualizations that go beyond the lecture notes.
      </p>

      <ul className="grid gap-4">
        {extras.map(({ href, title, description }) => (
          <li key={href}>
            <Link href={href} className="note-card block no-underline">
              <span className="font-bold">{title}</span>
              <p className="mt-2">{description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
