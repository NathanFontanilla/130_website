import Link from "next/link";
import { formatNoteDate, type NoteMeta } from "@/lib/notes";

type NoteCardProps = {
  note: NoteMeta;
};

export default function NoteCard({ note }: NoteCardProps) {
  return (
    <Link
      href={`/notes/${note.slug}`}
      className={`note-card ${note.featured ? "note-card-featured" : ""}`}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="font-bold">{note.title}</span>
        <span className="shrink-0 text-right">{formatNoteDate(note.date)}</span>
      </div>
      {note.summary && <p className="mt-2">{note.summary}</p>}
    </Link>
  );
}
