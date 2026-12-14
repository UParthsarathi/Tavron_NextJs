import type { NextConfig } from "next";
import { BUCKET } from "./lib/firestore";

// `npm run build` writes the whole site as plain files to out/, which Firebase Hosting serves; its
// headers and the /admin address are set in firebase.json. `npm run dev` is an ordinary Next.js
// server instead, with rewrites that give it the same addresses: the old .html ones, and the news
// photos, which the build copies in from Firebase Storage (scripts/news-photos.mjs).
const nextConfig: NextConfig =
  process.env.NODE_ENV === "development"
    ? {
        async rewrites() {
          return [
            { source: "/index.html", destination: "/" },
            { source: "/:page.html", destination: "/:page" },
            { source: "/news/:slug.html", destination: "/news/:slug" },
            { source: "/news-photos/:name", destination: `https://firebasestorage.googleapis.com/v0/b/${BUCKET}/o/:name?alt=media` },
          ];
        },
      }
    : { output: "export" };

export default nextConfig;
