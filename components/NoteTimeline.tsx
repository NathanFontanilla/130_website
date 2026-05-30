import NoteCard from "@/components/NoteCard";
import { type NoteMeta } from "@/lib/notes";

type NoteTimelineProps = {
  notes: NoteMeta[];
};

export default function NoteTimeline({ notes }: NoteTimelineProps) {
  if (notes.length === 0) {
    return (
      <p className="text-black/60">
        No notes yet. Add a markdown file to{" "}
        <code className="bg-black/5 px-1">content/notes/</code> to get started.
      </p>
    );
  }

  return (
    <div className="timeline">
      {notes.map((note) => (
        <div key={note.slug} className="timeline-item">
          <NoteCard note={note} />
        </div>
      ))}
    </div>
  );
}
