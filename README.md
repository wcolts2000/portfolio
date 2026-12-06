# Sean Pheneger: Portfolio

This repository holds the source for my personal portfolio site. The site uses React 19, TypeScript, and Vite. Netlify hosts the site and handles the contact form.

## Requirements

- Node.js 22 or later
- pnpm 9 (the `packageManager` field in `package.json` sets the version)

## Commands

| Command        | Result                                                  |
| -------------- | ------------------------------------------------------- |
| `pnpm install` | Installs the dependencies.                              |
| `pnpm dev`     | Starts the development server at http://localhost:5173. |
| `pnpm build`   | Type-checks the code and writes the site to `dist/`.    |
| `pnpm preview` | Serves the `dist/` build locally.                       |
| `pnpm lint`    | Runs oxlint on the source.                              |

## Edit the content

All site text is in `src/content.ts`. The components in `src/components/` only read from that file. To change a job, a project, or a skill, edit `src/content.ts`.

## Contact form

The contact form uses Netlify Forms. Netlify finds the form fields at deploy time from the hidden form in `index.html`. If you add or rename a field in `src/components/Contact.tsx`, make the same change in `index.html`.

The form only works on a Netlify deploy. In local development, a submit shows the error message.

## Deploy

Netlify reads `netlify.toml`. It runs `pnpm build` and publishes the `dist/` folder.
