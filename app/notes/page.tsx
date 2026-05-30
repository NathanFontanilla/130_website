import NoteTimeline from "@/components/NoteTimeline";
import { getAllNotes } from "@/lib/notes";

export const metadata = {
  title: "Notes — Physics 130 Notes",
};

export default function NotesPage() {
  const notes = getAllNotes();

  return (
    <>
      <h1 className="font-serif mb-8 text-[30px]">Notes</h1>
      <NoteTimeline notes={notes} />
    </>
  );
}
