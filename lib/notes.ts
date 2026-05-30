import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const notesDirectory = path.join(process.cwd(), "content/notes");

export type NoteLinks = {
  slides?: string;
  textbook?: string;
  [key: string]: string | undefined;
};

export type Note = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  featured?: boolean;
  links?: NoteLinks;
  content: string;
};

export type NoteMeta = Omit<Note, "content">;

function getNoteSlugs(): string[] {
  if (!fs.existsSync(notesDirectory)) {
    return [];
  }

  return fs
    .readdirSync(notesDirectory)
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.replace(/\.md$/, ""));
}

function parseNoteFile(slug: string): Note {
  const fullPath = path.join(notesDirectory, `${slug}.md`);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  return {
    slug,
    title: data.title ?? slug,
    date: data.date ?? "",
    summary: data.summary ?? "",
    featured: data.featured ?? false,
    links: data.links,
    content,
  };
}

function parseLocalDate(date: string): Date {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function getAllNotes(): NoteMeta[] {
  return getNoteSlugs()
    .map((slug) => {
      const note = parseNoteFile(slug);
      const { content: _, ...meta } = note;
      return meta;
    })
    .sort(
      (a, b) => parseLocalDate(b.date).getTime() - parseLocalDate(a.date).getTime(),
    );
}

export function getNoteBySlug(slug: string): Note | null {
  try {
    return parseNoteFile(slug);
  } catch {
    return null;
  }
}

export async function markdownToHtml(markdown: string): Promise<string> {
  const processed = await remark().use(html).process(markdown);
  return processed.toString();
}

export function formatNoteDate(date: string): string {
  if (!date) return "";
  return parseLocalDate(date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
