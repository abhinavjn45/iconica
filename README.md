# ICONICA 2027

Website of the Second International Conference on Next-Gen Intelligent Computing and Applications,
25–26 November 2027, CHRIST (Deemed to be University), Bengaluru.

Built with Next.js (App Router) as a static export: `next build` writes plain HTML, CSS and JS to `out/`,
which can be hosted on any static server.

## Commands

    npm install
    npm run content  # save the latest content from the Google Sheet
    npm run images   # upload new images to Cloudinary
    npm run dev      # local development at http://localhost:3000 (saves the content first)
    npm run build    # static site in ./out (saves the content first)
    npm start        # preview ./out
    npm run deploy   # save the content, then deploy to Fly

## Editing content

Dates, fees, contacts, the updates bar, tracks, committee, partners, speakers and gallery photos live in
the ICONICA Google Sheet, not in the code. Edit the sheet (only the light yellow cells; keep tab names and
column headings as they are) and the site follows:

- **Open pages update live**, as on the SAINTS site: the browser reads the sheet on load, every minute while
  the page is visible and when the visitor returns to it, and redraws only what changed. If Google cannot
  be reached, the last copy stays on screen. See `src/components/LiveContent.tsx`.
- **The built pages** (first view, search engines, share previews) catch up at the next deploy:
  `npm run deploy` saves the sheet into `src/content/sheet/` and deploys. Commit those files afterwards.

`npm run content` reads the sheet named by `CONTENT_SHEET` in `.env.local`. The sheet must be shared as
"Anyone with the link can view" (never "can edit"): its id is public, in `src/content/sheet/source.json`
and in the site's scripts, because browsers read it directly.

    # .env.local
    CONTENT_SHEET=https://docs.google.com/spreadsheets/d/<sheet id>/edit
    CLOUDINARY_URL=cloudinary://<api key>:<api secret>@<cloud name>

## Images

Images are served by Cloudinary, sized and converted for each screen. `npm run images` uploads every file in
`public/images` (and the venue photographs kept on other websites) to `iconica/<path>` and records them in
`src/content/cloudinary.json`; anything not listed there is served from this site instead. Run it after
adding or replacing an image (`npm run images -- committee/jane.jpg` uploads just the files named, e.g. a replaced photo; `npm run images -- --all` uploads everything again), then commit the list.
A photo cell in the sheet may hold a file name from `public/images/<folder>`, a Cloudinary public id or a
full link. Gallery photos are uploaded to Cloudinary directly and named in the Gallery tab.

## Where things are

- `src/content/sheet/`: content saved from the Google Sheet (do not edit by hand).
- `src/content/site.ts`: turns the sheet into what pages use, plus navigation.
- `src/content/committee.ts`, `src/content/gallery.ts`: committee and gallery, from the sheet.
- `src/app/<route>/page.tsx`: one file per page.
- `src/components/`: header, footer, page frame and portrait.
- `src/app/globals.css`: all styling. Colours and fonts follow christuniversity.in.
- `public/images/`: logos.
