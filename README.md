# John Philip Voi G. Dalangin — portfolio

A React 18 + Vite portfolio with Tailwind CSS v3, Framer Motion, react-icons, and EmailJS.

## Architecture

- `index.html` → `src/main.jsx` → `App.jsx`: portfolio entry point, theme provider, sections, and modal state.
- `src/components/`: presentation and interactions. Both modals use `src/hooks/useModal.js` for focus management and scroll locking.
- `src/data/data.js`: shared identity, skills, projects, and résumé content.
- `src/hooks/useTheme.js`: saved/system theme selection, cross-tab sync, circular reveal, and CSS fade fallback.
- `resume.html` → `src/resume.jsx`: standalone print-ready résumé; `ResumeContent.jsx` is shared with the modal.
- `public/demo.*`: four standalone browser-only project demos.
- `scripts/generate-resume.mjs`: generates the downloadable PDF. `scripts/smoke.mjs` checks the production build.
- `dist/` is generated deployment output; `node_modules/` is installed dependencies. Both are ignored by Git.

## 1. Run the included project

Install Node.js **22 LTS or newer**, then open a terminal in this folder:

```powershell
npm install
Copy-Item .env.example .env
npm run dev
```

On macOS/Linux, use `cp .env.example .env` instead. Open the URL printed by Vite (normally `http://localhost:5173`). The site and four interactive local demos work immediately. Sending email requires your own EmailJS credentials; without them, the form shows an explanatory message rather than pretending to send.

```sh
npm run build
npm run preview
```

The production build is generated in `dist/`. Preview is normally `http://localhost:4173`. Do not open `index.html` directly using `file://`.

### Downloadable ATS-friendly résumé

The hero and footer **View résumé** buttons open an in-page preview modal. The modal has **Back** and **Close** controls plus a **Download PDF** button, and it closes with Escape or a backdrop click. The standalone `/resume.html` page remains available with its **Download résumé PDF** and **Print / Save PDF** controls. The direct file is `public/resume.pdf`.

The résumé uses one column, standard section headings, selectable text, a standard font, and no photos, icons, tables, or graphical skill bars. Its PDF text extraction has been checked. It includes John Philip's supplied identity, email, phone number, frontend/IT support focus, and education. Concept projects and sample skill lists should be reviewed against your actual experience before applying. Add your school name when ready; no employment, graduation date, or certifications have been assumed.

Edit `personal` and `resume` in `src/data/data.js`. Add your actual experience and education to the documented arrays; empty sections are automatically omitted. Then regenerate the PDF:

```sh
npx playwright install chromium
npm run resume
npm run build
```

Chromium is needed only to regenerate the PDF, not to run or deploy the portfolio. The generated PDF is already included. Regenerate it after each content change, then commit `public/resume.pdf`. Update `personal.resumeFilename` to your own name. The browser résumé updates directly from your data; the downloadable PDF is a generated snapshot.

### Equivalent clean-start scaffolding commands

These are for creating a **separate new project**, not for running inside the included project:

```sh
npm create vite@latest my-portfolio -- --template react
cd my-portfolio
npm install react@18 react-dom@18
npm install framer-motion@11 react-icons@5 @emailjs/browser@4
npm install -D vite@6 @vitejs/plugin-react@4 tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p
```

Replace the generated files with the supplied source. The included `package.json` pins the requested React and Tailwind major versions. Commit `package-lock.json`; use `npm ci` for repeatable installs.

## 2. EmailJS setup

