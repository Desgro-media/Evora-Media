/** Set NEXT_PUBLIC_SITE_URL to the live domain so social previews and search data use it. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
