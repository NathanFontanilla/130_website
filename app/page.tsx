import NoteTimeline from "@/components/NoteTimeline";
import { getAllNotes } from "@/lib/notes";

export default function HomePage() {
  const notes = getAllNotes();

  return (
    <>
      <p className="mb-12 max-w-[600px]">
        Notes from Physics 130. This site collects lecture summaries, problem
        sets, and reference material for the course.
      </p>
      <NoteTimeline notes={notes} />
    </>
  );
}
