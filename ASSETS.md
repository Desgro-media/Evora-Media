# Evora Events & Media: content and assets

Run locally with `npm install`, then `npm run dev`. Production: `npm run build && npm start`.
All text is in `data/site.ts`. Web versions of the photos and films are in `public/media`.
The original WhatsApp photos, videos and `logo.jpg` in the project root are unchanged and not served by the site.

## Still needed

| Item | Size or format | Why |
|---|---|---|
| Logo | SVG, or PNG at least 1000 px wide, transparent | `logo.jpg` is 150 x 150. The site uses the mark cut from a film end card (562 x 322). |
| Live domain | Text | For social sharing tags: `brand.url` in `data/site.ts` |
| Social profile links | URLs | Add to `footer.socials`; the list is hidden while empty |
| Privacy policy and terms | Text | `app/legal/[slug]/page.tsx` still has placeholders |
| Client quotes (optional) | Quote, name, role, one true figure | The film section can switch to testimonials, see the note in `data/site.ts` |
| Background sound (optional) | Seamless loop, 20 to 60 s, AAC | `ambient.m4a` is a generated track |

## Would look sharper

| File | Best size | Now |
|---|---|---|
| `showreel.mp4` | 1920 x 1080, 8 to 15 s, no logo or captions | Cut from the supplied films |
| `showreel-mobile.mp4` | 1080 x 1920 | Same, cropped |
| `gitex-1.jpg` and the GITEX film | 1920 x 1080 | 824 x 463 and 1008 x 576 |
| Project photos | 1800 x 2400, original files rather than WhatsApp copies | 900 to 1500 px wide |

If you replace a showreel, export its first frame as the matching `-poster.jpg`.
