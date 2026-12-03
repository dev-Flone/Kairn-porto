# KAIRN Portfolio

A responsive developer portfolio built with React, Vite, React Router, React Hook Form, Zod, Web3Forms, Lucide icons, and custom CSS. It keeps the charcoal/off-white/orange visual identity and uses sample content where personal details are not yet available.

## Run locally

1. Install Node.js LTS.
2. Extract this folder and open it in a terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Pages

- `/` — Home with page previews, selected work, skills preview, and contact CTA.
- `/about` — Introduction, development principles, and skills.
- `/projects` — Project overview cards.
- `/projects/:id` — Project case studies with overview, challenge, approach, features, technical highlights, and takeaways.
- `/resume` — Experience, education, skills, and browser print-to-PDF.
- `/contact` — Contact details and a validated form using React Hook Form + Zod; messages are submitted through Web3Forms.

## Improvements in this revision

- Added accessible skip navigation, primary-navigation labels, mobile-menu state attributes, and visible keyboard focus styles.
- Added a custom favicon, Open Graph metadata, and route-specific document titles.
- Added a not-found page and automatic scroll-to-top on route changes.
- Expanded project case studies, especially the Weekly 7 E-Wallet technical details.
- Added reduced-motion support and responsive refinements for project details.
- Integrated React Hook Form for form state and submission, Zod for client-side validation, and Web3Forms for email delivery without a custom backend.
- Added inline field errors, sending state, success/error feedback, and network/API error handling.

## Configure the contact form

1. Create a Web3Forms account and add your recipient email address.
2. Copy the frontend access key provided by Web3Forms.
3. Create a `.env` file in the project root (next to `package.json`) using `.env.example` as a template.
4. Set `VITE_WEB3FORMS_ACCESS_KEY` to your Web3Forms access key, then restart the Vite dev server.

The `VITE_` value is included in the browser bundle. Use only the public frontend access key provided for Web3Forms; never put a private API or secret key in a Vite environment variable.

## Before publishing

- Replace sample experience, education, location, email, and social profile links with verified details.
- Review the E-Wallet case study and remove or adjust any technical detail that does not match the final repository.
- Replace CSS interface illustrations with genuine project screenshots when available.
- Replace the demo contact email `hello@kairn.dev` and social profile URLs in `src/App.jsx` before publishing. Configure Web3Forms with the intended recipient email.
- Add a real CV PDF and update the resume action if you want a direct download.
- Add real GitHub and LinkedIn profile URLs in `src/App.jsx`.

## Design tokens

- Charcoal: `#10100F`
- Off-white: `#F1F0EB`
- Orange: `#FF642F`
- Typeface: Plus Jakarta Sans; DM Mono for small labels


## Project structure

```text
src/
├── components/
│   ├── layout/       # Site header, footer, and shared page layout
│   ├── projects/     # Reusable project preview and project card
│   └── ui/           # Small shared presentation components
├── config/           # Navigation and app configuration
├── data/             # Portfolio content (projects, skills, experience)
├── features/
│   └── contact/      # Contact feature grouped by components, hooks, schema, service
├── pages/            # Route-level pages
├── App.jsx           # Route composition and page title behavior
└── main.jsx          # React application entry point
```

### Architecture notes

- Route-level pages compose smaller reusable components; shared components receive explicit props.
- Portfolio copy and project metadata live in `src/data/portfolio.js`, separate from rendering.
- Contact form validation is defined in `schemas/contactSchema.js` with Zod.
- `hooks/useContactForm.js` owns React Hook Form state and submission feedback.
- `services/web3forms.js` owns the external Web3Forms request, keeping networking out of presentation components.
- `VITE_WEB3FORMS_ACCESS_KEY` is a frontend public key. Do not put private credentials in Vite environment variables.

### Contact form setup

Copy `.env.example` to `.env` and set `VITE_WEB3FORMS_ACCESS_KEY` to your Web3Forms access key, then restart the Vite dev server.
