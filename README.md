# Wafa Abbas Portfolio · V12

## Open the included build

1. Extract the entire ZIP. Open the folder containing package.json in VS Code.
2. Use Node.js 22 or 24 and run `npm start` in Terminal → New Terminal.
3. Visit http://127.0.0.1:5173/ and stop the server with Ctrl+C when done.

This command serves dist locally without installing dependencies. Opening index.html directly will not load the app.

## Edit the source

Run `npm ci` once with internet access, then `npm run dev`. Open the URL printed by Vite. After editing, run `npm run lint` and `npm run build`. Use `npm run preview` or restart `npm start` to check the updated build.

- src/projects.json contains the ten projects and their live URLs. Keep the order and matching image pairs when changing entries. Review the stack labels and case descriptions against your actual implementations before publishing.
- public contains the original CV, portrait, illustrated project mockups, AI-created About image and social preview. Replace illustrations with your own product screenshots when ready.
- src/main.tsx contains the profile, contact details and navigation. The form opens a Gmail draft. The visitor reviews and sends it in Gmail. There is no mail server or stored message history.
- src/v12.css and src/motion.ts contain the new styling and motion controls. Earlier styles remain part of the design.

## Publish when ready

Use the project root on Vercel with build command `npm run build` and output directory `dist`. Use a root domain without a subdirectory. Confirm you want the CV and its contact details to be public.

For a custom domain, set SITE_URL to your final HTTPS homepage in the hosting environment and rebuild. Locally, copy .env.example to .env.production and set SITE_URL there before building. If SITE_URL is empty the build uses VERCEL_PROJECT_PRODUCTION_URL when supplied by Vercel.

The included offline build has no preset domain. With a production URL the build adds a canonical link, absolute sharing URLs and sitemap.xml. Verify the live site in Google Search Console, submit sitemap.xml and request indexing for the homepage. Search placement and timing are controlled by Google.
