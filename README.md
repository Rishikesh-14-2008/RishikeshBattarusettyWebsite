# Rishikesh Battarusetty — Personal Portfolio Website

Personal portfolio website for Rishikesh Battarusetty, Computer Science student at the University of Illinois Chicago (AI & Software Engineering), AI/ML researcher, and full-stack developer.

## Pages

- `index.html` — Home overview, At a glance card, SignBridge flagship spotlight, selected experience, and skills preview
- `about.html` — Background, current focus, portrait, education, full skills matrix, and spoken languages
- `experience.html` — Filterable timeline across engineering, research, and teaching roles
- `projects.html` — SignBridge flagship showcase ("Why I built it", interactive pipeline overview, roadmap) and other projects
- `certifications.html` — Filterable certifications plus learning, hackathons, and honors
- `contact.html` — Direct email (with one-click copy), LinkedIn, GitHub, Chicago area location, and mailto draft form
- `404.html` — Branded fallback page

## Adding New Projects or Updates

All structured content lives in `data/site-data.js`. To add a new project, role, or certification, append an entry to the corresponding array in that file.

## Local Preview

Open `index.html` directly in a browser, or run a simple static server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
