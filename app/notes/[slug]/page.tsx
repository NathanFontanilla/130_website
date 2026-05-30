import Link from "next/link";
import { notFound } from "next/navigation";
import NoteContent from "@/components/NoteContent";
import {
  formatNoteDate,
  getAllNotes,
  getNoteBySlug,
  markdownToHtml,
} from "@/lib/notes";

type NotePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllNotes().map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({ params }: NotePageProps) {
  const { slug } = await params;
  const note = getNoteBySlug(slug);

  if (!note) {
    return { title: "Note not found" };
  }

  return {
    title: `${note.title} — Physics 130 Notes`,
    description: note.summary,
  };
}

export default async function NotePage({ params }: NotePageProps) {
  const { slug } = await params;
  const note = getNoteBySlug(slug);

  if (!note) {
    notFound();
  }

  const html = await markdownToHtml(note.content);
  const linkEntries = note.links ? Object.entries(note.links) : [];

  return (
    <article>
      <h1 className="font-serif mb-8 text-[36px] leading-tight">{note.title}</h1>

      <div className="metadata-grid">
        <span className="metadata-label">Published</span>
        <span>{formatNoteDate(note.date)}</span>

        {linkEntries.map(([key, value]) =>
          value ? (
            <div key={key} className="contents">
              <span className="metadata-label">
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </span>
              <span>
                {value.startsWith("http") || value.startsWith("/") ? (
                  <Link href={value} className="underline">
                    {value}
                  </Link>
                ) : (
                  value
                )}
              </span>
            </div>
          ) : null,
        )}
      </div>

      <NoteContent html={html} />
    </article>
  );
}
