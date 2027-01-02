# Steven Egnaczyk · Portfolio

[Visit stevenegg.com](https://stevenegg.com/) · [Browse side projects](https://stevenegg.com/#projects) · [LinkedIn](https://www.linkedin.com/in/steven-egnaczyk-949a71208/)

I work on insurance products at Insurify. This site traces my path from software engineering and machine learning to product management, alongside the games and data tools I build outside work.

[![Portfolio introduction with contact links and illuminated ships](src/assets/Projects/Portfolio%20Homepage/Portfolio_1.jpg)](https://stevenegg.com/)

## Try two projects

| [Daily Conquest](https://aurora-daily-battle-15.chippernova10.chatgpt.site/) | [Infinigrams](https://stevenegnaczyk.github.io/infinigrams/) |
| --- | --- |
| ![Two teams facing off on Greenleaf](src/assets/Projects/DailyConquest/move.jpg) | ![A photograph beside its nonogram preview](src/assets/Projects/Infinigrams/Infinigrams_3.png) |
| Play the same 6v6 battle as everyone else today, then [inspect the tactics engine](https://github.com/StevenEgnaczyk/daily-conquest-engine). | Turn a photo into a logic puzzle or share a seeded board with a friend. [Explore the code](https://github.com/StevenEgnaczyk/infinigrams). |

## Inside the site

- **[Project gallery](src/components/Projects/Projects.jsx)** — Filter by category and open a project without losing your place. The detail dialog supports arrow keys and announces the current screenshot to screen readers.
- **[Animated harbor](src/components/background/ShipsBackground.jsx)** — A canvas renders the ships and night sky. Visitors can pause the animation, and it starts paused when the browser requests reduced motion.
- **[Gallery tests](src/components/Projects/Projects.test.jsx)** — React Testing Library checks filtering, dialog behavior and project dates so maintenance updates don't make older work look newly launched.

## Run locally

Use Node.js 22 and npm from the repository root.

```sh
npm ci
npm start
```

Open [localhost:3000](http://localhost:3000). Run `npm test -- --watchAll=false` for a single test pass or `npm run build` to generate the production site in `build/`.

## Credits

I adapted [Thakshila Bandara’s portfolio](https://github.com/Thakshila-Bandara/my-portfolio) for my site. The React app uses [Create React App](https://github.com/facebook/create-react-app).
