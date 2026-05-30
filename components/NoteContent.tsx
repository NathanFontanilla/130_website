type NoteContentProps = {
  html: string;
};

export default function NoteContent({ html }: NoteContentProps) {
  return (
    <article
      className="note-prose max-w-none"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
