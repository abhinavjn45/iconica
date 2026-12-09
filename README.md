# ICONICA 2027

Website of the Second International Conference on Next-Gen Intelligent Computing and Applications,
25–26 November 2027, CHRIST (Deemed to be University), Bengaluru.

Built with Next.js (App Router) as a static export: `next build` writes plain HTML, CSS and JS to `out/`,
which can be hosted on any static server.

## Commands

    npm install
    npm run dev      # local development at http://localhost:3000
    npm run build    # static site in ./out
    npm start        # preview ./out

## Where things are

- `src/content/site.ts`: dates, tracks, contacts and navigation. Change a date here and every page follows.
- `src/content/committee.ts`: committee members.
- `src/app/<route>/page.tsx`: one file per page.
- `src/components/`: header, footer, page frame and portrait.
- `src/app/globals.css`: all styling. Colours and fonts follow christuniversity.in.
- `public/images/`: logos.
