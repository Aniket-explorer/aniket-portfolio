# Aniket Kumar — Portfolio

Personal portfolio for Aniket Kumar, Software Engineer and Full Stack Developer. Built with Next.js and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Update content

All profile, experience, skills, and project content lives in `data/portfolio-data.js`.

- Set `enabled: false` to keep an experience entry or project in the file without showing it.
- Leave `links.github` or `links.live` as an empty string to hide that button.
- Replace `public/Aniket_Kumar_SDE-1.pdf` when the resume changes. If the file name changes, update `profile.resume` as well.
- Email, phone, LinkedIn, and GitHub are read from `profile` and used in the header, hero, contact section, and footer.
