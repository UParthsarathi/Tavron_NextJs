/** The live site; canonical links, the sitemap, the news feed and structured data are built from it. */
export const SITE = "https://tavron.net/";

/** The review copy on Vercel (TAVRON_REVIEW=1 is set there only): it builds with the {{…}} fields still in, shown as yellow
 *  marks, and asks search engines not to index it. Leave it unset for the launch build, which stops while any field is left. */
export const REVIEW = process.env.TAVRON_REVIEW === "1";
