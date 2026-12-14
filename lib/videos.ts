import { read } from "./firestore";
import { youtubeId } from "./youtube";

export { isoDuration } from "./youtube";

// Videos are added at /admin (the YouTube link, a title and the upload date) and kept in Firestore.
// Like lib/news.ts, a failed read stops the build.

export type Video = {
  /** any YouTube link to the video (watch, youtu.be, shorts…) */
  youtube: string;
  title: string;
  /** upload date, 2016-08-20; newest first, and videos with the same date stay in the order they were added */
  date: string;
  /** "1:17", as YouTube shows it */
  duration?: string;
  description?: string;
  /** filmed upright on a phone: the gallery shows it full-height instead of between black bars */
  portrait?: boolean;
  /** the page about what the video shows */
  related?: { label: string; href: string };
};

export async function getVideos(): Promise<(Video & { id: string })[]> {
  return (await read<Video>("videos"))
    .flatMap((v) => {
      const id = youtubeId(v.youtube);
      if (!id) console.warn(`Videos: "${v.title}" is skipped, "${v.youtube}" isn't a YouTube video link`);
      return id ? [{ ...v, id }] : [];
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

