export const metadata = {
  title: "About — Physics 130 Notes",
};

export default function AboutPage() {
  return (
    <article className="max-w-[600px]">
      <h1 className="font-serif mb-8 text-[30px]">About</h1>
      <p className="mb-4">
        This site hosts notes for Physics 130. Each entry corresponds to a
        lecture, problem set, or reference topic from the course.
      </p>
      <p className="mb-4">
        Notes are written in Markdown and stored in{" "}
        <code className="bg-black/5 px-1">content/notes/</code>. Add a new{" "}
        <code className="bg-black/5 px-1">.md</code> file with frontmatter to
        publish a new entry.
      </p>
      <p>
        Spring 2026 — placeholder semester. Update this page with course details
        when ready.
      </p>
    </article>
  );
}
