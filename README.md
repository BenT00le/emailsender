# TanStack + shadcn Email Demo

This is a minimal demo showing:
- Frontend: Vite + React + Tailwind
- UI: small shadcn-style components under `src/components/ui`
- TanStack: `@tanstack/react-query` used for the send-email mutation
- Backend: Express server (`server/index.js`) that calls Resend using `@react-email/render` to render a simple React email template

Setup

1. Copy `.env.example` to `.env` and set `RESEND_API_KEY` and optionally `EMAIL_FROM`.

2. Install:

   npm install

3. Run dev (this starts Vite and the Express server concurrently):

   npm run dev

4. Open http://localhost:5173 (Vite default) and use the form to send an email.

Notes

- The backend expects `RESEND_API_KEY` set in the environment. Do not commit this key.
- The UI components are intentionally small and follow shadcn styling patterns so you can swap them with official shadcn components later.

Shadcn UI setup

If you'd like to use the official shadcn/ui components (recommended for a full component set), follow these steps. The `shadcn-ui` CLI will scaffold a set of components into your project and wire up optional dependencies.

1. Run the initializer (this will add components under `src/components/ui`):

```
npx shadcn-ui@latest init
```

2. During init you may be prompted to install peer dependencies. If you prefer to install them manually, run:

```
npm install class-variance-authority tailwind-merge lucide-react tailwindcss-animate @radix-ui/react-primitive
```

3. After the CLI completes, it will place production-ready components in `src/components/ui`. You can keep the local simple components included in this repo, or replace them with the official ones created by the CLI.

4. Rebuild/run dev:

```
npm install
npm run dev
```

Resources

- Official docs and component library: https://ui.shadcn.com

Notes about this repo

- I added small shadcn-style `Input` and `Button` replacements under `src/components/ui` and a `cn` helper at `src/lib/utils.js` so the UI already follows shadcn naming/props. Running the `npx shadcn-ui@latest init` command will overwrite or add the full component set if you want the official components.
