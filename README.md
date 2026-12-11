# ICONICA 2027

Website of the Second International Conference on Next-Gen Intelligent Computing and Applications,
25–26 November 2027, CHRIST (Deemed to be University), Bengaluru.

Built with Next.js (App Router) as a static export: `next build` writes plain HTML, CSS and JS to `out/`,
which can be hosted on any static server.

## Commands

    npm install
    npm run content  # save the latest content from the Google Sheet
    npm run dev      # local development at http://localhost:3000 (saves the content first)
    npm run build    # static site in ./out (saves the content first)
    npm start        # preview ./out
    npm run deploy   # save the content, then deploy to Fly

## Editing content

Dates, fees, contacts, the updates bar, tracks, committee, partners, speakers and gallery photos live in
the ICONICA Google Sheet, not in the code. To change something on the site:

1. Edit the sheet (only the light yellow cells; keep tab names and column headings as they are).
2. Run `npm run deploy`.

`npm run content` reads the sheet named by `CONTENT_SHEET` in `.env.local` (the sheet's link, kept out of
this public repository) and saves each tab as JSON in `src/content/sheet/`. Commit those files: the Fly
build uses them as they are. If `CONTENT_SHEET` is missing or the sheet cannot be reached, the saved JSON
is used unchanged. The sheet must be shared as "Anyone with the link can view".

    # .env.local
    CONTENT_SHEET=https://docs.google.com/spreadsheets/d/<sheet id>/edit

Photos are served by Cloudinary: put the cloud name in Settings and one row per photo in the Gallery tab.

## Where things are

- `src/content/sheet/`: content saved from the Google Sheet (do not edit by hand).
- `src/content/site.ts`: turns the sheet into what pages use, plus navigation.
- `src/content/committee.ts`, `src/content/gallery.ts`: committee and gallery, from the sheet.
- `src/app/<route>/page.tsx`: one file per page.
- `src/components/`: header, footer, page frame and portrait.
- `src/app/globals.css`: all styling. Colours and fonts follow christuniversity.in.
- `public/images/`: logos.
