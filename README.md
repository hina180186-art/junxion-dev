# My Portfolio Website - Overview 🚀

This repository contains the open-source version of my personal portfolio website.  
Feel free to explore the code and use it for learning and inspiration.

---

## ⚠️ Usage Notice

This project is shared for learning purposes only.

Please do NOT:
- Clone or replicate the full website or design
- Repost it with minor content changes
- Use this project for commercial/client work
- Create tutorials or content using this exact project

If you use parts of the code, you must provide proper credit linking back to the original repository.

Build your own version — don’t just copy.

— Moncy Yohannan

---

## Lead capture setup

The Homepage Mini Brief card and the `/contact` project brief form both read `VITE_WEB3FORMS_ACCESS_KEY` at build time:

1. Generate an access key at [web3forms.com](https://web3forms.com/).
2. Add `VITE_WEB3FORMS_ACCESS_KEY` to your **Vercel Project Settings -> Environment Variables** (or `.env.local` for local testing).
3. **Redeploy** the project on Vercel so Vite bundles the variable into the production build.

If `VITE_WEB3FORMS_ACCESS_KEY` is unset or left as the placeholder in `.env.example`, both forms automatically fall back to opening a prefilled `wa.me` WhatsApp brief message.

---

## Content & Asset Maintenance

- **Replace Hero 3D Screen Mockups:**
  - Desktop static fallback (`16:10`): replace `public/mockups/screen-laptop.png` (`1920×1200`).
  - Desktop auto-scroll long website texture: replace `public/mockups/screen-laptop-long.png` (`1920×4800`).
  - Mobile phone screen (`9:19.5`): replace `public/mockups/screen-phone.png` (`1080×2340`).
- **Add a Real Project (`Selected work` & `/work`):** Edit `WORK_PROJECTS` in `src/data/work.ts` (`title`, `label: 'BUILD' | 'BRAND' | 'GROW'`, `summary`, `image` (`1920×1200`), `href`, `status: 'live'`). While empty, both Homepage and `/work` display honest "Coming soon" slots. With 4+ live projects, `/work` switches to a filterable 2–3 column grid.
- **Add Testimonials:** Edit `TESTIMONIALS` in `src/data/testimonials.ts` (`quote`, `name`, `role`, `business`). While empty, `TestimonialsSection` renders nothing.
- **Add Footer Social Links:** Add `{ label, href }` entries to `socialLinks` inside `src/config/site.ts`. While empty, no social links render.

---

## 🛠️ Instructions

I have modified the GSAP Club plugins using trial versions.  
⚠️ Note: Trial plugins cannot be used for production or hosting.

For official GSAP Club plugins, refer here:  
https://gsap.com/docs/v3/Installation/

---

## ⚙️ Tech Stack

React • TypeScript • GSAP • Three.js • WebGL • HTML • CSS • JavaScript

---

## 🎨 Assets Usage

Some 3D assets included in this repository are free to use for learning purposes.

However:

- The original 3D avatar used on my live portfolio is NOT included in this repository
- That avatar is a custom asset created over ~1 month
- It is not open source and not available for reuse

Any usage, extraction, or redistribution of that avatar from my live website is strictly prohibited.

---

![Protfolio-Preview](https://github.com/user-attachments/assets/3c4557e7-6392-4928-b8a9-7b2476ef4edd)

---

## 📄 License

This project is licensed under the Personal Portfolio License (PPL) v1.0.

See the LICENSE file for full details