1. Create an account at [emailjs.com](https://www.emailjs.com/).
2. In **Email Services**, add and connect your email provider. Copy the **Service ID**.
3. In **Email Templates**, create a template:
   - **To email:** your actual receiving address (a fixed value in the EmailJS dashboard).
   - **From name:** `{{from_name}}`
   - **From email:** your service's verified/default sender.
   - **Reply to:** `{{from_email}}`
   - **Subject:** `Portfolio: {{subject}}`
   - **Body:**

   ```text
   Name: {{from_name}}
   Email: {{from_email}}
   Subject: {{subject}}

   {{message}}
   ```

4. Save it and copy the **Template ID**.
5. Find your **Public Key** under Account → API Keys.
6. Copy `.env.example` to `.env` and fill in:

   ```dotenv
   VITE_EMAILJS_SERVICE_ID=service_your_id
   VITE_EMAILJS_TEMPLATE_ID=template_your_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```

7. Restart `npm run dev`. Submit a message and confirm delivery and reply-to behavior. EmailJS delivery depends on your service configuration and quota.
8. In EmailJS, configure the allowed origins for localhost and your deployed domain if your account offers origin restrictions.

`VITE_` values are embedded in the browser build. Use only the EmailJS **public** key, never an account password or private API key. The form includes a honeypot, a one-minute post-success cooldown, field validation, loading state, real success/failure feedback, and duplicate-submission prevention. The cooldown is a simple client-side measure.

## 3. Files

```text
public/
  images/profile.jpg
  images/{taskflow,minimal,helpdesk,notes}.svg
  demo.html
  demo.css
  demo.js
  resume.pdf
resume.html
scripts/export-source.mjs
scripts/generate-resume.mjs
scripts/smoke.mjs
src/
  components/
    PatchPanel.jsx
    Section.jsx
    SocialIcons.jsx
    Navbar.jsx
    Hero.jsx
    Skills.jsx
    Projects.jsx
    ProjectModal.jsx
    ResumeModal.jsx
    ResumeContent.jsx
    Contact.jsx
    Footer.jsx
    ThemeToggle.jsx
    ScrollToTop.jsx
    Reveal.jsx
  data/data.js
  hooks/useTheme.js
  hooks/useModal.js
  resume.jsx
  resume.css
  App.jsx
  main.jsx
  index.css
.env.example
.gitignore
index.html
package.json
package-lock.json
postcss.config.js
tailwind.config.js
vite.config.js
README.md
```

## 4. Customize

- **Identity and content:** `src/data/data.js` contains your identity, role strings, contact details, social URLs, skills, project images, descriptions, features, demos, repository links, and icon mappings.
- **Social links:** set your real profile URLs in `socialLinks` in `data.js`. The icons in the hero, Contact and footer all use them.
- **Contact details:** the email is `johnphilipvoi@gmail.com` and the phone is `09297566947`. Location is blank and automatically hidden until supplied. Set your receiving address to this email in your EmailJS template as well; changing website content does not change EmailJS dashboard settings.
- **Portrait:** `personal.portrait` uses `public/images/profile.jpg`. Adjust the `object-[center_22%]` class in `Hero.jsx` if a replacement is framed differently. The header has no logo.
- **Colors:** edit `theme.extend.colors` in `tailwind.config.js` and the light/dark tokens at the top of `src/index.css`. Red is reserved for live signals. Each project has a `cable` dash pattern in `data.js` (empty means solid).
- **Patch panel:** the cables in the Skills section are generated from each project’s `technologies`. Names must match an entry in `languages` to be plugged in.
- **Projects:** edit the objects in `projects`. Use four to six entries with unique IDs, a `group` of `web` or `support` for filtering, local image paths, technology names matching `languages`, a feature list, and valid URLs. Optional `badge`, `type`, `environment`, `demoLabel`, `note`, and `resumeLabel` fields let a real deployed project (such as the Vitalis capstone) show its own card badge, modal metadata, and résumé label instead of the concept-project defaults. Set `github` to an empty string to hide the repository button. The project section supports All, Web development, and IT support filters; `projectFilters` controls the labels.
- **Sample demos:** `/demo.html?project=taskflow`, `minimal`, `helpdesk`, and `notes` are intentionally standalone local prototypes with functional task lists, a shopping bag, tickets, and notes. They persist data in localStorage when available. They do not claim to implement a backend, payments, PHP, or a shared database.
- **GitHub buttons:** sample projects link to real technology reference repositories, explicitly labeled **GitHub reference**. Replace each `github` URL with your own repo and change `repositoryLabel` to `GitHub` when you add your work.
- **SEO:** update the title, description, and Open Graph tags in `index.html` for your identity. Add a canonical URL and social preview image once you know your domain.
- **Demo content:** the standalone prototypes' own example content is in `public/demo.js`; portfolio presentation content is centralized in `data.js`.

## 5. Deploy

### Vercel

1. Push the project to GitHub.
2. Import it at [vercel.com](https://vercel.com/) and select **Vite**.
3. Use build command `npm run build` and output directory `dist`.
4. Add the three `VITE_EMAILJS_*` variables in Project Settings → Environment Variables for the relevant environments.
5. Deploy. After changing build-time variables, redeploy.
6. Test email delivery on your production domain and add that origin to EmailJS settings if restricted.

### Netlify

1. Import your Git repository at [netlify.com](https://www.netlify.com/).
2. Set build command `npm run build` and publish directory `dist`.
3. Add the three EmailJS variables in Site configuration → Environment variables.
4. Deploy or trigger a new build after changing variables.

The site uses hash section links and real static demo files, so no SPA rewrite is necessary. Assets use root-relative URLs; deploy to the root of a domain with these instructions.

## 6. Interaction notes

- Theme defaults to the OS preference, supports OS changes until overridden, syncs between tabs, and persists with guarded localStorage access.
- Projects use an animated, filterable grid with all matching cards available for browsing.
- The project and résumé modals are portaled outside the page, trap focus, make the background inert, lock body scroll, restore focus, and close with Escape, backdrop, or their close buttons. The résumé modal also has a **Back** button and a direct PDF download.
- Motion respects the OS reduced-motion preference. The preloader appears once per browser-tab session.
- Section content fades in on scroll using opacity and transform only. The hero, skills, projects, contact, and footer share one reveal component; reduced-motion users get the fade without movement.
- Theme switching uses a 900ms circular reveal from the theme icon center, with a 400ms CSS color fade fallback for unsupported browsers. A fixed circular clip scales over the old snapshot, while an inverse scale keeps the new page at its original size. Only transforms animate, instead of repainting an animated clip path each frame. Ambient motion runs in CSS and pauses during the reveal; the theme icon updates without a spring or enter/exit animation. The navbar uses a near-opaque background rather than a live backdrop blur. This explicitly selected theme effect also runs with reduced motion enabled; other page motion still respects that setting. The saved preference is applied before first paint.
- Artwork and demos are local. Google Fonts is the only remotely loaded visual resource, with a system-font fallback.

## 7. Source-code export

```sh
node scripts/export-source.mjs
```

This optionally generates a Git-ignored `SOURCE_CODE.md` snapshot of authored text files (including `.env.example`). The snapshot is not needed to run or build the app. It excludes real `.env` credentials, generated build output, installed dependencies, the generated lockfile, the binary résumé PDF, and itself as an output document.

## 8. Responsive layout

- Fluid layouts cover phones, portrait/landscape tablets, laptops, and wide monitors.
- The project grid displays one column below 768px and two columns on larger screens.
- Navigation switches to a collapsible menu below 768px; hero and contact columns stack below 1024px.
- Main icon controls have 44px touch targets. Form fields use 16px text on phones and touch devices to avoid iOS focus zoom.

## 9. Regression checks

```sh
npx playwright install chromium
npm run check
```

Builds the project and checks theme persistence/fallback, project filters, modal keyboard behavior, résumé styles/download, mobile navigation, contact validation, and all four local demos. Email delivery requires configured EmailJS credentials and a separate live check.

For theme performance diagnostics, run `node scripts/profile-theme.mjs` after building. It reports frame intervals and main-thread costs in both directions at desktop/mobile sizes with 4× CPU throttling. These are machine-dependent diagnostics, not a guarantee of device FPS.
