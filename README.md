# Farouk Abdulganiyu — QA Engineering Portfolio

A three-page Next.js, TypeScript, Tailwind CSS, Framer Motion, and GSAP ScrollTrigger portfolio built strictly with a **White & Carton Brown** visual system and verified content from Farouk Abdulganiyu's CV.

## Pages (Exactly Three Primary Routes)
1. **`/` — Home:** Animated display hero with overlapping studio portrait, opposing 2×4 scroll-linked bento metrics strip, centered `ABOUT ME` with 4 parallax corner QA nodes, overlapping rounded-top White Expertise sheet (`01`–`05`), overlapping rounded-top Dark-Carton sticky-stacking Projects deck (3-tile bento collages), and Automation Highlights preview.
2. **`/projects` — Projects:** Filterable case-study gallery covering all 6 verified CV engagements (`Synth`, `BLK Labs`, `Fuspay`, `DripJobs`, `Pharmaserv`, `PharmSav`), slide-over 8-part case-study drawer, clearly separated Personal/Open-Source placeholder slots (`github.com/Rukh94`), and interactive tabbed Automation Code Inspector.
3. **`/experience` — Experience:** Full verified career timeline (`Jul 2019 – Present`), QA leadership pillars, 9 categorized technical skill groups (no percentage bars), education & certifications, CV download, social links, and validated contact form (`/api/contact`).

## Local Setup

1. Install **Node.js 20 LTS** (or v22 LTS).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy environment variables:
   ```bash
   cp .env.example .env.local
   ```
   Add `RESEND_API_KEY` to enable live email delivery from `/api/contact` (without it, the form safely validates input and directs visitors to email `abdulganiyufarouk89@gmail.com`).
4. Run locally:
   ```bash
   npm run dev
   ```
5. Verify production build & types:
   ```bash
   npm run typecheck && npm run lint && npm run build
   ```

## Replacing Future Placeholders
- **Real Product Screenshots:** Replace the NDA-safe blueprint tiles in `src/components/ui/BlueprintCardVisual.tsx` and update `blueprintNote` in `src/data/projects.ts`.
- **Personal Automation Repos:** Add public GitHub repository URLs and screenshots to `personalAutomationPlaceholder` in `src/data/projects.ts` and real scripts to `src/data/automation.ts`.
- **CV / Portrait Updates:** Replace `public/downloads/farouk-abdulganiyu-cv.pdf` and `public/images/farouk-portrait.jpg`.
