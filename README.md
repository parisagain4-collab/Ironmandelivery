# Iron Man Delivery

Live pet and package tracking site for Iron Man Delivery. Customers can look up a shipment, watch the van on an animated route map, and open shareable live tracking links on any device. Dispatch manages movement, pause/resume events, pet-care telemetry, and client email updates from the admin console.

Public site: [https://parisagain4-collab.github.io/Ironmandelivery/](https://parisagain4-collab.github.io/Ironmandelivery/)

Contact: [ironmandeliverytm@gmail.com](mailto:ironmandeliverytm@gmail.com)

## Demo tracking codes

- `IMD-PET-8492` — Golden Retriever Max, Dallas to Chicago, currently paused in Memphis
- `IMD-PKG-3104` — Priority package in transit from New York to Miami
- `IMD-PKG-1847` — Delivered Austin to Denver shipment with a full checkpoint timeline

## Local development

```bash
npm install
npm run dev
```

The app uses hash routing (`#/`, `#/track/:code`, `#/admin`) and Vite `base: "/Ironmandelivery/"` so GitHub Pages refreshes do not 404.

## Dispatch admin

Open `#/admin`. On the first visit, create a dispatch passcode in the browser. The passcode is stored locally as a SHA-256 hash and can be changed later in Settings.

## GitHub Pages

Pushes to `main` run `.github/workflows/deploy.yml`, which builds `dist/` and deploys it with GitHub Pages Actions.

In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions** if it is not already selected.

## Stack

- Vite + React + TypeScript
- Tailwind CSS
- Hash/SPA routing for GitHub Pages
