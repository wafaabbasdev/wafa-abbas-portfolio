# V12 verification

- ESLint, TypeScript and Vite production builds passed. An HTTPS test origin produced the expected canonical URL and sitemap. The distributed build was rebuilt without that origin.
- Headless Chromium at 1440×900, 768×1024, 390×844, 320×568 and 844×390 passed checks for page width, hero controls, ten project panels, a project dialog, door navigation, contact fields and footer. All seven stages and returns were checked at 1440 and 390 pixels wide.
- At 1280×720 and 375×812 in reduced motion, all ten dialogs matched their project names and configured URLs. The discussion buttons on projects 02 and 10 populated the contact subject and message. Other dialogs closed with Escape.
- With JavaScript disabled, the initial HTML contained the heading and ten projects and the loader was hidden.
- Live landing pages were inspected separately. Account flows, payments, external APIs and email delivery were outside the checks. The project images are illustrative.
- No physical phone, Safari, Firefox or search ranking test was performed.
